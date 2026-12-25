import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">About DIY Calculators</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
        <p className="text-lg mb-6">
          Welcome to DIY Calculators, your number one source for accurate, easy-to-use home improvement and construction estimators. We are dedicated to giving you the very best tools, with a focus on accuracy, reliability, and simplicity.
        </p>
        
        <p className="mb-6">
          Founded as a project of TechUnity GOC (Pvt) Ltd., our platform was built to solve a common problem: calculating materials for DIY projects is often confusing and prone to error. Whether you are painting a single room, pouring a concrete slab, or planning a complete renovation, our calculators take the guesswork out of the equation.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-10 mb-4">Our Commitment to You</h2>
        <ul className="space-y-3 mb-8">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="text-green-500 mt-1 flex-shrink-0" size={20} />
            <span><strong>100% Free:</strong> All our tools are completely free to use. No logins, no subscriptions, no hidden fees.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="text-green-500 mt-1 flex-shrink-0" size={20} />
            <span><strong>Industry Standard Formulas:</strong> Our calculations are based on standard construction and DIY practices.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="text-green-500 mt-1 flex-shrink-0" size={20} />
            <span><strong>Privacy First:</strong> We don't ask for your email or personal information to use our tools.</span>
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-10 mb-4">Our Vision</h2>
        <p>
          We aim to become the largest global hub for DIY calculators, covering every aspect of home improvement, landscaping, electrical, and plumbing work. We are constantly adding new tools and publishing educational guides to help you succeed in your projects.
        </p>
      </div>
    </div>
  );
}