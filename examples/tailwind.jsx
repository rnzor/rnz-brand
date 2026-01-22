import React from 'react';
import { RNZLogo, RNZBadge, RNZSubbrand } from '@rnz/react';

const TailwindExample: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        RNZ Brand - Tailwind CSS Example
      </h1>

      {/* Logo Section */}
      <section className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Logo Variants</h2>
        <div className="flex flex-wrap gap-8 items-center">
          <div className="text-center">
            <h3 className="text-sm text-gray-500 mb-2">Black (Default)</h3>
            <RNZLogo variant="black" className="h-8" />
          </div>
          <div className="text-center">
            <h3 className="text-sm text-gray-500 mb-2">White (on dark)</h3>
            <div className="bg-gray-900 p-4 rounded">
              <RNZLogo variant="white" className="h-8" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-sm text-gray-500 mb-2">Current Color (custom)</h3>
            <RNZLogo variant="current" className="h-8 text-blue-600" />
          </div>
        </div>
      </section>

      {/* Subbrands Section */}
      <section className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Subbrands</h2>
        <div className="flex flex-wrap gap-6 items-center">
          <RNZSubbrand name="labs" variant="black" className="h-6" />
          <RNZSubbrand name="ai" variant="black" className="h-6" />
          <RNZSubbrand name="web" variant="black" className="h-6" />
          <RNZSubbrand name="commerce" variant="black" className="h-6" />
          <RNZSubbrand name="infra" variant="black" className="h-6" />
        </div>
      </section>

      {/* Badge Section */}
      <section className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Badge</h2>
        <RNZBadge className="h-6" />
      </section>

      {/* Dark Mode Example */}
      <section className="bg-gray-900 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-white">Dark Mode Support</h2>
        <div className="flex flex-wrap gap-8 items-center">
          <RNZLogo variant="white" className="h-8" />
          <RNZSubbrand name="labs" variant="white" className="h-6" />
        </div>
      </section>

      {/* Custom Styling Example */}
      <section className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-white">With Custom Styling</h2>
        <RNZLogo
          variant="current"
          className="h-12 text-white drop-shadow-lg"
        />
      </section>
    </div>
  );
};

export default TailwindExample;
