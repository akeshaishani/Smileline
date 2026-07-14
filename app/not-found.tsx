"use client";

import Image from "next/image";
import Link from "next/link";
import Particles from "./components/Particles";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50 relative">
      <Particles />
      {/* Header */}
      <header className="container mx-auto px-6 py-8 flex justify-center relative z-10">
        <Link href="/">
          <Image
            src="/logo/horizontal.svg"
            alt="smileLine"
            width={280}
            height={70}
            priority
            className="h-16 w-auto"
          />
        </Link>
      </header>

      {/* 404 Content */}
      <main className="container mx-auto px-6 py-12 max-w-4xl relative z-10">
        <div className="text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl md:text-[12rem] font-bold text-[#0d4c84] opacity-20">
              404
            </h1>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-[#0d4c84] px-5 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-[#0d4c84] rounded-full"></span>
            Page Not Found
          </div>

          {/* Main Message */}
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-gray-900">Oops! This page</span>
            <br />
            <span className="text-[#0d4c84]">doesn't exist.</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            The page you're looking for might have been moved, deleted, or never existed. Let's get you back on track! 🚀
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 bg-[#0d4c84] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#0a3a66] transition-all shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Go to Homepage
            </Link>
            <button 
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 bg-white text-[#0d4c84] px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-md hover:shadow-lg border border-gray-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Go Back
            </button>
          </div>

          {/* Contact Information */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <p className="text-gray-600 mb-6">Need help? Get in touch with us:</p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a href="tel:+447869617655" className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <svg className="w-5 h-5 text-[#0d4c84]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-lg font-semibold text-gray-900 group-hover:text-[#0d4c84] transition-colors">+44 (78) 6961 7655</span>
              </a>
              <a href="mailto:info@smilelineconsulting.co.uk" className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <svg className="w-5 h-5 text-[#0d4c84]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-lg font-semibold text-gray-900 group-hover:text-[#0d4c84] transition-colors">info@smilelineconsulting.co.uk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-center text-gray-600 text-sm mt-16">
          <p>Design and Development by <a className="text-blue-500" href="https://fitwin.co" target="_blank" rel="noopener noreferrer">Fitwin</a> 🚀</p>
        </div>
      </main>
    </div>
  );
}
