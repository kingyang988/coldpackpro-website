const {PDFDocument,StandardFonts,rgb,PDFName,PDFString}=require('pdf-lib');
const fs=require('fs'),path=require('path');
const products=require('./catalog-products');
const base='https://www.coldpackpro.com';
async function generateFullCatalogPdf(){
 const doc=await PDFDocument.create();
 doc.setTitle('ColdPackPro | Cold chain packaging selection guide');
 doc.setAuthor('ColdPackPro');
 const regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
 const navy=rgb(.035,.14,.25),blue=rgb(.02,.33,.65),teal=rgb(0,.76,.76),ink=rgb(.15,.26,.36),pale=rgb(.935,.965,.985),white=rgb(1,1,1);
 let page;
 const rect=(x,y,width,height,color)=>page.drawRectangle({x,y:595-y-height,width,height,color});
 function text(value,x,y,size=10,color=ink,font=regular,width=766,limit=1){
  const words=value.replace(/−/g,'-').replace(/～/g,'–').split(/\s+/);
  let lines=[''];
  for(const word of words){
   let line=(lines.at(-1)+' '+word).trim();
   if(font.widthOfTextAtSize(line,size)>width)lines.push(word);
   else lines[lines.length-1]=line;
  }
  if(lines.length>limit||lines.some(l=>font.widthOfTextAtSize(l,size)>width))throw Error('Layout: '+value);
  lines.forEach((l,i)=>page.drawText(l,{x,y:595-y-i*size*1.22,size,color,font}));
 }
 function link(x,y,w,h,url){
  const a=doc.context.register(doc.context.obj({Type:'Annot',Subtype:'Link',Rect:[x,595-y-h,x+w,595-y],Border:[0,0,0],A:{S:'URI',URI:PDFString.of(url)}}));
  page.node.addAnnot(a);
 }
 function header(title,tag){
  page=doc.addPage([842,595]);rect(0,0,842,87,navy);rect(0,87,842,3,teal);
  brand(36,10,138);text(tag,570,29,10,teal,bold);
  text(title,36,68,26,white,bold);
  if(doc.getPageCount()>2)jump(560,5,265,42,2);
  if(doc.getPageCount()===32)return;
  if(titles.slice(1,6).includes(title)){
  text('Customization & contact  /  p. 32  >',570,64,11,white,bold);
  jump(566,48,224,29,32);
  }
  text(String(doc.getPageCount()).padStart(2,'0'),783,575,11,blue,bold);
 }
 const groups=[...new Set(products.map(p=>p.series))].map(key=>products.filter(p=>p.series===key));
 groups.push(groups[0].filter(p=>p.model==="HWBD-10")); groups[0]=groups[0].filter(p=>p.model!=="HWBD-10");
 const titles=["Insulated Cooler Boxes", "Reusable Rigid Ice Packs", "Gel Ice Packs", "Water-Activated Ice Sheets", "Water-Fillable Ice Packs", "Instant Cold Packs", "EPP Insulated Boxes", "Insulated Cooler Bags"];
 const notes=['39 reusable boxes and 1 meal tray. Confirm usable space with coolant in place. Test the packed box on your route.','PE shell with PCM. Filled weight includes shell and coolant and may vary. Confirm available grades for each model.','Allow room for the conditioned pouch. Test the coldest contact point against the product limit.','Weights are approximate. Check fit after soaking. Confirm food-contact documentation for your intended use.','ZSD packs ship dry. Check the fill volume, closure and space for expansion. The photo shows selected sizes.','Single-use cooling without pre-freezing. Follow the label for activation and disposal.','Reusable expanded polypropylene boxes. Check lid clearance, coolant space and return freight.'];
 notes.push("The photo shows an example load. Check your quote for included coolant packs and accessories.");
 const art=await require('./catalog-art')(products),logo=await doc.embedPng(art.logo),embedded=new Map();
 function brand(x,y,w){page.drawImage(logo,{x,y:595-y-w*logo.height/logo.width,width:w,height:w*logo.height/logo.width});link(x,y,w,w*logo.height/logo.width,base)}
 function contact(y,color){
 text('Mr. Yang    /    WhatsApp    +86 139 2510 9703',250,y,10,color,bold);
 link(245,y-14,233,20,'https://wa.me/8613925109703');
 text('info@coldpackpro.com',520,y,10,color);link(518,y-14,120,20,'mailto:info@coldpackpro.com');
 }
 const sharp=require('sharp');
 const root=[path.join(__dirname,'../images'),path.join(__dirname,'../../../site/images')].find(d=>fs.existsSync(path.join(d,'5.custom-cold-chain-rigid-series-family.webp')));
 const files=['5.custom-cold-chain-insulated-cooler-box-coldpackpro.webp','5.custom-cold-chain-rigid-series-family.webp','6.gel-ice-pack-supplier-cold-chain-shipping.webp','7.self-absorbing-ice-pack-sheet-manufacturer.webp','catalog-uploads/img-waterinject-group1.webp','SLD-160.jpg','EPP-Cooler-Box.jpg','catalog-uploads/img-25b.webp','4.custom-cold-chain-assembling-oem-manufacturer.webp'];
 const pictures=[];
 for(const [i,file] of files.entries()){
  const buffer=await sharp(path.join(root,file)).resize({width:i===1?1184:850,withoutEnlargement:true}).flatten({background:'#fff'}).jpeg({quality:90}).toBuffer();
  pictures.push(await doc.embedJpg(buffer));
 }
 function photo(i,x,y,width,height){
  const im=pictures[i],scale=Math.min(width/im.width,height/im.height),w=im.width*scale,h=im.height*scale;
  page.drawImage(im,{x:x+(width-w)/2,y:595-y-(height+h)/2,width:w,height:h});
 }
 const jumps=[];
 function jump(x,y,w,h,num){jumps.push({from:page,x,y,w,h,num})}
 page=doc.addPage([842,595]);rect(0,0,842,595,navy);
 brand(36,21,210);text('info@coldpackpro.com',396,559,12,white);link(393,543,151,23,'mailto:info@coldpackpro.com');text('PRODUCT CATALOG     /     BUYER GUIDE',574,49,11,teal,bold);
 rect(36,91,770,1,rgb(.17,.32,.44));
 rect(36,145,43,4,teal);text('Cold chain',35,213,46,white,bold);text('packaging',35,265,46,white,bold);
 text('Reusable ice packs, flexible coolants and insulated containers for chilled and frozen shipments.',37,313,15,pale,regular,280,4);
 photo(1,350,130,492,360);rect(350,489,492,4,teal);
 rect(36,432,223,45,teal);text('Explore all 8 categories    >',53,460,14,navy,bold);jump(36,432,223,45,2);
 text('Guangzhou Qtop Cold Chain Sciences Co., Ltd.',36,559,11,pale);
 text('www.coldpackpro.com',650,559,13,white,bold);link(646,540,165,28,base);
 header('Find a product','INDEX     /     '+products.length+' LISTINGS');
 text('Select a photo to open the specifications. Photos illustrate each series. Confirm the exact model and color before ordering.',36,113,10.5);
 const cutsFor=(g,i)=>{
  if(i===1)return [0,6,12,18,23,28,33,37];
  const count=Math.ceil(g.length/6);
  return Array.from({length:count+1},(_,j)=>Math.ceil(j*g.length/count));
 };
 const starts=[];let start=4;
 const order=require('./catalog-order').map(name=>titles.indexOf(name));
 order.forEach((i,rank)=>{
  const g=groups[i];
  starts[i]=start;
  const x=36+(rank%4)*195,y=132+Math.floor(rank/4)*198;
  rect(x,y,185,185,pale);photo(i,x,y,185,135);
  rect(x,y+135,185,50,i===1?blue:navy);
  text(titles[i],x+9,y+154,11.6,white,bold,170);
  text(g.length+(g.length===1?' listing':' listings'),x+9,y+173,10,pale);
  text('p. '+start,x+145,y+173,10,white,bold);
  jump(x,y,185,185,start);start+=(cutsFor(g,i).length-1);
 });
 text('How to select a coolant and plan a shipment test    /    p. 3   >',36,542,11,blue,bold);jump(36,522,370,27,3);
 header('Plan your shipment','BUYER GUIDE     /     BACK TO INDEX');
 photo(8,36,114,314,183);
 text('Before you request a quote',36,330,17,navy,bold);
 ['Product limits and transit time','Package dimensions and available space','Order quantity, branding and destination','Sample needs and target delivery date'].forEach((t,k)=>{
   rect(36,354+k*32,4,13,teal);text(t,51,365+k*32,12,ink);
 });
 const sections=[
 ['Specify the shipment','Send the permitted product temperature range, longest transit time, ambient conditions, payload and available space. Compare existing PE shells and logo printing before requesting a new mold.'],
 ['Choose a PCM grade','Selected grades span -25 °C to +8 °C across the range. For a 2–8 °C product target, we usually evaluate nominal 0 °C PCM first. Check for local freezing. Confirm options by model.'],
 ['Test the complete packout','Log payload temperatures with the actual insulation, load, coolant placement and conditioning. A phase change point alone cannot establish delivery temperature or hold time.'],
 ['Review the evidence','Request the safety data sheet (SDS) for the selected coolant. Check DSC availability and current transport documents for the formulation and route.'],
 ['XLH test scope','RoHS restricted substance testing and REACH SVHC screening covered one equal-mass composite of blue plastic, white plastic and transparent liquid coolant from an XLH sample. Results apply only to that composite.']];
 sections.forEach(([t,v],i)=>{const y=124+83*i;text(t,385,y,14,blue,bold);text(v,385,y+18,10.5,ink,regular,418,5)});
 rect(36,490,314,43,navy);text('Custom ice packs   /   View tooling guide  >',50,516,12,white,bold);link(36,490,314,43,base+'/blog/custom-ice-pack-manufacturing');
 for(const i of order){
  const g=groups[i];
  const n=(cutsFor(g,i).length-1),size=Math.ceil(g.length/n);
  for(let j=0;j<n;j++){
   const cuts=cutsFor(g,i);
   const rows=g.slice(cuts[j],cuts[j+1]);
   header(titles[i],'SERIES  0'+(order.indexOf(i)+1)+'      /      '+(j+1)+' OF '+n+'     /     BACK TO INDEX');
   text(notes[i],36,112,10.5);
   const left=[42,119,255,337,466,578,669,806];
   const labels=i===1?['Photo','Model','Capacity','Outer dimensions','Approx. filled wt.','Color','Type']:['Photo','Model','Size / capacity','Outer dimensions','Inside / format','Weight','Material'];
   rect(36,128,770,26,blue);
   labels.forEach((v,c)=>text(v,left[c],145,9,white,bold));
   let shared=false;
   for(const [k,p] of rows.entries()){
    const y=154+k*61;
    rect(36,y,770,61,k%2?white:pale);
    const {buffer,ref}=art.pictures.get(p);
    shared ||= ref;
    if(!embedded.has(buffer))embedded.set(buffer,await doc.embedJpg(buffer));
    rect(41.5,y+3.5,69,54,rgb(.78,.84,.89));
    page.drawImage(embedded.get(buffer),{x:42,y:595-y-57,width:68,height:53});
    const values=i===1?[p.model,p.capacity,p.extDim,p.weight.replace('Approx. ',''),p.intDim,p.temp]:[p.model,p.capacity,p.extDim,p.intDim,p.weight,p.material];
    values.forEach((v,c)=>{
      const width=left[c+2]-left[c+1]-8,font=c?regular:bold;
      let size=c?9.2:10;
      const parts=v.split(/\s+/);
      while(parts.some(word=>font.widthOfTextAtSize(word,size)>width))size-=.2;
      let lines=1,line='';
      for(const word of parts){
       const next=(line+' '+word).trim();
       if(font.widthOfTextAtSize(next,size)>width){lines++;line=word}else line=next;
      }
      const note=!c&&(ref?'Category photo':p.customColor?'Pink shown is custom':'');
      const baseline=y+34-(lines-1)*size*.61-(note?6:0);
      text(v,left[c+1],baseline,size,c?ink:blue,font,width,4);
      if(note)text(note,left[c+1],baseline+(lines-1)*size*1.22+12,8,ink);
    });
    link(36,y,215,61,base+'/catalog#'+p.id);
   }
   if(rows.length===1){
    photo(i,36,254,300,242);
    text('Before you order',371,321,18,navy,bold);
    text(i===5?'Confirm the label and packaging with a sample. Ask for the matching SDS and check current carrier requirements for your destination.':'Check that the bag closes with your goods and coolant packs inside. Test product temperature over the expected delivery time and ambient conditions.',371,350,12,ink,regular,375,4);
    text('Request a quote   >',371,430,12,blue,bold);link(371,410,150,25,base+'/request-quote');
   }
   text(shared?'Category photos illustrate the product family only. Request a model-specific photo before ordering.':'Photos are for reference. Confirm color and fit with a sample.',36,535,9,ink);
   text(i===1?'Factory filling and ultrasonic welding help prevent leaks.':'Confirm specifications and availability before ordering.',36,547,9,ink);
  }
 }
 if(doc.getPageCount()!==31)throw Error('Check page references');
 header('Custom ice packs & cold packs','BUYER GUIDE   /   BACK TO INDEX');
 photo(1,36,108,112,92);photo(2,428,108,112,92);
 text('Rigid ice packs',160,122,16,navy,bold);
 text('Check existing PE shells first. A printed logo may be all you need. For a new shape, approve the drawing before mold making.',160,143,11,ink,regular,237,5);
 text('Flexible packs & sheets',552,122,16,navy,bold);
 text('For gel ice packs, water-fillable packs, water-activated ice sheets and instant cold packs, confirm size, capacity or sheet layout, and artwork.',552,143,11,ink,regular,250,5);
 rect(36,210,376,45,pale);rect(428,210,378,45,pale);
 text('Existing models or custom molds',46,228,11.5,blue,bold);
 text('Compare 37 models  >',46,245,10,navy,bold);jump(44,232,120,21,starts[1]);
 text('Rigid tooling guide  >',222,245,10,navy,bold);link(218,232,135,21,base+'/blog/custom-ice-pack-manufacturing');
 text('Custom sizes and branded printing',438,228,11.5,blue,bold);
 text('We confirm timing for other formats with your quote.',438,245,10,ink);
 text('Custom rigid ice pack & gel pack timeline',36,285,18,navy,bold);
 text('TYPICAL LEAD TIMES',686,284,10,blue,bold);
 const positions=[36,159,286,452,565,687,815];
 rect(53,315,651,2,teal);
 const steps=[
 ['Feasibility review','1–3 days','We check your requirements and provide a quote.'],
 ['Design approval','3–5 days','After your deposit, we prepare drawings or artwork for your approval.'],
 ['Tooling & print setup','Rigid mold: 25–30 days','We use the approved design to make the mold or printing plates.'],
 ['Sampling','5–7 days','We make samples for you to check before production.'],
 ['Mass production','10–15 days','We start production after sample approval and balance payment.'],
 ['Final checks','1–3 days','We inspect, pack and dispatch your order, then share tracking updates.']];
 steps.forEach(([title,time,body],i)=>{
  const x=positions[i],w=positions[i+1]-x-9;
  page.drawCircle({x:x+17,y:279,size:14,color:blue});
  text('0'+(i+1),x+11,320,10,white,bold);
  text(title,x,349,12,navy,bold,w);
  text(time,x,366,10.8,blue,bold,w);
  if(i===2)text('Gel pack plates: 10–15 days',x,381,10.8,rgb(0,.4,.38),bold,w);
  text(body,x,i===2?398:384,10,ink,regular,w,5);
 });
 rect(36,444,770,50,pale);
 text('These are estimates for standard custom orders. For special requirements or rush orders, contact us directly to confirm timing.',46,463,10.5,navy,bold,750);
 text('Allow 7–10 extra days for international sample delivery. Customer approvals and bulk shipping take additional time.',46,481,10.5,ink);
 rect(0,505,842,90,navy);rect(0,505,842,3,teal);
 text('Discuss your custom pack',36,540,18,white,bold);
 text('Request a quote  >',649,540,13,teal,bold);link(645,518,145,30,base+'/request-quote');
 text('www.coldpackpro.com',36,570,11,white,bold);link(36,552,146,24,base);
 contact(570,white);text('32',783,570,11,white,bold);
 for(const {from,x,y,w,h,num} of jumps){
  from.node.addAnnot(doc.context.register(doc.context.obj({Type:'Annot',Subtype:'Link',Rect:[x,595-y-h,x+w,595-y],Border:[0,0,0],Dest:[doc.getPage(num-1).ref,PDFName.of('XYZ'),0,595,0]})));
 }
 const bytes=await doc.save();
 for(const file of ['ColdPackPro-Full-Product-Catalog.pdf','ColdPackPro-Catalog.pdf'])fs.writeFileSync(path.join(__dirname,'../assets',file),bytes);
}
if(require.main===module)generateFullCatalogPdf().catch(e=>{console.error(e);process.exitCode=1});
module.exports=generateFullCatalogPdf;
