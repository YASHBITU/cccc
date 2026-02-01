
import React from 'react';
import { useLocation } from 'react-router-dom';

const Legal: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  const getTitle = () => {
    if (path.includes('privacy')) return 'Privacy Policy';
    if (path.includes('terms')) return 'Terms & Conditions';
    if (path.includes('refund')) return 'Refund Policy';
    return 'Shipping & Delivery';
  };

  const getContent = () => {
    if (path.includes('refund')) {
      return (
        <div className="space-y-6">
          <h3 className="text-xl font-bold">100% Satisfaction or Money Back</h3>
          <p>We take our 15-day interview call guarantee very seriously. If you have followed our prescribed LinkedIn strategy and updated your resume as per our feedback, and yet failed to receive a single interview call within 15 days of program completion, you are eligible for a 100% refund.</p>
          <h3 className="text-xl font-bold">Conditions for Refund</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>You must have completed the 1-on-1 strategy session.</li>
            <li>You must have applied to at least 15 relevant jobs as per our strategy.</li>
            <li>Refund request must be raised within 20 days of enrollment.</li>
          </ul>
        </div>
      );
    }
    return (
      <p>This is a standard legal notice for Career Craft Consultancy. We are committed to transparency and professional service for all our students. Our office is located in New Delhi, India.</p>
    );
  };

  return (
    <div className="pt-32 pb-24 bg-white px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-heading font-extrabold mb-12 text-brand-navy border-b pb-6">
          {getTitle()}
        </h1>
        <div className="prose prose-lg text-gray-600">
          {getContent()}
          <p className="mt-12 text-sm text-gray-400 italic">Last Updated: March 2024</p>
        </div>
      </div>
    </div>
  );
};

export default Legal;
