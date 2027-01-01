/**
 * ColdPackPro - Cooler Box Product Catalog Engine
 * Comprehensive B2B Product Line based on Official Catalog Specification
 * Features:
 * - 8 Cold-Chain Application Series & 33+ Models
 * - Interactive Series Filtering, Live Search & Spec Modals
 * - Image Upload & Dropzone Management with Local Persistence
 * - Application Matrix & Packaging Validation Guidelines
 */

const coolerProducts = /* COOLER_DATA */[
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-6L",
    "id": "product-model-hp-6l",
    "capacity": "6 Liters",
    "extDim": "320 × 230 × 240 mm",
    "intDim": "260 × 170 × 160 mm",
    "weight": "1.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU Rigid Foam + PP Shell",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07a"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-12L",
    "id": "product-model-hp-12l",
    "capacity": "12 Liters",
    "extDim": "390 × 280 × 290 mm",
    "intDim": "320 × 210 × 210 mm",
    "weight": "2.6 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU Foam + Heavy-Duty HDPE Shell",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07b"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-17L",
    "id": "product-model-hp-17l",
    "capacity": "17 Liters",
    "extDim": "440 × 310 × 320 mm",
    "intDim": "360 × 240 × 240 mm",
    "weight": "3.2 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Closed-Cell PU Core + Seal",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07c"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-20L",
    "id": "product-model-hp-20l",
    "capacity": "20 Liters",
    "extDim": "470 × 330 × 340 mm",
    "intDim": "390 × 260 × 260 mm",
    "weight": "3.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU Foam + LLDPE / PP",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07d"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-33L",
    "id": "product-model-hp-33l",
    "capacity": "33 Liters",
    "extDim": "540 × 370 × 370 mm",
    "intDim": "460 × 300 × 290 mm",
    "weight": "5.1 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "High-Density PU + Stainless Latches",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07e"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-35L",
    "id": "product-model-hp-35l",
    "capacity": "35 Liters",
    "extDim": "560 × 380 × 385 mm",
    "intDim": "475 × 310 × 300 mm",
    "weight": "5.5 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU Core + Sensor port",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07f"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-50L",
    "id": "product-model-hp-50l",
    "capacity": "50 Liters",
    "extDim": "640 × 420 × 420 mm",
    "intDim": "540 × 340 × 330 mm",
    "weight": "7.2 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Thick PU Core + Dual Silicone Gaskets",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07g"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.1 Medical & Vaccine Cold Chain",
    "model": "HP-65L",
    "id": "product-model-hp-65l",
    "capacity": "65 Liters",
    "extDim": "710 × 450 × 440 mm",
    "intDim": "600 × 370 × 350 mm",
    "weight": "9.0 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Molded PU Shell + Stack Guides",
    "app": "Medical & Vaccine Cold Chain. Check internal clearance with coolant and payload in place.",
    "slotId": "img-07h"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.2 Commercial Fresh Delivery",
    "model": "HP-8L",
    "id": "product-model-hp-8l",
    "capacity": "8 Liters",
    "extDim": "340 × 240 × 260 mm",
    "intDim": "280 × 180 × 180 mm",
    "weight": "1.9 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Lightweight PP / PU Composite",
    "app": "Commercial Fresh Delivery. Check internal clearance with coolant and payload in place.",
    "slotId": "img-14a"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.2 Commercial Fresh Delivery",
    "model": "HP-14L",
    "id": "product-model-hp-14l",
    "capacity": "14 Liters",
    "extDim": "410 × 290 × 300 mm",
    "intDim": "340 × 220 × 220 mm",
    "weight": "2.7 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "High-Impact Polypropylene + PU",
    "app": "Commercial Fresh Delivery. Check internal clearance with coolant and payload in place.",
    "slotId": "img-14b"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.2 Commercial Fresh Delivery",
    "model": "HP-28L",
    "id": "product-model-hp-28l",
    "capacity": "28 Liters",
    "extDim": "500 × 350 × 360 mm",
    "intDim": "420 × 280 × 270 mm",
    "weight": "4.2 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU Rigid Core + Ergonomic Handles",
    "app": "Commercial Fresh Delivery. Check internal clearance with coolant and payload in place.",
    "slotId": "img-14c"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.2 Commercial Fresh Delivery",
    "model": "HP-66L",
    "id": "product-model-hp-66l",
    "capacity": "66 Liters",
    "extDim": "690 × 440 × 430 mm",
    "intDim": "580 × 360 × 340 mm",
    "weight": "8.5 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Heavy-Duty Polyethylene + PU",
    "app": "Commercial Fresh Delivery. Check internal clearance with coolant and payload in place.",
    "slotId": "img-14d"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.2 Commercial Fresh Delivery",
    "model": "HP-80L",
    "id": "product-model-hp-80l",
    "capacity": "80 Liters",
    "extDim": "760 × 470 × 460 mm",
    "intDim": "640 × 390 × 360 mm",
    "weight": "10.5 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Rigid PU Insulation + Steel Latches",
    "app": "Commercial Fresh Delivery. Check internal clearance with coolant and payload in place.",
    "slotId": "img-14e"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.2 Commercial Fresh Delivery",
    "model": "HP-88L",
    "id": "product-model-hp-88l",
    "capacity": "88 Liters",
    "extDim": "800 × 490 × 470 mm",
    "intDim": "680 × 400 × 370 mm",
    "weight": "11.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Double-Walled Shell + Cam Latches",
    "app": "Commercial Fresh Delivery. Check internal clearance with coolant and payload in place.",
    "slotId": "img-14f"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.2 Commercial Fresh Delivery",
    "model": "HP-100L",
    "id": "product-model-hp-100l",
    "capacity": "100 Liters",
    "extDim": "850 × 520 × 500 mm",
    "intDim": "720 × 430 × 390 mm",
    "weight": "13.2 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU Core + Skid Runners on Base",
    "app": "Commercial Fresh Delivery. Check internal clearance with coolant and payload in place.",
    "slotId": "img-14g"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.3 Marine Fishery & Heavy Containers",
    "model": "HP-300L",
    "id": "product-model-hp-300l",
    "capacity": "300 Liters",
    "extDim": "1050 × 720 × 740 mm",
    "intDim": "930 × 600 × 600 mm",
    "weight": "26 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Double-Walled LLDPE + PU Core",
    "app": "Marine Fishery & Heavy Containers. Check internal clearance with coolant and payload in place.",
    "slotId": "img-10a"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.3 Marine Fishery & Heavy Containers",
    "model": "HP-630L",
    "id": "product-model-hp-630l",
    "capacity": "630 Liters",
    "extDim": "1230 × 1030 × 850 mm",
    "intDim": "1110 × 910 × 690 mm",
    "weight": "45 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Rotomolded LLDPE + High-Density PU",
    "app": "Marine Fishery & Heavy Containers. Check internal clearance with coolant and payload in place.",
    "slotId": "img-10b"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.3 Marine Fishery & Heavy Containers",
    "model": "HP-660L",
    "id": "product-model-hp-660l",
    "capacity": "660 Liters",
    "extDim": "1250 × 1040 × 880 mm",
    "intDim": "1120 × 920 × 710 mm",
    "weight": "48 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Impact-Resistant LLDPE Shell",
    "app": "Marine Fishery & Heavy Containers. Check internal clearance with coolant and payload in place.",
    "slotId": "img-10c"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.3 Marine Fishery & Heavy Containers",
    "model": "HP-800L",
    "id": "product-model-hp-800l",
    "capacity": "800 Liters",
    "extDim": "1450 × 1050 × 920 mm",
    "intDim": "1310 × 920 × 740 mm",
    "weight": "58 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Heavy-Duty Marine Polyethylene",
    "app": "Marine Fishery & Heavy Containers. Check internal clearance with coolant and payload in place.",
    "slotId": "img-10d"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.3 Marine Fishery & Heavy Containers",
    "model": "HP-1000L",
    "id": "product-model-hp-1000l",
    "capacity": "1,000 Liters",
    "extDim": "1550 × 1150 × 1020 mm",
    "intDim": "1400 × 1000 × 820 mm",
    "weight": "72 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU core",
    "app": "Marine Fishery & Heavy Containers. Check internal clearance with coolant and payload in place.",
    "slotId": "img-10e"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.4 Interlocking Stackable Series",
    "model": "HP-65L (Stackable)",
    "id": "product-model-hp-65l--stackable-",
    "capacity": "65 Liters",
    "extDim": "710 × 455 × 445 mm",
    "intDim": "600 × 370 × 350 mm",
    "weight": "9.2 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Interlocking PU Molded Shell",
    "app": "Interlocking Stackable Series. Check internal clearance with coolant and payload in place.",
    "slotId": "img-17a"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.4 Interlocking Stackable Series",
    "model": "HP-110L (Stackable)",
    "id": "product-model-hp-110l--stackable-",
    "capacity": "110 Liters",
    "extDim": "880 × 540 × 520 mm",
    "intDim": "750 × 440 × 410 mm",
    "weight": "14.5 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Heavy-Duty Interlocking PU Body",
    "app": "Interlocking Stackable Series. Check internal clearance with coolant and payload in place.",
    "slotId": "img-17b"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.5 Hotel 304 Stainless Foodservice",
    "model": "HP-16L (SS)",
    "id": "product-model-hp-16l--stainless-",
    "capacity": "16 Liters",
    "extDim": "360 × 360 × 380 mm",
    "intDim": "280 dia × 280 mm",
    "weight": "4.1 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "304 Stainless Steel + PU",
    "app": "Hotel 304 Stainless Foodservice. Check internal clearance with coolant and payload in place.",
    "slotId": "img-20a"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.5 Hotel 304 Stainless Foodservice",
    "model": "HP-20L (SS)",
    "id": "product-model-hp-20l--stainless-",
    "capacity": "20 Liters",
    "extDim": "380 × 380 × 420 mm",
    "intDim": "300 dia × 310 mm",
    "weight": "4.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "304 Stainless Steel + PU",
    "app": "Hotel 304 Stainless Foodservice. Check internal clearance with coolant and payload in place.",
    "slotId": "img-20b"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.5 Hotel 304 Stainless Foodservice",
    "model": "HP-30L (SS)",
    "id": "product-model-hp-30l--stainless-",
    "capacity": "30 Liters",
    "extDim": "420 × 420 × 470 mm",
    "intDim": "340 dia × 360 mm",
    "weight": "6.2 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "304 Stainless Steel + PU",
    "app": "Hotel 304 Stainless Foodservice. Check internal clearance with coolant and payload in place.",
    "slotId": "img-20c"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.5 Hotel 304 Stainless Foodservice",
    "model": "HP-50L (SS)",
    "id": "product-model-hp-50l--stainless-",
    "capacity": "50 Liters",
    "extDim": "480 × 480 × 560 mm",
    "intDim": "390 dia × 440 mm",
    "weight": "9.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "304 Heavy Stainless Shell + Thick PU",
    "app": "Hotel 304 Stainless Foodservice. Check internal clearance with coolant and payload in place.",
    "slotId": "img-20e"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.5 Hotel 304 Stainless Foodservice",
    "model": "HP-90L",
    "id": "product-model-hp-90l",
    "capacity": "90 Liters",
    "extDim": "790 × 490 × 480 mm",
    "intDim": "670 × 400 × 370 mm",
    "weight": "12.5 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Molded Shell + Gasket",
    "app": "Hotel 304 Stainless Foodservice. Check internal clearance with coolant and payload in place.",
    "slotId": "img-20f"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.6 Outdoor Recreation & Catering",
    "model": "HP-9L",
    "id": "product-model-hp-9l",
    "capacity": "9 Liters",
    "extDim": "350 × 245 × 270 mm",
    "intDim": "290 × 190 × 190 mm",
    "weight": "2.1 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Rigid PE/PU Shell",
    "app": "Outdoor Recreation & Catering. Check internal clearance with coolant and payload in place.",
    "slotId": "img-23a"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.6 Outdoor Recreation & Catering",
    "model": "HP-22L",
    "id": "product-model-hp-22l",
    "capacity": "22 Liters",
    "extDim": "470 × 330 × 350 mm",
    "intDim": "395 × 260 × 260 mm",
    "weight": "3.9 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Impact-Resistant PU Shell",
    "app": "Outdoor Recreation & Catering. Check internal clearance with coolant and payload in place.",
    "slotId": "img-23b"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.6 Outdoor Recreation & Catering",
    "model": "HP-32L",
    "id": "product-model-hp-32l",
    "capacity": "32 Liters",
    "extDim": "540 × 375 × 380 mm",
    "intDim": "450 × 300 × 280 mm",
    "weight": "5.4 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Thick PU Core + Cam Latches",
    "app": "Outdoor Recreation & Catering. Check internal clearance with coolant and payload in place.",
    "slotId": "img-23c"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.6 Outdoor Recreation & Catering",
    "model": "HP-52L",
    "id": "product-model-hp-52l",
    "capacity": "52 Liters",
    "extDim": "650 × 430 × 430 mm",
    "intDim": "550 × 340 × 330 mm",
    "weight": "7.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Molded PU Shell + Drain Plug",
    "app": "Outdoor Recreation & Catering. Check internal clearance with coolant and payload in place.",
    "slotId": "img-23d"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "8.1 Insulated Cooler Bags",
    "model": "HWBD-10",
    "id": "product-model-hwbd-10",
    "capacity": "10 Liters",
    "extDim": "360 × 260 × 280 mm",
    "intDim": "300 × 200 × 210 mm",
    "weight": "1.45 kg empty",
    "hold": "Test packout",
    "temp": "Insulated bag",
    "material": "900D Oxford fabric with insulation",
    "app": "Check fit with the bag closed. Confirm coolant packs and accessories in the quote.",
    "slotId": "img-25b"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.7 Specialty Cold Chain Equipment",
    "model": "HP-320L",
    "id": "product-model-hp-320l",
    "capacity": "320 Liters",
    "extDim": "1150 × 780 × 900 mm",
    "intDim": "980 × 610 × 540 mm",
    "weight": "42 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "PU insulation",
    "app": "Confirm intended coolant and ventilation requirements before ordering.",
    "slotId": "img-28"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.7 Specialty Cold Chain Equipment",
    "model": "304 Stainless-Steel 5-Compartment Meal Tray",
    "id": "product-model-304-five-compartment-meal-tray",
    "capacity": "5 Compartments",
    "extDim": "280 × 220 × 45 mm",
    "intDim": "Depth 35 mm",
    "weight": "0.45 kg",
    "hold": "N/A",
    "temp": "Accessory",
    "material": "Electropolished 304 SS",
    "app": "Meal tray accessory. Confirm compatibility with your container.",
    "slotId": "img-29"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.8 Rotomolded Heavy-Duty Coolers",
    "model": "HP-22A",
    "id": "product-model-hp-22a",
    "capacity": "22 Liters",
    "extDim": "510 × 360 × 370 mm",
    "intDim": "395 × 255 × 260 mm",
    "weight": "6.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Rotomolded LLDPE + PU Foam",
    "app": "Rotomolded Heavy-Duty Coolers. Check internal clearance with coolant and payload in place."
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.8 Rotomolded Heavy-Duty Coolers",
    "model": "HP-31A",
    "id": "product-model-hp-31a",
    "capacity": "31 Liters",
    "extDim": "580 × 400 × 410 mm",
    "intDim": "450 × 280 × 290 mm",
    "weight": "8.5 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Rotomolded LLDPE + PU Foam",
    "app": "Rotomolded Heavy-Duty Coolers. Check internal clearance with coolant and payload in place."
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.8 Rotomolded Heavy-Duty Coolers",
    "model": "HP-52B",
    "id": "product-model-hp-52b",
    "capacity": "52 Liters",
    "extDim": "690 × 460 × 450 mm",
    "intDim": "540 × 340 × 330 mm",
    "weight": "12.2 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Rotomolded LLDPE + PU Foam",
    "app": "Rotomolded Heavy-Duty Coolers. Check internal clearance with coolant and payload in place."
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.8 Rotomolded Heavy-Duty Coolers",
    "model": "HP-70A",
    "id": "product-model-hp-70a",
    "capacity": "70 Liters",
    "extDim": "790 × 490 × 480 mm",
    "intDim": "640 × 360 × 350 mm",
    "weight": "15.0 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Rotomolded LLDPE + PU Foam",
    "app": "Rotomolded Heavy-Duty Coolers. Check internal clearance with coolant and payload in place."
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.9 Trolley & Outdoor Mobile Coolers",
    "model": "HP-28LG",
    "id": "product-model-hp-28lg",
    "capacity": "28 Liters nominal",
    "extDim": "440 × 315 × 410 mm",
    "intDim": "350 × 230 × 340 mm",
    "weight": "3.8 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Outer PE + Inner PP + PU Insulation",
    "app": "Confirm usable capacity and inside dimensions before ordering.",
    "slotId": "img-trolley-hp28lg"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.9 Trolley & Outdoor Mobile Coolers",
    "model": "HP-38LG",
    "id": "product-model-hp-38lg",
    "capacity": "38 Liters",
    "extDim": "480 × 300 × 460 mm",
    "intDim": "400 × 250 × 380 mm",
    "weight": "4.9 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Outer PE + Inner PP + PU Insulation",
    "app": "Trolley & Outdoor Mobile Coolers. Check internal clearance with coolant and payload in place.",
    "slotId": "img-trolley-hp38lg"
  },
  {
    "series": "Series 01: Commercial Cooler Boxes",
    "subseries": "1.9 Trolley & Outdoor Mobile Coolers",
    "model": "HP-65LG",
    "id": "product-model-hp-65lg",
    "capacity": "65 Liters nominal",
    "extDim": "490 × 450 × 510 mm",
    "intDim": "420 × 350 × 420 mm",
    "weight": "7.4 kg",
    "hold": "Test packout",
    "temp": "Insulated box",
    "material": "Outer PE + Inner PP + PU Insulation",
    "app": "Confirm usable capacity and inside dimensions before ordering.",
    "slotId": "img-trolley-hp65lg"
  }
]/* END_COOLER */;
const IDB_NAME = "ColdPackPro_CatalogDB";
const IDB_STORE = "catalog_photos";
const STORAGE_KEY = "coldpackpro_cooler_box_photos";
const memoryImages = {};
const serverCatalogImages = {};

// 1. Synchronous fast pre-load from localStorage if available
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    Object.assign(memoryImages, parsed);
  }
} catch (e) {}

// 2. High-capacity IndexedDB connection (zero 5MB limit, hundreds of MBs available)
function openCatalogIDB() {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

async function idbGet(key) {
  const db = await openCatalogIDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readonly");
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

async function idbSet(key, value) {
  const db = await openCatalogIDB();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, "readwrite");
    const store = tx.objectStore(IDB_STORE);
    store.put(value, key);
  } catch (e) {}
}

