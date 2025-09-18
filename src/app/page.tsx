'use client';

import React from 'react';

const Page: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 px-4">
      <section className="max-w-3xl w-full bg-white rounded-xl shadow-lg p-10">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-6">Welcome to Your Next.js App</h1>
        <p className="text-lg text-gray-700 mb-4">
          This project is built with React, TypeScript, and TailwindCSS. It's designed to be scalable, performant, and developer-friendly.
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>⚡ Fast refresh and optimized builds</li>
          <li>🎨 Utility-first styling with TailwindCSS</li>
          <li>🔒 Type-safe components with TypeScript</li>
          <li>📁 App directory structure for better routing</li>
        </ul>
        <div className="mt-8">
          <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </section>
    </main>
  );
};

export default Page;