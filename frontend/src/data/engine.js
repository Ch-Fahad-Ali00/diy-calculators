// src/data/engine.js

export const createSlug = (title) =>
  title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

const num = (val, fallback = 0) => {
  const n = parseFloat(val);
  if (isNaN(n) || n < 0) return fallback;
  return n;
};

const fmt = (n, decimals = 2) => Number(n.toFixed(decimals)).toLocaleString();

export function getCalculatorDefinition(calculatorTitle, categoryName) {
  const lower = calculatorTitle.toLowerCase();

  // =========================================================================
  // 1. PAINT, PRIMER, COVERAGE
  // =========================================================================
  if (lower.includes('paint') || lower.includes('primer') || lower.includes('coverage')) {
    const isSingleSurface = lower.includes('ceiling') || lower.includes('coverage') || lower.includes('fence');

    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Estimate paint/primer gallons, surface area conversions, waste buffer, and project cost.`,
      inputs: isSingleSurface
        ? [
            { id: 'length', label: 'Surface Length', unit: 'ft', placeholder: 'e.g. 15' },
            { id: 'width', label: 'Surface Width / Height', unit: 'ft', placeholder: 'e.g. 8' },
          ]
        : [
            { id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 12' },
            { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 10' },
            { id: 'height', label: 'Wall Height', unit: 'ft', placeholder: 'e.g. 8' },
          ],
      advancedInputs: [
        { id: 'coats', label: 'Number of Coats', type: 'number', defaultValue: '2', unit: 'coats' },
        { id: 'coverage', label: 'Paint Coverage', type: 'select', defaultValue: '350', options: [
          { label: '350 sq ft/gal (Standard)', value: '350' },
          { label: '400 sq ft/gal (Premium)', value: '400' }
        ]}
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
        const l = num(v.length, 12) * multiplier;
        const w = num(v.width, 10) * multiplier;
        const h = isSingleSurface ? 1 : num(v.height, 8) * multiplier;
        
        const coats = Math.max(1, num(v.coats, 2));
        const coverage = Math.max(1, num(v.coverage, 350));

        const wallArea = isSingleSurface ? l * w : (l + w) * 2 * h;
        const totalArea = wallArea * coats;
        const exactGallons = totalArea / coverage;
        const recommendedGallons = Math.ceil(exactGallons * 10) / 10;
        const extraGallons = Math.max(0, recommendedGallons - exactGallons);

        const areaDisplay = unitSystem === 'metric' ? `${fmt(totalArea / 10.7639)} m²` : `${fmt(totalArea)} sq ft`;
        const wallAreaDisplay = unitSystem === 'metric' ? `${fmt(wallArea / 10.7639)} m²` : `${fmt(wallArea)} sq ft`;
        const gallonsDisplay = unitSystem === 'metric' ? `${fmt(recommendedGallons * 3.78541, 1)} Liters` : `${fmt(recommendedGallons, 1)} Gallons`;

        return {
          primaryResult: unitSystem === 'metric' ? fmt(recommendedGallons * 3.78541, 1) : fmt(recommendedGallons, 1),
          primaryUnit: unitSystem === 'metric' ? 'Liters' : 'Gallons',
          details: [
            { label: 'Surface Area (1 coat)', value: wallAreaDisplay, type: 'normal' },
            { label: 'Total Area to Paint', value: areaDisplay, type: 'highlight' },
            { label: 'Exact Paint Needed', value: unitSystem === 'metric' ? `${fmt(exactGallons * 3.78541, 2)} L` : `${fmt(exactGallons)} gal`, type: 'normal' },
            { label: 'Recommended Purchase', value: gallonsDisplay, type: 'success' },
            { label: 'Extra Buffer', value: unitSystem === 'metric' ? `${fmt(extraGallons * 3.78541, 2)} L` : `${fmt(extraGallons)} gal`, type: 'normal' },
            { label: 'Estimated Cost (@ $38/gal)', value: `$${fmt(recommendedGallons * 38)}`, type: 'cost' },
          ],
        };
      },
      formula: "Wall Area = (Length + Width) × 2 × Height\nGallons = (Wall Area × Coats) ÷ Coverage Rate",
      example: "12x10 room, 8ft walls, 2 coats at 350 sq ft/gal = 2.1 Gallons.",
      tips: "Subtract 21 sq ft per door and 15 sq ft per window.",
      mistakes: "Using 400 sq ft/gal coverage on textured walls.",
      faqs: [{ q: 'How much area does 1 gallon cover?', a: '350-400 sq ft per coat.' }],
    };
  }

  // =========================================================================
  // 2. CONCRETE, BRICK, BLOCK, GRAVEL, MULCH, SOIL
  // =========================================================================
  if (
    lower.includes('concrete') || lower.includes('cement') || lower.includes('brick') ||
    lower.includes('block') || lower.includes('gravel') || lower.includes('sand') ||
    lower.includes('mulch') || lower.includes('soil') || lower.includes('mortar') ||
    lower.includes('topsoil') || lower.includes('compost') || lower.includes('rock')
  ) {
    const isBrick = lower.includes('brick') || lower.includes('block');

    if (isBrick) {
      return {
        title: calculatorTitle,
        category: categoryName,
        description: `Calculate exact bricks, mortar bags, and project cost.`,
        inputs: [
          { id: 'length', label: 'Wall Length', unit: 'ft', placeholder: 'e.g. 20' },
          { id: 'height', label: 'Wall Height', unit: 'ft', placeholder: 'e.g. 8' },
        ],
        advancedInputs: [
          {
            id: 'brickSize',
            label: 'Brick Size',
            type: 'select',
            defaultValue: 'modular',
            options: [
              { label: 'Modular (7⅝" × 2¼")', value: 'modular' },
              { label: 'Standard (8" × 2¼")', value: 'standard' },
              { label: 'Queen (7⅝" × 2¾")', value: 'queen' },
              { label: 'King (9⅝" × 2¾")', value: 'king' },
            ],
          },
          {
            id: 'mortarJoint',
            label: 'Mortar Joint Thickness',
            type: 'select',
            defaultValue: '0.375',
            options: [
              { label: 'Standard (3/8")', value: '0.375' },
              { label: 'Thin (1/4")', value: '0.25' },
              { label: 'Thick (1/2")', value: '0.5' },
            ],
          },
        ],
        calculate: (v, unitSystem = 'imperial') => {
          const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
          const area = (num(v.length, 20) * multiplier) * (num(v.height, 8) * multiplier);
          
          const wasteFactor = 1.05;
          const brickType = v.brickSize || 'modular';
          const mortar = num(v.mortarJoint, 0.375);
          
          let bricksPerSqFt = 4.5;
          if (brickType === 'modular') bricksPerSqFt = 4.5;
          if (brickType === 'standard') bricksPerSqFt = 4.0;
          if (brickType === 'queen') bricksPerSqFt = 4.8;
          if (brickType === 'king') bricksPerSqFt = 3.5;

          if (mortar === 0.25) bricksPerSqFt *= 1.05;
          if (mortar === 0.5) bricksPerSqFt *= 0.95;

          const exactBricks = area * bricksPerSqFt;
          const bricks = Math.ceil(exactBricks * wasteFactor);
          const mortarBags = Math.ceil(area / 25);

          return {
            primaryResult: bricks,
            primaryUnit: 'Bricks',
            details: [
              { label: 'Wall Area', value: unitSystem === 'metric' ? `${fmt(area / 10.7639)} m²` : `${fmt(area)} sq ft`, type: 'normal' },
              { label: 'Selected Brick Type', value: brickType.toUpperCase(), type: 'normal' },
              { label: 'Exact Units Required', value: `${fmt(exactBricks, 0)}`, type: 'highlight' },
              { label: 'Recommended Purchase (+5% breakage)', value: `${bricks} bricks`, type: 'success' },
              { label: 'Mortar Bags (80 lb)', value: `${mortarBags} bags`, type: 'highlight' },
              { label: 'Estimated Material Cost', value: `$${fmt(bricks * 0.85 + mortarBags * 12)}`, type: 'cost' },
            ],
          };
        },
        formula: "Bricks = ceil(Wall Area × BricksPerSqFt × 1.05)",
        example: "20x8 wall with Modular bricks = 756 bricks.",
        tips: "Order 5% extra for breakage.",
        mistakes: "Not deducting doors/windows.",
        faqs: [{ q: 'How many bricks per sq ft?', a: 'Standard modular brick = 4.5/sq ft.' }],
      };
    }

    const isBagItem = lower.includes('cement') || lower.includes('mulch') || lower.includes('soil') || lower.includes('topsoil') || lower.includes('compost');

    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Calculate cubic yards, bags, and estimated cost.`,
      inputs: [
        { id: 'length', label: 'Length', unit: 'ft', placeholder: 'e.g. 10' },
        { id: 'width', label: 'Width', unit: 'ft', placeholder: 'e.g. 10' },
        { id: 'depth', label: 'Depth / Thickness', unit: 'in', placeholder: 'e.g. 4' },
      ],
      advancedInputs: [
        { id: 'waste', label: 'Waste / Spill Buffer', type: 'select', defaultValue: '5', options: [
          { label: '5% (Standard Concrete)', value: '5' },
          { label: '10% (Uneven Ground)', value: '10' },
          { label: '15% (Footings)', value: '15' }
        ]}
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
        const l = num(v.length, 10) * multiplier;
        const w = num(v.width, 10) * multiplier;
        
        const dIn = unitSystem === 'metric' ? num(v.depth, 4) / 2.54 : num(v.depth, 4);
        const dFt = dIn / 12;
        const cubicFeet = l * w * dFt;
        const cubicYards = cubicFeet / 27;
        
        const wastePct = num(v.waste, 5);
        const recommendedYards = Math.ceil((cubicYards * (1 + wastePct / 100)) * 100) / 100;

        const bagCoverageCuFt = isBagItem ? 1 : 0.6;
        const bags = Math.ceil((cubicFeet / bagCoverageCuFt) * (1 + wastePct / 100));

        return {
          primaryResult: isBagItem ? bags : (unitSystem === 'metric' ? fmt(recommendedYards * 0.764554) : fmt(recommendedYards)),
          primaryUnit: isBagItem ? 'Bags' : (unitSystem === 'metric' ? 'm³' : 'Cubic Yards'),
          details: [
            { label: 'Total Volume', value: unitSystem === 'metric' ? `${fmt(cubicFeet * 0.0283168, 3)} m³` : `${fmt(cubicFeet)} cu ft`, type: 'normal' },
            { label: 'Exact Volume', value: unitSystem === 'metric' ? `${fmt(cubicYards * 0.764554, 2)} m³` : `${fmt(cubicYards)} cu yd`, type: 'highlight' },
            { label: `Recommended Order (+${wastePct}%)`, value: unitSystem === 'metric' ? `${fmt(recommendedYards * 0.764554, 2)} m³` : `${fmt(recommendedYards)} cu yd`, type: 'success' },
            { label: isBagItem ? 'Bags Needed' : 'Equivalent 80lb Bags', value: `${bags} bags`, type: 'normal' },
            { label: 'Estimated Project Cost', value: `$${fmt(isBagItem ? bags * 5.5 : recommendedYards * 145)}`, type: 'cost' },
          ],
        };
      },
      formula: "Cubic Yards = (L × W × Depth) ÷ 27\nOrder = Cubic Yards + Waste%",
      example: "10x10x4 slab with 5% waste = 1.3 cubic yards.",
      tips: "Always order 5–10% extra.",
      mistakes: "Mixing inches and feet.",
      faqs: [{ q: 'How many bags for 1 yard?', a: '~45 bags (80lb).' }],
    };
  }

  // =========================================================================
  // 3. TILE, FLOORING, DRYWALL, DECK
  // =========================================================================
  if (
    lower.includes('tile') || lower.includes('grout') || lower.includes('adhesive') ||
    lower.includes('flooring') || lower.includes('hardwood') || lower.includes('laminate') ||
    lower.includes('vinyl') || lower.includes('carpet') || lower.includes('drywall') ||
    lower.includes('deck') || lower.includes('paver') || lower.includes('plywood')
  ) {
    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Calculate tiles, boards, sheets, or rolls needed with waste factor and unit counts.`,
      inputs: [
        { id: 'length', label: 'Length', unit: 'ft', placeholder: 'e.g. 12' },
        { id: 'width', label: 'Width', unit: 'ft', placeholder: 'e.g. 10' },
      ],
      advancedInputs: [
        { id: 'waste', label: 'Waste Factor', type: 'select', defaultValue: '10', options: [
          { label: '10% (Standard Layout)', value: '10' },
          { label: '15% (Diagonal Layout)', value: '15' },
          { label: '5% (Simple Square)', value: '5' }
        ]},
        { id: 'unitCoverage', label: 'Coverage per Unit', type: 'number', defaultValue: '2', unit: 'sq ft' }
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
        const l = num(v.length, 12) * multiplier;
        const w = num(v.width, 10) * multiplier;
        
        let unitCoverage = Math.max(0.1, num(v.unitCoverage, 2));
        if (unitSystem === 'metric') unitCoverage = unitCoverage / 10.7639;

        const wastePct = num(v.waste, 10);
        const area = l * w;
        const totalArea = area * (1 + (wastePct / 100));
        const units = Math.ceil(totalArea / unitCoverage);
        
        const unitName = lower.includes('drywall') ? 'Sheets' : lower.includes('tile') ? 'Tiles' : 'Units';
        const boxes = Math.ceil(units / 10);

        return {
          primaryResult: units,
          primaryUnit: unitName,
          details: [
            { label: 'Base Area', value: unitSystem === 'metric' ? `${fmt(area / 10.7639)} m²` : `${fmt(area)} sq ft`, type: 'normal' },
            { label: 'Total Area with Waste', value: unitSystem === 'metric' ? `${fmt(totalArea / 10.7639)} m²` : `${fmt(totalArea)} sq ft`, type: 'highlight' },
            { label: 'Recommended Purchase', value: `${units} ${unitName}`, type: 'success' },
            { label: 'Boxes / Packs (10 per box)', value: `${boxes} boxes`, type: 'normal' },
          ],
        };
      },
      formula: "Area = Length × Width\nTotal Area = Area × (1 + Waste%)\nUnits = ceil(Total Area ÷ Unit Coverage)",
      example: "12x10 room = 120 sq ft. With 10% waste = 132 sq ft. With 2 sq ft tiles = 66 tiles.",
      tips: "Buy all tiles from the same lot to avoid dye-lot variations.",
      mistakes: "Forgetting the cut waste factor.",
      faqs: [{ q: 'Why add waste?', a: 'Edge cuts, damaged pieces, and future repairs.' }],
    };
  }

  // =========================================================================
  // 4. ROOFING & GUTTERS
  // =========================================================================
  if (lower.includes('roof') || lower.includes('gutter') || lower.includes('downspout') || lower.includes('rafter') || lower.includes('truss')) {
    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Calculate roof squares, shingle bundles, pitch multiplier, and cost.`,
      inputs: [
        { id: 'length', label: 'Building Length', unit: 'ft', placeholder: 'e.g. 40' },
        { id: 'width', label: 'Building Width', unit: 'ft', placeholder: 'e.g. 30' },
      ],
      advancedInputs: [
        { id: 'pitch', label: 'Roof Pitch', type: 'select', defaultValue: '6', options: [
          { label: '4:12 (Low)', value: '4' },
          { label: '6:12 (Standard)', value: '6' },
          { label: '8:12 (Steep)', value: '8' },
          { label: '12:12 (Very Steep)', value: '12' }
        ]}
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
        const l = num(v.length, 40) * multiplier;
        const w = num(v.width, 30) * multiplier;
        const pitch = num(v.pitch, 6);

        const footprint = l * w;
        const pitchMultiplier = Math.sqrt(1 + Math.pow(pitch / 12, 2));
        const roofArea = footprint * pitchMultiplier;
        const squares = roofArea / 100;
        const bundles = Math.ceil(squares * 3 * 1.10);

        return {
          primaryResult: unitSystem === 'metric' ? fmt(roofArea / 10.7639) : fmt(roofArea),
          primaryUnit: unitSystem === 'metric' ? 'm²' : 'sq ft',
          details: [
            { label: 'Footprint Area', value: unitSystem === 'metric' ? `${fmt(footprint / 10.7639)} m²` : `${fmt(footprint)} sq ft`, type: 'normal' },
            { label: 'Pitch Multiplier', value: `${fmt(pitchMultiplier, 3)}×`, type: 'normal' },
            { label: 'Total Roof Surface Area', value: unitSystem === 'metric' ? `${fmt(roofArea / 10.7639)} m²` : `${fmt(roofArea)} sq ft`, type: 'highlight' },
            { label: 'Roofing Squares', value: `${fmt(squares, 1)} squares`, type: 'normal' },
            { label: 'Shingle Bundles (+10% waste)', value: `${bundles} bundles`, type: 'success' },
            { label: 'Estimated Roofing Cost', value: `$${fmt(squares * 125)}`, type: 'cost' },
          ],
        };
      },
      formula: "Multiplier = √(1 + (Pitch ÷ 12)²)\nRoof Area = Footprint × Multiplier",
      example: "40x30 house with 6:12 pitch = 1,342 sq ft = 13.4 squares = 45 bundles.",
      tips: "Include eave overhangs in Length/Width measurements.",
      mistakes: "Using flat footprint without applying pitch multiplier.",
      faqs: [{ q: 'How many bundles per square?', a: '3 bundles per 100 sq ft square.' }],
    };
  }

  // =========================================================================
  // 5. VOLUME / CUBIC / POOL / TANK / STORAGE
  // =========================================================================
  if (lower.includes('volume') || lower.includes('cubic') || lower.includes('pool') || lower.includes('hot tub') || lower.includes('tank') || lower.includes('bathtub') || lower.includes('storage') || lower.includes('truck') || lower.includes('capacity')) {
    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Calculate cubic volume, metric/imperial conversions, and water/gallon capacity.`,
      inputs: [
        { id: 'length', label: 'Length', unit: 'ft', placeholder: 'e.g. 20' },
        { id: 'width', label: 'Width', unit: 'ft', placeholder: 'e.g. 10' },
        { id: 'depth', label: 'Depth / Height', unit: 'ft', placeholder: 'e.g. 5' },
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
        const l = num(v.length, 20) * multiplier;
        const w = num(v.width, 10) * multiplier;
        const d = num(v.depth, 5) * multiplier;

        const cubicFeet = l * w * d;
        const gallons = cubicFeet * 7.48;

        return {
          primaryResult: unitSystem === 'metric' ? fmt(cubicFeet * 0.0283168, 2) : Math.round(gallons).toLocaleString(),
          primaryUnit: unitSystem === 'metric' ? 'm³' : 'Gallons',
          details: [
            { label: 'Volume in Cubic Feet', value: `${fmt(cubicFeet)} cu ft`, type: 'normal' },
            { label: 'Volume in Cubic Meters', value: `${fmt(cubicFeet * 0.0283168, 3)} m³`, type: 'highlight' },
            { label: 'Water Capacity (Gallons)', value: `${Math.round(gallons).toLocaleString()} gal`, type: 'success' },
            { label: 'Water Capacity (Liters)', value: `${Math.round(gallons * 3.78541).toLocaleString()} L`, type: 'success' },
            { label: 'Estimated Water Cost', value: `$${fmt(gallons * 0.015)}`, type: 'cost' },
          ],
        };
      },
      formula: "Cubic Feet = Length × Width × Depth\nGallons = Cubic Feet × 7.48",
      example: "20x10 pool at 5ft depth = 1,000 cu ft = 7,480 gallons.",
      tips: "Use average depth for sloped pools: (shallow + deep) ÷ 2.",
      mistakes: "Using maximum depth instead of average depth.",
      faqs: [{ q: 'How many gallons in 1 cu ft?', a: '7.48 US gallons.' }],
    };
  }

  // =========================================================================
  // 6. HVAC / BTU
  // =========================================================================
  if (lower.includes('btu') || lower.includes('cooling') || lower.includes('heating') || lower.includes('furnace') || lower.includes('heat pump') || lower.includes('radiator') || lower.includes('hvac') || lower.includes('fan')) {
    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Calculate heating/cooling BTUs, tonnage, and estimated energy cost.`,
      inputs: [
        { id: 'length', label: 'Room Length', unit: 'ft', placeholder: 'e.g. 15' },
        { id: 'width', label: 'Room Width', unit: 'ft', placeholder: 'e.g. 15' },
        { id: 'height', label: 'Ceiling Height', unit: 'ft', placeholder: 'e.g. 8' },
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
        const area = (num(v.length, 15) * multiplier) * (num(v.width, 15) * multiplier);
        const h = num(v.height, 8) * multiplier;
        const btu = area * 25 + Math.max(0, h - 8) * area * 2;
        const tons = btu / 12000;

        return {
          primaryResult: Math.ceil(btu).toLocaleString(),
          primaryUnit: 'BTUs',
          details: [
            { label: 'Room Area', value: unitSystem === 'metric' ? `${fmt(area / 10.7639)} m²` : `${fmt(area)} sq ft`, type: 'normal' },
            { label: 'Total BTUs Required', value: `${Math.ceil(btu).toLocaleString()} BTUs`, type: 'highlight' },
            { label: 'Equivalent AC Tonnage', value: `${fmt(tons)} Tons`, type: 'success' },
            { label: 'Estimated Monthly Cooling Cost', value: `$${fmt(tons * 42)}`, type: 'cost' },
          ],
        };
      },
      formula: "BTUs = Area × 25 (+2 BTUs per sq ft per ft over 8ft ceiling)",
      example: "15x15 ft room, 8 ft ceiling = 225 sq ft × 25 = 5,625 BTUs.",
      tips: "Add 10% BTUs for sunny south/west windows.",
      mistakes: "Oversizing an AC unit, causing short-cycling.",
      faqs: [{ q: 'How many BTUs in 1 Ton?', a: '12,000 BTUs = 1 Ton.' }],
    };
  }

  // =========================================================================
  // 7. SOLAR & ENERGY
  // =========================================================================
  if (lower.includes('solar') || lower.includes('battery') || lower.includes('generator')) {
    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Calculate solar system size, panel count, backup battery, and savings.`,
      inputs: [
        { id: 'monthlyBill', label: 'Monthly Electric Bill', unit: '$', placeholder: 'e.g. 150' },
      ],
      advancedInputs: [
        { id: 'sunHours', label: 'Peak Sun Hours / Day', type: 'select', defaultValue: '5', options: [
          { label: '3 hrs (Cloudy/North)', value: '3' },
          { label: '5 hrs (Average)', value: '5' },
          { label: '6+ hrs (Sunny/South)', value: '6' }
        ]}
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const bill = num(v.monthlyBill, 150);
        const sun = Math.max(1, num(v.sunHours, 5));
        const monthlyKwh = bill / 0.15;
        const dailyKwh = monthlyKwh / 30;
        const systemKw = dailyKwh / sun;
        const panels = Math.ceil((systemKw * 1000) / 400);

        return {
          primaryResult: panels,
          primaryUnit: '400W Panels',
          details: [
            { label: 'Estimated Monthly Usage', value: `${Math.round(monthlyKwh).toLocaleString()} kWh`, type: 'normal' },
            { label: 'System Size Required', value: `${fmt(systemKw)} kW`, type: 'highlight' },
            { label: 'Panels (400W)', value: `${panels} panels`, type: 'success' },
            { label: 'Estimated System Cost', value: `$${Math.round(systemKw * 2500).toLocaleString()}`, type: 'cost' },
            { label: 'Simple Payback Period', value: `${fmt((systemKw * 2500) / (bill * 12), 1)} years`, type: 'normal' },
          ],
        };
      },
      formula: "System kW = (Monthly kWh ÷ 30) ÷ Peak Sun Hours\nPanels = ceil((kW × 1000) ÷ 400)",
      example: "$150/mo bill in 5 sun hours = 6.67 kW = 17 panels.",
      tips: "Factor in 10% extra panels for winter cloud cover.",
      mistakes: "Ignoring inverter losses (~10%).",
      faqs: [{ q: 'How many panels per kW?', a: '2.5 panels of 400W = 1 kW.' }],
    };
  }

  // =========================================================================
  // 8. COST / BUDGET / RENOVATION / MOVING / CLEANING
  // =========================================================================
  if (lower.includes('cost') || lower.includes('budget') || lower.includes('remodel') || lower.includes('renovation') || lower.includes('labor') || lower.includes('contingency') || lower.includes('professional') || lower.includes('payback') || lower.includes('moving') || lower.includes('cleaning')) {
    return {
      title: calculatorTitle,
      category: categoryName,
      description: `Estimate base cost, waste/contingency buffer, and total project budget.`,
      inputs: [
        { id: 'area', label: 'Project Area / Quantity', unit: 'sq ft', placeholder: 'e.g. 500' },
        { id: 'rate', label: 'Cost Rate per Unit', unit: '$/sq ft', placeholder: 'e.g. 25' },
      ],
      advancedInputs: [
        { id: 'contingency', label: 'Contingency Buffer', type: 'select', defaultValue: '10', options: [
          { label: '10% (Cosmetic Remodel)', value: '10' },
          { label: '15% (Standard Remodel)', value: '15' },
          { label: '20% (Structural/Unknown)', value: '20' }
        ]}
      ],
      calculate: (v, unitSystem = 'imperial') => {
        const area = num(v.area, 500);
        const rate = num(v.rate, 25);
        const contPct = num(v.contingency, 10);

        const base = area * rate;
        const total = base * (1 + contPct / 100);

        return {
          primaryResult: fmt(total, 0),
          primaryUnit: '$',
          details: [
            { label: 'Base Project Cost', value: `$${fmt(base)}`, type: 'normal' },
            { label: `Recommended Contingency (${contPct}%)`, value: `$${fmt(base * (contPct/100))}`, type: 'highlight' },
            { label: 'Total Estimated Budget', value: `$${fmt(total)}`, type: 'success' },
            { label: 'Monthly Loan (5yr @ 7%)', value: `$${fmt(total * 0.0198)}/mo`, type: 'cost' },
          ],
        };
      },
      formula: "Total = (Area × Rate) × (1 + Contingency%)",
      example: "500 sq ft at $25/sq ft with 10% contingency = $13,750.",
      tips: "Hold 10–15% contingency for hidden issues.",
      mistakes: "Forgetting permits, disposal, and sales tax.",
      faqs: [{ q: 'What contingency is safe?', a: '10% cosmetic, 15–20% structural.' }],
    };
  }

  // =========================================================================
  // 9. FALLBACK (Geometry, Perimeter, Ratio, etc.)
  // =========================================================================
  return {
    title: calculatorTitle,
    category: categoryName,
    description: `Calculate precise geometric, perimeter, ratio, or dimensional values with full breakdown.`,
    inputs: [
      { id: 'length', label: 'Measurement A / Length', unit: 'ft', placeholder: 'e.g. 10' },
      { id: 'width', label: 'Measurement B / Width', unit: 'ft', placeholder: 'e.g. 8' },
    ],
    calculate: (v, unitSystem = 'imperial') => {
      const multiplier = unitSystem === 'metric' ? 3.28084 : 1;
      const a = num(v.length, 10) * multiplier;
      const b = num(v.width, 8) * multiplier;
      
      const area = a * b;
      const perimeter = 2 * (a + b);
      const hypotenuse = Math.sqrt(a * a + b * b);

      if (lower.includes('perimeter') || lower.includes('fence') || lower.includes('skirting') || lower.includes('railing')) {
        return {
          primaryResult: unitSystem === 'metric' ? fmt(perimeter / 3.28084) : fmt(perimeter),
          primaryUnit: unitSystem === 'metric' ? 'm' : 'Linear ft',
          details: [
            { label: 'Total Perimeter', value: unitSystem === 'metric' ? `${fmt(perimeter / 3.28084)} m` : `${fmt(perimeter)} ft`, type: 'highlight' },
            { label: 'Recommended Extra (+10% cut waste)', value: unitSystem === 'metric' ? `${fmt((perimeter * 1.1) / 3.28084)} m` : `${fmt(perimeter * 1.1)} ft`, type: 'success' },
            { label: 'Estimated Cost (@ $12/ft)', value: `$${fmt(perimeter * 1.1 * 12)}`, type: 'cost' },
          ],
        };
      }

      if (lower.includes('triangle') || lower.includes('hypotenuse') || lower.includes('slope') || lower.includes('rise') || lower.includes('angle') || lower.includes('stair')) {
        return {
          primaryResult: unitSystem === 'metric' ? fmt(hypotenuse / 3.28084) : fmt(hypotenuse),
          primaryUnit: unitSystem === 'metric' ? 'm (Diagonal)' : 'ft (Diagonal)',
          details: [
            { label: 'Side A²', value: `${fmt(a * a)}`, type: 'normal' },
            { label: 'Side B²', value: `${fmt(b * b)}`, type: 'normal' },
            { label: 'Diagonal (Hypotenuse)', value: unitSystem === 'metric' ? `${fmt(hypotenuse / 3.28084)} m` : `${fmt(hypotenuse)} ft`, type: 'highlight' },
            { label: 'Slope Angle', value: `${fmt(Math.atan2(b, a) * (180 / Math.PI), 1)}°`, type: 'success' },
          ],
        };
      }

      return {
        primaryResult: unitSystem === 'metric' ? fmt(area / 10.7639) : fmt(area),
        primaryUnit: unitSystem === 'metric' ? 'm²' : 'sq ft',
        details: [
          { label: 'Area (A × B)', value: unitSystem === 'metric' ? `${fmt(area / 10.7639)} m²` : `${fmt(area)} sq ft`, type: 'highlight' },
          { label: 'Perimeter (2 × (A+B))', value: unitSystem === 'metric' ? `${fmt(perimeter / 3.28084)} m` : `${fmt(perimeter)} ft`, type: 'normal' },
          { label: 'Diagonal (Hypotenuse)', value: unitSystem === 'metric' ? `${fmt(hypotenuse / 3.28084)} m` : `${fmt(hypotenuse)} ft`, type: 'success' },
        ],
      };
    },
    formula: "Area = A × B\nPerimeter = 2(A + B)\nDiagonal = √(A² + B²)",
    example: "A = 10 ft, B = 8 ft: Area = 80 sq ft, Perimeter = 36 ft, Diagonal = 12.81 ft.",
    tips: "Double-check units; divide inches by 12 to convert to feet first.",
    mistakes: "Mixing metric and imperial units in one calculation.",
    faqs: [{ q: 'Are these formulas standardized?', a: 'Yes, standard geometric and algebraic formulas.' }],
  };
}