async function idbDelete(key) {
  const db = await openCatalogIDB();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, "readwrite");
    const store = tx.objectStore(IDB_STORE);
    store.delete(key);
  } catch (e) {}
}

async function idbGetAll() {
  const db = await openCatalogIDB();
  if (!db) return {};
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readonly");
      const store = tx.objectStore(IDB_STORE);
      const req = store.getAllKeys();
      req.onsuccess = () => {
        const keys = req.result || [];
        if (keys.length === 0) return resolve({});
        const res = {};
        let pending = keys.length;
        keys.forEach((k) => {
          const getReq = store.get(k);
          getReq.onsuccess = () => {
            if (getReq.result) res[k] = getReq.result;
            pending--;
            if (pending === 0) resolve(res);
          };
          getReq.onerror = () => {
            pending--;
            if (pending === 0) resolve(res);
          };
        });
      };
      req.onerror = () => resolve({});
    } catch (e) {
      resolve({});
    }
  });
}

async function idbClear() {
  const db = await openCatalogIDB();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).clear();
  } catch (e) {}
}

function getStoredImages() {
  const result = {};

  // 1. Base layer: Server-persisted catalog images from disk (/api/catalog-images)
  for (const [k, v] of Object.entries(serverCatalogImages)) {
    if (v && typeof v === "string") {
      result[k] = v;
    }
  }

  // 2. High-capacity IndexedDB & in-memory session images (includes freshly uploaded photos)
  for (const [k, v] of Object.entries(memoryImages)) {
    if (v && typeof v === "string") {
      result[k] = v;
    }
  }

  // 3. LocalStorage overlay (user current session instant cache)
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const stored = JSON.parse(raw);
      if (stored && typeof stored === "object") {
        for (const [k, v] of Object.entries(stored)) {
          if (v && typeof v === "string") {
            result[k] = v;
          }
        }
      }
    }
  } catch (e) {}

  return result;
}

function saveStoredImage(slotId, dataUrl) {
  if (!slotId || !dataUrl) return;

  // 1. Keep immediately in memory for instant visual feedback
  memoryImages[slotId] = dataUrl;

  // 2. Save directly into high-capacity IndexedDB (Massive quota: hundreds of MBs available)
  idbSet(slotId, dataUrl);

  // 3. Also try saving into localStorage for instant synchronous recovery
  try {
    let local = {};
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) local = JSON.parse(raw);
    local[slotId] = dataUrl;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(local));
  } catch (e) {
    // Expected when quota exceeds 5MB - server and IndexedDB guarantee permanent persistence
  }

  // 4. CRITICAL: Persist permanently to server filesystem (/images/catalog-uploads/)
  try {
    fetch('/api/catalog-images', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slotId: slotId, base64Data: dataUrl })
    })
    .then(r => r.json())
    .then(res => {
      if (res && res.success && res.url) {
        serverCatalogImages[slotId] = res.url;
        console.log('[Server Sync] Successfully saved to disk:', slotId, res.url);
      }
    })
    .catch(err => {
      console.warn('[Server Sync Error]', err);
    });
  } catch (e) {}

  updatePhotoCountBadge();
}

function removeStoredImage(slotId) {
  delete memoryImages[slotId];
  delete serverCatalogImages[slotId];
  idbDelete(slotId);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const current = JSON.parse(raw);
      delete current[slotId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    }
  } catch (e) {}

  // Delete from server disk
  try {
    fetch('/api/catalog-images/' + encodeURIComponent(slotId), { method: 'DELETE' })
      .catch(() => {});
  } catch (e) {}

  renderCoolerCatalog();
  renderAllExtendedCatalogSlots();
  updatePhotoCountBadge();
}

function clearAllUploadedImages() {
  const isZh = typeof getCatalogLang === "function" && getCatalogLang() === "zh";
  const promptMsg = isZh
    ? "Are you sure you want to reset all uploaded product images to default blueprint schematics?"
    : "Are you sure you want to reset all custom uploaded photos back to default industrial vector blueprints?";
  if (confirm(promptMsg)) {
    for (let k in memoryImages) delete memoryImages[k];
    for (let k in serverCatalogImages) delete serverCatalogImages[k];
    idbClear();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}

    // Reset server catalog images
    try {
      fetch('/api/catalog-images/reset', { method: 'POST' }).catch(() => {});
    } catch (e) {}

    renderCoolerCatalog();
    renderAllExtendedCatalogSlots();
    updatePhotoCountBadge();
  }
}

// Background sync & image restoration initialization
async function initCatalogImagePersistence() {
  // Step 1: Immediately restore from localStorage if available
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const localData = JSON.parse(raw);
      if (localData && typeof localData === "object") {
        for (const [k, v] of Object.entries(localData)) {
          if (v && typeof v === "string") {
            memoryImages[k] = v;
          }
        }
      }
    }
  } catch (e) {}

  // Step 2: Restore from IndexedDB (e.g. large images that exceeded 5MB localStorage)
  try {
    const idbData = await idbGetAll();
    if (idbData && typeof idbData === "object") {
      for (const [k, v] of Object.entries(idbData)) {
        if (v && typeof v === "string") {
          memoryImages[k] = v;
        }
      }
    }
  } catch (e) {}

  // Step 3: Load image mappings from the static JSON file
try {
  const res = await fetch('/catalog-images.json', { cache: 'no-store' });
  if (res.ok) {
    const data = await res.json();
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (typeof v === 'string') {
          serverCatalogImages[k] = v;
          if (!memoryImages[k]) {
            memoryImages[k] = v;
          }
        }
      }
    }
  }
} catch (err) {
  console.warn('Failed to load catalog image mappings:', err);
}

  // Step 4: Full re-render so all restored photos display instantly on screen
  renderCoolerCatalog();
  renderAllExtendedCatalogSlots();
  updatePhotoCountBadge();
}
window.initCatalogImagePersistence = initCatalogImagePersistence;

function updatePhotoCountBadge() {
  const countElem = document.getElementById("uploadedPhotoCount");
  if (!countElem) return;
  const data = getStoredImages();
  const count = Object.keys(data).length;
  countElem.textContent = `${count} Custom Photos Active`;
}

// Trigger native file upload dialog reliably
function triggerUpload(slotId) {
  let input = document.getElementById('fileInput_' + slotId);
  if (!input) {
    input = document.createElement('input');
    input.type = 'file';
    input.id = 'fileInput_' + slotId;
    input.accept = 'image/*';
    input.style.display = 'none';
    input.onchange = function() { handleImageFile(this, slotId); };
    document.body.appendChild(input);
  }
  input.value = '';
  input.click();
}
window.triggerUpload = triggerUpload;

// Map slot ID or category label to singular category display name (e.g. "Cooler Box", "EPP Insulated Box", etc.)
function getCategorySingularName(slotId, label = '') {
  const isZh = typeof getCatalogLang === 'function' && getCatalogLang() === 'zh';
  if (!slotId) return 'Cooler Box';
  const idLower = String(slotId).toLowerCase().trim();

  // 0. Trolley Mobile Refrigerated Series
  if (idLower.includes('trolley')) {
    return 'Trolley Cooler Box';
  }

  // 1. All standard cooler box catalog slots (img-01 through img-32, img-10b, img-11, etc.)
  // Strictly Cooler Box category regardless of whatever packing materials are mentioned in the label text
  if (/^img-\d+/i.test(idLower) || idLower.includes('cooler') || idLower.includes('rotomold') || idLower.includes('box')) {
    return 'Cooler Box';
  }

  // 2. Specific prefix matching on slotId
  if (idLower.startsWith('img-epp') || idLower.includes('epp')) {
    return 'EPP Insulated Box';
  }
  if (idLower.startsWith('img-pcm') || idLower.includes('pcm') || idLower.includes('rigid') || idLower.includes('brick')) {
    return 'Rigid Ice Pack';
  }
  if (idLower.startsWith('img-water') || idLower.includes('water-activated') || idLower.includes('cs24') || idLower.includes('cs12') || idLower.includes('cs4')) {
    return 'Water-Activated Cooling Sheet';
  }
  if (idLower.startsWith('img-instant') || idLower.includes('instant') || idLower.includes('sld')) {
    return 'Instant Cold Pack';
  }
  if (idLower.startsWith('img-selfabsorb') || idLower.includes('selfabsorb') || idLower.includes('zxd') || idLower.includes('scx')) {
    return 'Water-Activated Ice Sheet';
  }
  if (idLower.startsWith('img-waterinject') || idLower.includes('waterinject') || idLower.includes('zsd') || idLower.includes('wip')) {
    return 'Water-Fillable Ice Pack';
  }
  if (idLower.startsWith('img-gel') || idLower.includes('gel') || idLower.includes('xld') || idLower.includes('nwip') || idLower.includes('zhb')) {
    return 'Gel Ice Pack';
  }

  // 3. Fallback: inspect label only with precise category keywords (not general descriptive words)
  const labelLower = String(label).toLowerCase();
  if (labelLower.includes('epp foam') || labelLower.includes('epp-')) {
    return 'EPP Insulated Box';
  }
  if (labelLower.includes('rigid pcm') || labelLower.includes('pcm enthalpy') || labelLower.includes('pcm brick')) {
    return 'Rigid Ice Pack';
  }
  if (labelLower.includes('water-activated') || labelLower.includes('cooling sheet')) {
    return 'Water-Activated Cooling Sheet';
  }
  if (labelLower.includes('instant cold pack')) {
    return 'Instant Cold Pack';
  }
  if (labelLower.includes('gel ice pack') || labelLower.includes('sap multi-layer')) {
    return 'Gel Ice Pack';
  }

  // Default fallback for any remaining catalog item
  return 'Cooler Box';
}
window.getCategorySingularName = getCategorySingularName;

// Generate SVG vector silhouette placeholder for each slot with adaptive styling & height
function getVectorPlaceholder(slotId, label, isLarge = false) {
  const stored = getStoredImages()[slotId];
  // Increased height: Large master slot = 340px-420px; Medium spec/accessory/product slot = 270px-300px
  const heightClass = isLarge ? "h-80 sm:h-[420px] min-h-[320px]" : "h-64 sm:h-[290px] min-h-[250px]";
  const categoryTitle = getCategorySingularName(slotId, label);

  if (stored) {
    return `
      <div class="relative w-full ${heightClass} group overflow-hidden rounded-2xl bg-[#050A14] border border-cyan-500/40 shadow-inner flex items-center justify-center p-3 sm:p-4">
        <!-- Auto-scaled, horizontally & vertically centered, maximizing container cleanly -->
        <img src="${stored}" alt="${label}" class="max-w-full max-h-full w-auto h-auto object-contain mx-auto my-auto block transition-transform duration-300 group-hover:scale-[1.02]" onerror="this.onerror=null; console.warn('Image slot load fallback:', '${slotId}'); this.src='/assets/catalog-images/5.custom-cold-chain-rigid-series-family.jpg';" />
        
        <!-- Slot Badge Overlay (Singular Category Name) -->
        <div class="absolute top-3 left-3 z-10 text-[10px] font-sans font-bold text-cyan-300 tracking-wide px-2.5 py-0.5 rounded-md bg-slate-950/85 border border-cyan-500/40 backdrop-blur-sm shadow">
          ${categoryTitle}
        </div>

        <!-- Read-only catalog: replace/reset disabled on public page -->
      </div>
    `;
  }

  // Determine vector icon based on slotId
  const idLower = slotId.toLowerCase();
  let iconSvg = '';
  
  if (idLower.includes('epp')) {
    // EPP foam box crate icon
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect x="14" y="24" width="72" height="48" rx="6" fill="#0A1E2B" stroke="currentColor" stroke-width="2.5"/>
        <path d="M12 24 C12 18, 18 14, 26 14 H74 C82 14, 88 18, 88 24 Z" fill="#082838" stroke="currentColor" stroke-width="2.5"/>
        <line x1="12" y1="24" x2="88" y2="24" stroke="currentColor" stroke-width="3"/>
        <circle cx="28" cy="38" r="2.5" fill="#34D399" opacity="0.7"/>
        <circle cx="50" cy="38" r="2.5" fill="#34D399" opacity="0.7"/>
        <circle cx="72" cy="38" r="2.5" fill="#34D399" opacity="0.7"/>
        <circle cx="39" cy="52" r="2.5" fill="#34D399" opacity="0.7"/>
        <circle cx="61" cy="52" r="2.5" fill="#34D399" opacity="0.7"/>
        <path d="M36 60 H64" stroke="#34D399" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      </svg>
    `;
  } else if (idLower.includes('pcm') || idLower.includes('brick') || idLower.includes('xlh')) {
    // Rigid PCM brick icon with internal cooling ribs
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect x="18" y="16" width="64" height="48" rx="5" fill="#0E223D" stroke="currentColor" stroke-width="2.5"/>
        <line x1="32" y1="24" x2="32" y2="56" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
        <line x1="44" y1="24" x2="44" y2="56" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
        <line x1="56" y1="24" x2="56" y2="56" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
        <line x1="68" y1="24" x2="68" y2="56" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
        <rect x="42" y="10" width="16" height="7" rx="2" fill="#38BDF8"/>
      </svg>
    `;
  } else if (idLower.includes('waterinject') || idLower.includes('zsd') || idLower.includes('wip')) {
    // Water-injection self-sealing pouch with one-way inlet funnel valve
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect x="22" y="20" width="56" height="48" rx="5" fill="#0C2038" stroke="currentColor" stroke-width="2.5"/>
        <line x1="22" y1="26" x2="78" y2="26" stroke="#38BDF8" stroke-width="2" stroke-dasharray="2 2"/>
        <line x1="22" y1="62" x2="78" y2="62" stroke="#38BDF8" stroke-width="2" stroke-dasharray="2 2"/>
        <path d="M42 20 V10 H58 V20" stroke="#38BDF8" stroke-width="2.5" fill="#0E2D52"/>
        <path d="M50 12 V18 M46 15 L50 18 L54 15" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
        <circle cx="50" cy="44" r="10" fill="#0284C7" opacity="0.6"/>
        <path d="M50 38 V50 M44 44 H56" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  } else if (idLower.includes('selfabsorb') || idLower.includes('zxd') || idLower.includes('scx') || idLower.includes('water') || idLower.includes('sheet') || idLower.includes('cs')) {
    // Water-activated cooling sheet grid
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect x="15" y="14" width="70" height="52" rx="4" fill="#072033" stroke="currentColor" stroke-width="2"/>
        <rect x="20" y="19" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="36" y="19" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="52" y="19" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="68" y="19" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="20" y="34" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="36" y="34" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="52" y="34" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="68" y="34" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="20" y="49" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="36" y="49" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="52" y="49" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
        <rect x="68" y="49" width="12" height="12" rx="2" fill="#0284C7" stroke="#38BDF8"/>
      </svg>
    `;
  } else if (idLower.includes('instant') || idLower.includes('sld') || idLower.includes('icp')) {
    // Instant cold pack pouch with crush bubble
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <path d="M22 14 H78 L72 66 H28 Z" fill="#0F1C36" stroke="currentColor" stroke-width="2.5"/>
        <line x1="22" y1="18" x2="78" y2="18" stroke="#38BDF8" stroke-width="2"/>
        <line x1="28" y1="62" x2="72" y2="62" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="50" cy="40" r="14" fill="#0284C7" stroke="#67E8F9" stroke-dasharray="3 3"/>
        <path d="M46 36 L54 44 M54 36 L46 44" stroke="#FFFFFF" stroke-width="2"/>
      </svg>
    `;
  } else if (idLower.includes('gel') || idLower.includes('xld') || idLower.includes('nwip') || idLower.includes('zhb') || idLower.includes('gp')) {
    // Flexible gel ice pack pouch
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect x="20" y="16" width="60" height="48" rx="6" fill="#0C233B" stroke="currentColor" stroke-width="2.5"/>
        <line x1="20" y1="22" x2="80" y2="22" stroke="#38BDF8" stroke-width="2" stroke-dasharray="2 2"/>
        <line x1="20" y1="58" x2="80" y2="58" stroke="#38BDF8" stroke-width="2" stroke-dasharray="2 2"/>
        <circle cx="50" cy="40" r="9" fill="#0284C7" opacity="0.6"/>
        <path d="M50 34 V46 M44 40 H56 M46 36 L54 44 M54 36 L46 44" stroke="#E0F2FE" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  } else if (idLower.includes('trolley')) {
    // Trolley mobile cooler with telescopic pull rod and all-terrain wheels
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <!-- Telescopic Handle -->
        <path d="M42 6 V22 M58 6 V22 M38 6 H62" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Main Cooler Body -->
        <rect x="20" y="22" width="60" height="42" rx="6" fill="#0C2038" stroke="currentColor" stroke-width="2.5"/>
        <!-- Cooler Lid -->
        <rect x="18" y="20" width="64" height="9" rx="3" fill="#0E2D52" stroke="currentColor" stroke-width="2"/>
        <rect x="46" y="26" width="8" height="6" rx="1.5" fill="#38BDF8"/>
        <!-- All-Terrain Wheels -->
        <circle cx="28" cy="65" r="5.5" fill="#1E293B" stroke="#38BDF8" stroke-width="2.5"/>
        <circle cx="28" cy="65" r="2" fill="#38BDF8"/>
        <circle cx="72" cy="65" r="5.5" fill="#1E293B" stroke="#38BDF8" stroke-width="2.5"/>
        <circle cx="72" cy="65" r="2" fill="#38BDF8"/>
      </svg>
    `;
  } else {
    // Default Cooler box
    iconSvg = `
      <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <rect x="15" y="24" width="70" height="48" rx="8" fill="url(#boxGrad-${slotId})" stroke="currentColor" stroke-width="2.5"/>
        <path d="M12 24 C12 18, 20 14, 28 14 H72 C80 14, 88 18, 88 24 Z" fill="#0A1629" stroke="currentColor" stroke-width="2.5"/>
        <line x1="12" y1="24" x2="88" y2="24" stroke="currentColor" stroke-width="3"/>
        <rect x="30" y="22" width="8" height="12" rx="2" fill="#38BDF8"/>
        <rect x="62" y="22" width="8" height="12" rx="2" fill="#38BDF8"/>
        <path d="M40 14 V7 C40 4, 60 4, 60 7 V14" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
        <defs>
          <linearGradient id="boxGrad-${slotId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0F243E"/>
            <stop offset="100%" stop-color="#08101E"/>
          </linearGradient>
        </defs>
      </svg>
    `;
  }

  // High-tech Apple-style industrial vector graphic with strictly fixed dimensions
  return `
    <div class="relative w-full ${heightClass} rounded-2xl bg-gradient-to-b from-[#0C1527] via-[#080E1A] to-[#050912] border border-cyan-500/20 p-4 sm:p-5 flex flex-col items-center justify-center text-center overflow-hidden group hover:border-cyan-400/50 transition">
      <!-- Grid backdrop -->
      <div class="absolute inset-0 opacity-10 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
      
      <!-- Tech Product Graphic -->
      <div class="relative z-10 w-24 sm:w-28 h-18 sm:h-20 mb-2 text-cyan-400/70 group-hover:text-cyan-300 transition-transform group-hover:scale-105 flex items-center justify-center">
        ${iconSvg}
      </div>

      <!-- Slot Tag (Singular Category Name) -->
      <div class="relative z-10 text-[11px] font-sans font-bold text-cyan-400 tracking-wide px-2.5 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-500/30">
        ${categoryTitle}
      </div>
      <p class="relative z-10 text-xs text-slate-400 max-w-[280px] mt-1.5 line-clamp-2">${label}</p>
      
      <!-- Read-only catalog: upload disabled on public page -->
    </div>
  `;
}

// Build smart inquiry link that redirects to Inquiry Now with auto-populated parameters
function getInquiryHref(series, model) {
  const params = new URLSearchParams({
    inquiry: '1',
    category: series.categoryName ? series.categoryName.toLowerCase().replace(/\s+/g, '-') : 'cold-chain',
    series: series.seriesTitle || '',
    model: model.name || '',
    capacity: model.capacity || model.volume || model.weight || '',
    extDim: model.extDim || model.dimensions || '',
    intDim: model.intDim || '',
    weight: model.weight || model.tare || '',
    hold: model.hold || model.feature || model.temp || '',
    material: model.material || ''
  });
  return `/#inquiry-form?${params.toString()}`;
}

// Handle client-side file upload with automatic Canvas downsampling & high-speed display
function handleImageFile(input, slotId) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
      const rawData = e.target.result;
      const img = new Image();
      img.onload = function() {
        try {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 1000;
          const MAX_HEIGHT = 800;
          let width = img.width;
          let height = img.height;
          if (width > height) {
            if (width > MAX_WIDTH) {
              height = Math.round(height * (MAX_WIDTH / width));
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = Math.round(width * (MAX_HEIGHT / height));
              height = MAX_HEIGHT;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", 0.82);
          saveStoredImage(slotId, compressed);
        } catch (err) {
          saveStoredImage(slotId, rawData);
        }
        renderCoolerCatalog();
        renderAllExtendedCatalogSlots();
        updatePhotoCountBadge();
        const toast = document.getElementById("catalogToast");
        if (toast) {
          const isZh = typeof getCatalogLang === "function" && getCatalogLang() === "zh";
          toast.innerHTML = `<span class="inline-block h-2 w-2 rounded-full bg-emerald-400"></span> ${'Photo permanently saved to server & storage'}: <strong>${getCategorySingularName(slotId)}</strong>`;
          toast.classList.remove("translate-y-20", "opacity-0");
          setTimeout(() => toast.classList.add("translate-y-20", "opacity-0"), 3500);
        }
      };
      img.onerror = function() {
        saveStoredImage(slotId, rawData);
        renderCoolerCatalog();
        renderAllExtendedCatalogSlots();
        updatePhotoCountBadge();
      };
      img.src = rawData;
    };
    reader.readAsDataURL(file);
    input.value = '';
  }
}

