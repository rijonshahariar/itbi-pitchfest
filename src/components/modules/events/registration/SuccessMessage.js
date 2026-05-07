"use client";

import { CheckCircle } from "lucide-react";

export default function SuccessMessage({ onReset, isLoading = false }) {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl p-12 max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="mb-6 flex justify-center">
          {isLoading ? (
            <div className="inline-flex items-center justify-center w-24 h-24 bg-purple-100 rounded-full">
              <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full">
              <CheckCircle className="w-16 h-16 text-green-600 animate-pulse" />
            </div>
          )}
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          {isLoading ? "Submitting..." : "Your Application is Submitted"}
        </h1>
        <p className="text-gray-600 mb-8">
          {isLoading 
            ? "Please wait while we process your registration..." 
            : "Thank you for registering. We have received your team's information and will review it shortly."}
        </p>

        {/* Action Buttons */}
        {!isLoading && (
          <div className="space-y-3">
          <button
            onClick={onReset}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
          >
            Register Another Team
          </button>
          <a
            href="/"
            className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition-colors duration-200 text-center"
          >
            Back to Home
          </a>
        </div>
        )}
      </div>
    </div>
  );
}
