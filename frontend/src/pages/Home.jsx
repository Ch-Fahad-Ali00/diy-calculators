import React from 'react';
import Hero from '../components/Hero';
import CalculatorGrid from '../components/CalculatorGrid';
import Categories from '../components/Categories';
import ArticleSection from '../components/ArticleSection';
import FAQ from '../components/FAQ';
import AdSense from '../components/AdSense';

const popularCalculators = [
  { title: 'Paint Calculator', description: 'Estimate the amount of paint needed for your walls.', category: 'Paint', icon: 'Paintbrush' },
  { title: 'Concrete Calculator', description: 'Calculate concrete volume for slabs, footings, and columns.', category: 'Concrete', icon: 'Truck' },
  { title: 'Tile Calculator', description: 'Find out how many tiles you need for your floor or wall.', category: 'Flooring', icon: 'LayoutGrid' },
  { title: 'Square Footage Calculator', description: 'Calculate the square footage of any room shape.', category: 'Measurement', icon: 'Ruler' },
];

const featuredCalculators = [
  { title: 'Roof Pitch Calculator', description: 'Determine roof angle, multiplier, and rafter length accurately.', category: 'Roofing', icon: 'Home' },
  { title: 'BTU Calculator', description: 'Find the exact cooling or heating capacity needed for any room.', category: 'HVAC', icon: 'Wind' },
  { title: 'Voltage Drop Calculator', description: 'Ensure electrical wire runs stay within safe 3% voltage drop.', category: 'Electrical', icon: 'Zap' },
  { title: 'Pipe Volume Calculator', description: 'Calculate gallons/liters of water inside any pipe run.', category: 'Plumbing', icon: 'Droplet' },
];

const recentCalculators = [
  { title: 'Solar Panel Calculator', description: 'Determine how many solar panels you need to power your home.', category: 'Solar', icon: 'Sun' },
  { title: 'Deck Cost Calculator', description: 'Estimate the total cost of materials for building a deck.', category: 'Decking', icon: 'Hammer' },
  { title: 'Gutter Calculator', description: 'Measure the linear feet of gutters required for your roof.', category: 'Roofing', icon: 'Home' },
  { title: 'Mulch Calculator', description: 'Calculate the exact amount of mulch for your garden beds.', category: 'Landscaping', icon: 'Trees' },
];

export default function Home() {
  return (
    <div>
      <Hero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <AdSense format="horizontal" />
      </div>

      <CalculatorGrid
        title="Popular Calculators"
        subtitle="Our most frequently used home improvement tools."
        calculators={popularCalculators}
      />

      <CalculatorGrid
        title="Featured Calculators"
        subtitle="Hand-picked advanced engineering and estimation tools."
        calculators={featuredCalculators}
      />

      <Categories />

      <CalculatorGrid
        title="Recently Added"
        subtitle="Check out the newest tools added to our platform."
        calculators={recentCalculators}
      />

      <ArticleSection />
      <FAQ />
    </div>
  );
}