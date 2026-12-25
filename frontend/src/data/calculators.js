// src/data/calculators.js

export const calculatorsData = {
  // --- CATEGORY 1: ROOM, AREA & MEASUREMENT ---
  'room-area-calculator': {
    title: 'Room Area Calculator',
    category: 'Room, Area & Measurement',
    description: 'Calculate the total floor area of a rectangular room.',
    inputs: [
      { id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 12' },
      { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 10' },
    ],
    calculate: (v) => {
      const area = parseFloat(v.length) * parseFloat(v.width);
      return {
        primaryResult: area.toFixed(2),
        primaryUnit: 'sq ft',
        details: [
          { label: 'Length', value: `${v.length} ft`, type: 'normal' },
          { label: 'Width', value: `${v.width} ft`, type: 'normal' },
          { label: 'Total Area', value: `${area.toFixed(2)} sq ft`, type: 'success' }
        ]
      };
    },
    formula: "Area = Length × Width",
    example: "For a 12ft by 10ft room, the area is 12 × 10 = 120 sq ft.",
    tips: "Measure to the nearest inch for the most accurate result.",
    mistakes: "Measuring in the middle of the room instead of at the walls.",
    faqs: [{ q: 'How do I measure an L-shaped room?', a: 'Split it into two rectangles, calculate the area of both, and add them together.' }]
  },

  'square-footage-calculator': {
    title: 'Square Footage Calculator',
    category: 'Room, Area & Measurement',
    description: 'Calculate the square footage of any space.',
    inputs: [{ id: 'length', label: 'Length', unit: 'ft', placeholder: 'e.g. 20' }, { id: 'width', label: 'Width', unit: 'ft', placeholder: 'e.g. 15' }],
    calculate: (v) => {
      const result = parseFloat(v.length) * parseFloat(v.width);
      return { 
        primaryResult: result.toFixed(2), 
        primaryUnit: 'sq ft', 
        details: [
          { label: 'Area', value: `${result.toFixed(2)} sq ft`, type: 'success' }
        ] 
      };
    },
    formula: "Sq Ft = Length × Width",
    example: "20ft × 15ft = 300 sq ft.",
    tips: "Use a laser measure for large rooms.",
    mistakes: "Forgetting to convert inches to feet.",
    faqs: []
  },

  'cubic-feet-calculator': {
    title: 'Cubic Feet Calculator',
    category: 'Room, Area & Measurement',
    description: 'Calculate the volume of a space in cubic feet.',
    inputs: [{ id: 'length', label: 'Length', unit: 'ft', placeholder: 'e.g. 10' }, { id: 'width', label: 'Width', unit: 'ft', placeholder: 'e.g. 10' }, { id: 'height', label: 'Height', unit: 'ft', placeholder: 'e.g. 8' }],
    calculate: (v) => {
      const volume = parseFloat(v.length) * parseFloat(v.width) * parseFloat(v.height);
      return { 
        primaryResult: volume.toFixed(2), 
        primaryUnit: 'cu ft', 
        details: [
          { label: 'Volume', value: `${volume.toFixed(2)} cubic feet`, type: 'success' },
          { label: 'In Cubic Yards', value: `${(volume / 27).toFixed(2)} cu yd`, type: 'normal' }
        ] 
      };
    },
    formula: "Volume = L × W × H",
    example: "10x10x8 room = 800 cu ft.",
    tips: "Great for calculating HVAC requirements.",
    mistakes: "Mixing up inches and feet.",
    faqs: []
  },

  // --- CATEGORY 2: PAINT & WALL ---
  'paint-calculator': {
    title: 'Paint Calculator',
    category: 'Paint & Wall',
    description: 'Estimate the exact amount of paint you need for your interior walls.',
    inputs: [
      { id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 12' },
      { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 10' },
      { id: 'height', label: 'Wall Height', unit: 'ft', placeholder: 'e.g. 8' },
      { id: 'coats', label: 'Number of Coats', unit: '', placeholder: 'e.g. 2' },
    ],
    calculate: (v) => {
      const length = parseFloat(v.length);
      const width = parseFloat(v.width);
      const height = parseFloat(v.height);
      const coats = parseFloat(v.coats || 1);

      const perimeter = (length + width) * 2;
      const wallArea = perimeter * height;
      const totalArea = wallArea * coats;
      
      const exactGallons = totalArea / 350;
      const finalGallons = Math.ceil(exactGallons * 10) / 10; 
      const extraPaint = finalGallons - exactGallons;

      return {
        primaryResult: finalGallons,
        primaryUnit: 'Gallons',
        details: [
          { label: 'Room Perimeter', value: `${perimeter} ft`, type: 'normal' },
          { label: 'Wall Area (1 coat)', value: `${wallArea.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Total Area to Paint', value: `${totalArea.toFixed(2)} sq ft`, type: 'highlight' },
          { label: 'Recommended Purchase', value: `${finalGallons} Gallons`, type: 'success' },
          { label: 'Extra Paint for Touch-ups', value: `${extraPaint.toFixed(2)} Gallons`, type: 'normal' },
          { label: 'Estimated Cost (@ $35/gal)', value: `$${(finalGallons * 35).toFixed(2)}`, type: 'cost' },
        ]
      };
    },
    formula: "Total Area = (Length + Width) × 2 × Height\nGallons Needed = (Total Area × Coats) / 350",
    example: "For a 12x10 room with 8ft ceilings and 2 coats: Perimeter = 44ft. Area = 352 sq ft. Total = 704 sq ft. Gallons = 2.01.",
    tips: "Subtract 21 sq ft per door and 15 sq ft per window.",
    mistakes: "Forgetting to account for the ceiling.",
    faqs: [{ q: 'How much does a gallon cover?', a: 'Typically 350-400 sq ft.' }]
  },

  'wallpaper-calculator': {
    title: 'Wallpaper Calculator',
    category: 'Paint & Wall',
    description: 'Estimate the number of wallpaper rolls needed.',
    inputs: [
      { id: 'width', label: 'Wall Width', unit: 'ft', placeholder: 'e.g. 15' },
      { id: 'height', label: 'Wall Height', unit: 'ft', placeholder: 'e.g. 8' }
    ],
    calculate: (v) => {
      const area = parseFloat(v.width) * parseFloat(v.height);
      const rollsNeeded = Math.ceil(area / 30); // Standard roll covers ~30 sq ft
      return {
        primaryResult: rollsNeeded,
        primaryUnit: 'Rolls',
        details: [
          { label: 'Total Wall Area', value: `${area.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Recommended Rolls (+10%)', value: `${rollsNeeded} rolls`, type: 'success' }
        ]
      };
    },
    formula: "Rolls = (Width × Height) / 30",
    example: "15x8 wall = 120 sq ft = 4 rolls.",
    tips: "Buy an extra roll for pattern matching.",
    mistakes: "Not accounting for large pattern repeats.",
    faqs: []
  },

  // --- CATEGORY 3: FLOORING & TILES ---
  'tile-calculator': {
    title: 'Tile Calculator',
    category: 'Flooring & Tiles',
    description: 'Find out exactly how many tiles and boxes you need.',
    inputs: [
      { id: 'areaLength', label: 'Area Length', unit: 'ft', placeholder: 'e.g. 15' },
      { id: 'areaWidth', label: 'Area Width', unit: 'ft', placeholder: 'e.g. 15' },
      { id: 'tileSize', label: 'Tile Size', unit: 'sq ft', placeholder: 'e.g. 2' },
    ],
    calculate: (v) => {
      const length = parseFloat(v.areaLength);
      const width = parseFloat(v.areaWidth);
      const tileSize = parseFloat(v.tileSize);

      const totalArea = length * width;
      const exactTiles = totalArea / tileSize;
      const tilesWithWaste = Math.ceil(exactTiles * 1.10);
      const boxesNeeded = Math.ceil(tilesWithWaste / 10);

      return {
        primaryResult: tilesWithWaste,
        primaryUnit: 'Tiles',
        details: [
          { label: 'Total Floor Area', value: `${totalArea.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Exact Tiles Needed', value: `${Math.ceil(exactTiles)} tiles`, type: 'normal' },
          { label: 'Waste Allowance (10%)', value: `${Math.ceil(exactTiles * 0.10)} tiles`, type: 'normal' },
          { label: 'Recommended Total', value: `${tilesWithWaste} tiles`, type: 'success' },
          { label: 'Boxes to Purchase (10/box)', value: `${boxesNeeded} boxes`, type: 'highlight' },
          { label: 'Estimated Cost (@ $2.50/tile)', value: `$${(tilesWithWaste * 2.50).toFixed(2)}`, type: 'cost' },
        ]
      };
    },
    formula: "Tiles = (Area / Tile Size) × 1.10",
    example: "15x15 room with 2 sq ft tiles = 124 tiles.",
    tips: "Buy 10% extra for cuts and breaks.",
    mistakes: "Not accounting for grout lines.",
    faqs: []
  },

  'hardwood-flooring-calculator': {
    title: 'Hardwood Flooring Calculator',
    category: 'Flooring & Tiles',
    description: 'Calculate the amount of hardwood flooring needed.',
    inputs: [
      { id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 20' },
      { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 15' }
    ],
    calculate: (v) => {
      const area = parseFloat(v.length) * parseFloat(v.width);
      const withWaste = Math.ceil(area * 1.10); // 10% waste for cuts
      return {
        primaryResult: withWaste,
        primaryUnit: 'sq ft',
        details: [
          { label: 'Base Area', value: `${area.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Recommended Purchase (+10%)', value: `${withWaste} sq ft`, type: 'success' }
        ]
      };
    },
    formula: "Sq Ft = (Length × Width) × 1.10",
    example: "20x15 room = 330 sq ft.",
    tips: "Acclimate wood in the room for 72 hours before installing.",
    mistakes: "Not checking for level subfloors.",
    faqs: []
  },

  // --- CATEGORY 4: CONCRETE, CEMENT & MASONRY ---
  'concrete-calculator': {
    title: 'Concrete Calculator',
    category: 'Concrete, Cement & Masonry',
    description: 'Calculate concrete volume for slabs, footings, and columns.',
    inputs: [
      { id: 'length', label: 'Slab Length', unit: 'ft', placeholder: 'e.g. 10' },
      { id: 'width', label: 'Slab Width', unit: 'ft', placeholder: 'e.g. 10' },
      { id: 'thickness', label: 'Slab Thickness', unit: 'in', placeholder: 'e.g. 4' },
    ],
    calculate: (v) => {
      const length = parseFloat(v.length);
      const width = parseFloat(v.width);
      const thicknessInches = parseFloat(v.thickness);
      
      const thicknessFeet = thicknessInches / 12;
      const cubicFeet = length * width * thicknessFeet;
      const cubicYards = cubicFeet / 27;
      
      const bags80lb = Math.ceil(cubicFeet / 0.6);
      const recommendedYards = (cubicYards * 1.05).toFixed(2);

      return {
        primaryResult: recommendedYards,
        primaryUnit: 'Cubic Yards',
        details: [
          { label: 'Total Volume', value: `${cubicFeet.toFixed(2)} cubic feet`, type: 'normal' },
          { label: 'Exact Concrete Volume', value: `${cubicYards.toFixed(2)} cubic yards`, type: 'highlight' },
          { label: 'Recommended Order (+5%)', value: `${recommendedYards} cubic yards`, type: 'success' },
          { label: 'Equivalent 80lb Bags', value: `${bags80lb} bags`, type: 'normal' },
          { label: 'Estimated Cost (@ $150/yd)', value: `$${(recommendedYards * 150).toFixed(2)}`, type: 'cost' },
        ]
      };
    },
    formula: "Yards = (Length × Width × (Thickness/12)) / 27",
    example: "10x10 slab at 4 inches = 1.23 cubic yards.",
    tips: "Always order 5-10% more than calculated.",
    mistakes: "Forgetting to convert inches to feet.",
    faqs: []
  },

  'brick-calculator': {
    title: 'Brick Calculator',
    category: 'Concrete, Cement & Masonry',
    description: 'Calculate the number of bricks needed for a wall.',
    inputs: [{ id: 'width', label: 'Wall Width', unit: 'ft', placeholder: 'e.g. 10' }, { id: 'height', label: 'Wall Height', unit: 'ft', placeholder: 'e.g. 8' }],
    calculate: (v) => {
      const area = parseFloat(v.width) * parseFloat(v.height);
      const bricks = Math.ceil(area * 4.5);
      const withWaste = Math.ceil(bricks * 1.05);
      return { 
        primaryResult: withWaste, 
        primaryUnit: 'Bricks', 
        details: [
          { label: 'Wall Area', value: `${area} sq ft`, type: 'normal' },
          { label: 'Base Bricks', value: `${bricks} bricks`, type: 'normal' },
          { label: 'Recommended (+5% waste)', value: `${withWaste} bricks`, type: 'success' }
        ] 
      };
    },
    formula: "Bricks = Area × 4.5",
    example: "10x8 wall = 80 sq ft = 360 bricks.",
    tips: "Add 5% for breakage.",
    mistakes: "Not accounting for mortar thickness.",
    faqs: []
  },

  // --- CATEGORY 5: ROOFING & GUTTERS ---
  'roof-area-calculator': {
    title: 'Roof Area Calculator',
    category: 'Roofing & Gutters',
    description: 'Calculate the total surface area of your roof.',
    inputs: [{ id: 'length', label: 'House Length', unit: 'ft', placeholder: 'e.g. 40' }, { id: 'width', label: 'House Width', unit: 'ft', placeholder: 'e.g. 30' }, { id: 'pitch', label: 'Roof Pitch (e.g. 4 for 4:12)', unit: '', placeholder: 'e.g. 4' }],
    calculate: (v) => {
      const footprint = parseFloat(v.length) * parseFloat(v.width);
      const pitchMultiplier = Math.sqrt(1 + Math.pow(parseFloat(v.pitch) / 12, 2));
      const roofArea = footprint * pitchMultiplier;
      return { 
        primaryResult: Math.ceil(roofArea), 
        primaryUnit: 'sq ft', 
        details: [
          { label: 'Footprint', value: `${footprint} sq ft`, type: 'normal' },
          { label: 'Pitch Multiplier', value: pitchMultiplier.toFixed(2), type: 'normal' },
          { label: 'Total Roof Area', value: `${Math.ceil(roofArea)} sq ft`, type: 'success' }
        ] 
      };
    },
    formula: "Area = Footprint × Pitch Multiplier",
    example: "40x30 house with 4:12 pitch = 1265 sq ft.",
    tips: "Use satellite imagery to measure your footprint.",
    mistakes: "Forgetting overhangs.",
    faqs: []
  },

  // --- CATEGORY 6: DRYWALL, INSULATION & FRAMING ---
  'drywall-calculator': {
    title: 'Drywall Calculator',
    category: 'Drywall, Insulation & Framing',
    description: 'Estimate the number of drywall sheets needed.',
    inputs: [{ id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 12' }, { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 10' }, { id: 'height', label: 'Ceiling Height', unit: 'ft', placeholder: 'e.g. 8' }],
    calculate: (v) => {
      const perimeter = (parseFloat(v.length) + parseFloat(v.width)) * 2;
      const wallArea = perimeter * parseFloat(v.height);
      const ceilingArea = parseFloat(v.length) * parseFloat(v.width);
      const totalArea = wallArea + ceilingArea;
      const sheets = Math.ceil(totalArea / 32);
      return { 
        primaryResult: sheets, 
        primaryUnit: 'Sheets (4x8)', 
        details: [
          { label: 'Wall Area', value: `${wallArea.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Ceiling Area', value: `${ceilingArea.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Total Area', value: `${totalArea.toFixed(2)} sq ft`, type: 'highlight' },
          { label: 'Sheets Needed', value: `${sheets} sheets`, type: 'success' }
        ] 
      };
    },
    formula: "Sheets = (Wall Area + Ceiling Area) / 32",
    example: "Standard bedroom = 15 sheets.",
    tips: "Add 10% for cuts and waste.",
    mistakes: "Not accounting for door/window cutouts.",
    faqs: []
  },

  // --- CATEGORY 7: DECK, PATIO & FENCE ---
  'deck-calculator': {
    title: 'Deck Calculator',
    category: 'Deck, Patio & Fence',
    description: 'Calculate deck boards and framing materials.',
    inputs: [{ id: 'length', label: 'Deck Length', unit: 'ft', placeholder: 'e.g. 16' }, { id: 'width', label: 'Deck Width', unit: 'ft', placeholder: 'e.g. 12' }],
    calculate: (v) => {
      const area = parseFloat(v.length) * parseFloat(v.width);
      const boards = Math.ceil(area * 2.5);
      return { 
        primaryResult: boards, 
        primaryUnit: 'Deck Boards', 
        details: [
          { label: 'Total Area', value: `${area.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Boards Needed (5.5")', value: `${boards} boards`, type: 'success' }
        ] 
      };
    },
    formula: "Boards = Area × 2.5",
    example: "16x12 deck = 192 sq ft = 480 boards.",
    tips: "Use composite for low maintenance.",
    mistakes: "Not spacing boards for drainage.",
    faqs: []
  },

  // --- CATEGORY 8: LANDSCAPING & GARDENING ---
  'mulch-calculator': {
    title: 'Mulch Calculator',
    category: 'Landscaping & Gardening',
    description: 'Calculate how many bags of mulch you need.',
    inputs: [{ id: 'length', label: 'Bed Length', unit: 'ft', placeholder: 'e.g. 20' }, { id: 'width', label: 'Bed Width', unit: 'ft', placeholder: 'e.g. 5' }, { id: 'depth', label: 'Depth', unit: 'in', placeholder: 'e.g. 3' }],
    calculate: (v) => {
      const cubicFeet = parseFloat(v.length) * parseFloat(v.width) * (parseFloat(v.depth)/12);
      const bags = Math.ceil(cubicFeet / 2);
      return { 
        primaryResult: bags, 
        primaryUnit: 'Bags (2 cu ft)', 
        details: [
          { label: 'Volume Needed', value: `${cubicFeet.toFixed(2)} cu ft`, type: 'normal' },
          { label: 'Bags Needed', value: `${bags} bags`, type: 'success' }
        ] 
      };
    },
    formula: "Bags = (L × W × D) / 24",
    example: "20x5 bed at 3 inches = 25 bags.",
    tips: "Keep mulch 2 inches away from the house foundation.",
    mistakes: "Applying too thick a layer.",
    faqs: []
  },

  // --- CATEGORY 9: HVAC, HEATING & COOLING ---
  'btu-calculator': {
    title: 'BTU Calculator',
    category: 'HVAC, Heating & Cooling',
    description: 'Calculate the BTUs needed to cool or heat a room.',
    inputs: [{ id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 15' }, { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 15' }],
    calculate: (v) => {
      const area = parseFloat(v.length) * parseFloat(v.width);
      const btu = area * 25; 
      return { 
        primaryResult: btu, 
        primaryUnit: 'BTUs', 
        details: [
          { label: 'Room Area', value: `${area} sq ft`, type: 'normal' },
          { label: 'Required Cooling', value: `${btu} BTUs`, type: 'success' }
        ] 
      };
    },
    formula: "BTUs = Area × 25",
    example: "15x15 room = 225 sq ft = 5,625 BTUs.",
    tips: "Add 4,000 BTUs if the room gets direct sunlight.",
    mistakes: "Over-sizing the AC unit.",
    faqs: []
  },

  // --- CATEGORY 10: SOLAR & ENERGY ---
  'solar-panel-calculator': {
    title: 'Solar Panel Calculator',
    category: 'Solar & Energy',
    description: 'Determine how many panels you need.',
    inputs: [{ id: 'monthlyBill', label: 'Average Monthly Bill ($)', unit: '$', placeholder: 'e.g. 150' }, { id: 'sunHours', label: 'Peak Sun Hours / Day', unit: 'hrs', placeholder: 'e.g. 5' }],
    calculate: (v) => {
      const monthlyKwh = parseFloat(v.monthlyBill) / 0.15; 
      const dailyKwh = monthlyKwh / 30;
      const systemSize = dailyKwh / parseFloat(v.sunHours);
      const panels = Math.ceil((systemSize * 1000) / 400); 
      return { 
        primaryResult: panels, 
        primaryUnit: 'Panels', 
        details: [
          { label: 'Estimated Usage', value: `${monthlyKwh.toFixed(0)} kWh/mo`, type: 'normal' },
          { label: 'System Size Needed', value: `${systemSize.toFixed(2)} kW`, type: 'highlight' },
          { label: '400W Panels Needed', value: `${panels} panels`, type: 'success' }
        ] 
      };
    },
    formula: "Panels = (Daily Usage / Sun Hours) / Panel Wattage",
    example: "$150 bill in a 5 sun-hour area needs 9 panels.",
    tips: "Use micro-inverters for shaded roofs.",
    mistakes: "Ignoring shading from trees.",
    faqs: []
  },

  // --- CATEGORY 11: PLUMBING & WATER ---
  'pipe-volume-calculator': {
    title: 'Pipe Volume Calculator',
    category: 'Plumbing & Water',
    description: 'Calculate the volume of water in a pipe.',
    inputs: [{ id: 'diameter', label: 'Inner Diameter', unit: 'in', placeholder: 'e.g. 2' }, { id: 'length', label: 'Pipe Length', unit: 'ft', placeholder: 'e.g. 50' }],
    calculate: (v) => {
      const radius = (parseFloat(v.diameter) / 2) / 12;
      const volume = Math.PI * Math.pow(radius, 2) * parseFloat(v.length);
      const gallons = volume * 7.48;
      return { 
        primaryResult: gallons.toFixed(2), 
        primaryUnit: 'Gallons', 
        details: [
          { label: 'Cubic Feet', value: `${volume.toFixed(3)} cu ft`, type: 'normal' },
          { label: 'Water Volume', value: `${gallons.toFixed(2)} gallons`, type: 'success' }
        ] 
      };
    },
    formula: "Gallons = π × r² × Length × 7.48",
    example: "2 inch pipe 50 ft long holds 8.1 gallons.",
    tips: "Use the inner diameter, not the outer.",
    mistakes: "Using outer diameter.",
    faqs: []
  },

  // --- CATEGORY 12: ELECTRICAL & LIGHTING ---
  'voltage-drop-calculator': {
    title: 'Voltage Drop Calculator',
    category: 'Electrical & Lighting',
    description: 'Calculate voltage drop over a wire run.',
    inputs: [{ id: 'length', label: 'Wire Length (One Way)', unit: 'ft', placeholder: 'e.g. 100' }, { id: 'amps', label: 'Load Current', unit: 'Amps', placeholder: 'e.g. 15' }],
    calculate: (v) => {
      const resistance = 1.588; 
      const drop = (2 * parseFloat(v.length) * parseFloat(v.amps) * resistance) / 1000;
      const isSafe = drop < (120 * 0.03); // 3% of 120V
      return { 
        primaryResult: drop.toFixed(2), 
        primaryUnit: 'Volts', 
        details: [
          { label: 'Voltage Drop', value: `${drop.toFixed(2)} Volts`, type: 'highlight' },
          { label: 'Status', value: isSafe ? 'Safe (<3%)' : 'Warning: Too High', type: isSafe ? 'success' : 'cost' }
        ] 
      };
    },
    formula: "VD = (2 × L × I × R) / 1000",
    example: "100ft run at 15A on 12 AWG drops 4.76V.",
    tips: "Keep voltage drop under 3%.",
    mistakes: "Forgetting to multiply length by 2.",
    faqs: []
  },

  // --- CATEGORY 13: WINDOWS, DOORS & GLASS ---
  'window-size-calculator': {
    title: 'Window Size Calculator',
    category: 'Windows, Doors & Glass',
    description: 'Determine the optimal window size for a room.',
    inputs: [{ id: 'wallWidth', label: 'Wall Width', unit: 'ft', placeholder: 'e.g. 15' }],
    calculate: (v) => {
      const widthInches = parseFloat(v.wallWidth) * 12;
      const optimalWidth = widthInches * 0.5;
      return { 
        primaryResult: optimalWidth, 
        primaryUnit: 'Inches Wide', 
        details: [
          { label: 'Wall Width', value: `${widthInches} inches`, type: 'normal' },
          { label: 'Optimal Window Width', value: `${optimalWidth} inches`, type: 'success' }
        ] 
      };
    },
    formula: "Window Width = Wall Width × 0.5",
    example: "15ft wall = 90 inches wide.",
    tips: "Maximize natural light.",
    mistakes: "Forgetting to check exterior elevation.",
    faqs: []
  },

  // --- CATEGORY 14: KITCHEN & BATHROOM ---
  'kitchen-backsplash-calculator': {
    title: 'Kitchen Backsplash Calculator',
    category: 'Kitchen & Bathroom',
    description: 'Calculate tiles needed for a backsplash.',
    inputs: [{ id: 'length', label: 'Counter Length', unit: 'in', placeholder: 'e.g. 120' }, { id: 'height', label: 'Backsplash Height', unit: 'in', placeholder: 'e.g. 24' }],
    calculate: (v) => {
      const area = (parseFloat(v.length) * parseFloat(v.height)) / 144;
      const tiles = Math.ceil(area * 144 / 20);
      return { 
        primaryResult: tiles, 
        primaryUnit: 'Tiles', 
        details: [
          { label: 'Area', value: `${area.toFixed(2)} sq ft`, type: 'normal' },
          { label: 'Tiles Needed (20 sq in)', value: `${tiles} tiles`, type: 'success' }
        ] 
      };
    },
    formula: "Tiles = Area / Tile Size",
    example: "120x24 area needs 144 tiles.",
    tips: "Buy 15% extra for cuts.",
    mistakes: "Forgetting outlets.",
    faqs: []
  },

  // --- CATEGORY 15: SWIMMING POOLS & OUTDOOR ---
  'pool-volume-calculator': {
    title: 'Pool Volume Calculator',
    category: 'Swimming Pools & Outdoor',
    description: 'Calculate the volume of water in a pool.',
    inputs: [{ id: 'length', label: 'Pool Length', unit: 'ft', placeholder: 'e.g. 30' }, { id: 'width', label: 'Pool Width', unit: 'ft', placeholder: 'e.g. 15' }, { id: 'depth', label: 'Average Depth', unit: 'ft', placeholder: 'e.g. 5' }],
    calculate: (v) => {
      const volume = parseFloat(v.length) * parseFloat(v.width) * parseFloat(v.depth);
      const gallons = volume * 7.48;
      return { 
        primaryResult: gallons.toFixed(0), 
        primaryUnit: 'Gallons', 
        details: [
          { label: 'Volume', value: `${volume} cu ft`, type: 'normal' },
          { label: 'Total Gallons', value: `${gallons.toFixed(0)} gallons`, type: 'success' }
        ] 
      };
    },
    formula: "Gallons = Volume × 7.48",
    example: "30x15 pool at 5ft depth = 16,830 gallons.",
    tips: "For irregular pools, break into smaller shapes.",
    mistakes: "Using max depth instead of average.",
    faqs: []
  },

  // --- CATEGORY 16: MOVING, STORAGE & SPACE ---
  'moving-box-calculator': {
    title: 'Moving Box Calculator',
    category: 'Moving, Storage & Space',
    description: 'Calculate the number of moving boxes needed.',
    inputs: [{ id: 'rooms', label: 'Number of Rooms', unit: '', placeholder: 'e.g. 3' }],
    calculate: (v) => {
      const boxes = parseFloat(v.rooms) * 15;
      return { 
        primaryResult: boxes, 
        primaryUnit: 'Boxes', 
        details: [
          { label: 'Rooms', value: `${v.rooms}`, type: 'normal' },
          { label: 'Total Boxes (Avg 15/room)', value: `${boxes} boxes`, type: 'success' }
        ] 
      };
    },
    formula: "Boxes = Rooms × 15",
    example: "3 bedroom house = 45 boxes.",
    tips: "Pack heavy items in small boxes.",
    mistakes: "Over-packing boxes.",
    faqs: []
  },

  // --- CATEGORY 17: HOME RENOVATION & BUDGET ---
  'home-renovation-cost-calculator': {
    title: 'Home Renovation Cost Calculator',
    category: 'Home Renovation & Budget',
    description: 'Estimate total renovation costs.',
    inputs: [{ id: 'sqft', label: 'Square Footage', unit: 'sq ft', placeholder: 'e.g. 1500' }],
    calculate: (v) => {
      const cost = parseFloat(v.sqft) * 45; 
      return { 
        primaryResult: cost.toFixed(0), 
        primaryUnit: '$', 
        details: [
          { label: 'Square Footage', value: `${v.sqft} sq ft`, type: 'normal' },
          { label: 'Estimated Total Cost', value: `$${cost.toFixed(0)}`, type: 'cost' }
        ] 
      };
    },
    formula: "Cost = Sq Ft × $45",
    example: "1500 sq ft = $67,500.",
    tips: "Always keep a 10% contingency fund.",
    mistakes: "Underestimating labor costs.",
    faqs: []
  },

  // --- CATEGORY 18: FURNITURE & INTERIOR DESIGN ---
  'rug-size-calculator': {
    title: 'Rug Size Calculator',
    category: 'Furniture & Interior Design',
    description: 'Find the correct rug size for your room.',
    inputs: [{ id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 12' }, { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 10' }],
    calculate: (v) => {
      const rugLength = parseFloat(v.length) - 2;
      const rugWidth = parseFloat(v.width) - 2;
      return { 
        primaryResult: `${rugWidth} × ${rugLength}`, 
        primaryUnit: 'ft', 
        details: [
          { label: 'Room Size', value: `${v.width} × ${v.length} ft`, type: 'normal' },
          { label: 'Ideal Rug Size', value: `${rugWidth} × ${rugLength} ft`, type: 'success' }
        ] 
      };
    },
    formula: "Rug = Room - 2ft",
    example: "12x10 room = 10x8 rug.",
    tips: "Leave equal space on all sides.",
    mistakes: "Buying a rug that is too small.",
    faqs: []
  },

  // --- CATEGORY 19: CLEANING & MAINTENANCE ---
  'pressure-washing-cost-calculator': {
    title: 'Pressure Washing Cost Calculator',
    category: 'Cleaning & Maintenance',
    description: 'Estimate the cost of pressure washing.',
    inputs: [{ id: 'sqft', label: 'Area to Clean', unit: 'sq ft', placeholder: 'e.g. 1000' }],
    calculate: (v) => {
      const cost = parseFloat(v.sqft) * 0.25;
      return { 
        primaryResult: cost.toFixed(2), 
        primaryUnit: '$', 
        details: [
          { label: 'Area', value: `${v.sqft} sq ft`, type: 'normal' },
          { label: 'Estimated Cost', value: `$${cost.toFixed(2)}`, type: 'cost' }
        ] 
      };
    },
    formula: "Cost = Sq Ft × $0.25",
    example: "1000 sq ft = $250.",
    tips: "Never use high pressure on wood siding.",
    mistakes: "Damaging surfaces with high pressure.",
    faqs: []
  },

  // --- CATEGORY 20: GENERAL DIY & GEOMETRY ---
  'right-triangle-calculator': {
    title: 'Right Triangle Calculator',
    category: 'General DIY & Geometry',
    description: 'Calculate the hypotenuse or missing sides of a right triangle.',
    inputs: [{ id: 'a', label: 'Side A', unit: '', placeholder: 'e.g. 3' }, { id: 'b', label: 'Side B', unit: '', placeholder: 'e.g. 4' }],
    calculate: (v) => {
      const a = parseFloat(v.a);
      const b = parseFloat(v.b);
      const c = Math.sqrt(a*a + b*b);
      return { 
        primaryResult: c.toFixed(2), 
        primaryUnit: 'Side C', 
        details: [
          { label: 'Side A²', value: `${(a*a).toFixed(2)}`, type: 'normal' },
          { label: 'Side B²', value: `${(b*b).toFixed(2)}`, type: 'normal' },
          { label: 'Hypotenuse (C)', value: `${c.toFixed(2)}`, type: 'success' }
        ] 
      };
    },
    formula: "C = √(A² + B²)",
    example: "3 and 4 = 5.",
    tips: "Use this for squaring layouts.",
    mistakes: "Using the wrong sides.",
    faqs: []
  }
};