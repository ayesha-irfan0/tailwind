import React from 'react';
import './globals.css'; // TailwindCSS should be imported here

export const metadata = {
  title: 'Next.js Professional Starter',
  description: 'A modern Next.js setup with TailwindCSS and TypeScript',
};

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans antialiased">
        <div className="min-h-screen flex flex-col">
          <header className="bg-white shadow-md py-4 px-6">
            <h2 className="text-2xl font-bold text-blue-600">My Next.js App</h2>
          </header>
          <main className="flex-grow">{children}</main>
          <footer className="bg-white border-t py-4 px-6 text-sm text-gray-500 text-center">
            &copy; {new Date().getFullYear()} Crafted with ❤️ using Next.js
          </footer>
        </div>
      </body>
    </html>
  );
};

export default RootLayout;