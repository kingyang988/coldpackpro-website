// Keep the download files in sync with the visible Digital Catalog.
const source = require('fs').readFileSync(require('path').join(__dirname,'../js/cooler-catalog.js'),'utf8');
const entries = JSON.parse(source.split('/* XLH_DATA */')[1].split('/* END_XLH */')[0]);
if (entries.length !== 37 || new Set(entries.map(m=>m.modelNo)).size !== entries.length) throw Error('Check XLH inventory');
const rigid = entries.map(m => {
  if (!/^\d+ mL$/.test(m.capacity) || !/^\d+ g$/.test(m.tare) || m.shell !== 'PE') throw Error(m.modelNo);
  return {
    series:'Series 02: PCM Rigid Ice Bricks', model:m.modelNo, slotId:m.slotId,customColor:m.customColor,
    id:'product-model-'+m.modelNo.toLowerCase().replace(/[^a-z0-9]/g,'-'),
    capacity:m.capacity,extDim:m.extDim,intDim:m.color,weight:'Approx. '+m.tare,
    hold:'Confirm PCM grade',temp:m.categoryType==='custom'?'Custom':'Standard',
    material:m.shell+' shell + PCM', app:m.app
  };
});
const coolerRows=JSON.parse(source.split('/* COOLER_DATA */')[1].split('/* END_COOLER */')[0]);
if(coolerRows.length!==41 || new Set(coolerRows.map(p=>p.id)).size!==41) throw Error('Check cooler inventory');
const products = [
    ...coolerRows,
    ...rigid,
    // --- Series 03: Gel Ice Packs ---
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-150 PE Chilled Gel Pack',
      id: 'product-model-xld-150',
      capacity: '150 Grams',
      extDim: '200 × 80 mm',
      intDim: 'Thickness: 12 mm',
      weight: '150 g',
      hold: null,
      temp: null,
      material: 'PE Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-250C 0°C Chilled Fresh Gel Pack',
      id: 'product-model-xld-250c',
      capacity: '250 Grams',
      extDim: '170 × 105 mm',
      intDim: 'Thickness: 18 mm',
      weight: '250 g',
      hold: null,
      temp: null,
      material: 'Nylon / PE Composite Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-500C 0°C Chilled Heavy Gel Pack',
      id: 'product-model-xld-500c',
      capacity: '500 Grams',
      extDim: '215 × 135 mm',
      intDim: 'Thickness: 24 mm',
      weight: '500 g',
      hold: null,
      temp: null,
      material: 'Nylon / PE Composite Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-250D10Y -10°C Subzero Frozen Ice Pack',
      id: 'product-model-xld-250d10y',
      capacity: '250 Grams',
      extDim: '170 × 105 mm',
      intDim: 'Thickness: 18 mm',
      weight: '250 g',
      hold: null,
      temp: null,
      material: 'Nylon / PE Composite Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-500D10Y -10°C Subzero Frozen Heavy Pack',
      id: 'product-model-xld-500d10y',
      capacity: '500 Grams',
      extDim: '215 × 135 mm',
      intDim: 'Thickness: 24 mm',
      weight: '500 g',
      hold: null,
      temp: null,
      material: 'Nylon / PE Composite Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-250D25Y -25°C Deep Frozen Ice Pack',
      id: 'product-model-xld-250d25y',
      capacity: '250 Grams',
      extDim: '170 × 105 mm',
      intDim: 'Thickness: 18 mm',
      weight: '250 g',
      hold: null,
      temp: null,
      material: 'Nylon / PE Composite Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-500D25Y -25°C Deep Frozen Heavy Pack',
      id: 'product-model-xld-500d25y',
      capacity: '500 Grams',
      extDim: '215 × 135 mm',
      intDim: 'Thickness: 24 mm',
      weight: '500 g',
      hold: null,
      temp: null,
      material: 'Nylon / PE Composite Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'NWIP-250 Anti-Condensation Non-Woven Pouch',
      id: 'product-model-nwip-250',
      capacity: '250 Grams',
      extDim: '200 × 120 mm',
      intDim: 'Thickness: 18 mm',
      weight: '250 g',
      hold: null,
      temp: null,
      material: 'Non-Woven Outer Layer + PE Barrier Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-300 Medium Commercial Fresh Pouch',
      id: 'product-model-xld-300',
      capacity: '300 Grams',
      extDim: '130 × 190 mm',
      intDim: 'Thickness: 20 mm',
      weight: '300 g',
      hold: null,
      temp: null,
      material: 'High-Barrier PA/PE Co-extrusion Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-400 Pharma Diagnostic Chilled Pouch',
      id: 'product-model-xld-400',
      capacity: '400 Grams',
      extDim: '150 × 205 mm',
      intDim: 'Thickness: 22 mm',
      weight: '400 g',
      hold: null,
      temp: null,
      material: 'High-Barrier PA/PE Co-extrusion Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-500 Meat & Seafood Bulk Chilled Pouch',
      id: 'product-model-xld-500',
      capacity: '500 Grams',
      extDim: '220 × 170 mm',
      intDim: 'Thickness: 25 mm',
      weight: '500 g',
      hold: null,
      temp: null,
      material: 'Heavy PA/PE Co-extrusion Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'XLD-1000 Master Carton Thermal Buffer Pouch',
      id: 'product-model-xld-1000',
      capacity: '1000 Grams',
      extDim: '200 × 300 mm',
      intDim: 'Thickness: 28 mm',
      weight: '1000 g',
      hold: null,
      temp: null,
      material: 'Reinforced Co-extruded Film',
      app: null
    },
    {
      series: 'Series 03: Gel Ice Packs',
      subseries: 'Flexible Multi-Layer Cooling Pouches',
      model: 'ZHB-1300 Heavy Composite Thermal Anchor Pack',
      id: 'product-model-zhb-1300',
      capacity: '1240 Grams',
      extDim: '385 × 200 × 28 mm',
      intDim: 'Thickness: 28 mm',
      weight: '1240 g',
      hold: null,
      temp: null,
      material: 'Reinforced Heavy Composite Shell',
      app: null
    },

    // --- Series 04: Water-Activated Sheets (Self-Absorbing Ice Pack Series #1–24) ---
    // Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-35 Micro Pocket Cell',
      id: 'product-model-zxd-35',
      capacity: '1 Single Cell',
      extDim: '72 × 65 mm',
      intDim: 'Submerge 3–5 min in water',
      weight: 'Dry: ~4g / Hydrated: ~35g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-100 Express Narrow Strip',
      id: 'product-model-zxd-100',
      capacity: 'Narrow Strip',
      extDim: '145 × 65 mm',
      intDim: 'Submerge 3–5 min in water',
      weight: 'Dry: ~8g / Hydrated: ~100g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-180 Courier Fresh Sheet',
      id: 'product-model-zxd-180',
      capacity: 'Fresh Sheet',
      extDim: '130 × 95 mm',
      intDim: 'Submerge 3–5 min in water',
      weight: 'Dry: ~12g / Hydrated: ~180g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-250 Fresh Food Standard Sheet',
      id: 'product-model-zxd-250',
      capacity: 'Standard Sheet',
      extDim: '130 × 115 mm',
      intDim: 'Submerge 3–5 min in water',
      weight: 'Dry: ~16g / Hydrated: ~250g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-400 Commercial Produce Sheet',
      id: 'product-model-zxd-400',
      capacity: 'Medium Sheet',
      extDim: '160 × 130 mm',
      intDim: 'Submerge 3–5 min in water',
      weight: 'Dry: ~25g / Hydrated: ~400g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-420 (12 cells)',
      id: 'product-model-zxd-420--12-cells-',
      capacity: '12 Cells',
      extDim: '290 × 195 mm',
      intDim: '12-Cell Flexible Matrix Grid',
      weight: 'Dry: ~26g / Hydrated: ~420g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-850 (24 cells)',
      id: 'product-model-zxd-850--24-cells-',
      capacity: '24 Cells',
      extDim: '390 × 290 mm',
      intDim: '24-Cell Full Matrix Grid',
      weight: 'Dry: ~45g / Hydrated: ~850g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-1200 Type 1',
      id: 'product-model-zxd-1200--12-cells--1',
      capacity: '12 Cells',
      extDim: '390 × 290 mm',
      intDim: '12 Heavy-Cell Matrix Grid',
      weight: 'Dry: ~65g / Hydrated: ~1200g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 1: Self-Absorbing Ice Pack Pre-Cut Sheets & Strips (#1–9 · ZXD Series)',
      model: 'ZXD-1620 (9 cells)',
      id: 'product-model-zxd-1620--9-cells-',
      capacity: '9 Cells',
      extDim: '390 × 290 mm',
      intDim: '9 Jumbo-Cell Matrix Grid',
      weight: 'Dry: ~85g / Hydrated: ~1620g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },

    // Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)',
      model: 'ZXD-1600 (9 cells)',
      id: 'product-model-zxd-1600--9-cells-',
      capacity: '9 Cells',
      extDim: '389 × 270 mm',
      intDim: '9 Large-Cell Grid Format',
      weight: 'Dry: ~85g / Hydrated: ~1600g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)',
      model: 'ZXD-380 (6 cells)',
      id: 'product-model-zxd-380--6-cells-',
      capacity: '6 Cells',
      extDim: '195 × 285 mm',
      intDim: '6-Cell Grid Format',
      weight: 'Dry: ~22g / Hydrated: ~380g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)',
      model: 'ZXD-800 (24 cells)',
      id: 'product-model-zxd-800--24-cells-',
      capacity: '24 Cells',
      extDim: '380 × 280 mm',
      intDim: '24-Cell High-Flexibility Grid',
      weight: 'Dry: ~42g / Hydrated: ~800g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)',
      model: 'ZXD-300 (9 cells)',
      id: 'product-model-zxd-300--9-cells-',
      capacity: '9 Cells',
      extDim: '190 × 210 mm',
      intDim: '9-Cell Compact Grid Format',
      weight: 'Dry: ~18g / Hydrated: ~300g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)',
      model: 'ZXD-130 (4 cells)',
      id: 'product-model-zxd-130--4-cells-',
      capacity: '4 Cells',
      extDim: '130 × 130 mm',
      intDim: '4-Cell Square Format',
      weight: 'Dry: ~10g / Hydrated: ~130g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)',
      model: 'ZXD-200 (6 cells)',
      id: 'product-model-zxd-200--6-cells-',
      capacity: '6 Cells',
      extDim: '140 × 200 mm',
      intDim: '6-Cell Rectangular Format',
      weight: 'Dry: ~14g / Hydrated: ~200g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 2: Self-Absorbing Multi-Cell Formats (#10–16 · ZXD Series)',
      model: 'ZXD-270 (8 cells)',
      id: 'product-model-zxd-270--8-cells-',
      capacity: '8 Cells',
      extDim: '280 × 130 mm',
      intDim: '8-Cell Long Strip Perimeter Format',
      weight: 'Dry: ~16g / Hydrated: ~270g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },

    // Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)',
      model: 'SCX-100',
      id: 'product-model-scx-100',
      capacity: '1 Single Cell',
      extDim: '95 × 95 mm',
      intDim: 'Single-Cell Composite Pouch',
      weight: 'Dry: ~8g / Hydrated: ~100g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)',
      model: 'SCX-180',
      id: 'product-model-scx-180',
      capacity: 'Compact Cell',
      extDim: '95 × 120 mm',
      intDim: 'Compact Diagnostic Pouch Format',
      weight: 'Dry: ~12g / Hydrated: ~180g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)',
      model: 'SCX-250',
      id: 'product-model-scx-250',
      capacity: 'Medium Cell',
      extDim: '95 × 150 mm',
      intDim: 'Fresh Food Pouch Format',
      weight: 'Dry: ~16g / Hydrated: ~250g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)',
      model: 'SCX-400',
      id: 'product-model-scx-400',
      capacity: 'Large Cell',
      extDim: '110 × 180 mm',
      intDim: 'Large Seafood Pouch Format',
      weight: 'Dry: ~25g / Hydrated: ~400g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)',
      model: 'SCX-300 (3 cells)',
      id: 'product-model-scx-300--3-cells-',
      capacity: '3 Cells',
      extDim: '95 × 285 mm',
      intDim: '3-Cell Linear Strip Layout',
      weight: 'Dry: ~18g / Hydrated: ~300g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)',
      model: 'SCX-600 (6 cells)',
      id: 'product-model-scx-600--6-cells-',
      capacity: '6 Cells',
      extDim: '190 × 285 mm',
      intDim: '6-Cell Matrix Blanket Layout',
      weight: 'Dry: ~36g / Hydrated: ~600g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },
    {
      series: 'Series 04: Water-Activated Sheets',
      subseries: 'Group 3: Self-Absorbing Composite Thermal Formats (#17–23 · SCX Series)',
      model: 'SCX-900 (9 cells)',
      id: 'product-model-scx-900--9-cells-',
      capacity: '9 Cells',
      extDim: '285 × 285 mm',
      intDim: '9-Cell Square Blanket Layout',
      weight: 'Dry: ~54g / Hydrated: ~900g',
      hold: null,
      temp: null,
      material: 'Nylon/PE Composite Film & Non-Woven Fabric',
      app: null
    },

    // --- Series 05: Water-Injection Ice Packs (#1–5 · ZSD Series) ---
    ...JSON.parse(source.split('/* ZSD_DATA */')[1].split('/* END_ZSD */')[0]).map(m=>({
      series:'Series 05: Water-Injection Ice Packs',subseries:'Water-Fillable Ice Packs (ZSD Series)',
      model:m.modelNo,id:'product-model-'+m.modelNo.toLowerCase(),capacity:m.capacity,
      extDim:m.extDim,intDim:'One-way inlet',weight:m.tare,hold:null,temp:null,material:m.shell,app:null
    })),
    ...JSON.parse(source.split('/* SLD_DATA */')[1].split('/* END_SLD */')[0]).map(m=>({
      series:'Series 06: Instant Cold Packs',subseries:m.name,model:m.modelNo,id:m.id,
      capacity:'Single pack',extDim:m.extDim,intDim:m.format,weight:m.tare,hold:null,temp:null,material:m.shell,app:null
    })),

    ...JSON.parse(source.split('/* EPP_DATA */')[1].split('/* END_EPP */')[0]).map(m=>({
      series:'Series 06: EPP High-Density Foam Boxes', subseries:m.config,model:m.name,id:'product-model-'+m.slotId.slice(4),slotId:m.slotId,
      capacity:m.capacity,extDim:m.extDim,intDim:m.intDim,weight:m.tare,material:m.material,
      hold:'Test packout',temp:m.config,app:m.app
    }))
  ];
const guide = {
  'Commercial Cooler Boxes':['Insulated box','Check internal clearance with coolant and payload in place.'],
  'Gel Ice Packs':['Gel pack','Check pouch fit and separation from freeze-sensitive products.'],
  'Water-Activated Sheets':['Absorbent sheet','Allow for expansion after hydration.'],
  'Water-Injection Ice Packs':['Water-fillable','Check closure and allow for expansion before freezing.'],
  'Instant Cold Packs':['Single use','Confirm activation instructions before use.'],
  'EPP High-Density Foam Boxes':['EPP box','Compare wall thickness, inside dimensions and return logistics.']
};
for (const p of products) {
  if (p.hold) continue;
  const [format, note] = guide[p.series.split(': ')[1]];
  p.temp=format;
  p.hold=format==='Single use'?'Check instructions':'Test packout';
  p.app=p.series.includes('Commercial Cooler') ? p.subseries.replace(/^1[.]\d+ /,'')+'. '+note : note;
}
module.exports=products;
