const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');
const sharp = require('sharp');

async function createWatermarkImageBuffer() {
  try {
    const svg = `
      <svg width="600" height="350" xmlns="http://www.w3.org/2000/svg">
        <text x="50" y="180" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="32" fill="#0284C7" fill-opacity="0.10" transform="rotate(-30 300 175)" letter-spacing="3">
          COLDPACKPRO.COM
        </text>
        <text x="80" y="215" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13" fill="#0369A1" fill-opacity="0.08" transform="rotate(-30 300 175)" letter-spacing="2">
          OFFICIAL EXPORT CATALOG · WATERMARKED
        </text>
      </svg>
    `;
    return await sharp(Buffer.from(svg)).png().toBuffer();
  } catch (err) {
    console.warn('[Watermark] Failed to render SVG watermark buffer:', err.message);
    return null;
  }
}

async function generateFullCatalogXlsx() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'ColdPackPro (coldpackpro.com) - Guangzhou Qtop Cold Chain Sciences Co.,Ltd.';
  workbook.lastModifiedBy = 'ColdPackPro (coldpackpro.com)';
  workbook.company = 'Guangzhou Qtop Cold Chain Sciences Co.,Ltd. · coldpackpro.com';
  workbook.title = 'ColdPackPro Official Export Product Catalog 2026 - Watermarked';
  workbook.subject = 'Watermarked Specification Spreadsheet · coldpackpro.com';
  workbook.keywords = 'coldpackpro.com, watermarked catalog, cold chain packaging, export catalog, coolers, ice packs, PCM bricks';
  workbook.category = 'Cold Chain Packaging Specifications';
  workbook.created = new Date();
  workbook.modified = new Date();

  // Create tiled watermark background image for sheets
  let watermarkImageId = null;
  try {
    const watermarkBuf = await createWatermarkImageBuffer();
    if (watermarkBuf) {
      watermarkImageId = workbook.addImage({
        buffer: watermarkBuf,
        extension: 'png'
      });
    }
  } catch (wmErr) {
    console.warn('[Watermark] addImage error:', wmErr.message);
  }

  const BASE_URL = 'https://www.coldpackpro.com/catalog';

  // Common styling palettes
  const NAVY_HEADER_FILL = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF0A192F' }
  };
  const BLUE_SUBHEADER_FILL = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF0F3A66' }
  };
  const ACCENT_BAR_FILL = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF0284C7' }
  };
  const ZEBRA_LIGHT_FILL = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFF8FAFC' }
  };
  const WHITE_FILL = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFFFFFFF' }
  };
  const HIGHLIGHT_ROW_FILL = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFF0F9FF' }
  };

  const THIN_BORDER = {
    top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    right: { style: 'thin', color: { argb: 'FFE2E8F0' } }
  };

  const HEADER_FONT = {
    name: 'Calibri',
    size: 11,
    bold: true,
    color: { argb: 'FFFFFFFF' }
  };

  const BLUE_LINK_FONT = {
    name: 'Calibri',
    size: 11,
    bold: true,
    color: { argb: 'FF0066CC' }, // Professional bright hyperlink blue
    underline: true
  };

  const REGULAR_FONT = {
    name: 'Calibri',
    size: 10,
    color: { argb: 'FF1E293B' }
  };

  const MUTED_FONT = {
    name: 'Calibri',
    size: 9.5,
    color: { argb: 'FF64748B' }
  };

  // Complete catalog database of products
  const source = require('./catalog-products');
  const order = require('./catalog-order');
  const products = [...source].sort((a,b)=>order.indexOf(getProductCategory(a))-order.indexOf(getProductCategory(b)));

  // Helper to determine primary product category for Column 1
  function getProductCategory(p) {
    if(p.model==="HWBD-10")return "Insulated Cooler Bags";
    if (p.series) {
      if (p.series.includes('PCM Rigid Ice Bricks')) {
        return 'Reusable Rigid Ice Packs';
      }
      if (p.series.includes('Commercial Cooler Boxes')) {
        return 'Insulated Cooler Boxes';
      }
      if (p.series.includes('Gel Ice Packs')) {
        return 'Gel Ice Packs';
      }
      if (p.series.includes('Water-Activated Sheets')) {
        return 'Water-Activated Ice Sheets';
      }
      if (p.series.includes('Water-Injection Ice Packs')) {
        return 'Water-Fillable Ice Packs';
      }
      if (p.series.includes('Instant Cold Packs')) {
        return 'Instant Cold Packs';
      }
      if (p.series.includes('EPP High-Density Foam Boxes') || p.series.includes('EPP')) {
        return 'EPP Insulated Boxes';
      }
    }
    const s = ((p.series || '') + ' ' + (p.subseries || '') + ' ' + (p.model || '')).toLowerCase();
    if (s.includes('pcm') || s.includes('phase change') || s.includes('xlh') || s.includes('xld')) {
      return 'Reusable Rigid Ice Packs';
    }
    if (s.includes('water-injection') || s.includes('zsd')) {
      return 'Water-Fillable Ice Packs';
    }
    if (s.includes('water-activated') || s.includes('honeycomb') || s.includes('zxd') || s.includes('scx') || s.includes('self-absorbing')) {
      return 'Water-Activated Ice Sheets';
    }
    if (s.includes('gel ice') || s.includes('cooling pouch')) {
      return 'Gel Ice Packs';
    }
    if (s.includes('instant') || s.includes('endothermic') || s.includes('sld')) {
      return 'Instant Cold Packs';
    }
    if (s.includes('epp') || s.includes('foam box') || s.includes('circular shipper')) {
      return 'EPP Insulated Boxes';
    }
    if (s.includes('cooler box') || s.includes('rotomolded') || s.includes('trolley')) {
      return 'Insulated Cooler Boxes';
    }
    if (s.includes('oem') || s.includes('tooling') || s.includes('lab')) {
      return 'OEM / ODM Tooling & Services';
    }
    return 'Insulated Cooler Boxes';
  }

  // Helper function to build a styled table on any worksheet
  function buildProductSheet(worksheet, sheetTitle, sheetSubtitle, productList) {
    worksheet.views = [{ showGridLines: true }];

    // Apply tiled background watermark image (coldpackpro.com) if available
    if (watermarkImageId !== null) {
      try {
        worksheet.addBackgroundImage(watermarkImageId);
      } catch (e) {
        console.warn('[Watermark] Notice: addBackgroundImage failed on sheet:', e.message);
      }
    }

    // Page setup for direct printing: Landscape A4, fitting horizontally on 1 page width
    worksheet.properties.pageSetUpPr = { fitToPage: true };
    worksheet.pageSetup = {
      orientation: 'landscape',
      paperSize: 9, // A4
      fitToPage: true,
      fitToWidth: 1, // Fit all 10 columns within 1 page width!
      fitToHeight: 0, // Unconstrained height so rows flow smoothly across multiple pages
      margins: {
        left: 0.3,
        right: 0.3,
        top: 0.6,
        bottom: 0.6,
        header: 0.25,
        footer: 0.25
      },
      showGridLines: true,
      horizontalCentered: true,
      printTitlesRow: '6:6' // Table headers repeat on every printed page
    };

    // Header & Footer for multi-page printing with visible coldpackpro.com watermark
    worksheet.headerFooter = {
      differentFirst: false,
      differentOddEven: false,
      oddHeader: `&L&K808080Guangzhou Qtop Cold Chain Sciences Co.,Ltd.&C&B&K0284C7coldpackpro.com [OFFICIAL CATALOG WATERMARK]&R&K808080Official Product Catalog 2026 — ${sheetTitle}`,
      oddFooter: `&L&K0284C7WATERMARKED COPY: coldpackpro.com&C&K808080Page &P of &N&R&K808080CONFIDENTIAL & PROPRIETARY`,
      evenHeader: `&L&K808080Guangzhou Qtop Cold Chain Sciences Co.,Ltd.&C&B&K0284C7coldpackpro.com [OFFICIAL CATALOG WATERMARK]&R&K808080Official Product Catalog 2026 — ${sheetTitle}`,
      evenFooter: `&L&K0284C7WATERMARKED COPY: coldpackpro.com&C&K808080Page &P of &N&R&K808080CONFIDENTIAL & PROPRIETARY`
    };

    // Company Title Row
    worksheet.mergeCells('B1:J1');
    const titleCell = worksheet.getCell('B1');
    titleCell.value = 'Guangzhou Qtop Cold Chain Sciences Co.,Ltd. · OFFICIAL B2B PRODUCT CATALOG 2026';
    titleCell.font = { name: 'Calibri', size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
    titleCell.fill = NAVY_HEADER_FILL;
    titleCell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    worksheet.getRow(1).height = 36;
    for (let c = 1; c <= 10; c++) {
      const cell = worksheet.getRow(1).getCell(c);
      cell.fill = NAVY_HEADER_FILL;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    }

    // Subtitle & Interactive Navigation Notice
    worksheet.mergeCells('A2:J2');
    const subtitleCell = worksheet.getCell('A2');
    subtitleCell.value = `${sheetTitle} — ${sheetSubtitle}`;
    subtitleCell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: 'FFFFFFFF' } };
    subtitleCell.fill = BLUE_SUBHEADER_FILL;
    subtitleCell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    worksheet.getRow(2).height = 42;
    for (let c = 1; c <= 10; c++) {
      const cell = worksheet.getRow(2).getCell(c);
      cell.fill = BLUE_SUBHEADER_FILL;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    }

    // Dedicated Watermark & Copyright Safeguard Banner (Requested: coldpackpro.com watermark protection)
    worksheet.mergeCells('A3:J3');
    const watermarkCell = worksheet.getCell('A3');
    watermarkCell.value = '🛡️ WATERMARK & SECURITY NOTICE: Official Export Catalog issued by coldpackpro.com · Confidential & Proprietary · Genuine Factory Export Documentation · Unauthorized Copying Prohibited';
    watermarkCell.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: 'FF0284C7' } };
    watermarkCell.fill = HIGHLIGHT_ROW_FILL;
    watermarkCell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    worksheet.getRow(3).height = 28;
    for (let c = 1; c <= 10; c++) {
      const cell = worksheet.getRow(3).getCell(c);
      cell.fill = HIGHLIGHT_ROW_FILL;
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    }

    // Customer Instruction Notice (Horizontally centered & auto wrapped)
    worksheet.mergeCells('A4:J4');
    const noticeCell = worksheet.getCell('A4');
    noticeCell.value = '👉 INSTRUCTION: Click on any Product Model Title below (highlighted in bold blue with underline) to directly jump to its online specification sheet on ColdPackPro.com.';
    noticeCell.font = { name: 'Calibri', size: 10, italic: true, bold: true, color: { argb: 'FF0369A1' } };
    noticeCell.fill = WHITE_FILL;
    noticeCell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    worksheet.getRow(4).height = 36;
    for (let c = 1; c <= 10; c++) {
      const cell = worksheet.getRow(4).getCell(c);
      cell.fill = WHITE_FILL;
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    }

    // Contact Quick Bar (Horizontally centered & auto wrapped)
    worksheet.mergeCells('A5:J5');
    const contactCell = worksheet.getCell('A5');
    contactCell.value = 'Factory: Guangzhou Qtop Cold Chain Sciences Co.,Ltd.  |  Contact: Mr. Yang  |  WhatsApp / Mobile: +86 13925109703  |  Email: info@coldpackpro.com  |  Online Portal: https://www.coldpackpro.com/catalog';
    contactCell.font = { name: 'Calibri', size: 9.5, color: { argb: 'FF475569' } };
    contactCell.fill = ZEBRA_LIGHT_FILL;
    contactCell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    worksheet.getRow(5).height = 34;
    for (let c = 1; c <= 10; c++) {
      const cell = worksheet.getRow(5).getCell(c);
      cell.fill = ZEBRA_LIGHT_FILL;
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    }

    // Table Column Headers
    const headers = [
      'Category',
      'Product Model Title (Clickable Hyperlink)',
      'Capacity / Size',
      'External Dimensions (L×W×H)',
      'Inside / Format / XLH Color',
      'Weight (XLH approx. filled)',
      'Thermal Review',
      'Format',
      'Material / Formulation Architecture',
      'Application / Selection Notes'
    ];

    const headerRow = worksheet.addRow(headers);
    headerRow.height = 32;
    headerRow.eachCell((cell) => {
      cell.fill = ACCENT_BAR_FILL;
      cell.font = HEADER_FONT;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = THIN_BORDER;
    });

    // Add Data Rows (Attachments 3 & 4: all cells centered, wrapText: true, no bottom clipping)
    productList.forEach((p, idx) => {
      const isZebra = idx % 2 === 1;
      const rowFill = isZebra ? ZEBRA_LIGHT_FILL : WHITE_FILL;
      const targetUrl = `${BASE_URL}#${p.id}`;

      const row = worksheet.addRow([
        getProductCategory(p),
        p.model, // Will be set to hyperlink object below
        p.capacity,
        p.extDim,
        p.customColor ? p.intDim+" (standard)\n"+p.customColor+" (custom)" : p.intDim,
        p.weight,
        p.hold,
        p.temp,
        p.material,
        p.app
      ]);

      // Dynamic row height ensuring all wrapped text is completely visible without bottom clipping
      const maxTextLen = Math.max(
        (p.app || '').length,
        (p.material || '').length,
        (p.model || '').length * 1.5,
        (p.temp || '').length * 2
      );
      if (maxTextLen > 110) {
        row.height = 70;
      } else if (maxTextLen > 70) {
        row.height = 56;
      } else if (maxTextLen > 40) {
        row.height = 44;
      } else {
        row.height = 34;
      }

      // Apply standard cell styles with wrapText: true and centered alignment across all columns
      for (let c = 1; c <= 10; c++) {
        const cell = row.getCell(c);
        cell.border = THIN_BORDER;
        cell.fill = rowFill;
        cell.font = REGULAR_FONT;
        cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      }

      // Category Column Center & Bold
      row.getCell(1).font = { ...REGULAR_FONT, bold: true, color: { argb: 'FF334155' } };

      // MODEL TITLE COLUMN (Column 2): SPECIFIC HYPERLINK WITH BLUE FONT & UNDERLINE & CENTERED & wrapText
      const modelCell = row.getCell(2);
      modelCell.value = {
        text: p.model,
        hyperlink: targetUrl,
        tooltip: `Click to view ${p.model} specification sheet on ColdPackPro Online Catalog`
      };
      modelCell.font = BLUE_LINK_FONT;
      modelCell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    });

    // Attachment 4 & 5 & 6: Last row in every table with company details and watermark security notice
    worksheet.addRow([]);
    const footerText =
      'GUANGZHOU QTOP COLD CHAIN SCIENCES CO.,LTD\n' +
      'Unit 101, No. 4, Lane 4, South of Dening Road, Caohe, Qiaonan Street, Panyu District, Guangzhou, China\n' +
      '🌐 coldpackpro.com · ✉ info@coldpackpro.com\n' +
      '☎ +86-20-39211361 · Atten: Mr. Yang · WhatsApp / WeChat: +86 13925109703\n' +
      '🔒 [SECURITY WATERMARK: Issued by coldpackpro.com · Confidential & Proprietary · Genuine Factory Export Documentation]';

    const footerRow = worksheet.addRow([footerText]);
    footerRow.height = 118;
    worksheet.mergeCells(`A${footerRow.number}:J${footerRow.number}`);
    for (let c = 1; c <= 10; c++) {
      const footCell = footerRow.getCell(c);
      footCell.fill = ZEBRA_LIGHT_FILL;
      footCell.border = THIN_BORDER;
      footCell.font = { name: 'Calibri', size: 9.5, color: { argb: 'FF1E293B' } };
      footCell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true, indent: 1 };
    }

    // Column widths adjustment (generous printable layout)
    worksheet.getColumn(1).width = 31; // Category (e.g. Cooler Boxes)
    worksheet.getColumn(2).width = 24; // Product Model Title
    worksheet.getColumn(3).width = 15; // Capacity
    worksheet.getColumn(4).width = 22; // Ext Dim
    worksheet.getColumn(5).width = 22; // Int Dim
    worksheet.getColumn(6).width = 15; // Tare Weight
    worksheet.getColumn(7).width = 18; // Thermal Hold
    worksheet.getColumn(8).width = 20; // Temp Zone
    worksheet.getColumn(9).width = 32; // Material
    worksheet.getColumn(10).width = 46; // Applications
  }

  // =========================================================================
  // SHEET 1: MASTER CATALOG (ALL PRODUCTS & SPECIFICATIONS)
  // =========================================================================
  const masterSheet = workbook.addWorksheet('Master Product Catalog', {
    properties: { tabColor: { argb: 'FF0284C7' } }
  });
  buildProductSheet(
    masterSheet,
    'ColdPackPro | Product catalog and selection guide',
    'Confirm dimensions, material and order terms before purchase. Thermal performance depends on the complete packout.',
    products
  );

  // =========================================================================
  // SHEET 3: PCM RIGID PHASE CHANGE BRICKS
  // =========================================================================
  const pcmSheet = workbook.addWorksheet('Reusable Rigid Ice Packs', {
    properties: { tabColor: { argb: 'FF0891B2' } }
  });
  const pcmProducts = products.filter(p => p.series.includes('PCM Rigid Ice Bricks'));
  buildProductSheet(
    pcmSheet,
    'Reusable Rigid Ice Packs | 37 PE models',
    'Filled weight includes PE shell and coolant. Factory filling and ultrasonic welding help prevent leaks.',
    pcmProducts
  );

  // =========================================================================
  // SHEET 4: GEL ICE PACKS
  // =========================================================================
  const gelSheet = workbook.addWorksheet('Gel Ice Packs', {
    properties: { tabColor: { argb: 'FF2563EB' } }
  });
  const gelProducts = products.filter(p => p.series.includes('Gel Ice Packs'));
  buildProductSheet(
    gelSheet,
    'Gel Ice Packs',
    'Confirm film and coolant specifications for your application.',
    gelProducts
  );

  // =========================================================================
  // SHEET 5: WATER-ACTIVATED SHEETS (SELF-ABSORBING ZXD & SCX SERIES #1–23)
  // =========================================================================
  const waterSheet = workbook.addWorksheet('Water-Activated Ice Sheets', {
    properties: { tabColor: { argb: 'FF059669' } }
  });
  const waterProducts = products.filter(p => p.series.includes('Water-Activated Sheets'));
  buildProductSheet(
    waterSheet,
    'Water-Activated Ice Sheets (Self-Absorbing ZXD & SCX Series #1–23)',
    'Check fit after soaking. Confirm food-contact documents for the intended use.',
    waterProducts
  );

  // =========================================================================
  // SHEET 6: WATER-INJECTION ICE PACKS (ZSD SERIES #1–5)
  // =========================================================================
  const waterInjectionSheet = workbook.addWorksheet('Water-Fillable Ice Packs', {
    properties: { tabColor: { argb: 'FF0284C7' } }
  });
  const waterInjectionProducts = products.filter(p => p.series.includes('Water-Injection Ice Packs'));
  buildProductSheet(
    waterInjectionSheet,
    'Water-Fillable Ice Packs (ZSD Series)',
    'ZSD packs ship dry. Check the fill volume and allow room for expansion.',
    waterInjectionProducts
  );

  // =========================================================================
  // SHEET 7: INSTANT COLD PACKS
  // =========================================================================
  const instantSheet = workbook.addWorksheet('Instant Cold Packs', {
    properties: { tabColor: { argb: 'FFDC2626' } }
  });
  const instantProducts = products.filter(p => p.series.includes('Instant Cold Packs'));
  buildProductSheet(
    instantSheet,
    'Instant Cold Packs',
    'Single use. Follow the label and check current transport requirements.',
    instantProducts
  );

  // =========================================================================
  // SHEET 2: COMMERCIAL COOLER BOXES (33+ MODELS)
  // =========================================================================
  const coolerSheet = workbook.addWorksheet('Insulated Cooler Boxes', {
    properties: { tabColor: { argb: 'FF0369A1' } }
  });
  const coolerProducts = products.filter(p => p.model!=='HWBD-10' && p.series.includes('Cooler Boxes'));
  buildProductSheet(
    coolerSheet,
    'Insulated Cooler Boxes',
    '39 reusable boxes and 1 meal tray. Confirm usable space with coolant in place. Test the packed box on your route.',
    coolerProducts
  );

  // =========================================================================
  // SHEET 8: EPP FOAM BOXES
  // =========================================================================
  const eppSheet = workbook.addWorksheet('EPP Insulated Boxes', {
    properties: { tabColor: { argb: 'FF7C3AED' } }
  });
  const eppProducts = products.filter(p => p.series.includes('EPP High-Density Foam Boxes') || p.series.includes('EPP'));
  buildProductSheet(
    eppSheet,
    'EPP Insulated Boxes (8 L to 172 L)',
    'Reusable expanded polypropylene boxes. Confirm lid clearance, payload fit and return freight.',
    eppProducts
  );

  // =========================================================================
  // SHEET 9: TEMPERATURE MATRIX & FACTORY SOURCING
  // =========================================================================
  buildProductSheet(workbook.addWorksheet('Insulated Cooler Bags'),'Insulated Cooler Bags','Check fit, closure and insulation for the intended route.',products.filter(p=>p.model==='HWBD-10'));
  const matrixSheet = workbook.addWorksheet('Temp Matrix & Sourcing Info', {
    properties: { tabColor: { argb: 'FF0D9488' } }
  });
  matrixSheet.views = [{ showGridLines: true }];

  // Apply tiled background watermark image (coldpackpro.com) if available
  if (watermarkImageId !== null) {
    try {
      matrixSheet.addBackgroundImage(watermarkImageId);
    } catch (e) {
      console.warn('[Watermark] MatrixSheet addBackgroundImage failed:', e.message);
    }
  }

  // Page setup for direct printing: Landscape A4, fitting horizontally on 1 page width
  matrixSheet.properties.pageSetUpPr = { fitToPage: true };
  matrixSheet.pageSetup = {
    orientation: 'landscape',
    paperSize: 9,
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    margins: { left: 0.3, right: 0.3, top: 0.6, bottom: 0.6, header: 0.25, footer: 0.25 },
    showGridLines: true,
    horizontalCentered: true
  };

  // Header & Footer for multi-page printing with visible watermark:
  matrixSheet.headerFooter = {
    differentFirst: false,
    differentOddEven: false,
    oddHeader: '&L&K808080Guangzhou Qtop Cold Chain Sciences Co.,Ltd.&C&B&K0284C7coldpackpro.com [OFFICIAL CATALOG WATERMARK]&R&K808080Cold-Chain Selection Matrix & Sourcing Guide',
    oddFooter: '&L&K0284C7WATERMARKED COPY: coldpackpro.com&C&K808080Page &P of &N&R&K808080CONFIDENTIAL & PROPRIETARY',
    evenHeader: '&L&K808080Guangzhou Qtop Cold Chain Sciences Co.,Ltd.&C&B&K0284C7coldpackpro.com [OFFICIAL CATALOG WATERMARK]&R&K808080Cold-Chain Selection Matrix & Sourcing Guide',
    evenFooter: '&L&K0284C7WATERMARKED COPY: coldpackpro.com&C&K808080Page &P of &N&R&K808080CONFIDENTIAL & PROPRIETARY'
  };

  // Header Banner
  matrixSheet.mergeCells('B1:F1');
  const mTitle = matrixSheet.getCell('B1');
  mTitle.value = 'Cold Chain Selection Matrix & Sourcing Guide';
  mTitle.font = { name: 'Calibri', size: 13, bold: true, color: { argb: 'FFFFFFFF' } };
  mTitle.fill = NAVY_HEADER_FILL;
  mTitle.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  matrixSheet.getRow(1).height = 36;
  for (let c = 1; c <= 6; c++) {
    const cell = matrixSheet.getRow(1).getCell(c);
    cell.fill = NAVY_HEADER_FILL;
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  }

  matrixSheet.mergeCells('A2:F2');
  const mSub = matrixSheet.getCell('A2');
  mSub.value = 'Confirm the required payload limits, then test the complete packout on a representative route.';
  mSub.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: 'FFFFFFFF' } };
  mSub.fill = BLUE_SUBHEADER_FILL;
  mSub.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  matrixSheet.getRow(2).height = 38;
  for (let c = 1; c <= 6; c++) {
    const cell = matrixSheet.getRow(2).getCell(c);
    cell.fill = BLUE_SUBHEADER_FILL;
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  }

  // Dedicated Watermark Security Banner
  matrixSheet.mergeCells('A3:F3');
  const mWm = matrixSheet.getCell('A3');
  mWm.value = '🛡️ WATERMARK & SECURITY NOTICE: coldpackpro.com · Official Digital Selection Matrix · Confidential & Proprietary · Genuine Factory Export Documentation';
  mWm.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: 'FF0284C7' } };
  mWm.fill = HIGHLIGHT_ROW_FILL;
  mWm.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  matrixSheet.getRow(3).height = 28;
  for (let c = 1; c <= 6; c++) {
    const cell = matrixSheet.getRow(3).getCell(c);
    cell.fill = HIGHLIGHT_ROW_FILL;
    cell.border = THIN_BORDER;
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  }

  const matrixHeaders = ['Application','Payload limits','Coolant review','Packaging','Test','Buyer checks'];
  const mHeaderRow = matrixSheet.addRow(matrixHeaders);
  mHeaderRow.height = 32;
  mHeaderRow.eachCell(cell => {
    cell.fill = ACCENT_BAR_FILL;
    cell.font = HEADER_FONT;
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = THIN_BORDER;
  });

  const matrixData = [
    ['Chilled food','Buyer specification','Nominal 0 °C PCM for a 2–8 °C target','Insulated box','Cold spots','Check separation and the longest route.'],
    ['Frozen food','Product specification','Subzero options','Insulated shipper','Warm spots','Confirm freezer capability before selecting a grade.'],
    ['Medicines','Label limits','Review conditioning','Qualified packout','Full route','Check temperature excursions with the responsible quality team.'],
    ['XLH materials','Tested sample only','SDS on request','PE shell','RoHS / REACH SVHC','Testing used equal masses of blue plastic, white plastic and transparent liquid coolant. Results apply only to this mixture.'],
    ['Shipping','Selected product','Matching SDS','Actual shipment','Air or sea','Confirm current classification documents by mode and route with the carrier.'],
    ['PCM data','Selected grades','Ask about DSC data','Complete packout','Payload logger','A phase change temperature alone cannot predict product temperature or hold time.']
  ];
  matrixData.forEach((rowValues, idx) => {
    const r = matrixSheet.addRow(rowValues);
    r.height = 100; // Generous height ensuring all cargo notes wrap with zero obstruction
    const isZebra = idx % 2 === 1;
    for (let c = 1; c <= 6; c++) {
      const cell = r.getCell(c);
      cell.fill = isZebra ? ZEBRA_LIGHT_FILL : WHITE_FILL;
      cell.border = THIN_BORDER;
      cell.font = REGULAR_FONT;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    }
    r.getCell(1).font = { ...REGULAR_FONT, bold: true, color: { argb: 'FF0369A1' } };
  });

  // Attachment 1: Factory directory section deleted; Attachment 4 & 5 & 6: 5-line left-aligned footer with watermark notice
  matrixSheet.addRow([]);
  const mFooterText =
    'GUANGZHOU QTOP COLD CHAIN SCIENCES CO.,LTD\n' +
    'Unit 101, No. 4, Lane 4, South of Dening Road, Caohe, Qiaonan Street, Panyu District, Guangzhou, China\n' +
    '🌐 coldpackpro.com · ✉ info@coldpackpro.com\n' +
    '☎ +86-20-39211361 · Atten: Mr. Yang · WhatsApp / WeChat: +86 13925109703\n' +
    '🔒 [SECURITY WATERMARK: Issued by coldpackpro.com · Selection Matrix & Sourcing Guide · Genuine Factory Export Documentation]';

  const mFooterRow = matrixSheet.addRow([mFooterText]);
  mFooterRow.height = 118;
  matrixSheet.mergeCells(`A${mFooterRow.number}:F${mFooterRow.number}`);
  for (let c = 1; c <= 6; c++) {
    const mFootCell = mFooterRow.getCell(c);
    mFootCell.fill = ZEBRA_LIGHT_FILL;
    mFootCell.border = THIN_BORDER;
    mFootCell.font = { name: 'Calibri', size: 9.5, color: { argb: 'FF1E293B' } };
    mFootCell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true, indent: 1 };
  }

  matrixSheet.getColumn(1).width = 34;
  matrixSheet.getColumn(2).width = 28;
  matrixSheet.getColumn(3).width = 28;
  matrixSheet.getColumn(4).width = 20;
  matrixSheet.getColumn(5).width = 18;
  matrixSheet.getColumn(6).width = 48;

  const art=await require('./catalog-art')(source,true);
  const brand=workbook.addImage({buffer:art.logo,extension:'png'}),ids=new Map();
  const wa='https://wa.me/8613925109703';
  for(const ws of workbook.worksheets){
    const matrix=ws===matrixSheet;
    ws.getRow(1).height=54;
    ws.addImage(brand,{tl:{nativeCol:0,nativeColOff:12*9525,nativeRow:0,nativeRowOff:16*9525},br:{nativeCol:0,nativeColOff:192*9525,nativeRow:0,nativeRowOff:56*9525},editAs:'oneCell'});
    const contact=ws.getCell(matrix?'A3':'A5');
    contact.value={text:'Mr. Yang    |    WhatsApp   +86 139 2510 9703    |    info@coldpackpro.com    |    Click to chat',hyperlink:wa};
    if(matrix)continue;
    ws.getCell('A3').value='Photos show product shape. Category photos represent a series. Confirm color and dimensions before ordering.';
    ws.getCell('A4').value='Filter by category or model. Select a blue model name to open the Digital Catalog.';
    ws.getCell('A6').value='Product photo / Category';
    ws.views=[{state:'frozen',xSplit:2,ySplit:6,showGridLines:false}];
    const list=ws===masterSheet?products:products.filter(p=>getProductCategory(p)===ws.name);
    if(list.length!==ws.rowCount-8)throw Error(ws.name);
    ws.autoFilter='A6:J'+(6+list.length);
    list.forEach((p,i)=>{
      const r=ws.getRow(i+7),{buffer,ref,width,height}=art.pictures.get(p);
      if(r.getCell(2).text!==p.model)throw Error(p.model);
      if(!ids.has(buffer))ids.set(buffer,workbook.addImage({buffer,extension:'png'}));
      r.height=94;
      const cell=r.getCell(1);
      cell.alignment={vertical:'bottom',horizontal:'center',wrapText:true};
      cell.font={...cell.font,size:10};
      cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFFFFFFF'}};
      if(ref)cell.value=cell.text+'\n(Category photo)';
      const scale=Math.min(107/width,83/height);
      const anchor=sign=>({nativeCol:0,nativeColOff:Math.round((108.5+sign*width*scale/2)*9525),nativeRow:i+6,nativeRowOff:Math.round((45.5+sign*height*scale/2)*9525)});
      ws.addImage(ids.get(buffer),{tl:anchor(-1),br:anchor(1),editAs:'twoCell'});
    });
  }
  // Save to target locations
  const targetDir = path.join(__dirname, '..', 'assets');
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const outputPath = path.join(targetDir, 'ColdPackPro-Full-Product-Catalog.xlsx');
  await workbook.xlsx.writeFile(outputPath);
  console.log(`Successfully generated full XLSX catalog at: ${outputPath}`);
  return outputPath;
}

if (require.main === module) {
  generateFullCatalogXlsx()
    .then(p => {
      console.log('Catalog generation complete:', p);
      process.exit(0);
    })
    .catch(err => {
      console.error('Error generating catalog:', err);
      process.exit(1);
    });
}

module.exports = { generateFullCatalogXlsx };
