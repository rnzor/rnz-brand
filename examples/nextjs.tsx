'use client';

import React from 'react';
import Image from 'next/image';
import { RNZLogo, RNZBadge, RNZSubbrand } from '@rnz/react';

const NextJSExample: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">
          RNZ Brand - Next.js Example
        </h1>
        <p className="text-gray-600 mt-2">
          Using RNZ components with Next.js 14+ (App Router)
        </p>
      </header>

      {/* Logo Section with Next.js Image */}
      <section className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Logo Variants</h2>
        <div className="flex flex-wrap gap-8 items-center">
          <div>
            <p className="text-sm text-gray-500 mb-2">Black</p>
            <RNZLogo variant="black" className="h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">White (dark bg)</p>
            <div className="bg-gray-900 p-4 rounded">
              <RNZLogo variant="white" className="h-8" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Current (styled)</p>
            <RNZLogo variant="current" className="h-8 text-indigo-600" />
          </div>
        </div>
      </section>

      {/* Subbrands Grid */}
      <section className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Subbrands</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {(['labs', 'ai', 'web', 'commerce', 'infra'] as const).map((name) => (
            <div
              key={name}
              className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <RNZSubbrand
                name={name}
                variant="black"
                className="h-6 mb-2"
                alt={`RNZ ${name}`}
              />
              <span className="text-xs text-gray-500 uppercase">{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Badge with Link */}
      <section className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Badge</h2>
        <div className="flex items-center gap-4">
          <RNZBadge className="h-6" />
          <span className="text-sm text-gray-500">
            Powered by RNZ Technology
          </span>
        </div>
      </section>

      {/* Navigation Bar Example */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
        <div className="flex items-center justify-between">
          <RNZLogo variant="black" className="h-6" />
          <div className="flex items-center gap-6">
            <RNZSubbrand name="labs" variant="black" className="h-4" />
            <RNZSubbrand name="ai" variant="black" className="h-4" />
            <RNZSubbrand name="web" variant="black" className="h-4" />
          </div>
        </div>
      </nav>

      {/* Footer Example */}
      <footer className="bg-gray-900 text-white px-6 py-8 rounded-b-xl">
        <div className="flex items-center justify-between">
          <RNZLogo variant="white" className="h-6" />
          <div className="flex items-center gap-4">
            <RNZBadge className="h-4" />
          </div>
        </div>
      </footer>

      {/* Responsive Card */}
      <section className="mt-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <RNZLogo variant="current" className="h-8 mb-4" />
            <p className="text-white/80">
              Built with modern technologies andRNZ components
            </p>
          </div>
          <RNZBadge className="h-8" />
        </div>
      </section>
    </main>
  );
};

export default NextJSExample;
