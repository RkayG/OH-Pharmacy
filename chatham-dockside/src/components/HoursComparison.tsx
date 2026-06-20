export default function HoursComparison() {
  return (
    <section id="hours" className="bg-[#FDFBF7] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[#1A7B72] font-semibold text-sm tracking-wider uppercase mb-2">When we will be open</h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#041E42] mb-3">
            Open every day — including Sundays and Bank Holidays
          </h3>
          <p className="text-gray-600 text-lg">
            72% of our opening hours fall when no other Chatham pharmacy is open.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* OH Pharma Hours */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
            <div className="bg-[#041E42] text-white py-4 px-6">
              <h4 className="font-semibold tracking-wide">OH PHARMA — PROPOSED</h4>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-600 font-medium">Mon - Fri</span>
                <span className="text-[#1A7B72] font-semibold">09:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-600 font-medium">Saturday</span>
                <span className="text-[#1A7B72] font-semibold">09:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-600 font-medium">Sunday</span>
                <span className="text-[#1A7B72] font-semibold">10:00 - 18:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Bank Holidays</span>
                <span className="text-[#1A7B72] font-semibold">10:00 - 18:00</span>
              </div>
            </div>
          </div>

          {/* Existing Chatham Hours */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 opacity-90">
            <div className="bg-gray-600 text-white py-4 px-6">
              <h4 className="font-semibold tracking-wide">EXISTING CHATHAM</h4>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-500 font-medium">Mon - Fri</span>
                <span className="text-gray-700 font-medium">Until 18:30</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-500 font-medium">Saturday</span>
                <span className="text-gray-500 italic">Closed (nearest)</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <span className="text-gray-500 font-medium">Sunday</span>
                <span className="text-gray-500 italic">Closed - all 5</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">Bank Holidays</span>
                <span className="text-gray-500 italic">Very limited</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bank Holiday Alert Box */}
        <div className="bg-[#FFF9EB] border-l-4 border-[#F6B128] p-6 rounded-r-lg text-gray-700">
          <p>
            <strong className="text-[#041E42]">Bank Holiday cover:</strong> Nearest pharmacy open 2 hours on Good Friday, closed Easter Monday — directing patients to a pharmacy in Strood, 3.8 miles on foot. OH Pharma open 10:00-18:00 all Bank Holidays.
          </p>
        </div>
      </div>
    </section>
  );
}
