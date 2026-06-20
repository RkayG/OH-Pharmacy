"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function SurveySection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to an API endpoint
    setSubmitted(true);
  };

  return (
    <section id="survey" className="bg-[#041E42] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-[#F6B128] font-semibold text-sm tracking-wider uppercase mb-3">Your Voice Matters</h2>
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          Tell us about your experience accessing pharmacy services
        </h3>
        <p className="text-white/80 mb-10">
          All responses are confidential and help support this NHS pharmacy application.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-xl p-6 sm:p-8 text-left space-y-6">
            
            <div>
              <label htmlFor="postcode" className="block text-sm font-semibold tracking-wide text-white/70 uppercase mb-2">
                Your Postcode (Optional)
              </label>
              <input
                type="text"
                id="postcode"
                placeholder="e.g. ME4 3ED"
                className="w-full bg-[#041E42] border border-white/20 rounded-md px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#1A7B72] focus:ring-1 focus:ring-[#1A7B72] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="transport" className="block text-sm font-semibold tracking-wide text-white/70 uppercase mb-2">
                How do you get to a pharmacy?
              </label>
              <select
                id="transport"
                required
                className="w-full bg-[#041E42] border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#1A7B72] focus:ring-1 focus:ring-[#1A7B72] transition-colors appearance-none"
              >
                <option value="">Select an option</option>
                <option value="walk">Walk</option>
                <option value="drive">Drive</option>
                <option value="public_transport">Public Transport</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="benefit" className="block text-sm font-semibold tracking-wide text-white/70 uppercase mb-2">
                Would a pharmacy at Dockside benefit you?
              </label>
              <select
                id="benefit"
                required
                className="w-full bg-[#041E42] border border-white/20 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#1A7B72] focus:ring-1 focus:ring-[#1A7B72] transition-colors appearance-none"
              >
                <option value="">Select an option</option>
                <option value="yes_significantly">Yes, significantly</option>
                <option value="yes_somewhat">Yes, somewhat</option>
                <option value="no">No</option>
              </select>
            </div>

            <div>
              <label htmlFor="experience" className="block text-sm font-semibold tracking-wide text-white/70 uppercase mb-2">
                Share your experience (Optional)
              </label>
              <textarea
                id="experience"
                rows={4}
                placeholder="Tell us about any difficulties accessing pharmacy services in Chatham..."
                className="w-full bg-[#041E42] border border-white/20 rounded-md px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#1A7B72] focus:ring-1 focus:ring-[#1A7B72] transition-colors resize-y"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F6B128] hover:bg-[#F6B128]/90 text-[#041E42] font-bold py-4 rounded-md transition-colors"
            >
              Submit your response
            </button>
            <p className="text-center text-xs text-white/50 mt-4">
              Confidential. Your details will not be shared with third parties.
            </p>
          </form>
        ) : (
          <div className="bg-[#1A7B72]/20 border border-[#1A7B72]/40 rounded-xl p-8 text-center animate-in fade-in zoom-in duration-300">
            <CheckCircle2 className="w-16 h-16 text-[#1A7B72] mx-auto mb-4" />
            <h4 className="text-2xl font-bold text-white mb-2">Thank you!</h4>
            <p className="text-white/80">Your response has been recorded and will support the application.</p>
          </div>
        )}
      </div>
    </section>
  );
}
