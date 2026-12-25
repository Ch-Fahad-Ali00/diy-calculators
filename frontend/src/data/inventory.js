// src/data/inventory.js

export const masterCategories = [
  {
    id: 1, name: 'Room, Area & Measurement', slug: 'room-area-measurement', icon: 'Ruler',
    calculators: [
      { title: 'Room Area Calculator', type: 'area' },
      { title: 'Square Footage Calculator', type: 'area' },
      { title: 'Square Meter Calculator', type: 'area_m2' },
      { title: 'Cubic Feet Calculator', type: 'volume' },
      { title: 'Cubic Meter Calculator', type: 'volume_m3' },
      { title: 'Wall Area Calculator', type: 'area' },
      { title: 'Ceiling Area Calculator', type: 'area' },
      { title: 'Floor Area Calculator', type: 'area' },
      { title: 'Volume Calculator', type: 'volume' },
      { title: 'Perimeter Calculator', type: 'perimeter' },
      { title: 'Length Converter', type: 'convert_length' },
      { title: 'Area Converter', type: 'convert_area' },
      { title: 'Volume Converter', type: 'convert_volume' },
      { title: 'Feet and Inches Calculator', type: 'feet_inches' },
      { title: 'Stair Measurement Calculator', type: 'stair' }
    ]
  },
  {
    id: 2, name: 'Paint & Wall', slug: 'paint-wall', icon: 'Paintbrush',
    calculators: [
      { title: 'Paint Calculator', type: 'paint' },
      { title: 'Wall Paint Calculator', type: 'paint' },
      { title: 'Ceiling Paint Calculator', type: 'paint_area' },
      { title: 'Exterior Paint Calculator', type: 'paint' },
      { title: 'Primer Calculator', type: 'paint' },
      { title: 'Paint Coverage Calculator', type: 'paint_area' },
      { title: 'Paint Cost Calculator', type: 'cost_area' },
      { title: 'Wallpaper Calculator', type: 'wallpaper' },
      { title: 'Wallpaper Roll Calculator', type: 'wallpaper' },
      { title: 'Wall Panel Calculator', type: 'area' },
      { title: 'Wall Cladding Calculator', type: 'area' },
      { title: 'Fence Paint Calculator', type: 'paint' }
    ]
  },
  {
    id: 3, name: 'Flooring & Tiles', slug: 'flooring-tiles', icon: 'LayoutGrid',
    calculators: [
      { title: 'Flooring Calculator', type: 'flooring' },
      { title: 'Tile Calculator', type: 'tile' },
      { title: 'Tile Grout Calculator', type: 'grout' },
      { title: 'Tile Adhesive Calculator', type: 'adhesive' },
      { title: 'Hardwood Flooring Calculator', type: 'flooring' },
      { title: 'Laminate Flooring Calculator', type: 'flooring' },
      { title: 'Vinyl Flooring Calculator', type: 'flooring' },
      { title: 'Carpet Calculator', type: 'flooring' },
      { title: 'Carpet Cost Calculator', type: 'cost_area' },
      { title: 'Floor Underlayment Calculator', type: 'flooring' },
      { title: 'Flooring Waste Calculator', type: 'flooring' },
      { title: 'Skirting Board Calculator', type: 'perimeter' }
    ]
  },
  {
    id: 4, name: 'Concrete, Cement & Masonry', slug: 'concrete-cement-masonry', icon: 'Truck',
    calculators: [
      { title: 'Concrete Calculator', type: 'concrete' },
      { title: 'Concrete Slab Calculator', type: 'concrete' },
      { title: 'Concrete Footing Calculator', type: 'concrete' },
      { title: 'Concrete Column Calculator', type: 'concrete_column' },
      { title: 'Concrete Stair Calculator', type: 'concrete' },
      { title: 'Concrete Driveway Calculator', type: 'concrete' },
      { title: 'Concrete Volume Calculator', type: 'concrete' },
      { title: 'Cement Calculator', type: 'cement' },
      { title: 'Sand Calculator', type: 'gravel' },
      { title: 'Gravel Calculator', type: 'gravel' },
      { title: 'Mortar Calculator', type: 'mortar' },
      { title: 'Brick Calculator', type: 'brick' },
      { title: 'Block Calculator', type: 'brick' },
      { title: 'Paver Calculator', type: 'tile' },
      { title: 'Rebar Calculator', type: 'rebar' },
      { title: 'Concrete Cost Calculator', type: 'cost_concrete' }
    ]
  },
  {
    id: 5, name: 'Roofing & Gutters', slug: 'roofing-gutters', icon: 'Home',
    calculators: [
      { title: 'Roofing Calculator', type: 'roof' },
      { title: 'Roof Area Calculator', type: 'roof' },
      { title: 'Roof Pitch Calculator', type: 'roof_pitch' },
      { title: 'Roof Shingle Calculator', type: 'roof' },
      { title: 'Metal Roofing Calculator', type: 'roof' },
      { title: 'Roof Tile Calculator', type: 'roof' },
      { title: 'Roof Underlayment Calculator', type: 'roof' },
      { title: 'Roofing Cost Calculator', type: 'cost_area' },
      { title: 'Gutter Calculator', type: 'perimeter' },
      { title: 'Downspout Calculator', type: 'perimeter' },
      { title: 'Rafter Length Calculator', type: 'hypotenuse' },
      { title: 'Roof Truss Calculator', type: 'roof' }
    ]
  },
  {
    id: 6, name: 'Drywall, Insulation & Framing', slug: 'drywall-insulation-framing', icon: 'Hammer',
    calculators: [
      { title: 'Drywall Calculator', type: 'drywall' },
      { title: 'Drywall Sheet Calculator', type: 'drywall' },
      { title: 'Joint Compound Calculator', type: 'drywall' },
      { title: 'Drywall Screw Calculator', type: 'drywall' },
      { title: 'Insulation Calculator', type: 'area' },
      { title: 'Batt Insulation Calculator', type: 'area' },
      { title: 'Blown-in Insulation Calculator', type: 'volume' },
      { title: 'Stud Calculator', type: 'perimeter' },
      { title: 'Wall Framing Calculator', type: 'perimeter' },
      { title: 'Lumber Calculator', type: 'perimeter' },
      { title: 'Plywood Calculator', type: 'area' },
      { title: 'OSB Calculator', type: 'area' },
      { title: 'Joist Calculator', type: 'area' },
      { title: 'Beam Calculator', type: 'hypotenuse' },
      { title: 'Deck Framing Calculator', type: 'area' }
    ]
  },
  {
    id: 7, name: 'Deck, Patio & Fence', slug: 'deck-patio-fence', icon: 'Trees',
    calculators: [
      { title: 'Deck Calculator', type: 'deck' },
      { title: 'Deck Board Calculator', type: 'deck' },
      { title: 'Deck Cost Calculator', type: 'cost_area' },
      { title: 'Patio Calculator', type: 'area' },
      { title: 'Patio Paver Calculator', type: 'tile' },
      { title: 'Fence Calculator', type: 'perimeter' },
      { title: 'Fence Post Calculator', type: 'perimeter' },
      { title: 'Fence Panel Calculator', type: 'perimeter' },
      { title: 'Fence Cost Calculator', type: 'cost_area' },
      { title: 'Gate Calculator', type: 'area' },
      { title: 'Pergola Calculator', type: 'area' },
      { title: 'Railing Calculator', type: 'perimeter' },
      { title: 'Stair Stringer Calculator', type: 'hypotenuse' }
    ]
  },
  {
    id: 8, name: 'Landscaping & Gardening', slug: 'landscaping-gardening', icon: 'Leaf',
    calculators: [
      { title: 'Topsoil Calculator', type: 'gravel' },
      { title: 'Mulch Calculator', type: 'gravel' },
      { title: 'Garden Soil Calculator', type: 'gravel' },
      { title: 'Compost Calculator', type: 'gravel' },
      { title: 'Lawn Area Calculator', type: 'area' },
      { title: 'Grass Seed Calculator', type: 'area' },
      { title: 'Sod Calculator', type: 'area' },
      { title: 'Fertilizer Calculator', type: 'area' },
      { title: 'Gravel Driveway Calculator', type: 'gravel' },
      { title: 'Landscape Rock Calculator', type: 'gravel' },
      { title: 'Retaining Wall Calculator', type: 'brick' },
      { title: 'Raised Garden Bed Calculator', type: 'gravel' },
      { title: 'Garden Bed Spacing Calculator', type: 'area' },
      { title: 'Tree Spacing Calculator', type: 'area' },
      { title: 'Planting Calculator', type: 'area' },
      { title: 'Irrigation Water Calculator', type: 'area' }
    ]
  },
  {
    id: 9, name: 'HVAC, Heating & Cooling', slug: 'hvac-heating-cooling', icon: 'Wind',
    calculators: [
      { title: 'BTU Calculator', type: 'btu' },
      { title: 'Air Conditioner Size Calculator', type: 'btu' },
      { title: 'Room Cooling Calculator', type: 'btu' },
      { title: 'Heating Calculator', type: 'btu' },
      { title: 'Furnace Size Estimator', type: 'btu' },
      { title: 'Heat Pump Size Estimator', type: 'btu' },
      { title: 'Ventilation Calculator', type: 'volume' },
      { title: 'Air Changes Calculator', type: 'volume' },
      { title: 'Radiator Calculator', type: 'btu' },
      { title: 'Duct Size Estimator', type: 'area' },
      { title: 'HVAC Energy Cost Calculator', type: 'cost_area' },
      { title: 'Ceiling Fan Size Calculator', type: 'area' }
    ]
  },
  {
    id: 10, name: 'Solar & Energy', slug: 'solar-energy', icon: 'Sun',
    calculators: [
      { title: 'Solar Panel Calculator', type: 'solar' },
      { title: 'Solar System Size Calculator', type: 'solar' },
      { title: 'Solar Battery Calculator', type: 'solar' },
      { title: 'Battery Backup Calculator', type: 'solar' },
      { title: 'Solar Savings Calculator', type: 'cost_area' },
      { title: 'Solar Payback Calculator', type: 'cost_area' },
      { title: 'Electricity Cost Calculator', type: 'cost_area' },
      { title: 'Energy Consumption Calculator', type: 'cost_area' },
      { title: 'Appliance Energy Calculator', type: 'cost_area' },
      { title: 'Generator Size Estimator', type: 'solar' },
      { title: 'EV Home Charging Cost Calculator', type: 'cost_area' },
      { title: 'Home Energy Savings Calculator', type: 'cost_area' }
    ]
  },
  {
    id: 11, name: 'Plumbing & Water', slug: 'plumbing-water', icon: 'Droplet',
    calculators: [
      { title: 'Pipe Volume Calculator', type: 'pipe_vol' },
      { title: 'Pipe Length Calculator', type: 'perimeter' },
      { title: 'Water Tank Calculator', type: 'volume' },
      { title: 'Water Usage Calculator', type: 'volume' },
      { title: 'Pool Volume Calculator', type: 'pool' },
      { title: 'Hot Tub Volume Calculator', type: 'pool' },
      { title: 'Water Flow Calculator', type: 'area' },
      { title: 'Pipe Flow Calculator', type: 'pipe_vol' },
      { title: 'Water Pressure Calculator', type: 'area' },
      { title: 'Drainage Slope Calculator', type: 'slope' },
      { title: 'Pipe Slope Calculator', type: 'slope' },
      { title: 'Water Heater Size Estimator', type: 'volume' },
      { title: 'Irrigation Pipe Calculator', type: 'pipe_vol' }
    ]
  },
  {
    id: 12, name: 'Electrical & Lighting', slug: 'electrical-lighting', icon: 'Zap',
    calculators: [
      { title: 'Wire Length Calculator', type: 'perimeter' },
      { title: 'Voltage Drop Calculator', type: 'voltage_drop' },
      { title: 'Wattage Calculator', type: 'watts' },
      { title: 'Amps to Watts Calculator', type: 'amps_watts' },
      { title: 'Watts to Amps Calculator', type: 'watts_amps' },
      { title: 'Electrical Cost Calculator', type: 'cost_area' },
      { title: 'Lighting Calculator', type: 'area' },
      { title: 'LED Replacement Savings Calculator', type: 'cost_area' },
      { title: 'Light Fixture Spacing Calculator', type: 'area' },
      { title: 'Extension Cord Voltage Drop Calculator', type: 'voltage_drop' },
      { title: 'Generator Wattage Calculator', type: 'watts' },
      { title: 'Battery Runtime Calculator', type: 'amps_watts' }
    ]
  },
  {
    id: 13, name: 'Windows, Doors & Glass', slug: 'windows-doors-glass', icon: 'Columns',
    calculators: [
      { title: 'Window Size Calculator', type: 'window_size' },
      { title: 'Window Cost Calculator', type: 'cost_area' },
      { title: 'Door Size Calculator', type: 'area' },
      { title: 'Door Frame Calculator', type: 'perimeter' },
      { title: 'Glass Area Calculator', type: 'area' },
      { title: 'Glass Cost Calculator', type: 'cost_area' },
      { title: 'Window Film Calculator', type: 'area' },
      { title: 'Curtain Calculator', type: 'area' },
      { title: 'Blind Size Calculator', type: 'area' },
      { title: 'Curtain Rod Calculator', type: 'perimeter' },
      { title: 'Window Replacement Estimator', type: 'cost_area' }
    ]
  },
  {
    id: 14, name: 'Kitchen & Bathroom', slug: 'kitchen-bathroom', icon: 'Utensils',
    calculators: [
      { title: 'Kitchen Backsplash Calculator', type: 'tile' },
      { title: 'Kitchen Cabinet Calculator', type: 'perimeter' },
      { title: 'Countertop Calculator', type: 'area' },
      { title: 'Countertop Cost Calculator', type: 'cost_area' },
      { title: 'Bathroom Tile Calculator', type: 'tile' },
      { title: 'Shower Tile Calculator', type: 'tile' },
      { title: 'Bathtub Volume Calculator', type: 'volume' },
      { title: 'Vanity Size Calculator', type: 'area' },
      { title: 'Kitchen Flooring Calculator', type: 'flooring' },
      { title: 'Grout Calculator', type: 'grout' },
      { title: 'Bathroom Renovation Cost Calculator', type: 'cost_area' }
    ]
  },
  {
    id: 15, name: 'Swimming Pools & Outdoor', slug: 'swimming-pools-outdoor', icon: 'Waves',
    calculators: [
      { title: 'Pool Volume Calculator', type: 'pool' },
      { title: 'Pool Liner Calculator', type: 'area' },
      { title: 'Pool Pump Size Estimator', type: 'pool' },
      { title: 'Pool Heating Calculator', type: 'btu' },
      { title: 'Pool Water Chemical Calculator', type: 'pool' },
      { title: 'Hot Tub Water Calculator', type: 'pool' },
      { title: 'Outdoor Lighting Calculator', type: 'area' },
      { title: 'Fire Pit Calculator', type: 'area' },
      { title: 'Outdoor Kitchen Calculator', type: 'area' }
    ]
  },
  {
    id: 16, name: 'Moving, Storage & Space', slug: 'moving-storage-space', icon: 'Box',
    calculators: [
      { title: 'Moving Cost Calculator', type: 'cost_area' },
      { title: 'Moving Box Calculator', type: 'moving' },
      { title: 'Packing Box Calculator', type: 'moving' },
      { title: 'Storage Unit Calculator', type: 'volume' },
      { title: 'Furniture Space Calculator', type: 'area' },
      { title: 'Room Capacity Calculator', type: 'volume' },
      { title: 'Truck Size Estimator', type: 'volume' },
      { title: 'Shipping Volume Calculator', type: 'volume' },
      { title: 'Cubic Yard Calculator', type: 'volume' },
      { title: 'Home Storage Calculator', type: 'volume' }
    ]
  },
  {
    id: 17, name: 'Home Renovation & Budget', slug: 'home-renovation-budget', icon: 'DollarSign',
    calculators: [
      { title: 'Home Renovation Cost Calculator', type: 'cost_area' },
      { title: 'Kitchen Remodel Calculator', type: 'cost_area' },
      { title: 'Bathroom Remodel Calculator', type: 'cost_area' },
      { title: 'Room Remodel Calculator', type: 'cost_area' },
      { title: 'Floor Replacement Cost Calculator', type: 'cost_area' },
      { title: 'Roof Replacement Cost Calculator', type: 'cost_area' },
      { title: 'Home Improvement Budget Calculator', type: 'cost_area' },
      { title: 'Labor Cost Calculator', type: 'cost_area' },
      { title: 'Material Cost Calculator', type: 'cost_area' },
      { title: 'Project Contingency Calculator', type: 'cost_area' },
      { title: 'DIY vs Professional Cost Calculator', type: 'cost_area' }
    ]
  },
  {
    id: 18, name: 'Furniture & Interior Design', slug: 'furniture-interior-design', icon: 'Armchair',
    calculators: [
      { title: 'Furniture Layout Calculator', type: 'area' },
      { title: 'Rug Size Calculator', type: 'rug' },
      { title: 'Sofa Size Calculator', type: 'area' },
      { title: 'Dining Table Space Calculator', type: 'area' },
      { title: 'Room Paint Color Calculator', type: 'paint' },
      { title: 'Picture Frame Spacing Calculator', type: 'perimeter' },
      { title: 'Shelf Spacing Calculator', type: 'perimeter' },
      { title: 'Bookshelf Calculator', type: 'area' },
      { title: 'Closet Organizer Calculator', type: 'perimeter' },
      { title: 'Furniture Moving Clearance Calculator', type: 'area' }
    ]
  },
  {
    id: 19, name: 'Cleaning & Maintenance', slug: 'cleaning-maintenance', icon: 'Sparkles',
    calculators: [
      { title: 'Cleaning Time Calculator', type: 'area' },
      { title: 'Cleaning Solution Dilution Calculator', type: 'volume' },
      { title: 'Pressure Washing Cost Calculator', type: 'cost_area' },
      { title: 'Carpet Cleaning Cost Calculator', type: 'cost_area' },
      { title: 'Wallpaper Removal Estimator', type: 'area' },
      { title: 'Home Maintenance Budget Calculator', type: 'cost_area' },
      { title: 'Air Filter Replacement Reminder', type: 'area' },
      { title: 'Water Softener Salt Calculator', type: 'volume' }
    ]
  },
  {
    id: 20, name: 'General DIY & Geometry', slug: 'general-diy-geometry', icon: 'Calculator',
    calculators: [
      { title: 'Percentage Calculator', type: 'percentage' },
      { title: 'Ratio Calculator', type: 'ratio' },
      { title: 'Fraction Calculator', type: 'fraction' },
      { title: 'Right Triangle Calculator', type: 'hypotenuse' },
      { title: 'Circle Area Calculator', type: 'circle_area' },
      { title: 'Circle Circumference Calculator', type: 'circle_circum' },
      { title: 'Pythagorean Theorem Calculator', type: 'hypotenuse' },
      { title: 'Angle Calculator', type: 'angle' },
      { title: 'Slope Calculator', type: 'slope' },
      { title: 'Rise and Run Calculator', type: 'slope' },
      { title: 'Unit Conversion Calculator', type: 'convert_length' },
      { title: 'Material Waste Calculator', type: 'area' },
      { title: 'Project Time Estimator', type: 'area' },
      { title: 'Cost Per Square Foot Calculator', type: 'cost_area' }
    ]
  }
];