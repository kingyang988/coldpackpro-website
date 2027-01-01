const sharp=require('sharp'),path=require('path'),fs=require('fs');
module.exports=async function art(products, original=false){

 const root=[path.join(__dirname,'../images'),path.join(__dirname,'../../../site/images')].find(d=>fs.existsSync(path.join(d,'5.custom-cold-chain-rigid-series-family.webp')));
 const slots=new Map(), byModel=new Map(products.map(p=>[p.model,p]));
 function assign(name,id){
  if(!byModel.has(name))throw Error(name);
  slots.set(name,'img-'+id);
 }
 for(const p of products){
  let key=p.model.split(' ')[0].toLowerCase();
  if(/^hp-\d+lg$/.test(key))assign(p.model,'trolley-'+key.replace('-',''));
  if(/^(xld|nwip|zhb|sld)-/.test(key))assign(p.model,key);
  if(key.startsWith('epp-'))assign(p.model,key+(/Clear Lid/.test(p.model)?'-pink':/Bare Box/.test(p.model)?'-bare':/With Food/.test(p.model)?'-pan':''));
 }

 const logo=fs.readFileSync(path.join(__dirname,'catalog-brand.png'));
 const pictures=new Map(),cache=new Map();
 let sheet=0;
 for(const p of products){
  let id=p.slotId||slots.get(p.model),ref=!id;
  if(p.series.includes('Water-Activated')){sheet++;id='img-selfabsorb-group'+(sheet<=9?1:sheet<=16?2:3)}
  if(p.series.includes('Water-Injection'))id='img-waterinject-group1';
  if(!id&&!/^HP-(22A|31A|52B|70A)$/.test(p.model))throw Error(p.model);
  if(!cache.has(id)){
   const file=p.model==='SLD-160'?path.join(root,'SLD-160.jpg'):id?path.join(root,'catalog-uploads',id+'.webp'):path.join(root,'5.custom-cold-chain-insulated-cooler-box-coldpackpro.webp');
   if(id?.startsWith('img-epp-') || p.model==='HWBD-10'){
    // Match the native black backdrop. Keep the whole photo, including dark handles.
    const width=original?428:544,height=original?332:424;
    const photo=sharp(file);
    // Exclude only the blank scanner margin from the thumbnail viewport.
    const margin={'img-epp-9l':21,'img-epp-34l':5}[id];
    if(margin){
      const meta=await photo.metadata();
      photo.extract({left:0,top:0,width:meta.width-margin,height:meta.height});
    }
    const frame=photo.resize(width-40,height-40,{fit:'contain',background:'#000',kernel:'lanczos3'})
      .extend({top:20,bottom:20,left:20,right:20,background:'#000'});
    const buffer=await (original?frame.png():frame.jpeg({quality:96,chromaSubsampling:'4:4:4'})).toBuffer();
    cache.set(id,{buffer,ref,width,height});
   } else if(original){
    // Preserve the whole source, including holes, shadows and background.
    const {data:buffer,info}=await sharp(file).resize(428,332,{fit:'inside',withoutEnlargement:true}).png().toBuffer({resolveWithObject:true});
    cache.set(id,{buffer,ref,width:info.width,height:info.height});
   } else {
   const [top,bottom]=({'XLH-1000':[.22,.11],'XLH-1200':[.21,.19],'XLH-1050':[.16,0],'XLH-800':[.16,0],'XLH-700':[.18,0],'XLH-650':[.15,0],'XLH-560':[.14,0],'XLH-400':[.14,0],'XLH-200':[.121,0],'XLH-850':[.165,0],'XLH-900':[.16,0]})[p.model]||[0,0];
   const im=sharp(file),{width,height}=await im.metadata();
   const h=Math.floor(height*(1-top-bottom));
   // White page matte. Only key near-black background connected to the outside edge.
   const {data,info}=await im.extract({left:0,top:Math.ceil(height*top),width,height:h}).resize(320,250,{fit:'inside'}).flatten({background:'#fff'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
   const w=info.width,n=w*info.height,queue=[];
   function keyPixel(i){if(i<0||i>=n)return;const j=i*3;if(Math.max(data[j],data[j+1],data[j+2])<=24){data.fill(255,j,j+3);queue.push(i)}}
   for(let i=0;i<n;i++)if(i<w||i>=n-w||i%w===0||i%w===w-1)keyPixel(i);
   for(const i of queue){keyPixel(i-w);keyPixel(i+w);if(i%w)keyPixel(i-1);if(i%w!==w-1)keyPixel(i+1)}
   const buffer=await sharp(data,{raw:info}).resize(340,265,{fit:'contain',background:'#fff'}).jpeg({quality:92}).toBuffer();
   cache.set(id,{buffer,ref});
   }
  }
  pictures.set(p,cache.get(id));
 }
 return {logo,pictures};
}
