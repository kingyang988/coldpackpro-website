const {Resolver} = require('node:dns').promises;

async function check(domain) {
  const dns = new Resolver({timeout:900,tries:1});
  try {
    const mx = await dns.resolveMx(domain);
    if (mx.some(r => r.exchange && r.exchange !== '.')) return 'mx';
    if (mx.length === 1 && mx[0].priority === 0) return 'noMail';
    return 'unknown';
  } catch (err) {
    if (err.code === 'ENOTFOUND') return 'missing';
    // Without MX, SMTP may fall back to address records.
    return 'unknown';
  }
}

module.exports = async (req,res) => {
  if (req.method !== 'GET') return res.status(405).end();
  const domain = req.query.domain;
  if (typeof domain !== 'string' || domain.length > 253 || !domain.includes('.') ||
      !/[a-z]/i.test(domain.split('.').pop()) ||
      !domain.split('.').every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)))
    return res.status(400).json({status:'invalid'});
  const status = await check(domain.toLowerCase());
  res.setHeader('Cache-Control',status === 'mx' ? 'public, max-age=300' : 'no-store');
  res.json({status});
};
