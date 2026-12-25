import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-8">Privacy Policy</h1>

      <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300">
        <p className="mb-4">Last updated: {new Date().toLocaleDateString()}</p>

        <p className="mb-6">
          At DIY Calculators, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by DIY Calculators and how we use it.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">Log Files</h2>
        <p className="mb-6">
          DIY Calculators follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">Cookies and Web Beacons</h2>
        <p className="mb-6">
          Like any other website, DIY Calculators uses "cookies". These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information. We also use browser local storage to save your preferred theme (Light/Dark mode), preferred measurement system, favorite calculators, and recently used calculators.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">Consent & Cookie Categories</h2>
        <p className="mb-4">
          When you visit our website, a cookie consent banner allows you to accept, reject, or customize cookies:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Essential Cookies:</strong> Required for core functionality, theme preferences, and security. Always active.</li>
          <li><strong>Analytics Cookies:</strong> Help us measure traffic and understand how visitors use our calculators and guides.</li>
          <li><strong>Advertising Cookies (Google AdSense):</strong> Used by Google and its partners to display relevant advertisements based on your interests.</li>
        </ul>
        <p className="mb-6">
          You can change or withdraw consent at any time by clearing cookies and local storage in your browser settings.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">Google DoubleClick DART Cookie</h2>
        <p className="mb-6">
          Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – https://policies.google.com/technologies/ads
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">Our Advertising Partners</h2>
        <p className="mb-6">
          Some of advertisers on our site may use cookies and web beacons. Our advertising partners include Google AdSense. Each of our advertising partners has their own Privacy Policy for their policies on user data.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">Consent</h2>
        <p className="mb-6">
          By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
        </p>
      </div>
    </div>
  );
}