import React from 'react';
import BlurText from '../components/reactbits/BlurText';
import DecryptedText from '../components/reactbits/DecryptedText';
import Magnet from '../components/reactbits/Magnet';
import { Link } from '../router';
import { ArrowRightIcon } from '../components/Icons';

const NotFoundPage: React.FC = () => {
  return (
    <section className="pt-36 pb-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 max-w-2xl text-center">
        <div className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-primary-700 uppercase tracking-widest mb-4 font-mono">
          <DecryptedText text="STATUS 404 // ROUTE NOT FOUND" animateOn="view" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 font-display">
          <BlurText text="Page Not Found" />
        </h1>
        <p className="text-base text-slate-600 leading-relaxed mb-8">
          The URL you requested does not exist or has moved. Use the links below to explore N4T IT hardware, networking, CCTV, and enterprise AMC services.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Magnet padding={22} strength={0.14}>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-secondary-600 shadow-md"
            >
              <span>Go to Homepage</span>
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </Magnet>
          <Link
            to="/services"
            className="inline-flex items-center px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:border-primary-600 hover:text-primary-600 transition"
          >
            Browse Services
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:border-primary-600 hover:text-primary-600 transition"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
