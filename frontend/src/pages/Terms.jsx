import React from 'react';

export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-8">Terms of Service</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">1. Terms</h2>
        <p className="mb-6">
          By accessing this website, you are agreeing to be bound by these website Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">2. Use License</h2>
        <p className="mb-6">
          Permission is granted to temporarily download one copy of the materials (information or software) on DIY Calculators for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">3. Disclaimer</h2>
        <p className="mb-6">
          The materials on DIY Calculators are provided "as is". TechUnity GOC (Pvt) Ltd. makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights. 
          <br/><br/>
          <strong>Important:</strong> While we strive for accuracy, all calculations should be verified by a professional before purchasing materials or starting construction.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">4. Limitations</h2>
        <p className="mb-6">
          In no event shall DIY Calculators or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption,) arising out of the use or inability to use the materials on DIY Calculators.
        </p>
      </div>
    </div>
  );
}