// Series Metadata Dictionary for Cooler Box Catalog (English-only)
const SERIES_ZH_META = {};

// ADVANTAGES_ZH removed for English-only export

// Render clickable badge link for a specific model in Master Reference Table and Selection Matrix
function renderModelBadgeLink(modelName, elementId, seriesId) {
  const isZh = typeof getCatalogLang === "function" && getCatalogLang() === "zh";
  const title = `Click to view ${modelName} specs & photo`;
  return `<a href="#${elementId}" onclick="jumpToCatalogProduct('${elementId}', 'cooler-box-catalog'); if (event && event.preventDefault) event.preventDefault();" title="${title}" class="inline-flex items-center gap-1 font-mono font-bold text-xs text-cyan-300 hover:text-white bg-slate-900/90 hover:bg-cyan-950 border border-slate-700/80 hover:border-cyan-400 px-2 py-0.5 rounded-md transition shadow-xs mr-1.5 my-0.5 cursor-pointer group">
    <span>${modelName}</span>
    <svg class="h-2.5 w-2.5 text-cyan-400/70 group-hover:text-cyan-300 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
  </a>`;
}

// Helper to convert comma-separated models string into clickable badge links
function renderMatrixModels(modelsStr) {
  if (!modelsStr) return "";
  const known = [
    { text: "HP-320L Dry Ice Cooler Box", id: "product-model-hp-320l", label: "HP-320L" },
    { text: "304 Stainless-Steel 5-Compartment Meal Tray", id: "product-model-304-five-compartment-meal-tray", label: "304 Meal Tray" },
    { text: "HP-110L", id: "product-model-hp-110l--stackable-", label: "HP-110L" },
    { text: "HP-1000L", id: "product-model-hp-1000l", label: "HP-1000L" },
    { text: "HP-800L", id: "product-model-hp-800l", label: "HP-800L" },
    { text: "HP-660L", id: "product-model-hp-660l", label: "HP-660L" },
    { text: "HP-630L", id: "product-model-hp-630l", label: "HP-630L" },
    { text: "HP-300L", id: "product-model-hp-300l", label: "HP-300L" },
    { text: "HP-100L", id: "product-model-hp-100l", label: "HP-100L" },
    { text: "HP-90L", id: "product-model-hp-90l", label: "HP-90L" },
    { text: "HP-88L", id: "product-model-hp-88l", label: "HP-88L" },
    { text: "HP-80L", id: "product-model-hp-80l", label: "HP-80L" },
    { text: "HP-66L", id: "product-model-hp-66l", label: "HP-66L" },
    { text: "HP-65L", id: "product-model-hp-65l", label: "HP-65L" },
    { text: "HP-52L", id: "product-model-hp-52l", label: "HP-52L" },
    { text: "HP-50L", id: "product-model-hp-50l", label: "HP-50L" },
    { text: "HP-35L", id: "product-model-hp-35l", label: "HP-35L" },
    { text: "HP-33L", id: "product-model-hp-33l", label: "HP-33L" },
    { text: "HP-32L", id: "product-model-hp-32l", label: "HP-32L" },
    { text: "HP-30L", id: "product-model-hp-30l", label: "HP-30L" },
    { text: "HP-28L", id: "product-model-hp-28l", label: "HP-28L" },
    { text: "HP-22L", id: "product-model-hp-22l", label: "HP-22L" },
    { text: "HP-20L", id: "product-model-hp-20l", label: "HP-20L" },
    { text: "HP-17L", id: "product-model-hp-17l", label: "HP-17L" },
    { text: "HP-16L", id: "product-model-hp-16l--stainless-", label: "HP-16L" },
    { text: "HP-14L", id: "product-model-hp-14l", label: "HP-14L" },
    { text: "HP-12L", id: "product-model-hp-12l", label: "HP-12L" },
    { text: "HP-9L", id: "product-model-hp-9l", label: "HP-9L" },
    { text: "HP-8L", id: "product-model-hp-8l", label: "HP-8L" },
    { text: "HP-6L", id: "product-model-hp-6l", label: "HP-6L" },
    { text: "HWBD-10", id: "product-model-hwbd-10", label: "HWBD-10" }
  ];

  let result = modelsStr;
  known.forEach(k => {
    const re = new RegExp(`\\b${k.text.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'g');
    result = result.replace(re, `###LINK_${k.id}###`);
  });
  known.forEach(k => {
    const placeholder = `###LINK_${k.id}###`;
    while (result.includes(placeholder)) {
      result = result.replace(placeholder, renderModelBadgeLink(k.label || k.text, k.id, ''));
    }
  });
  return result;
}

// Render Master Cooler Box Catalog
function renderCoolerCatalog() {
  const mount=document.getElementById('coolerCatalogMount');
  if(!mount)return;
  const groups=['Healthcare transport','Fresh food delivery','Seafood logistics','Stackable boxes','Food service','Outdoor use','Specialty box & accessory','Rotomolded boxes','Wheeled boxes'];
  const notes=['For temperature-sensitive shipments, validate the packed system against the product limits.','Allow room for coolant and dividers before choosing a size.','Check drainage, liner compatibility and loaded weight.','Confirm the stacking footprint and load limit.','For round interiors, dimensions show diameter × height. SS denotes stainless steel.','Check carrying weight with the box fully loaded.','Confirm coolant compatibility for HP-320L. The tray is a separate accessory.','Photos show the series. Request an individual model photo before ordering.','Confirm usable capacity and wheel clearance before ordering.'];
  function card(p){
    const tray=p.model.startsWith('304');
    const url=getInquiryHref({categoryName:tray?'Meal tray':p.model==='HWBD-10'?'Cooler bag':'Cooler boxes',seriesTitle:p.subseries.slice(4)}, {...p,name:p.model,hold:'',temp:''});
    const src=p.slotId?'/images/catalog-uploads/'+p.slotId+'.webp':'/images/5.custom-cold-chain-insulated-cooler-box-coldpackpro.webp';
    return `<article id="${p.id}" data-model-name="${p.model}" class="scroll-mt-36 bg-slate-900 rounded-2xl border border-slate-700 p-5 flex flex-col">
      <img class="rounded-xl object-contain w-full h-48" style="background-color:#000" loading="lazy" src="${src}" alt="${p.slotId?p.model:'Cooler box series photo'}">
      <h4 class="mt-5 mb-3 text-xl font-bold text-white">${p.model}</h4>
      <dl class="text-base text-slate-100 mb-4">${[[tray?'Layout':'Capacity',p.capacity],['Outside',p.extDim],[tray?'Tray':'Inside',p.intDim],['Weight',p.weight],['Materials',p.material]].map(([k,v])=>`<div class="flex justify-between gap-2 py-2 border-t border-slate-800"><dt class="text-slate-400">${k}</dt><dd class="text-right">${v}</dd></div>`).join('')}</dl>
      <a class="mt-auto font-bold text-cyan-300 hover:underline" href="${url}">Request a quote →</a></article>`;
  }
  const bag=document.getElementById('bagMount');
  if(bag){
    const m=coolerProducts.find(p=>p.model==='HWBD-10');
    const href=getInquiryHref({categoryName:'Insulated Cooler Bags',seriesTitle:'Insulated Cooler Bags'},{...m,name:m.model,hold:'',temp:''});
    const fields=[['Nominal capacity',m.capacity],['Outside',m.extDim],['Inside',m.intDim],['Weight',m.weight],['Material',m.material]];
    bag.innerHTML=`<div id="series-cooler-bag"><article id="${m.id}" data-model-name="${m.model}" class="scroll-mt-36 grid lg:grid-cols-2 gap-6 lg:gap-10 items-center rounded-2xl bg-slate-900 border border-slate-700 p-5 lg:p-8">
      <a class="epp-photo bag-photo" href="/images/catalog-uploads/${m.slotId}.webp" target="_blank" rel="noopener" aria-label="Open original HWBD-10 photo in a new tab">
        <img src="/images/catalog-uploads/${m.slotId}.webp" alt="HWBD-10 cooler bag with the insulated lid open and an example load">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>
      </a>
      <div><h3 class="text-2xl font-bold text-white">${m.model}</h3>
      <dl class="text-base text-slate-100 my-5">${fields.map(([k,v])=>`<div class="flex justify-between gap-3 py-3 border-t border-slate-700"><dt class="text-slate-400">${k}</dt><dd class="text-right">${v}</dd></div>`).join('')}</dl>
      <p class="text-slate-300 leading-relaxed mb-5">The photo shows an example load. Check your quote for included coolant packs and accessories.</p>
      <a class="inline-block rounded-lg bg-cyan-400 text-slate-950 font-bold px-5 py-3" href="${href}">Request a quote for ${m.model} →</a></div>
    </article></div>`;
  }
  mount.innerHTML=groups.map((name,i)=>`<div id="${i===8?'trolley':'box-group-'+i}" class="mt-10 scroll-mt-36">
    <h3 class="font-bold text-2xl text-white">${name}</h3><p class="text-slate-300 mt-2 mb-5">${notes[i]}</p>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${coolerProducts.filter(p=>p.model!=='HWBD-10'&&p.subseries.startsWith('1.'+(i+1)+' ')).map(card).join('')}</div></div>`).join('');
  const select=document.getElementById('boxJump');
  select.innerHTML='<option value="">Jump to a series</option>'+groups.map((v,i)=>`<option value="${i===8?'trolley':'box-group-'+i}">${v}</option>`).join('');
  select.onchange=()=>{if(select.value)document.getElementById(select.value).scrollIntoView();select.value=''};
}
function eppCode(m) {
  if (m.modelNo === "ZXD-1200 Type 1") return "zxd-1200--12-cells--1";
  return /^EPP-(27|31)L$/.test(m.modelNo) ? m.slotId.slice(4) : (m.modelNo || m.name).toLowerCase().replace(/[^a-z0-9]/g, '-');
}
function setCoolerFilter(filterId) {
  if(filterId==='cooler-bag' && window.switchCatalogCategory) return window.switchCatalogCategory('cooler-bags',true);
  const searchInput = document.getElementById("coolerSearchInput");
  const q = searchInput ? searchInput.value : "";
  renderCoolerCatalog(filterId, q);
}

// Modal for Full Specification Table of a Series
function closeSpecModal() {
  const modal = document.getElementById("coolerSpecModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }
}

// Extended Catalog Data Models with Model Numbers, Dimensions & Parameters
const extendedCatalogData = {
  epp: {models: /* EPP_DATA */ [
  {
    "itemNo": 1,
    "modelNo": "EPP-8L",
    "name": "EPP-8L",
    "slotId": "img-epp-8l",
    "capacity": "8 Liters",
    "extDim": "370 \u00d7 270 \u00d7 155 mm",
    "intDim": "330 \u00d7 230 \u00d7 120 mm",
    "tare": "0.12 kg",
    "wall": "20 mm",
    "color": "Grey",
    "config": "Bare Box",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 20 mm nominal"
  },
  {
    "itemNo": 2,
    "modelNo": "EPP-9L",
    "name": "EPP-9L",
    "slotId": "img-epp-9l",
    "capacity": "9 Liters",
    "extDim": "325 \u00d7 225 \u00d7 270 mm",
    "intDim": "275 \u00d7 150 \u00d7 215 mm",
    "tare": "0.15 kg",
    "wall": "25 mm",
    "color": "Blue lid + Orange body",
    "config": "With Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Blue lid + Orange body. Wall: 25 mm nominal"
  },
  {
    "itemNo": 3,
    "modelNo": "EPP-15L",
    "name": "EPP-15L",
    "slotId": "img-epp-15l",
    "capacity": "15 Liters",
    "extDim": "367 \u00d7 306 \u00d7 280 mm",
    "intDim": "304 \u00d7 244 \u00d7 195 mm",
    "tare": "0.25 kg",
    "wall": "30 mm",
    "color": "Grey / Pink / Yellow",
    "config": "With Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey / Pink / Yellow. Wall: 30 mm nominal"
  },
  {
    "itemNo": 4,
    "modelNo": "EPP-16L",
    "name": "EPP-16L",
    "slotId": "img-epp-16l",
    "capacity": "16 Liters",
    "extDim": "475 \u00d7 267 \u00d7 210 mm",
    "intDim": "420 \u00d7 210 \u00d7 165 mm",
    "tare": "0.18 kg",
    "wall": "25 mm",
    "color": "Grey",
    "config": "With Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 25 mm nominal"
  },
  {
    "itemNo": 5,
    "modelNo": "EPP-18L",
    "name": "EPP-18L",
    "slotId": "img-epp-18l",
    "capacity": "18 Liters",
    "extDim": "390 \u00d7 262 \u00d7 310 mm",
    "intDim": "330 \u00d7 210 \u00d7 260 mm",
    "tare": "0.68 kg",
    "wall": "26-30 mm",
    "color": "Grey",
    "config": "With Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 26-30 mm nominal"
  },
  {
    "itemNo": 6,
    "modelNo": "EPP-27L",
    "name": "EPP-27L (Bare Box)",
    "slotId": "img-epp-27l-bare",
    "capacity": "27 Liters",
    "extDim": "685 \u00d7 470 \u00d7 180 mm",
    "intDim": "605 \u00d7 405 \u00d7 113 mm",
    "tare": "1.45 kg",
    "wall": "30 mm",
    "color": "Grey",
    "config": "Bare Box",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30 mm nominal"
  },
  {
    "itemNo": 7,
    "modelNo": "EPP-27L",
    "name": "EPP-27L (Clear Lid)",
    "slotId": "img-epp-27l-pink",
    "capacity": "27 Liters",
    "extDim": "587 \u00d7 380 \u00d7 266 mm",
    "intDim": "507 \u00d7 301 \u00d7 205 mm",
    "tare": "1.45 kg",
    "wall": "40 mm",
    "color": "Pink",
    "config": "Clear Lid",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Pink. Wall: 40 mm nominal"
  },
  {
    "itemNo": 8,
    "modelNo": "EPP-31L",
    "name": "EPP-31L (With Food Pan)",
    "slotId": "img-epp-31l-pan",
    "capacity": "31 Liters",
    "extDim": "587 \u00d7 380 \u00d7 266 mm",
    "intDim": "527 \u00d7 320 \u00d7 185 mm",
    "tare": "1.35 kg",
    "wall": "30 mm",
    "color": "Grey / Blue",
    "config": "With Food Pan",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey / Blue. Wall: 30 mm nominal"
  },
  {
    "itemNo": 9,
    "modelNo": "EPP-31L",
    "name": "EPP-31L (Clear Lid)",
    "slotId": "img-epp-31l-pink",
    "capacity": "31 Liters",
    "extDim": "587 \u00d7 380 \u00d7 266 mm",
    "intDim": "527 \u00d7 320 \u00d7 185 mm",
    "tare": "1.35 kg",
    "wall": "30 mm",
    "color": "Pink",
    "config": "Clear Lid",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Pink. Wall: 30 mm nominal"
  },
  {
    "itemNo": 10,
    "modelNo": "EPP-34L",
    "name": "EPP-34L",
    "slotId": "img-epp-34l",
    "capacity": "34 Liters",
    "extDim": "600 \u00d7 400 \u00d7 255 mm",
    "intDim": "540 \u00d7 340 \u00d7 185 mm",
    "tare": "1.35 kg",
    "wall": "30 mm",
    "color": "Grey",
    "config": "With Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30 mm nominal"
  },
  {
    "itemNo": 11,
    "modelNo": "EPP-37L",
    "name": "EPP-37L",
    "slotId": "img-epp-37l",
    "capacity": "37 Liters",
    "extDim": "515 \u00d7 390 \u00d7 330 mm",
    "intDim": "455 \u00d7 330 \u00d7 266 mm",
    "tare": "1.35 kg",
    "wall": "30-35 mm",
    "color": "Grey",
    "config": "Bare Box",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30-35 mm nominal"
  },
  {
    "itemNo": 12,
    "modelNo": "EPP-43L",
    "name": "EPP-43L",
    "slotId": "img-epp-43l",
    "capacity": "43 Liters",
    "extDim": "490 \u00d7 380 \u00d7 395 mm",
    "intDim": "433 × 320 × 340 mm",
    "tare": "1.42 kg",
    "wall": "30 mm",
    "color": "Grey",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30 mm nominal"
  },
  {
    "itemNo": 13,
    "modelNo": "EPP-45L",
    "name": "EPP-45L",
    "slotId": "img-epp-45l",
    "capacity": "45 Liters",
    "extDim": "690 \u00d7 470 \u00d7 240 mm",
    "intDim": "610 \u00d7 405 \u00d7 170 mm",
    "tare": "1.69 kg",
    "wall": "30 mm",
    "color": "Grey",
    "config": "Bare Box",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30 mm nominal"
  },
  {
    "itemNo": 14,
    "modelNo": "EPP-62L",
    "name": "EPP-62L",
    "slotId": "img-epp-62l",
    "capacity": "62 Liters",
    "extDim": "555 \u00d7 445 \u00d7 395 mm",
    "intDim": "495 \u00d7 385 \u00d7 330 mm",
    "tare": "1.76 kg",
    "wall": "30 mm",
    "color": "Grey",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30 mm nominal"
  },
  {
    "itemNo": 15,
    "modelNo": "EPP-65L",
    "name": "EPP-65L",
    "slotId": "img-epp-65l",
    "capacity": "65 Liters",
    "extDim": "687 \u00d7 470 \u00d7 330 mm",
    "intDim": "610 \u00d7 410 \u00d7 260 mm",
    "tare": "2.02 kg",
    "wall": "30 mm",
    "color": "Grey",
    "config": "Bare Box",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30 mm nominal"
  },
  {
    "itemNo": 16,
    "modelNo": "EPP-78L",
    "name": "EPP-78L",
    "slotId": "img-epp-78l",
    "capacity": "78 Liters",
    "extDim": "620 \u00d7 510 \u00d7 425 mm",
    "intDim": "540 \u00d7 430 \u00d7 338 mm",
    "tare": "2.84 kg",
    "wall": "40 mm",
    "color": "Grey",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 40 mm nominal"
  },
  {
    "itemNo": 17,
    "modelNo": "EPP-81L",
    "name": "EPP-81L",
    "slotId": "img-epp-81l",
    "capacity": "81 Liters",
    "extDim": "660 \u00d7 520 \u00d7 380 mm",
    "intDim": "596 \u00d7 456 \u00d7 315 mm",
    "tare": "2.34 kg",
    "wall": "30 mm",
    "color": "Blue / Pink / Yellow",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Blue / Pink / Yellow. Wall: 30 mm nominal"
  },
  {
    "itemNo": 18,
    "modelNo": "EPP-102L",
    "name": "EPP-102L",
    "slotId": "img-epp-102l",
    "capacity": "102 Liters",
    "extDim": "710 \u00d7 610 \u00d7 380 mm",
    "intDim": "640 \u00d7 535 \u00d7 300 mm",
    "tare": "3.02 kg",
    "wall": "40 mm",
    "color": "Grey",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 40 mm nominal"
  },
  {
    "itemNo": 19,
    "modelNo": "EPP-108L",
    "name": "EPP-108L",
    "slotId": "img-epp-108l",
    "capacity": "108 Liters",
    "extDim": "660 \u00d7 520 \u00d7 480 mm",
    "intDim": "600 \u00d7 460 \u00d7 410 mm",
    "tare": "2.72 kg",
    "wall": "30 mm",
    "color": "Grey",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 30 mm nominal"
  },
  {
    "itemNo": 20,
    "modelNo": "EPP-137L",
    "name": "EPP-137L",
    "slotId": "img-epp-137l",
    "capacity": "137 Liters",
    "extDim": "720 \u00d7 610 \u00d7 480 mm",
    "intDim": "635 \u00d7 530 \u00d7 400 mm",
    "tare": "3.73 kg",
    "wall": "40 mm",
    "color": "Grey",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 40 mm nominal"
  },
  {
    "itemNo": 21,
    "modelNo": "EPP-172L",
    "name": "EPP-172L",
    "slotId": "img-epp-172l",
    "capacity": "172 Liters",
    "extDim": "710 \u00d7 610 \u00d7 580 mm",
    "intDim": "640 \u00d7 535 \u00d7 500 mm",
    "tare": "3.85 kg",
    "wall": "40 mm",
    "color": "Grey",
    "config": "With Handle & Hinge",
    "app": "Confirm usable space with coolant and payload in place.",
    "material": "EPP foam, Grey. Wall: 40 mm nominal"
  }
] /* END_EPP */},
  pcm: {
    hero: { slotId: "img-pcm-hero", label: "RIGID PCM BRICKS: Reusable PE shells" },
    specs: { slotId: "img-pcm-specs", label: "PCM selection by application" },
    acc: { slotId: "img-pcm-acc", label: "PCM coolant safety data sheet information" },
    models: /* XLH_DATA */ [
  {
    "itemNo": 1,
    "name": "XLH-2100 High-Capacity Cold Slab",
    "modelNo": "XLH-2100",
    "slotId": "img-pcm-xlh2100",
    "capacity": "2000 mL",
    "extDim": "415 × 275 × 30 mm",
    "tare": "2400 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Refrigerated export freight, multi-day pharmaceutical containers, large shipper wall lining",
    "categoryType": "instock"
  },
  {
    "itemNo": 2,
    "name": "XLH-2000 Sub-Zero Phase Slab",
    "modelNo": "XLH-2000",
    "slotId": "img-pcm-xlh2000",
    "capacity": "2000 mL",
    "extDim": "435 × 280 × 30 mm",
    "tare": "2000 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White / Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Deep-freeze bio-reagents, international vaccine air shipments, frozen shipment trials",
    "categoryType": "instock"
  },
  {
    "itemNo": 3,
    "name": "XLH-1980 Extended Cold Wall",
    "modelNo": "XLH-1980",
    "slotId": "img-pcm-xlh1980",
    "capacity": "1980 mL",
    "extDim": "480 × 290 × 25 mm",
    "tare": "1800 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Green",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Pallet box liner for temperature-controlled transport",
    "categoryType": "instock"
  },
  {
    "itemNo": 4,
    "name": "XLH-1850 High-Thickness Thermal Brick",
    "modelNo": "XLH-1850",
    "slotId": "img-pcm-xlh1850",
    "capacity": "1850 mL",
    "extDim": "300 × 160 × 45 mm",
    "tare": "1800 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Thick-body 45mm high thermal mass core, hospital specimen transport, compact insulated shipper boxes",
    "categoryType": "instock"
  },
  {
    "itemNo": 5,
    "name": "XLH-1800 Large Format Cold Plate",
    "modelNo": "XLH-1800",
    "slotId": "img-pcm-xlh1800",
    "capacity": "1850 mL",
    "extDim": "480 × 290 × 25 mm",
    "tare": "1800 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Green",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Perimeter 360° cold jacket for pallet shippers, clinical vaccine shippers, fresh bio-logistics",
    "categoryType": "instock"
  },
  {
    "itemNo": 6,
    "name": "XLH-1600 Commercial Cold Plate",
    "modelNo": "XLH-1600",
    "slotId": "img-pcm-xlh1600",
    "capacity": "2200 mL",
    "extDim": "335 × 260 × 30 mm",
    "tare": "1600 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Commercial fresh food export, cold storage transport boxes, pathology diagnostic kits",
    "categoryType": "instock"
  },
  {
    "itemNo": 7,
    "name": "XLH-1200 Universal Thermal Brick",
    "modelNo": "XLH-1200",
    "slotId": "img-pcm-xlh1200",
    "capacity": "1200 mL",
    "extDim": "256 × 230 × 20 mm",
    "tare": "1200 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Universal medical cooler boxes, fresh seafood distribution, pharmaceutical courier transit",
    "categoryType": "instock"
  },
  {
    "itemNo": 8,
    "name": "XLH-1050 Deep Block Cooler Brick",
    "modelNo": "XLH-1050",
    "slotId": "img-pcm-xlh1050",
    "capacity": "1050 mL",
    "extDim": "220 × 175 × 50 mm",
    "tare": "1090 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Deep 50mm thermal mass block, vaccine distribution boxes, high-durability cold retention",
    "categoryType": "instock"
  },
  {
    "itemNo": 9,
    "name": "XLH-1000 Standard Cold Brick",
    "modelNo": "XLH-1000",
    "slotId": "img-pcm-xlh1000",
    "capacity": "1000 mL",
    "extDim": "240 × 190 × 38 mm",
    "tare": "1000 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Standard export cold chain packaging, pharmacy distribution, fresh produce parcel cold preservation",
    "categoryType": "instock"
  },
  {
    "itemNo": 10,
    "name": "XLH-900 Flat Profiler Plate",
    "modelNo": "XLH-900",
    "slotId": "img-pcm-xlh900",
    "capacity": "900 mL",
    "extDim": "305 × 215 × 20 mm",
    "tare": "1000 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Slim 20mm flat profile, lid and floor cold jacket, sensitive biological testing sample shippers",
    "categoryType": "instock"
  },
  {
    "itemNo": 11,
    "name": "XLH-850 Slimline Medical Plate",
    "modelNo": "XLH-850",
    "customColor": "Pink",
    "slotId": "img-pcm-xlh850",
    "capacity": "850 mL",
    "extDim": "297 × 185 × 20 mm",
    "tare": "850 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White / Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "A4-proportional thin slab, clinical reagent courier boxes, express pharmaceutical shipments",
    "categoryType": "instock"
  },
  {
    "itemNo": 12,
    "name": "XLH-800 Compact Cold Brick",
    "modelNo": "XLH-800",
    "slotId": "img-pcm-xlh800",
    "capacity": "800 mL",
    "extDim": "215 × 160 × 30 mm",
    "tare": "920 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Portable vaccine transport bags, blood collection boxes, insulated delivery coolers",
    "categoryType": "instock"
  },
  {
    "itemNo": 13,
    "name": "XLH-700 Mid-Size Thermal Brick",
    "modelNo": "XLH-700",
    "slotId": "img-pcm-xlh700",
    "capacity": "700 mL",
    "extDim": "215 × 145 × 25 mm",
    "tare": "700 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White (Customizable)",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Universal medical cold packs, laboratory specimen transport, temperature-controlled drug parcels",
    "categoryType": "instock"
  },
  {
    "itemNo": 14,
    "name": "XLH-650 Elongated Narrow Brick",
    "modelNo": "XLH-650",
    "slotId": "img-pcm-xlh650",
    "capacity": "650 mL",
    "extDim": "220 × 100 × 50 mm",
    "tare": "650 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White (Customizable)",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Narrow-channel side buffer, bottle and vial separator, insulated backpack cold retention",
    "categoryType": "instock"
  },
  {
    "itemNo": 15,
    "name": "XLH-560 Low-Profile Cold Slab",
    "modelNo": "XLH-560",
    "slotId": "img-pcm-xlh560",
    "capacity": "560 mL",
    "extDim": "220 × 160 × 20 mm",
    "tare": "560 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White (Customizable)",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Ultra-thin specimen mailers, flat insulin transport pouches, biotechnology courier mailers",
    "categoryType": "instock"
  },
  {
    "itemNo": 16,
    "name": "XLH-400 Standard Courier Brick",
    "modelNo": "XLH-400",
    "slotId": "img-pcm-xlh400",
    "capacity": "400 mL",
    "extDim": "160 × 95 × 35 mm",
    "tare": "400 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White (Customizable)",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Express diagnostic parcel cooling, pharmacy home delivery, antibody and vaccine transport",
    "categoryType": "instock"
  },
  {
    "itemNo": 17,
    "name": "XLH-200 Mini Slim Brick",
    "modelNo": "XLH-200",
    "slotId": "img-pcm-xlh200",
    "capacity": "200 mL",
    "extDim": "160 × 95 × 20 mm",
    "tare": "200 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Small blood tube parcels, individual test kits, compact personal cooler packs",
    "categoryType": "instock"
  },
  {
    "itemNo": 18,
    "name": "XLH-110 Micro Pocket Brick",
    "modelNo": "XLH-110",
    "slotId": "img-pcm-xlh110",
    "capacity": "110 mL",
    "extDim": "130 × 90 × 20 mm",
    "tare": "150 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Standard · Check availability",
    "app": "Pocket travel cases, eye drop medication cooling, portable insulin pen cases",
    "categoryType": "instock"
  },
  {
    "itemNo": 19,
    "name": "XLH-4 Hole (Ice Cup Holder)",
    "modelNo": "XLH-4 Hole",
    "slotId": "img-pcm-xlh4hole",
    "capacity": "1800 mL",
    "extDim": "205 × 205 × 105 mm",
    "tare": "1800 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Specialized 4-tube cup holder block, cold beverage & blood vial carrier, laboratory benchtop cooling",
    "categoryType": "custom"
  },
  {
    "itemNo": 20,
    "name": "XLH-1600Wave Contour Brick",
    "modelNo": "XLH-1600Wave",
    "slotId": "img-pcm-xlh1600wave",
    "capacity": "1600 mL",
    "extDim": "197 × 160 × 85 mm",
    "tare": "1600 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Brown",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Contoured wave profile for cylindrical beverage cans, wine bottles & pharmaceutical vial cradles",
    "categoryType": "custom"
  },
  {
    "itemNo": 21,
    "name": "XLH-C3X3 (9-Grid Compartment Tray)",
    "modelNo": "XLH-C3X3 (9 grid)",
    "slotId": "img-pcm-xlhc3x3",
    "capacity": "1800 mL",
    "extDim": "270 × 270 × 35 mm",
    "tare": "1800 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "3×3 matrix grid separator, anti-collision secure positioning for vaccine bottles and reagent flasks",
    "categoryType": "custom"
  },
  {
    "itemNo": 22,
    "name": "XLH-C3X5 Tray (15-Grid Pallet Crate)",
    "modelNo": "XLH-C3X5 Tray",
    "slotId": "img-pcm-xlhc3x5",
    "capacity": "2500 mL",
    "extDim": "445 × 270 × 30 mm",
    "tare": "2500 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "3×5 multi-vial base tray, commercial laboratory batch processing, automated conveyor cooling",
    "categoryType": "custom"
  },
  {
    "itemNo": 23,
    "name": "XLH-C100-1 Round Disc Cooler",
    "modelNo": "XLH-C100-1",
    "slotId": "img-pcm-xlhc100-1",
    "capacity": "100 mL",
    "extDim": "Ø90 × 30 mm (Circular Disc)",
    "tare": "100 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Brown",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Circular cup bottom cooler, laboratory shaker flask stabilizer, mini bottle base chiller",
    "categoryType": "custom"
  },
  {
    "itemNo": 24,
    "name": "XLH-C100-2 Round Disc Cooler (Type 2)",
    "modelNo": "XLH-C100-2",
    "slotId": "img-pcm-xlhc100-2",
    "capacity": "100 mL",
    "extDim": "Ø90 × 30 mm (Circular Disc)",
    "tare": "100 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Brown",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Circular base thermal buffer, diagnostic canister bottom cooler, centrifuge tube tray",
    "categoryType": "custom"
  },
  {
    "itemNo": 25,
    "name": "XLH-C110-1 Compact Precision Brick",
    "modelNo": "XLH-C110-1",
    "slotId": "img-pcm-xlhc110-1",
    "capacity": "110 mL",
    "extDim": "114 × 105 × 16 mm",
    "tare": "110 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Mini square cold block, portable cooler dividers, micro-sample courier packages",
    "categoryType": "custom"
  },
  {
    "itemNo": 26,
    "name": "XLH-C200-1S Slim Wall Brick",
    "modelNo": "XLH-C200-1S",
    "slotId": "img-pcm-xlhc200-1s",
    "capacity": "200 mL",
    "extDim": "170 × 90 × 20 mm",
    "tare": "200 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Slimline 20mm profile, side lining for small vaccine boxes, custom pharmaceutical courier pouches",
    "categoryType": "custom"
  },
  {
    "itemNo": 27,
    "name": "XLH-C300-1 Medical Inlay Brick",
    "modelNo": "XLH-C300-1",
    "slotId": "img-pcm-xlhc300-1",
    "capacity": "300 mL",
    "extDim": "165 × 90 × 30 mm",
    "tare": "300 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Diagnostic kit buffer, clinical trial specimen transit, compact cooler perimeter lining",
    "categoryType": "custom"
  },
  {
    "itemNo": 28,
    "name": "XLH-C400-1 Dual-Temp Flat Slab",
    "modelNo": "XLH-C400-1",
    "slotId": "img-pcm-xlhc400-1",
    "capacity": "400 mL",
    "extDim": "160 × 130 × 20 mm",
    "tare": "400 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Grey",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Thin grey medical slab, hospital pharmacy distribution, biological courier parcels",
    "categoryType": "custom"
  },
  {
    "itemNo": 29,
    "name": "XLH-C400-1S High-Profile Brick",
    "modelNo": "XLH-C400-1S",
    "slotId": "img-pcm-xlhc400-1s",
    "capacity": "400 mL",
    "extDim": "160 × 95 × 35 mm",
    "tare": "400 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Thick 35mm thermal mass block, high ambient temperature protection, vaccine cold box lining",
    "categoryType": "custom"
  },
  {
    "itemNo": 30,
    "name": "XLH-C400-2S Elongated Flat Brick",
    "modelNo": "XLH-C400-2S",
    "slotId": "img-pcm-xlhc400-2s",
    "capacity": "400 mL",
    "extDim": "230 × 130 × 20 mm",
    "tare": "400 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Extended 230mm length, side wall protection for biological specimen coolers, cold buffer lining",
    "categoryType": "custom"
  },
  {
    "itemNo": 31,
    "name": "XLH-C500-1S Standard Medical Brick",
    "modelNo": "XLH-C500-1S",
    "slotId": "img-pcm-xlhc500-1s",
    "capacity": "500 mL",
    "extDim": "215 × 145 × 25 mm",
    "tare": "500 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Standard vaccine cooler brick, laboratory transport cases, blood bank distribution boxes",
    "categoryType": "custom"
  },
  {
    "itemNo": 32,
    "name": "XLH-C500-2S Deep-Block Brick",
    "modelNo": "XLH-C500-2S",
    "slotId": "img-pcm-xlhc500-2s",
    "capacity": "500 mL",
    "extDim": "165 × 140 × 30 mm",
    "tare": "500 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Square format block, center thermal core for insulated crates, cold chain export parcels",
    "categoryType": "custom"
  },
  {
    "itemNo": 33,
    "name": "XLH-C600-1S Square Thermal Slab",
    "modelNo": "XLH-C600-1S",
    "slotId": "img-pcm-xlhc600-1s",
    "capacity": "600 mL",
    "extDim": "155 × 155 × 35 mm",
    "tare": "600 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Square 155x155mm base format, container floor and lid cold shield, clinical reagents mailers",
    "categoryType": "custom"
  },
  {
    "itemNo": 34,
    "name": "XLH-C1100-1 Large Thin Cold Wall",
    "modelNo": "XLH-C1100-1",
    "slotId": "img-pcm-xlhc1100-1",
    "capacity": "1100 mL",
    "extDim": "290 × 235 × 22 mm",
    "tare": "1100 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Broad 290x235mm surface, large cold wall coverage, pharmaceutical pallet boxes and master shippers",
    "categoryType": "custom"
  },
  {
    "itemNo": 35,
    "name": "XLH-C1200-1S Deep Channel Slab",
    "modelNo": "XLH-C1200-1S",
    "slotId": "img-pcm-xlhc1200-1s",
    "capacity": "1200 mL",
    "extDim": "320 × 175 × 40 mm",
    "tare": "1200 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "White",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "High thermal capacity 40mm thick wall, bulk vaccine shipping crates, refrigerated air cargo liners",
    "categoryType": "custom"
  },
  {
    "itemNo": 36,
    "name": "XLH-C1400-1 Heavy Cold Wall",
    "modelNo": "XLH-C1400-1",
    "slotId": "img-pcm-xlhc1400-1",
    "capacity": "1400 mL",
    "extDim": "280 × 200 × 30 mm",
    "tare": "1400 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Heavy commercial cold plate, multi-day biological specimens, export meat and seafood transport",
    "categoryType": "custom"
  },
  {
    "itemNo": 37,
    "name": "XLH-C2000-1 (Oval Profile Heavy Slab)",
    "modelNo": "XLH-C2000-1 (oval)",
    "slotId": "img-pcm-xlhc2000-1",
    "capacity": "2000 mL",
    "extDim": "435 × 245 × 30 mm",
    "tare": "2000 g",
    "shell": "PE",
    "coolant": "Phase change material (PCM)",
    "color": "Blue",
    "logo": "Screen printing available for your logo",
    "hold": "Confirm grade by model",
    "stockStatus": "Custom Made-to-Order (MOQ Applies)",
    "app": "Custom oval-contour 2000g slab, large cooler box wall lining, international intermodal air freight",
    "categoryType": "custom"
  }
] /* END_XLH */
  },
  water: {
    hero: { slotId: "img-water-hero", label: "WATER-ACTIVATED COOLING SHEETS: Ultra-Thin Dry State vs Hydrated Swollen Cells" },
    specs: { slotId: "img-water-specs", label: "WATER ABSORPTION PARAMETERS: 20x Hydration Expansion & Zero Condensation Bleed" },
    acc: { slotId: "img-water-acc", label: "PACKAGING ACCESSORIES: Continuous Perforated Roll Dispenser & Pre-Cut Inlays" },
    models: [
      {
        name: "CS-24C Full Sheet (24-Cell)",
        slotId: "img-water-cs24",
        capacity: "24 Individual Cells",
        extDim: "380 × 280 mm Sheet",
        intDim: "Cell size: 60 × 65 mm",
        tare: "Dry: 35g / Hydrated: ~700g",
        hold: "0°C to -18°C (Freeze 8h)",
        app: "Wrapping around fresh salmon, meats & bulk boxes"
      },
      {
        name: "CS-12C Half Sheet (12-Cell)",
        slotId: "img-water-cs12",
        capacity: "12 Individual Cells",
        extDim: "280 × 190 mm Sheet",
        intDim: "Cell size: 60 × 65 mm",
        tare: "Dry: 18g / Hydrated: ~350g",
        hold: "0°C to -18°C (Freeze 6h)",
        app: "Fresh fruit baskets, chocolates & pastry boxes"
      },
      {
        name: "CS-4C Narrow Strip (4-Cell)",
        slotId: "img-water-cs4",
        capacity: "4 Flexible Cells",
        extDim: "280 × 70 mm Strip",
        intDim: "Cell size: 60 × 65 mm",
        tare: "Dry: 6g / Hydrated: ~120g",
        hold: "Chilled express mailers",
        app: "Bottle sleeve wrap, wine shipping & mini pouches"
      },
      {
        name: "CS-ROLL Continuous Jumbo Roll",
        slotId: "img-water-roll",
        capacity: "High-Volume Packaging",
        extDim: "400 mm Width × 100 m Length",
        intDim: "Perforated every 140 mm",
        tare: "Dry roll weight: 5.5 kg",
        hold: "Custom cutting by line operators",
        app: "Automated e-commerce fresh food packing lines"
      }
    ]
  },
  gel: {
    hero: { slotId: "img-gel-hero", label: "GEL ICE PACKS: Flexible coolant pouches" },
    specs: { slotId: "img-gel-specs", label: "THERMAL FORMULATION MATRIX: Selected nominal coolant grades" },
    acc: { slotId: "img-gel-acc", label: "PACKAGING ACCESSORIES: Partition Cartons, PE Liners & Temp Indicator Labels" },
    models: [
      {
        itemNo: 1,
        categoryType: 'courier',
        modelNo: "XLD-150",
        name: "XLD-150 PE Chilled Gel Pack",
        slotId: "img-xld-150",
        capacity: "150g",
        extDim: "200 × 80 mm",
        intDim: "Thickness: 12 mm",
        tare: "150 g",
        shell: "PE Film",
        coolant: "Gel coolant",
        color: "Translucent Milky White",
        hold: "On request",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 2,
        categoryType: 'courier',
        modelNo: "XLD-250C",
        name: "XLD-250C 0°C Chilled Fresh Gel Pack",
        slotId: "img-xld-250c",
        capacity: "250g",
        extDim: "170 × 105 mm",
        intDim: "Thickness: 18 mm",
        tare: "250 g",
        shell: "Nylon / PE Composite Film",
        coolant: "Gel coolant",
        color: "Glossy Translucent White",
        hold: "0 °C",
        freezerReq: "Freezer below -10°C for >=15 hours to freeze solid",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 3,
        categoryType: 'courier',
        modelNo: "XLD-500C",
        name: "XLD-500C 0°C Chilled Heavy Gel Pack",
        slotId: "img-xld-500c",
        capacity: "500g",
        extDim: "215 × 135 mm",
        intDim: "Thickness: 24 mm",
        tare: "500 g",
        shell: "Nylon / PE Composite Film",
        coolant: "Gel coolant",
        color: "Heavy Gauge Translucent",
        hold: "0 °C",
        freezerReq: "Freezer below -10°C for >=15 hours to freeze solid",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 4,
        categoryType: 'courier',
        modelNo: "XLD-250D10Y",
        name: "XLD-250D10Y -10°C Subzero Frozen Ice Pack",
        slotId: "img-xld-250d10y",
        capacity: "250g",
        extDim: "170 × 105 mm",
        intDim: "Thickness: 18 mm",
        tare: "250 g",
        shell: "Nylon / PE Composite Film",
        coolant: "Gel coolant",
        color: "Translucent White / Blue Tone",
        hold: "−10 °C",
        freezerReq: "Freezer below -20°C for >=15 hours to freeze solid",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 5,
        categoryType: 'courier',
        modelNo: "XLD-500D10Y",
        name: "XLD-500D10Y -10°C Subzero Frozen Heavy Pack",
        slotId: "img-xld-500d10y",
        capacity: "500g",
        extDim: "215 × 135 mm",
        intDim: "Thickness: 24 mm",
        tare: "500 g",
        shell: "Nylon / PE Composite Film",
        coolant: "Gel coolant",
        color: "Heavy Gauge Translucent",
        hold: "−10 °C",
        freezerReq: "Freezer below -20°C for >=15 hours to freeze solid",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 6,
        categoryType: 'courier',
        modelNo: "XLD-250D25Y",
        name: "XLD-250D25Y -25°C Deep Frozen Ice Pack",
        slotId: "img-xld-250d25y",
        capacity: "250g",
        extDim: "170 × 105 mm",
        intDim: "Thickness: 18 mm",
        tare: "250 g",
        shell: "Nylon / PE Composite Film",
        coolant: "Gel coolant",
        color: "Heavy Translucent Composite",
        hold: "−25 °C",
        freezerReq: "Deep freezer below -35°C for >=15 hours to freeze solid",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 7,
        categoryType: 'courier',
        modelNo: "XLD-500D25Y",
        name: "XLD-500D25Y -25°C Deep Frozen Heavy Pack",
        slotId: "img-xld-500d25y",
        capacity: "500g",
        extDim: "215 × 135 mm",
        intDim: "Thickness: 24 mm",
        tare: "500 g",
        shell: "Nylon / PE Composite Film",
        coolant: "Gel coolant",
        color: "Heavy Gauge Translucent",
        hold: "−25 °C",
        freezerReq: "Deep freezer below -35°C for >=15 hours to freeze solid",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 8,
        categoryType: 'courier',
        modelNo: "NWIP-250",
        name: "NWIP-250 Non-Woven Pouch",
        slotId: "img-nwip-250",
        capacity: "250g",
        extDim: "200 × 120 mm",
        intDim: "Thickness: 18 mm",
        tare: "250 g",
        shell: "Non-Woven Outer Layer + PE Barrier Film",
        coolant: "Gel coolant",
        color: "Soft White Non-Woven Texture",
        hold: "On request",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 9,
        categoryType: 'courier',
        modelNo: "XLD-300",
        name: "XLD-300 Medium Commercial Fresh Pouch",
        slotId: "img-xld-300",
        capacity: "300g",
        extDim: "130 × 190 mm",
        intDim: "Thickness: 20 mm",
        tare: "300 g",
        shell: "High-Barrier PA/PE Co-extrusion Film",
        coolant: "Gel coolant",
        color: "Translucent White",
        hold: "On request",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 10,
        categoryType: 'courier',
        modelNo: "XLD-400",
        name: "XLD-400 Pharma Diagnostic Chilled Pouch",
        slotId: "img-xld-400",
        capacity: "400g",
        extDim: "150 × 205 mm",
        intDim: "Thickness: 22 mm",
        tare: "400 g",
        shell: "High-Barrier PA/PE Co-extrusion Film",
        coolant: "Gel coolant",
        color: "Translucent White",
        hold: "On request",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 11,
        categoryType: 'bulk',
        modelNo: "XLD-500",
        name: "XLD-500 Meat & Seafood Bulk Chilled Pouch",
        slotId: "img-xld-500",
        capacity: "500g",
        extDim: "220 × 170 mm",
        intDim: "Thickness: 25 mm",
        tare: "500 g",
        shell: "Heavy PA/PE Co-extrusion Film",
        coolant: "Gel coolant",
        color: "Translucent White",
        hold: "On request",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 12,
        categoryType: 'bulk',
        modelNo: "XLD-1000",
        name: "XLD-1000 Master Carton Thermal Buffer Pouch",
        slotId: "img-xld-1000",
        capacity: "1000g",
        extDim: "200 × 300 mm",
        intDim: "Thickness: 28 mm",
        tare: "1000 g",
        shell: "Reinforced Co-extruded Film",
        coolant: "Gel coolant",
        color: "Max-Barrier Translucent White",
        hold: "On request",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      },
      {
        itemNo: 13,
        categoryType: 'bulk',
        modelNo: "ZHB-1300",
        name: "ZHB-1300 Heavy Composite Gel Pack",
        slotId: "img-zhb-1300",
        capacity: "1240g",
        extDim: "385 × 200 × 28 mm",
        intDim: "Thickness: 28 mm",
        tare: "1240 g",
        shell: "Reinforced Heavy Composite Shell",
        coolant: "Gel coolant",
        color: "Max-Barrier Translucent White",
        hold: "On request",
        app: "Check pouch fit and separation from freeze-sensitive products.",
        stockStatus: true
      }
    ]
  },
  selfAbsorbing: {
    group1: {
      slotId: "img-selfabsorb-group1",
      models: [
        { itemNo: 1, modelNo: "ZXD-35", name: "ZXD-35 Micro Pocket Cell", cells: "1 Single Cell", extDim: "72 × 65 mm", dry: "4 g", hydrated: "35 g" },
        { itemNo: 2, modelNo: "ZXD-100", name: "ZXD-100 Express Narrow Strip", cells: "Narrow Strip", extDim: "145 × 65 mm", dry: "8 g", hydrated: "100 g" },
        { itemNo: 3, modelNo: "ZXD-180", name: "ZXD-180 Courier Fresh Sheet", cells: "Fresh Sheet", extDim: "130 × 95 mm", dry: "12 g", hydrated: "180 g" },
        { itemNo: 4, modelNo: "ZXD-250", name: "ZXD-250 Fresh Food Standard Sheet", cells: "Standard Sheet", extDim: "130 × 115 mm", dry: "16 g", hydrated: "250 g" },
        { itemNo: 5, modelNo: "ZXD-400", name: "ZXD-400 Commercial Produce Sheet", cells: "Medium Sheet", extDim: "160 × 130 mm", dry: "25 g", hydrated: "400 g" },
        { itemNo: 6, modelNo: "ZXD-420 (12 cells)", name: "ZXD-420 12-Cell Flexible Grid Sheet", cells: "12 Cells", extDim: "290 × 195 mm", dry: "26 g", hydrated: "420 g" },
        { itemNo: 7, modelNo: "ZXD-850 (24 cells)", name: "ZXD-850 24-Cell Full Matrix Sheet", cells: "24 Cells", extDim: "390 × 290 mm", dry: "45 g", hydrated: "850 g" },
        { itemNo: 8, modelNo: "ZXD-1200 Type 1", name: "ZXD-1200 12-Cell Heavy Master Sheet Type-1", cells: "12 Cells", extDim: "390 × 290 mm", dry: "65 g", hydrated: "1200 g" },
        { itemNo: 9, modelNo: "ZXD-1620 (9 cells)", name: "ZXD-1620 9-Cell Jumbo Thermal Sheet", cells: "9 Cells", extDim: "390 × 290 mm", dry: "85 g", hydrated: "1620 g" }
      ]
    },
    group2: {
      slotId: "img-selfabsorb-group2",
      models: [
        { itemNo: 10, modelNo: "ZXD-1600 (9 cells)", name: "ZXD-1600 9-Cell Large Format Sheet", cells: "9 Cells", extDim: "389 × 270 mm", dry: "85 g", hydrated: "1600 g" },
        { itemNo: 12, modelNo: "ZXD-380 (6 cells)", name: "ZXD-380 6-Cell Mid-Sized Grid Sheet", cells: "6 Cells", extDim: "195 × 285 mm", dry: "22 g", hydrated: "380 g" },
        { itemNo: 13, modelNo: "ZXD-800 (24 cells)", name: "ZXD-800 24-Cell High-Flexibility Sheet", cells: "24 Cells", extDim: "380 × 280 mm", dry: "42 g", hydrated: "800 g" },
        { itemNo: 14, modelNo: "ZXD-300 (9 cells)", name: "ZXD-300 9-Cell Compact Grid Sheet", cells: "9 Cells", extDim: "190 × 210 mm", dry: "18 g", hydrated: "300 g" },
        { itemNo: 15, modelNo: "ZXD-130 (4 cells)", name: "ZXD-130 4-Cell Square Express Sheet", cells: "4 Cells", extDim: "130 × 130 mm", dry: "10 g", hydrated: "130 g" },
        { itemNo: 16, modelNo: "ZXD-200 (6 cells)", name: "ZXD-200 6-Cell Rectangular Sheet", cells: "6 Cells", extDim: "140 × 200 mm", dry: "14 g", hydrated: "200 g" },
        { itemNo: 17, modelNo: "ZXD-270 (8 cells)", name: "ZXD-270 8-Cell Perimeter Strip Sheet", cells: "8 Cells", extDim: "280 × 130 mm", dry: "16 g", hydrated: "270 g" }
      ]
    },
    group3: {
      slotId: "img-selfabsorb-group3",
      models: [
        { itemNo: 18, modelNo: "SCX-100", name: "SCX-100 Composite Pocket Sheet", cells: "1 Single Cell", extDim: "95 × 95 mm", dry: "8 g", hydrated: "100 g" },
        { itemNo: 19, modelNo: "SCX-180", name: "SCX-180 Composite Diagnostic Pouch", cells: "Compact Cell", extDim: "95 × 120 mm", dry: "12 g", hydrated: "180 g" },
        { itemNo: 20, modelNo: "SCX-250", name: "SCX-250 Composite Fresh Food Pouch", cells: "Medium Cell", extDim: "95 × 150 mm", dry: "16 g", hydrated: "250 g" },
        { itemNo: 21, modelNo: "SCX-400", name: "SCX-400 Composite Seafood Pouch", cells: "Large Cell", extDim: "110 × 180 mm", dry: "25 g", hydrated: "400 g" },
        { itemNo: 22, modelNo: "SCX-300 (3 cells)", name: "SCX-300 3-Cell Composite Linear Strip", cells: "3 Cells", extDim: "95 × 285 mm", dry: "18 g", hydrated: "300 g" },
        { itemNo: 23, modelNo: "SCX-600 (6 cells)", name: "SCX-600 6-Cell Composite Thermal Blanket", cells: "6 Cells", extDim: "190 × 285 mm", dry: "36 g", hydrated: "600 g" },
        { itemNo: 24, modelNo: "SCX-900 (9 cells)", name: "SCX-900 9-Cell Composite Heavy Blanket", cells: "9 Cells", extDim: "285 × 285 mm", dry: "54 g", hydrated: "900 g" }
      ]
    }
  },
  waterInjection: {
    group1: {
      slotId: "img-waterinject-group1",
      models: /* ZSD_DATA */ [
        {
                "modelNo": "ZSD-100",
                "capacity": "100 mL",
                "extDim": "130 × 97 mm",
                "tare": "Approx. 100 g filled",
                "shell": "PE film",
                "name": "Water-Fillable Ice Pack",
                "app": "Check filled thickness and fit after freezing."
        },
        {
                "modelNo": "ZSD-200",
                "capacity": "200 mL",
                "extDim": "148 × 99 mm",
                "tare": "Approx. 200 g filled",
                "shell": "PE film",
                "name": "Water-Fillable Ice Pack",
                "app": "Check filled thickness and fit after freezing."
        },
        {
                "modelNo": "ZSD-300",
                "capacity": "300 mL",
                "extDim": "179 × 113 mm",
                "tare": "Approx. 300 g filled",
                "shell": "PE film",
                "name": "Water-Fillable Ice Pack",
                "app": "Check filled thickness and fit after freezing."
        },
        {
                "modelNo": "ZSD-400",
                "capacity": "400 mL",
                "extDim": "190 × 119 mm",
                "tare": "Approx. 400 g filled",
                "shell": "PE film",
                "name": "Water-Fillable Ice Pack",
                "app": "Check filled thickness and fit after freezing."
        },
        {
                "modelNo": "ZSD-600",
                "capacity": "600 mL",
                "extDim": "229 × 129 mm",
                "tare": "Approx. 600 g filled",
                "shell": "PE film",
                "name": "Water-Fillable Ice Pack",
                "app": "Check filled thickness and fit after freezing."
        }
] /* END_ZSD */
    }
  },
  instantCooling: {
    group1: {
      models: /* SLD_DATA */ [{"modelNo":"SLD-160","name":"Instant Cold Pack","extDim":"120 × 195 mm","tare":"160 g","shell":"PE film","format":"Single use","photo":"SLD-160.jpg","id":"product-model-sld-160-rapid-cooling-instant-pack"}] /* END_SLD */
    }
  }
};

// Render extended product models card with dedicated upload slot and full parameters
function renderExtendedModelCard(model, categoryName) {
  const isZh = typeof getCatalogLang === "function" && getCatalogLang() === "zh";
  const inquiryLink = `/#inquiry-form?inquiry=1&category=${encodeURIComponent(categoryName)}&model=${encodeURIComponent(/^EPP-(27|31)L$/.test(model.modelNo) ? model.name : model.modelNo || model.name)}&dim=${encodeURIComponent(model.extDim)}&weight=${encodeURIComponent(model.tare || model.capacity)}&hold=${encodeURIComponent(model.hold)}`;
  
  const isCustom = model.categoryType === 'custom';
  const badgeColor = isCustom 
    ? 'bg-amber-950/80 text-amber-300 border-amber-500/30' 
    : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30';
  const statusLabel = isCustom
    ? ('Custom MOQ')
    : (model.modelNo?.startsWith('XLH-') ? 'Standard' : 'In-Stock Ready');

  return `
    <div id="product-model-${eppCode(model)}" data-model-name="${model.modelNo || model.name}" data-model-cap="${model.capacity || model.tare || ''}" class="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1220] p-4 sm:p-5 shadow-lg hover:border-cyan-500/40 transition">
      <!-- Product Slot Header -->
      <div class="mb-3 flex items-start justify-between gap-2">
        <div>
          <div class="flex items-center gap-1.5 flex-wrap mb-1">
            <span class="rounded-md bg-cyan-950/80 px-2 py-0.5 font-sans text-[10px] font-bold text-cyan-400 border border-cyan-500/30">
              ${getCategorySingularName(model.slotId, categoryName)}
            </span>
            ${model.stockStatus ? `
            <span class="rounded-md px-2 py-0.5 font-sans text-[10px] font-bold border ${badgeColor}">
              ${statusLabel}
            </span>` : ''}
            ${model.itemNo ? `<span class="text-[10px] font-mono text-slate-500 font-bold">#${String(model.itemNo).padStart(2, '0')}</span>` : ''}
          </div>
          <h4 class="font-bold text-white text-sm tracking-tight leading-snug">${model.name}</h4>
        </div>
        <span class="text-xs font-mono font-bold text-cyan-300 shrink-0 text-right">${model.capacity || model.tare || ''}</span>
      </div>

      <!-- Dedicated Product Image Upload Slot (Auto-Scaling & Centered) -->
      <div class="w-full mb-3">
        ${getVectorPlaceholder(model.slotId, `${model.name} (${model.extDim})`, false)}
      </div>

      <!-- Specifications Parameter Matrix -->
      <div class="mt-1 space-y-1.5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 text-xs font-mono text-slate-300">
        <div class="flex justify-between">
          <span class="text-slate-500">${"External Dim:"}</span>
          <span class="text-white font-bold">${model.extDim}</span>
        </div>
        ${model.capacity ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Capacity:"}</span>
          <span class="text-slate-200">${model.capacity}</span>
        </div>` : ''}
        ${model.tare ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${model.modelNo?.startsWith("XLH-") ? "Approx. filled weight:" : "Weight / Tare:"}</span>
          <span class="text-cyan-300 font-bold">${model.tare}</span>
        </div>` : ''}
        ${model.shell ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Shell Material:"}</span>
          <span class="text-slate-300">${model.shell}</span>
        </div>` : ''}
        ${model.coolant ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Coolant Core:"}</span>
          <span class="text-slate-300">${model.coolant}</span>
        </div>` : ''}
        ${model.color ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Standard Color:"}</span>
          <span class="text-slate-300 font-sans">${model.color}${model.customColor ? `<small class="block">Shown in ${model.customColor.toLowerCase()} (custom color)</small>` : ""}</span>
        </div>` : ''}
        ${model.density ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Density:"}</span>
          <span class="text-emerald-400 font-semibold">${model.density}</span>
        </div>` : ''}
        ${model.intDim ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Internal Dim:"}</span>
          <span class="text-slate-300">${model.intDim}</span>
        </div>` : ''}
        ${model.wall ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Wall Thickness:"}</span>
          <span class="text-slate-300 font-sans">${model.wall}</span>
        </div>` : ''}
        ${model.config ? `
        <div class="flex justify-between">
          <span class="text-slate-500">${"Configuration:"}</span>
          <span class="text-cyan-300 font-semibold font-sans">${model.config}</span>
        </div>` : ''}
        <div class="flex justify-between">
          <span class="text-slate-500">${model.modelNo?.startsWith("XLH-") ? "PCM:" : "Temp Range:"}</span>
          <span class="text-emerald-400 font-semibold text-right">${model.hold}</span>
        </div>
      </div>

      <!-- Application description & Logo capability -->
      <div class="mt-2.5 text-[11px] text-slate-400 space-y-1">
        <p class="line-clamp-2">
          <span class="text-slate-500 font-semibold">${"Application:"}</span> ${model.app}
        </p>
        ${model.custom ? `
        <p class="text-[10px] text-slate-400">
          <span class="text-slate-500 font-semibold">${"Custom:"}</span> ${model.custom}
        </p>` : ''}
        ${(!model.slotId || !model.slotId.toLowerCase().includes('epp')) ? `
        <p class="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
          <span class="text-cyan-400">●</span> ${"Screen printing available for your logo"}
        </p>` : ''}
      </div>

      <!-- Action Button -->
      <div class="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <span class="text-[11px] text-slate-500 font-medium">${"Factory Direct"}</span>
        <a href="${inquiryLink}" class="inline-flex items-center gap-1 rounded-lg bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 border border-cyan-500/30 transition">
          <span>${model.modelNo?.startsWith("XLH-") ? "Ask about this model" : "Inquiry Model"}</span>
          <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  `;
}

// Global filter state for PCM series
window.currentPcmFilter = 'all';

function renderPcmModelsGrid(filterType = 'all') {
  const mount = document.getElementById("pcmModelsMount");
  if (!mount) return;
  window.currentPcmFilter = filterType;
  const isZh = typeof getCatalogLang === "function" && getCatalogLang() === "zh";

  // Synchronize tab button visual styling
  ['pcmTabAll', 'pcmTabInStock', 'pcmTabCustom'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = 'px-4 py-2 rounded-xl transition text-xs font-semibold text-slate-400 hover:text-white cursor-pointer';
  });
  const activeBtnId = filterType === 'all' ? 'pcmTabAll' : (filterType === 'instock' ? 'pcmTabInStock' : 'pcmTabCustom');
  const activeBtn = document.getElementById(activeBtnId);
  if (activeBtn) {
    activeBtn.className = 'px-4 py-2 rounded-xl transition text-xs font-black bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20 cursor-pointer';
  }

  const allModels = extendedCatalogData.pcm.models;
  const inStockModels = allModels.filter(m => m.categoryType === 'instock');
  const customModels = allModels.filter(m => m.categoryType === 'custom');

  let html = '';

  if (filterType === 'all' || filterType === 'instock') {
    html += `
      <div class="col-span-full rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/60 via-[#0B1528] to-[#09101D] p-5 sm:p-6 shadow-xl mb-2">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-4">
          <div class="flex items-center gap-3">
            <span class="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400 text-xs font-black text-slate-950 shadow-sm">1</span>
            <div>
              <h4 class="text-base sm:text-lg font-bold text-white font-display">
                ${'Part 1: Standard models (#1–18)'}
              </h4>
              <p class="text-[11px] text-cyan-300 font-mono mt-0.5">
                ${'Check fit before developing a new mold'}
              </p>
            </div>
          </div>
          <span class="rounded-full bg-emerald-950/90 border border-emerald-500/40 px-3.5 py-1 text-xs font-mono font-bold text-emerald-300 shadow-sm">
            ${'18 standard models'}
          </span>
        </div>
        <p class="mt-3 text-xs text-slate-300 leading-relaxed">
          ${'Ask about availability, screen printing and lead time for your order.'}
        </p>
      </div>
      ${inStockModels.map(m => renderExtendedModelCard(m, "Reusable Rigid Ice Pack")).join('')}
    `;
  }

  if (filterType === 'all' || filterType === 'custom') {
    html += `
      <div class="col-span-full rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/50 via-[#15121D] to-[#0E101A] p-5 sm:p-6 shadow-xl ${filterType === 'all' ? 'mt-10 mb-2' : 'mb-2'}">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/20 pb-4">
          <div class="flex items-center gap-3">
            <span class="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-slate-950 shadow-sm">2</span>
            <div>
              <h4 class="text-base sm:text-lg font-bold text-white font-display">
                ${'Part 2: Custom & Made-to-Order Models (#19–37 · Subject to MOQ)'}
              </h4>
              <p class="text-[11px] text-amber-300 font-mono mt-0.5">
                ${'Custom Engineered Specifications · Tooling & Chemistry Customization'}
              </p>
            </div>
          </div>
          <span class="rounded-full bg-amber-950/90 border border-amber-500/40 px-3.5 py-1 text-xs font-mono font-bold text-amber-300 shadow-sm">
            ${'19 Custom Models'}
          </span>
        </div>
        <p class="mt-3 text-xs text-slate-300 leading-relaxed">
          ${'Notice: The following items #19–37 are specialized custom-engineered products without standard off-the-shelf inventory. Minimum Order Quantity (MOQ) applies. Please click "Inquiry Model" for custom engineering drawings, quotes, and production lead times.'}
        </p>
      </div>
      ${customModels.map(m => renderExtendedModelCard(m, "Reusable Rigid Ice Pack")).join('')}
    `;
  }

  mount.innerHTML = html;
}

window.filterPcmModels = function(type) {
  renderPcmModelsGrid(type);
};

// Global filter state for Gel, Self-Absorbing, and Water-Injection series
window.currentGelFilter = 'all';

// Helper to render Master Image Box + Sequential Models Information Table for Self-Absorbing & Water-Injection groups
function renderMasterGroupSection(group, categoryTitle, isZh) {
  return `
    <div class="col-span-full rounded-3xl border border-slate-800 bg-[#0B1220] p-5 sm:p-7 shadow-2xl mb-8">
      <!-- Group Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div class="flex items-center gap-2 mb-1 flex-wrap">
            <span class="rounded bg-cyan-950 px-2.5 py-0.5 text-[11px] font-mono font-bold text-cyan-300 border border-cyan-500/30">
              ${group.tag || 'TECHNICAL SPECIFICATIONS'}
            </span>
            <span class="text-xs font-mono text-emerald-400 font-bold">${group.models.length} ${'Sequential Models'}</span>
          </div>
          <h4 class="text-base sm:text-lg font-bold text-white font-display">${group.title}</h4>
          <p class="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">${group.desc}</p>
        </div>
      </div>

      <!-- 1 Master Photo Upload Slot (Prominent Showcase Box) -->
      <div class="mb-6">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold text-cyan-300 font-mono tracking-wide uppercase">
            [${'Group Master Showcase Slot · Click to Upload'}]
          </span>
          <span class="text-[11px] text-slate-400 font-mono">
            ${'Auto-fit, centering & persistent upload'}
          </span>
        </div>
        ${getVectorPlaceholder(group.slotId, group.title, true)}
      </div>

      <!-- Models Sequential Information (Desktop Table & Mobile Cards) -->
      <div class="mt-6">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h5 class="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>
            ${'Sequential Specifications Matrix (Models listed in order):'}
          </h5>
          <span class="text-[11px] font-mono text-slate-400">${'Factory Direct Sourcing · OEM Silk-Screen Logo'}</span>
        </div>

        <!-- Desktop High-Density Table View -->
        <div class="hidden md:block overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80 shadow-inner">
          <table class="w-full text-left text-xs text-slate-300 border-collapse">
            <thead>
              <tr class="border-b border-slate-800 bg-[#070D18] text-[11px] font-mono font-bold text-cyan-300 uppercase">
                <th class="py-3 px-3.5 w-12 text-center">#</th>
                <th class="py-3 px-3.5">${'Model Code / Name'}</th>
                <th class="py-3 px-3.5">${'Format / Cells'}</th>
                <th class="py-3 px-3.5">${'Dimensions'}</th>
                <th class="py-3 px-3.5">${'Weight (Dry / Active)'}</th>
                <th class="py-3 px-3.5">${'Material & Architecture'}</th>
                <th class="py-3 px-3.5">${'Recommended Application'}</th>
                <th class="py-3 px-3.5 text-right w-24">${'Action'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/60 font-sans">
              ${group.models.map((m, idx) => {
                const inquiryLink = `/#inquiry-form?inquiry=1&category=${encodeURIComponent(categoryTitle)}&model=${encodeURIComponent(m.modelNo || m.name)}&dim=${encodeURIComponent(m.extDim || '')}&weight=${encodeURIComponent(m.hydrated || m.tare || '')}`;
                const modelCodeId = (m.modelNo === 'SLD-160' ? m.name : m.modelNo || m.name).toLowerCase().replace(/[^a-z0-9]/g, '-');
                return `
                  <tr id="product-model-${modelCodeId}" data-model-name="${m.modelNo || m.name}" class="hover:bg-cyan-950/40 transition group scroll-mt-28">
                    <td class="py-3 px-3.5 text-center font-mono font-bold text-slate-500 group-hover:text-cyan-400">
                      #${String(m.itemNo || (idx + 1)).padStart(2, '0')}
                    </td>
                    <td class="py-3 px-3.5 font-bold text-white whitespace-nowrap">
                      <div class="text-xs font-mono text-cyan-300 font-bold">${m.modelNo}</div>
                      <div class="text-[11px] text-slate-400 font-normal mt-0.5">${m.name}</div>
                    </td>
                    <td class="py-3 px-3.5 font-mono text-slate-300 whitespace-nowrap">${m.cells || m.capacity || '—'}</td>
                    <td class="py-3 px-3.5 font-mono text-white whitespace-nowrap font-medium">${m.extDim}</td>
                    <td class="py-3 px-3.5 font-mono whitespace-nowrap">
                      <span class="text-cyan-300 font-bold">${m.hydrated || m.tare || ''}</span>
                      ${m.dry ? `<span class="text-slate-500 text-[10px] block font-mono">(${'Dry:'} ${m.dry})</span>` : ''}
                    </td>
                    <td class="py-3 px-3.5 text-[11px] text-slate-300 max-w-[190px]">${m.shell || m.coolant || ''}</td>
                    <td class="py-3 px-3.5 text-[11px] text-slate-400 max-w-[210px]">${m.app}</td>
                    <td class="py-3 px-3.5 text-right whitespace-nowrap">
                      <a href="${inquiryLink}" class="inline-flex items-center gap-1 rounded-lg bg-cyan-400/10 px-2.5 py-1 text-[11px] font-bold text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 border border-cyan-500/30 transition">
                        <span>${'Inquiry'}</span>
                        <svg class="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
                      </a>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <!-- Mobile Responsive Cards View -->
        <div class="md:hidden space-y-3">
          ${group.models.map((m, idx) => {
            const inquiryLink = `/#inquiry-form?inquiry=1&category=${encodeURIComponent(categoryTitle)}&model=${encodeURIComponent(m.modelNo || m.name)}&dim=${encodeURIComponent(m.extDim || '')}&weight=${encodeURIComponent(m.hydrated || m.tare || '')}`;
            const modelCodeId = (m.modelNo === 'SLD-160' ? m.name : m.modelNo || m.name).toLowerCase().replace(/[^a-z0-9]/g, '-');
            return `
              <div id="product-model-m-${modelCodeId}" data-model-name="${m.modelNo || m.name}" class="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2 scroll-mt-28">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-xs font-bold text-cyan-400">#${String(m.itemNo || (idx + 1)).padStart(2, '0')}</span>
                    <span class="font-mono font-bold text-white text-xs">${m.modelNo}</span>
                  </div>
                  <span class="font-mono text-xs font-bold text-cyan-300">${m.hydrated || m.tare || ''}</span>
                </div>
                <div class="text-xs text-slate-300 font-medium">${m.name}</div>
                <div class="grid grid-cols-2 gap-1.5 text-[11px] font-mono text-slate-400 border-t border-slate-800/60 pt-2">
                  <div>${'Dim:'} <span class="text-white">${m.extDim}</span></div>
                  <div>${'Format:'} <span class="text-slate-200">${m.cells || m.capacity || '—'}</span></div>
                </div>
                <div class="text-[11px] text-slate-400">${m.app}</div>
                <div class="pt-1.5 flex justify-end">
                  <a href="${inquiryLink}" class="inline-flex items-center gap-1 rounded-lg bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 border border-cyan-500/30 transition">
                    <span>${'Inquiry Model'}</span>
                    <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
                  </a>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function sheetGroup(group, title, tip) {
  const photo = getStoredImages()[group.slotId];
  return `<section class="sheet-group">
    <div class="sheet-info">
      <h4>${title}</h4><p>${tip}</p>
      <img src="${photo}" alt="${title} — series reference photo">
      <small>Series reference photo</small>
    </div>
    <table aria-label="${title}">
      <thead><tr><th>Model</th><th>Format</th><th>Dimensions</th><th>Dry</th><th>Hydrated</th><th>Inquiry</th></tr></thead>
      <tbody>${group.models.map(m=>{
        const params=new URLSearchParams({inquiry:1,category:'Water-Activated Ice Sheets',model:m.modelNo,dim:m.extDim,weight:'Approx. '+m.dry+' dry / '+m.hydrated+' hydrated'});
        const code=m.modelNo.split(' ')[0]+(m.modelNo.startsWith('ZXD-1200')?' · Type '+m.modelNo.slice(-1):'');
        return `<tr id="product-model-${eppCode(m)}" data-model-name="${m.modelNo}">
          <th scope="row">${code}</th>
          <td data-label="Format">${m.cells.replace('1 Single Cell','1 cell')}</td>
          <td data-label="Dimensions">${m.extDim}</td>
          <td data-label="Dry">${m.dry}</td>
          <td data-label="Hydrated">${m.hydrated}</td>
          <td><a href="/#inquiry-form?${params}" aria-label="Ask about ${code}">Inquire →</a></td>
        </tr>`;
      }).join('')}</tbody>
    </table>
  </section>`;
}

function gelCard(m) {
  const params = new URLSearchParams({inquiry:1,category:'Gel Ice Pack',model:m.modelNo,dim:m.extDim,weight:m.tare,hold:m.hold});
  return `<article class="gel-card" id="product-model-${eppCode(m)}" data-model-name="${m.modelNo}" data-model-cap="${m.capacity}">
    <h4>${m.modelNo}<span class="float-right text-cyan-300">${m.tare}</span></h4>
    <div>${getVectorPlaceholder(m.slotId,m.name,false)}</div>
    <dl>
      <div><dt>Dimensions</dt><dd>${m.extDim}</dd></div>
      ${m.intDim?.startsWith('Thickness:') ? '<div><dt>Thickness</dt><dd>'+m.intDim.slice(10)+'</dd></div>' : ''}
      <div><dt>Pouch</dt><dd>${m.shell}</dd></div>
      <div><dt>Gel grade</dt><dd>${m.hold}</dd></div>
    </dl>
    <a href="/#inquiry-form?${params}">Ask about ${m.modelNo} →</a>
  </article>`;
}

function renderGelModelsGrid(filterType = 'all') {
  const mount = document.getElementById("gelModelsMount");
  if (!mount) return;
  window.currentGelFilter = filterType;
  const isZh = typeof getCatalogLang === "function" && getCatalogLang() === "zh";

  // Synchronize tab button visual styling
  ['gelTabAll', 'gelTabGel', 'gelTabSelf', 'gelTabWater', 'gelTabInstant'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = 'px-4 py-2 rounded-xl transition text-xs font-semibold text-slate-400 hover:text-white cursor-pointer';
  });
  const activeBtnId = filterType === 'all' ? 'gelTabAll' : (filterType === 'gel' ? 'gelTabGel' : (filterType === 'self' ? 'gelTabSelf' : (filterType === 'water' ? 'gelTabWater' : 'gelTabInstant')));
  const activeBtn = document.getElementById(activeBtnId);
  if (activeBtn) {
    activeBtn.className = 'px-4 py-2 rounded-xl transition text-xs font-black bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20 cursor-pointer';
  }

  let html = '';

  // ================= (I) GEL ICE PACKS SERIES (MODELS #1–13) =================
  if (filterType === 'all' || filterType === 'gel') {
    const gelModels = extendedCatalogData.gel.models;
    html += `
      <div class="mb-6">
        <h3 class="text-xl font-bold text-white">Compare 13 gel ice packs</h3>
        <p class="mt-2 text-slate-300">The grade refers to the coolant. Verify the temperature of your goods with a packed shipment test under expected transit conditions.</p>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-12">
        ${gelModels.map(gelCard).join('')}
      </div>
    `;
  }

  // ================= (II) SELF-ABSORBING ICE PACK SERIES (MODELS #1–24) =================
  if (filterType === 'all' || filterType === 'self') {
    const sheets=extendedCatalogData.selfAbsorbing;
    html += `<div class="sheet-list">
      <h3>Compare 23 water-activated ice sheets</h3>
      <p>Use dry weight for inbound shipping estimates. Allow for extra weight and space after soaking. Both weights are approximate. For food-contact applications, specify the contact surface, food type, time, temperature and destination market so we can check the available documentation.</p>
      ${sheetGroup(sheets.group1,'ZXD pre-cut sheets & strips','For narrow gaps, compare strip width with the clearance beside your product.')}
      ${sheetGroup(sheets.group2,'ZXD multi-cell sheets','Match the cell layout to the folds around your goods. Allow space for expansion at the folds.')}
      ${sheetGroup(sheets.group3,'SCX composite sheets','Compare compact sheets for small parcels with larger grids for lining the sides of a box.')}
      <h3>Preparing a sample</h3>
      <p>Soak in clean water, typically for 3–5 minutes. Follow the model instructions for freezing and conditioning. Test the packed shipment over your expected transit time to verify product temperature.</p>
      </div>
    `;
  }

  // ================= (III) WATER-INJECTION ICE PACK SERIES (MODELS #1–5) =================
  if (filterType === 'all' || filterType === 'water') {
    const zsd = extendedCatalogData.waterInjection.group1;
    html += `<div class="sheet-list">
      <h3>Compare five ZSD pouch sizes</h3>
      <p>Choose a fill volume and check the space available in your box. Filled weights are approximate. For freight estimates, request the dry carton weight and dimensions.</p>
      <section class="sheet-group">
        <div class="sheet-info">
          <h4>PE pouch with a one-way inlet</h4>
          <img src="${getStoredImages()[zsd.slotId]}" alt="A selection of ZSD water-fillable ice packs">
          <small>Selected sizes shown. See the table for all five models.</small>
        </div>
        <table aria-label="ZSD water-fillable ice pack sizes">
          <thead><tr><th>Model</th><th>Dimensions</th><th>Fill volume</th><th>Approx. filled weight</th><th>Inquiry</th></tr></thead>
          <tbody>${zsd.models.map(m=>{
            const params = new URLSearchParams({inquiry:1, category:'Water-Fillable Ice Packs',model:m.modelNo,dim:m.extDim,capacity:m.capacity,weight:m.tare});
            return `<tr id="product-model-${eppCode(m)}" data-model-name="${m.modelNo}">
              <th scope="row">${m.modelNo}</th>
              <td data-label="Dimensions">${m.extDim}</td>
              <td data-label="Fill volume">${m.capacity}</td>
              <td class="text-teal-300 font-semibold" data-label="Approx. filled weight">${m.tare.replace(/^Approx[.] | filled$/g,'')}</td>
              <td><a href="/#inquiry-form?${params}" aria-label="Ask about ${m.modelNo}">Inquire →</a></td>
            </tr>`;
          }).join('')}</tbody>
        </table>
      </section>
      <h3>Before you order</h3>
      <p>Follow the filling instructions for your chosen model. Check the closure, leave room for expansion and measure the frozen pouch before finalizing your packaging.</p>
      <p class="mt-3">For seafood or meal kits, test a loaded parcel over the longest expected route. Share your temperature limits, transit time and available space for a sample recommendation.</p>
      <a class="inline-block mt-4 text-cyan-300 underline" href="/#inquiry-form?inquiry=1&amp;category=Water-Fillable+Ice+Packs&amp;series=ZSD">Request a ZSD sample →</a>
    </div>
    `;
  }

  // ================= (IV) INSTANT COOLING ICE PACK SERIES (MODEL #1 · SLD-160) =================
  if (filterType === 'all' || filterType === 'instant') {
    const pack = extendedCatalogData.instantCooling.group1.models[0];
    const query = new URLSearchParams({inquiry:1,category:'Instant Cold Packs',model:pack.modelNo,dim:pack.extDim,weight:pack.tare});
    html += `<article id="${pack.id}" data-model-name="${pack.modelNo}" class="rounded-2xl border border-slate-800 bg-[#0b1526] p-5 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
      <figure>
        <img class="w-full object-contain rounded-xl bg-white h-64 sm:h-96" src="/images/${pack.photo}" alt="SLD-160 single-use instant cold pack">
        <figcaption class="mt-3 text-sm text-center text-slate-300">Reference photo. Confirm the label and packaging with a sample.</figcaption>
      </figure>
      <div>
        <h3 class="text-white text-2xl font-bold">${pack.modelNo} <span class="text-cyan-300">Instant Cold Pack</span></h3>
        <dl class="my-4 text-slate-300 divide-y divide-slate-700">
          ${[['Dimensions',pack.extDim],['Weight',pack.tare],['Pouch material',pack.shell],['Use',pack.format]].map(([k,v])=>`<div class="flex justify-between gap-2 py-3"><dt>${k}</dt><dd class="font-bold text-white">${v}</dd></div>`).join('')}
        </dl>
        <p class="text-slate-300 leading-relaxed">Activate only when needed. Follow the label for handling and disposal. Do not reuse the pack.</p>
        <a href="/#inquiry-form?${query}" class="inline-block mt-5 rounded-full bg-cyan-400 text-slate-950 font-bold px-5 py-3 hover:bg-cyan-300">Ask about SLD-160 →</a>
      </div>
    </article>
    <section class="sheet-list">
      <h3>Before you order</h3>
      <p>Share your intended use, quantity and destination. Ask for the matching safety data sheet and check current transport requirements with your carrier.</p>
      <p class="mt-3">For parcels that need a controlled temperature throughout transit, compare <a href="/catalog#gel-packs" class="text-cyan-300 underline">gel ice packs</a> and <a href="/catalog#pcm" class="text-cyan-300 underline">reusable rigid ice packs</a> in a loaded shipment test.</p>
    </section>
    `;
  }

  mount.innerHTML = html;
}

window.filterGelModels = function(type) {
  renderGelModelsGrid(type);
};

// Render Master Upload Slots & Product Models for all extended catalog sections
function renderAllExtendedCatalogSlots() {
  // 1. EPP Insulated Boxes
  const eppModels = document.getElementById("eppModelsMount");
  if(eppModels)eppModels.innerHTML=extendedCatalogData.epp.models.map(m=>{
    const href=getInquiryHref({categoryName:'EPP Insulated Boxes',seriesTitle:m.config},m);
    const fields=[['Nominal size',m.capacity],['Outside',m.extDim],['Inside',m.intDim],['Tare weight',m.tare],['Nominal wall',m.wall],['Color',m.color]];
    return `<article class="scroll-mt-36 bg-slate-900 rounded-2xl border border-slate-700 p-5 flex flex-col" id="product-model-${eppCode(m)}" data-model-name="${m.name}">
    <a class="epp-photo" href="/images/catalog-uploads/${m.slotId}.webp" target="_blank" rel="noopener" aria-label="Open original photo of ${m.name} in a new tab">
      <img loading="lazy" src="/images/catalog-uploads/${m.slotId}.webp" alt="${m.name} expanded polypropylene box">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>
    </a>
    <h3 class="mt-5 mb-3 text-xl font-bold text-white">${m.modelNo} <span class="block text-base font-normal text-cyan-300">${m.config}</span></h3>
    <dl class="text-base text-slate-100 mb-4">${fields.map(([k,v])=>`<div class="flex justify-between gap-2 py-2 border-t border-slate-800"><dt class="text-slate-400">${k}</dt><dd class="text-right">${v}</dd></div>`).join('')}</dl>
    <a class="mt-auto font-bold text-cyan-300 hover:underline" href="${href}">Request a quote →</a></article>`
  }).join('');

  // 2. Reusable Rigid Ice Packs
  const pcmHero = document.getElementById("pcmHeroSlotMount");
  if (pcmHero) pcmHero.innerHTML = getVectorPlaceholder(extendedCatalogData.pcm.hero.slotId, extendedCatalogData.pcm.hero.label, true);
  renderPcmModelsGrid(window.currentPcmFilter || 'all');

  // 3. Water-Activated Cooling Sheets
  const waterHero = document.getElementById("waterHeroSlotMount");
  if (waterHero) waterHero.innerHTML = getVectorPlaceholder(extendedCatalogData.water.hero.slotId, extendedCatalogData.water.hero.label, true);
  const waterSpecs = document.getElementById("waterSpecsSlotMount");
  if (waterSpecs) waterSpecs.innerHTML = getVectorPlaceholder(extendedCatalogData.water.specs.slotId, extendedCatalogData.water.specs.label, false);
  const waterAcc = document.getElementById("waterAccSlotMount");
  if (waterAcc) waterAcc.innerHTML = getVectorPlaceholder(extendedCatalogData.water.acc.slotId, extendedCatalogData.water.acc.label, false);
  const waterModels = document.getElementById("waterModelsMount");
  if (waterModels) {
    waterModels.innerHTML = extendedCatalogData.water.models.map(m => renderExtendedModelCard(m, "Water-Activated Cooling Sheet")).join('');
  }

  renderGelModelsGrid(window.currentGelFilter || 'all');

  // 6. Trolley & Outdoor Mobile Refrigerated Series (Dedicated Upload Slots)
  const trolleyHP28 = document.getElementById("trolleyHP28LGSlotMount");
  if (trolleyHP28) trolleyHP28.innerHTML = getVectorPlaceholder("img-trolley-hp28lg", "HP-28LG (440 × 315 × 410 mm)", false);
  const trolleyHP38 = document.getElementById("trolleyHP38LGSlotMount");
  if (trolleyHP38) trolleyHP38.innerHTML = getVectorPlaceholder("img-trolley-hp38lg", "HP-38LG (480 × 300 × 460 mm)", false);
  const trolleyHP65 = document.getElementById("trolleyHP65LGSlotMount");
  if (trolleyHP65) trolleyHP65.innerHTML = getVectorPlaceholder("img-trolley-hp65lg", "HP-65LG (490 × 450 × 510 mm)", false);
}

// Global window exposure
window.getVectorPlaceholder = getVectorPlaceholder;
window.handleImageFile = handleImageFile;
window.removeStoredImage = removeStoredImage;
window.clearAllUploadedImages = clearAllUploadedImages;
window.renderCoolerCatalog = renderCoolerCatalog;
window.renderAllExtendedCatalogSlots = renderAllExtendedCatalogSlots;
window.renderPcmModelsGrid = renderPcmModelsGrid;
window.renderGelModelsGrid = renderGelModelsGrid;

// Auto-initialize when DOM ready
document.addEventListener("DOMContentLoaded", () => {
  const initialLang = getCatalogLang();
  setCatalogLanguage(initialLang);
  updatePhotoCountBadge();
  initCatalogQuickSearch();
  initCatalogImagePersistence();
});

// Also trigger persistence loader immediately in case script runs after DOM ready
if (document.readyState === "complete" || document.readyState === "interactive") {
  initCatalogImagePersistence();
}

// ============================================================================
// HIGH-PRECISION QUICK SEARCH & BILINGUAL CATALOG NAVIGATION ENGINE
// ============================================================================

let CATALOG_SEARCH_INDEX = [];

function buildCatalogSearchIndex() {
  const index = [];

  for(const p of coolerProducts){
    const bag=p.model==='HWBD-10',label=bag?'Insulated Cooler Bags':'Insulated Cooler Boxes';
    index.push({id:p.id,name:p.model,capacity:p.capacity,seriesTitle:p.subseries.slice(4),categoryEn:label,categoryZh:label,categoryKey:bag?'cooler-bags':'cooler-boxes',dim:p.extDim,weight:p.weight,hold:'',app:p.app,sectionId:bag?'cooler-bags':'cooler-box-catalog'});
  }
  // 3. Extended Categories (EPP, PCM, Gel, Self-Absorbing, Water-Injection, Instant)
  if (typeof extendedCatalogData !== "undefined") {
    // 3a. EPP Insulated Boxes
    if (extendedCatalogData.epp && extendedCatalogData.epp.models) {
      extendedCatalogData.epp.models.forEach(m => {
        const idCode = eppCode(m);
        index.push({
          id: "product-model-" + idCode,
          name: m.name,
          capacity: m.capacity || m.tare || "",
          categoryEn: "EPP Insulated Box",
          categoryZh: "EPP Insulated Boxes",
          categoryKey: "epp",
          dim: m.extDim || "",
          weight: m.tare || "",
          hold: m.hold || "",
          app: m.app || "",
          sectionId: "epp"
        });
      });
    }

    // 3b. Reusable Rigid Ice Packs
    if (extendedCatalogData.pcm && extendedCatalogData.pcm.models) {
      extendedCatalogData.pcm.models.forEach(m => {
        const idCode = eppCode(m);
        index.push({
          id: "product-model-" + idCode,
          name: m.name,
          capacity: m.capacity || m.tare || "",
          categoryEn: "Reusable Rigid Ice Pack",
          categoryZh: "PCM Ice Bricks",
          categoryKey: "pcm",
          dim: m.extDim || "",
          weight: m.tare || "",
          hold: m.hold || "",
          app: m.app || "",
          sectionId: "pcm"
        });
      });
    }

    // 3c. Gel Ice Packs (#1–13)
    if (extendedCatalogData.gel && extendedCatalogData.gel.models) {
      extendedCatalogData.gel.models.forEach(m => {
        const idCode = eppCode(m);
        index.push({
          id: "product-model-" + idCode,
          name: m.name,
          capacity: m.capacity || m.tare || "",
          categoryEn: "Gel Ice Pack",
          categoryZh: "Gel Ice Packs",
          categoryKey: "gel-packs",
          dim: m.extDim || "",
          weight: m.tare || "",
          hold: m.hold || "",
          app: m.app || "",
          sectionId: "gel-packs"
        });
      });
    }

    // 3d. Water-Activated Ice Sheets (ZXD & SCX Series)
    if (extendedCatalogData.selfAbsorbing) {
      ['group1', 'group2', 'group3'].forEach(gKey => {
        const grp = extendedCatalogData.selfAbsorbing[gKey];
        if (grp && grp.models) {
          grp.models.forEach(m => {
            const idCode = eppCode(m);
            index.push({
              id: "product-model-" + idCode,
              name: `${m.modelNo} · ${m.extDim}`,
              capacity: m.cells || m.hydrated || m.capacity || "",
              categoryEn: "Water-Activated Ice Sheet",
              categoryZh: "Water-Activated Sheets",
              categoryKey: "water-activated",
              dim: m.extDim || "",
              weight: m.hydrated || m.dry || "",
              hold: "",
              app: m.app || "",
              sectionId: "gel-packs"
            });
          });
        }
      });
    }

    // 3e. Water-Fillable Ice Packs (ZSD Series)
    if (extendedCatalogData.waterInjection && extendedCatalogData.waterInjection.group1) {
      extendedCatalogData.waterInjection.group1.models.forEach(m => {
        const idCode = eppCode(m);
        index.push({
          id: "product-model-" + idCode,
          name: `${m.modelNo} (${m.name})`,
          capacity: m.capacity || m.hydrated || "",
          categoryEn: "Water-Fillable Ice Pack",
          categoryZh: "Water-Fillable Ice Packs",
          categoryKey: "water-fillable",
          dim: m.extDim || "",
          weight: m.tare,
          hold: "",
          app: m.app || "",
          sectionId: "gel-packs"
        });
      });
    }

    // 3f. Instant Cooling Ice Packs (SLD Series)
    if (extendedCatalogData.instantCooling && extendedCatalogData.instantCooling.group1) {
      extendedCatalogData.instantCooling.group1.models.forEach(m => {
        
        index.push({
          id: m.id,
          name: `${m.modelNo} (${m.name})`,
          capacity: m.capacity || m.tare || "",
          categoryEn: "Instant Cold Pack",
          categoryZh: "Instant Cold Packs",
          categoryKey: "instant-packs",
          dim: m.extDim || "",
          weight: m.tare || "",
          hold: m.hold || "",
          app: m.app || "",
          sectionId: "gel-packs"
        });
      });
    }
  }

  document.querySelectorAll('[data-extra-cooler]').forEach(el => index.push({
    id:el.id,name:el.dataset.extraCooler,capacity:el.dataset.cap,categoryKey:'cooler-boxes',categoryEn:'Cooler Box',categoryZh:'Cooler Box',sectionId:'cooler-box-catalog'
  }));
  CATALOG_SEARCH_INDEX = index;
}

// Accurate fuzzy scoring algorithm
function scoreCatalogProduct(p, query) {
  const qRaw = query.trim().toLowerCase();
  if (!qRaw) return 0;
  const qClean = qRaw.replace(/[^a-z0-9]/g, "");
  if (!qClean) return 0;

  const nameClean = (p.name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const capClean = (p.capacity || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const nameRaw = (p.name || "").toLowerCase();
  const capRaw = (p.capacity || "").toLowerCase();
  const appRaw = (p.app || "").toLowerCase();
  const catEn = (p.categoryEn || "").toLowerCase();
  const catZh = (p.categoryZh || "").toLowerCase();

  let score = 0;

  // 1. Exact clean match
  if (nameClean === qClean) {
    score += 500;
  }
  // 2. Exact match with trailing "l" (e.g. user typed "hp-300", model is "hp-300l")
  else if (nameClean === qClean + "l" || nameClean === qClean + "tl") {
    score += 450;
  }
  // 3. Name starts with query
  else if (nameClean.startsWith(qClean)) {
    score += 350;
  }
  // 4. Name contains query
  else if (nameClean.includes(qClean)) {
    score += 250;
  }

  // 5. Numerical accuracy: check extracted numbers
  const qNums = qRaw.match(/\d+/g);
  const pNums = nameRaw.match(/\d+/g);
  if (qNums && pNums) {
    const qMainNum = qNums[0];
    const pMainNum = pNums[0];
    if (qMainNum === pMainNum) {
      score += 200; // Same core model number! (e.g. 300 === 300, not 30)
    }
  }

  // 6. Capacity matching
  if (capClean === qClean || capClean.startsWith(qClean)) {
    score += 220;
  } else if (capClean.includes(qClean)) {
    score += 140;
  }

  // 7. Substring matches
  if (nameRaw.includes(qRaw)) score += 80;
  if (capRaw.includes(qRaw)) score += 60;
  if (appRaw.includes(qRaw)) score += 30;
  if (catEn.includes(qRaw) || catZh.includes(qRaw)) score += 20;

  return score;
}

// Language helpers
function getCatalogLang() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get("lang");
    if (paramLang === "zh" || paramLang === "en") {
      try { localStorage.setItem("coldpackpro_lang", paramLang); } catch(e) {}
      return paramLang;
    }
    const stored = localStorage.getItem("coldpackpro_lang");
    if (stored === "zh" || stored === "en") return stored;
  } catch(e) {}
  const htmlLang = document.documentElement.lang;
  if (htmlLang && htmlLang.startsWith("zh")) return "zh";
  return "en";
}

function setCatalogLanguage(lang) {
  const targetLang = (lang === "zh" || lang === "en") ? lang : "en";
  try {
    localStorage.setItem("coldpackpro_lang", targetLang);
  } catch(e) {}
  document.documentElement.lang = targetLang;

  if (typeof applyCatalogLanguage === "function") {
    applyCatalogLanguage(targetLang);
  }

  updateCatalogLangUI(targetLang);

  const activePill = document.querySelector(".filter-pill.active-pill");
  const filterId = activePill ? activePill.getAttribute("data-filter") || "all" : "all";
  const searchInput = document.getElementById("coolerSearchInput");
  const q = searchInput ? searchInput.value : "";
  renderCoolerCatalog(filterId, q);

  if (typeof renderAllExtendedCatalogSlots === "function") {
    renderAllExtendedCatalogSlots();
  }

  // Refresh isolated category indicator and bottom switcher texts
  if (typeof window.switchCatalogCategory === "function" && typeof window.getCurrentCatalogCategory === "function") {
    window.switchCatalogCategory(window.getCurrentCatalogCategory(), false);
  }
}

function updateCatalogLangUI(lang) {
  const isZh = lang === "zh";
  const btnZh = document.getElementById("catalog-lang-btn-zh");
  const btnEn = document.getElementById("catalog-lang-btn-en");
  const searchInput = document.getElementById("quickSearchInput");
  const clearBtn = document.getElementById("quickSearchClearBtn");

  if (btnZh && btnEn) {
    if (isZh) {
      btnZh.className = "rounded-full px-2.5 py-1 text-[11px] font-bold transition flex items-center gap-1 bg-cyan-950 border border-cyan-500/40 text-cyan-300 shadow-sm";
      btnEn.className = "rounded-full px-2.5 py-1 text-[11px] font-semibold transition text-slate-400 hover:text-white";
    } else {
      btnEn.className = "rounded-full px-2.5 py-1 text-[11px] font-bold transition flex items-center gap-1 bg-cyan-950 border border-cyan-500/40 text-cyan-300 shadow-sm";
      btnZh.className = "rounded-full px-2.5 py-1 text-[11px] font-semibold transition text-slate-400 hover:text-white";
    }
  }

  if (searchInput) {
    searchInput.placeholder = "Search model or capacity (e.g. HP-300, 65L)...";
    searchInput.title = "Search model or capacity to locate product";
  }

  if (clearBtn) {
    clearBtn.title = "Clear search";
  }

  // If popover is currently visible, re-render results
  if (searchInput && searchInput.value.trim()) {
    handleQuickSearchInput(searchInput.value);
  }
}

// Live search input handler
function handleQuickSearchInput(val) {
  const popover = document.getElementById("quickSearchResultsPopover");
  const clearBtn = document.getElementById("quickSearchClearBtn");
  if (!popover) return;

  const query = (val || "").trim();
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", query.length === 0);
    clearBtn.classList.toggle("flex", query.length > 0);
  }

  if (!query) {
    popover.classList.add("hidden");
    popover.innerHTML = "";
    return;
  }

  if (CATALOG_SEARCH_INDEX.length === 0) {
    buildCatalogSearchIndex();
  }

  const isZh = getCatalogLang() === "zh";

  // Score & sort all products
  const scored = CATALOG_SEARCH_INDEX
    .map(p => ({ product: p, score: scoreCatalogProduct(p, query) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    popover.innerHTML = `
      <div class="px-4 py-5 text-center bg-[#0C1425] rounded-xl border border-slate-700/80 shadow-md">
        <div class="text-xs font-semibold text-slate-200">
          ${`No model found for <span class="font-bold text-cyan-300">"${query}"</span>`}
        </div>
        <div class="mt-1.5 text-[11px] text-slate-400">
          ${"Try searching model code like 250, HP-300, XLD, XLH, or capacity like 65L, 500g"}
        </div>
      </div>
    `;
    popover.classList.remove("hidden");
    return;
  }

  const topItems = scored.slice(0, 7);

  let html = `
    <div class="flex items-center justify-between border-b border-cyan-500/30 bg-[#070E1B] px-3.5 py-2.5 rounded-t-xl mb-2">
      <div class="flex items-center gap-2">
        <span class="inline-flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
        <span class="text-[11px] font-mono font-bold tracking-wider text-cyan-300 uppercase">
          ${'MATCHING PRODUCTS (CLICK TO JUMP)'}
        </span>
      </div>
      <span class="text-[10px] font-mono font-bold text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/40">
        ${scored.length} ${'Matches'}
      </span>
    </div>
    <div class="space-y-1.5">
  `;

  topItems.forEach((item, idx) => {
    const p = item.product;
    const catLabel = isZh ? p.categoryZh : p.categoryEn;
    const isTop = idx === 0;

    let badgeClass = 'bg-cyan-950 text-cyan-300 border-cyan-500/40';
    if (p.categoryKey === 'gel-packs') {
      badgeClass = 'bg-cyan-950 text-cyan-300 border-cyan-400/50';
    } else if (p.categoryKey === 'pcm') {
      badgeClass = 'bg-blue-950 text-blue-300 border-blue-400/50';
    } else if (p.categoryKey === 'epp') {
      badgeClass = 'bg-emerald-950 text-emerald-300 border-emerald-400/50';
    } else if (p.categoryKey === 'cooler-boxes') {
      badgeClass = 'bg-indigo-950 text-indigo-300 border-indigo-400/50';
    }

    html += `
      <div
        onclick="jumpToCatalogProduct('${p.id}', '${p.sectionId}', '${p.categoryKey || ''}')"
        class="group flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-all duration-200 bg-[#121B2F] hover:bg-[#1B2845] border border-slate-700/80 hover:border-cyan-400 shadow-sm hover:shadow-cyan-500/20 ${isTop ? 'ring-1 ring-cyan-400/40' : ''}"
      >
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap mb-1">
            <span class="truncate text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
              ${p.name}
            </span>
            <span class="rounded-md px-2 py-0.5 text-[9px] font-bold border shrink-0 ${badgeClass}">
              ${catLabel}
            </span>
          </div>
          <div class="flex items-center gap-2 text-[11px] font-mono">
            <span class="text-amber-400 font-bold bg-amber-950/80 px-1.5 py-0.2 rounded border border-amber-500/30">
              ${p.capacity}
            </span>
            ${p.dim ? `<span class="truncate text-slate-300 font-medium">• ${p.dim}</span>` : ''}
          </div>
        </div>
        <div class="shrink-0 flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all duration-200">
          <svg class="h-3.5 w-3.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
        </div>
      </div>
    `;
  });

  html += `</div>`;
  popover.innerHTML = html;
  popover.classList.remove("hidden");
}

// Navigate and highlight targeted product with multi-tier category routing
function jumpToCatalogProduct(elementId, sectionId, categoryKey) {
  const popover = document.getElementById("quickSearchResultsPopover");
  if (popover) popover.classList.add("hidden");

  // Determine category key
  elementId=({'product-model-sld-160':'product-model-sld-160-rapid-cooling-instant-pack','product-model-epp-27l':'product-model-epp-27l-bare','product-model-epp-31l':'product-model-epp-31l-pan'})[elementId]||elementId;
  let catKey = categoryKey;
  if (!catKey) {
    const idLower = (elementId || "").toLowerCase();
    if (sectionId === 'cooler-bags' || idLower.includes('hwbd')) {
      catKey = 'cooler-bags';
    } else if (sectionId === 'epp' || idLower.includes('epp')) {
      catKey = 'epp';
    } else if (sectionId === 'pcm' || idLower.includes('pcm') || idLower.includes('xlh')) {
      catKey = 'pcm';
    } else if (sectionId === 'gel-packs' || idLower.includes('xld') || idLower.includes('nwip') || idLower.includes('zhb') || idLower.includes('zxd') || idLower.includes('scx') || idLower.includes('zsd') || idLower.includes('sld') || idLower.includes('gel')) {
      catKey = 'gel-packs';
    } else if (sectionId === 'trolley' || sectionId === 'cooler-box-catalog') {
      catKey = 'cooler-boxes';
    } else {
      catKey = 'cooler-boxes';
    }
  }

  catKey = window.catalogModelCategory?.(elementId || "") || catKey;
  // 1. Switch active category view in category-navigator so the section is visible
  if (typeof window.switchCatalogCategory === 'function') {
    window.switchCatalogCategory(catKey, false);
  }

  // 2. Reset filters inside category to 'all' so the card is rendered and not filtered out
  if (catKey === 'gel-packs' && typeof window.filterGelModels === 'function') {
    window.filterGelModels('gel');
  }
  if (catKey === 'pcm' && typeof window.filterPcmModels === 'function') {
    window.filterPcmModels('all');
  }
  if (catKey === 'cooler-boxes' && typeof window.setCoolerFilter === 'function') {
    window.setCoolerFilter('all');
  }

  // 3. Perform smooth scrolling with fallback lookup
  function executeScroll() {
    let targetEl = document.getElementById(elementId);
    if (window.innerWidth < 768) targetEl = document.getElementById(elementId.replace('product-model-', 'product-model-m-')) || targetEl;
    if (!targetEl) {
      const cleanCode = elementId.replace(/^product-model-/, '').toLowerCase();
      targetEl = document.getElementById("product-model-m-" + cleanCode) ||
                 document.querySelector(`[id="${elementId}"]`) ||
                 document.querySelector(`[id*="${cleanCode}"]`) ||
                 document.querySelector(`[data-model-name*="${cleanCode}" i]`) ||
                 document.querySelector(`[data-model-code*="${cleanCode}" i]`);
    }

    if (!targetEl && sectionId) {
      targetEl = document.getElementById(sectionId);
    }

    if (targetEl) {
      const headerOffset = 95;
      const elementPos = targetEl.getBoundingClientRect().top;
      const offsetPos = elementPos + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPos,
        behavior: "smooth"
      });

      // Highlight target element with high-visibility cyan ring and glow
      targetEl.classList.add("transition-all", "duration-500");
      targetEl.style.outline = "3px solid #22d3ee";
      targetEl.style.outlineOffset = "4px";
      targetEl.style.boxShadow = "0 0 35px rgba(6, 182, 212, 0.7), 0 0 15px rgba(34, 211, 238, 0.9)";

      setTimeout(() => {
        targetEl.style.outline = "";
        targetEl.style.outlineOffset = "";
        targetEl.style.boxShadow = "";
      }, 3500);

      // Toast notification feedback
      const isZh = typeof getCatalogLang === "function" && getCatalogLang() === "zh";
      const foundItem = typeof CATALOG_SEARCH_INDEX !== "undefined" ? CATALOG_SEARCH_INDEX.find(p => p.id === elementId) : null;
      const label = foundItem ? `${foundItem.name} (${foundItem.capacity || ''})` : elementId.replace("product-model-", "").toUpperCase();
      showCatalogToast(`✓ Located model details: ${label}`);

      if (history.pushState) {
        history.pushState(null, null, "#" + elementId);
      }
    }
  }

  // Double RAF + timeout ensures layout has unhidden before scrolling
  requestAnimationFrame(() => {
    setTimeout(executeScroll, 120);
  });
}

// Toast notification helper
function showCatalogToast(msg) {
  const toast = document.getElementById("catalogToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove("opacity-0", "translate-y-20", "pointer-events-none");
  toast.classList.add("opacity-100", "translate-y-0");

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-20", "pointer-events-none");
    toast.classList.remove("opacity-100", "translate-y-0");
  }, 2800);
}

// Clear search input
function clearQuickSearch() {
  const input = document.getElementById("quickSearchInput");
  const popover = document.getElementById("quickSearchResultsPopover");
  const clearBtn = document.getElementById("quickSearchClearBtn");
  if (input) {
    input.value = "";
    input.focus();
  }
  if (popover) {
    popover.classList.add("hidden");
    popover.innerHTML = "";
  }
  if (clearBtn) {
    clearBtn.classList.add("hidden");
    clearBtn.classList.remove("flex");
  }
}

// Set up listeners for search input & keyboard navigation
function initCatalogQuickSearch() {
  buildCatalogSearchIndex();

  const input = document.getElementById("quickSearchInput");
  const popover = document.getElementById("quickSearchResultsPopover");

  if (!input) return;

  // Real-time input search
  input.addEventListener("input", (e) => {
    handleQuickSearchInput(e.target.value);
  });

  // Enter key jumps to top match immediately
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;

      const scored = CATALOG_SEARCH_INDEX
        .map(p => ({ product: p, score: scoreCatalogProduct(p, val) }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score);

      if (scored.length > 0) {
        const top = scored[0].product;
        jumpToCatalogProduct(top.id, top.sectionId, top.categoryKey);
      }
    } else if (e.key === "Escape") {
      if (popover) popover.classList.add("hidden");
    }
  });

  // Close popover when clicking outside
  document.addEventListener("click", (e) => {
    const container = document.getElementById("quickSearchContainer");
    if (container && !container.contains(e.target)) {
      if (popover) popover.classList.add("hidden");
    }
  });

  // Focus re-opens if query exists
  input.addEventListener("focus", () => {
    if (input.value.trim()) {
      handleQuickSearchInput(input.value);
    }
  });

  // Initialize language UI
  updateCatalogLangUI(getCatalogLang());
}

// Global window exposure
window.setCatalogLanguage = setCatalogLanguage;
window.handleQuickSearchInput = handleQuickSearchInput;
window.jumpToCatalogProduct = jumpToCatalogProduct;
window.jumpToModel = function(modelId) {
  const targetId = modelId && modelId.startsWith("product-model-") ? modelId : ("product-model-" + modelId);
  jumpToCatalogProduct(targetId, "cooler-box-catalog");
};
window.clearQuickSearch = clearQuickSearch;
window.initCatalogQuickSearch = initCatalogQuickSearch;
window.renderModelBadgeLink = renderModelBadgeLink;

// Handle deep-linked model hash on initial page load (e.g. #product-model-hp-6l) and hashchange
function handleHashDeepLink() {
  if (!window.location.hash) return;
  const hash = window.location.hash.substring(1).toLowerCase();
  if (hash.startsWith("product-model-") || hash.startsWith("hp-") || hash.startsWith("xld-") || hash.startsWith("xlh-") || hash.startsWith("epp-") || hash.startsWith("gp-") || hash.startsWith("cs-") || hash.startsWith("icp-")) {
    let targetId = hash;
    if (!targetId.startsWith("product-model-")) {
      targetId = "product-model-" + targetId;
    }
    const found = typeof CATALOG_SEARCH_INDEX !== "undefined" ? CATALOG_SEARCH_INDEX.find(p => p.id === targetId || p.id.includes(targetId.replace("product-model-", ""))) : null;
    const secId = found ? found.sectionId : "cooler-box-catalog";
    setTimeout(() => {
      jumpToCatalogProduct(targetId, secId);
    }, 150);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(handleHashDeepLink, 400);
});

window.addEventListener("hashchange", handleHashDeepLink);
