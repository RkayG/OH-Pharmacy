import SurveyForm from '@/components/SurveyForm';
import NavBar from '@/components/NavBar';

export default function Home() {
  return (
    <div className="font-sans w-full min-h-screen bg-white">
      <NavBar />
      
      {/* HERO */}
      <div className="bg-[#0D2B45] py-12 px-6 md:py-16 md:px-8">
        <div className="max-w-[1000px] mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#0E7C7B]/20 border border-[#0E7C7B]/40 rounded-full px-3 py-1 text-xs md:text-sm text-[#5ECFCE] font-medium mb-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"></path><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path><path d="M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4"></path><path d="M10 9h4"></path><path d="M12 7v4"></path></svg>
            NHS Pharmacy Application · CAS-447635-F9Q0Q9
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-[2.5rem] leading-tight text-white font-normal mb-6">
            Pharmacy care <em className="text-[#0E7C7B] not-italic">when you need it</em> — evenings, weekends and Bank Holidays
          </h1>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-[600px] mb-8 font-normal">
            OH Pharma is applying to open a full NHS community pharmacy at Unit 39, Chatham Dockside. No pharmacy currently exists at this location — and no pharmacy in Chatham is open on Sundays.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#survey" className="bg-[#E8A020] text-[#0D2B45] px-6 py-3 rounded text-center font-semibold text-base transition hover:bg-[#d6921b]">Share Your View</a>
            <a href="#infrastructure" className="bg-transparent text-white px-6 py-3 rounded border border-white/30 text-center text-base font-medium transition hover:bg-white/10">Why This Matters</a>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="bg-[#0E7C7B] py-8 px-6 md:p-8">
        <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          <div className="text-center text-white">
            <div className="font-serif text-4xl md:text-[3rem] leading-none">75</div>
            <div className="text-xs md:text-sm font-semibold uppercase tracking-wider text-white/80 mt-2">Hours per week</div>
          </div>
          <div className="text-center text-white">
            <div className="font-serif text-4xl md:text-[3rem] leading-none">7 days</div>
            <div className="text-xs md:text-sm font-semibold uppercase tracking-wider text-white/80 mt-2 leading-snug">Including bank holidays</div>
          </div>
          <div className="text-center text-white">
            <div className="font-serif text-4xl md:text-[3rem] leading-none">1.8m</div>
            <div className="text-xs md:text-sm font-semibold uppercase tracking-wider text-white/80 mt-2">Annual visitors</div>
          </div>
          <div className="text-center text-white">
            <div className="font-serif text-4xl md:text-[3rem] leading-none">5</div>
            <div className="text-xs md:text-sm font-semibold uppercase tracking-wider text-white/80 mt-2">Consultation rooms</div>
          </div>
          <div className="text-center text-white">
            <div className="font-serif text-4xl md:text-[3rem] leading-none">12k</div>
            <div className="text-xs md:text-sm font-semibold uppercase tracking-wider text-white/80 mt-2">Nearby students</div>
          </div>
          <div className="text-center text-white">
            <div className="font-serif text-4xl md:text-[3rem] leading-none">300k</div>
            <div className="text-xs md:text-sm font-semibold uppercase tracking-wider text-white/80 mt-2">Drive-time catchment</div>
          </div>
        </div>
      </div>

      {/* HOURS */}
      <div id="hours" className="py-12 px-6 md:py-16 md:px-8 bg-[#f9f9f9]">
        <div className="max-w-[1000px] mx-auto">
          <p className="text-xs md:text-sm tracking-widest uppercase text-[#0E7C7B] mb-2 font-semibold">When we will be open</p>
          <h2 className="text-2xl md:text-[1.75rem] font-semibold text-gray-800 mb-4">Open every day — including Sundays and Bank Holidays</h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">72% of our opening hours fall when no other Chatham pharmacy is open.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-[#0D2B45] text-white py-3 px-5 text-sm font-semibold tracking-wider uppercase">OH Pharma — proposed</div>
              <div className="p-5 md:p-6">
                <div className="flex justify-between py-3 border-b border-gray-100 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Mon – Fri</span><span className="text-[#0E7C7B] font-semibold font-mono">08:30 – 20:00</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Saturday</span><span className="text-[#0E7C7B] font-semibold font-mono">08:30 – 18:30</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Sunday</span><span className="text-[#0E7C7B] font-semibold font-mono">10:00 – 17:30</span>
                </div>
                <div className="flex justify-between py-3 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Bank Holidays</span><span className="text-[#0E7C7B] font-semibold font-mono">10:00 – 17:00</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-[#3D4550] text-white py-3 px-5 text-sm font-semibold tracking-wider uppercase">Existing Chatham</div>
              <div className="p-5 md:p-6">
                <div className="flex justify-between py-3 border-b border-gray-100 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Mon – Fri</span><span className="text-gray-600 font-mono">Until 18:30</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Saturday</span><span className="text-gray-400 font-mono text-right">Closed (nearest)</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Sunday</span><span className="text-gray-400 font-mono text-right">Closed — all 5</span>
                </div>
                <div className="flex justify-between py-3 text-sm md:text-base">
                  <span className="text-gray-600 font-medium">Bank Holidays</span><span className="text-gray-400 font-mono text-right">Very limited</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FEF5E4] border-l-4 border-[#E8A020] rounded-r-md p-5 md:p-6 mt-8 text-sm md:text-base text-gray-700 leading-relaxed shadow-sm">
            OH Pharma would be open 10:00–17:00 on all Bank Holidays — ensuring patients in the Chatham area have access to pharmaceutical services on days when local provision is otherwise unavailable.
          </div>
        </div>
      </div>

      {/* CONSULTATION ROOMS */}
      <div id="infrastructure" className="py-12 px-6 md:py-16 md:px-8 bg-white">
        <div className="max-w-[1000px] mx-auto">
          <p className="text-xs md:text-sm tracking-widest uppercase text-[#0E7C7B] mb-2 font-semibold">Clinical infrastructure</p>
          <h2 className="text-2xl md:text-[1.75rem] font-semibold text-gray-800 mb-8">Five consultation rooms and an independent prescriber on site</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* SVG floor plan */}
            <div className="bg-[#f9f9f9] border border-gray-200 rounded-lg p-4 md:p-8">
              <p className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4 md:mb-6">Floor plan — Unit 39</p>
              <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                <rect x="5" y="5" width="250" height="180" fill="none" stroke="#0D2B45" strokeWidth="2" rx="2"/>
                <rect x="75" y="120" width="115" height="58" fill="#E6F4F4" stroke="#0E7C7B" strokeWidth="1.5" rx="2"/>
                <text x="132" y="145" textAnchor="middle" fill="#085041" fontSize="8" fontWeight="500">DISPENSARY</text>
                <text x="132" y="157" textAnchor="middle" fill="#085041" fontSize="7">33.9 m²</text>
                <rect x="190" y="5" width="65" height="28" fill="#FEF5E4" stroke="#E8A020" strokeWidth="1" rx="1"/>
                <text x="222" y="17" textAnchor="middle" fill="#854F0B" fontSize="6.5" fontWeight="500">RX COLLECTION</text>
                <text x="222" y="27" textAnchor="middle" fill="#854F0B" fontSize="6">1.8 m²</text>
                <rect x="5" y="5" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" strokeWidth="0.75" rx="1"/>
                <text x="38" y="20" textAnchor="middle" fill="#0C447C" fontSize="6.5" fontWeight="500">CONSULT 1</text>
                <text x="38" y="31" textAnchor="middle" fill="#0C447C" fontSize="6">2.9 m²</text>
                <rect x="5" y="43" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" strokeWidth="0.75" rx="1"/>
                <text x="38" y="58" textAnchor="middle" fill="#0C447C" fontSize="6.5" fontWeight="500">COSMETIC</text>
                <text x="38" y="69" textAnchor="middle" fill="#0C447C" fontSize="6">2.5 m²</text>
                <rect x="5" y="81" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" strokeWidth="0.75" rx="1"/>
                <text x="38" y="96" textAnchor="middle" fill="#0C447C" fontSize="6.5" fontWeight="500">CONSULT 2</text>
                <text x="38" y="107" textAnchor="middle" fill="#0C447C" fontSize="6">2.4 m²</text>
                <rect x="5" y="119" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" strokeWidth="0.75" rx="1"/>
                <text x="38" y="134" textAnchor="middle" fill="#0C447C" fontSize="6.5" fontWeight="500">CONSULT 3</text>
                <text x="38" y="145" textAnchor="middle" fill="#0C447C" fontSize="6">2.3 m²</text>
                <rect x="190" y="37" width="65" height="40" fill="#E8F4FD" stroke="#0D2B45" strokeWidth="0.75" rx="1"/>
                <text x="222" y="54" textAnchor="middle" fill="#0C447C" fontSize="6.5" fontWeight="500">CONSULT 4</text>
                <text x="222" y="65" textAnchor="middle" fill="#0C447C" fontSize="6">3.5 m²</text>
                <rect x="190" y="81" width="65" height="40" fill="#E8F4FD" stroke="#0D2B45" strokeWidth="0.75" rx="1"/>
                <text x="222" y="98" textAnchor="middle" fill="#0C447C" fontSize="6.5" fontWeight="500">CONSULT 5</text>
                <text x="222" y="109" textAnchor="middle" fill="#0C447C" fontSize="6">5.6 m²</text>
                <rect x="8" y="168" width="8" height="6" fill="#E8F4FD" stroke="#0D2B45" strokeWidth="0.5"/>
                <text x="20" y="174" fill="#3D4550" fontSize="6">Consultation</text>
                <rect x="85" y="168" width="8" height="6" fill="#E6F4F4" stroke="#0E7C7B" strokeWidth="0.5"/>
                <text x="97" y="174" fill="#3D4550" fontSize="6">Dispensary</text>
                <rect x="158" y="168" width="8" height="6" fill="#FEF5E4" stroke="#E8A020" strokeWidth="0.5"/>
                <text x="170" y="174" fill="#3D4550" fontSize="6">Rx collection</text>
              </svg>
            </div>

            {/* Room list */}
            <div className="flex flex-col gap-3">
              <div className="bg-[#f9f9f9] border border-gray-200 border-l-4 border-l-[#0D2B45] rounded-r-md p-4 md:px-5 md:py-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm md:text-base font-semibold text-gray-800">Consolation Room</span>
                  <span className="text-xs md:text-sm text-[#0E7C7B] font-mono font-semibold">2.9 m²</span>
                </div>
                <span className="text-xs md:text-sm text-gray-600">Private clinical consultations</span>
              </div>
              <div className="bg-[#f9f9f9] border border-gray-200 border-l-4 border-l-[#0D2B45] rounded-r-md p-4 md:px-5 md:py-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm md:text-base font-semibold text-gray-800">Cosmetic / Treatment Room</span>
                  <span className="text-xs md:text-sm text-[#0E7C7B] font-mono font-semibold">2.5 m²</span>
                </div>
                <span className="text-xs md:text-sm text-gray-600">Minor procedures and cosmetic services</span>
              </div>
              <div className="bg-[#f9f9f9] border border-gray-200 border-l-4 border-l-[#0D2B45] rounded-r-md p-4 md:px-5 md:py-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm md:text-base font-semibold text-gray-800">Consultation Rooms 2 & 3</span>
                  <span className="text-xs md:text-sm text-[#0E7C7B] font-mono font-semibold">2.3 – 2.4 m²</span>
                </div>
                <span className="text-xs md:text-sm text-gray-600">NMS, medication reviews, Pharmacy First</span>
              </div>
              <div className="bg-[#f9f9f9] border border-gray-200 border-l-4 border-l-[#0E7C7B] rounded-r-md p-4 md:px-5 md:py-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm md:text-base font-semibold text-gray-800">Consultation Room 4</span>
                  <span className="text-xs md:text-sm text-[#0E7C7B] font-mono font-semibold">3.5 m²</span>
                </div>
                <span className="text-xs md:text-sm text-gray-600">Independent prescriber consultations</span>
              </div>
              <div className="bg-[#f9f9f9] border border-gray-200 border-l-4 border-l-[#0E7C7B] rounded-r-md p-4 md:px-5 md:py-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm md:text-base font-semibold text-gray-800">Consultation Room 5</span>
                  <span className="text-xs md:text-sm text-[#0E7C7B] font-mono font-semibold">5.6 m²</span>
                </div>
                <span className="text-xs md:text-sm text-gray-600">Complex clinical assessments</span>
              </div>
            </div>
          </div>

          {/* Prescriber highlight */}
          <div className="bg-[#0D2B45] rounded-lg p-6 md:p-10">
            <p className="text-xs md:text-sm tracking-widest uppercase text-[#E8A020] mb-3 font-semibold">Access to a prescribing practitioner</p>
            <h3 className="font-serif text-xl md:text-2xl font-normal text-white mb-4">An independent prescribing doctor is employed as Clinical Lead from day one</h3>
            <p className="text-sm md:text-base text-white/80 leading-relaxed mb-8 max-w-[800px]">The Superintendent Pharmacist holds an Independent Prescriber accreditation. An employed prescribing doctor serves as Clinical Lead — ensuring a prescribing clinician is always available regardless of which clinician is on duty.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-white/10 rounded-lg p-5 md:p-6">
                <div className="text-base md:text-lg font-semibold text-white mb-2">Clinical Lead</div>
                <div className="text-sm md:text-base text-white/70 leading-relaxed">Employed prescribing doctor on site</div>
              </div>
              <div className="bg-white/10 rounded-lg p-5 md:p-6">
                <div className="text-base md:text-lg font-semibold text-white mb-2">Prescribe on the spot</div>
                <div className="text-sm md:text-base text-white/70 leading-relaxed">For suitable conditions, patients can be assessed and treated at the pharmacy — without a GP appointment or an A&amp;E visit.</div>
              </div>
              <div className="bg-white/10 rounded-lg p-5 md:p-6">
                <div className="text-base md:text-lg font-semibold text-white mb-2">Reduces urgent care pressure</div>
                <div className="text-sm md:text-base text-white/70 leading-relaxed">Minor conditions managed in the community</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SURVEY PREVIEW */}
      <div id="survey" className="bg-[#0D2B45] py-12 px-6 md:py-16 md:px-8">
        <div className="max-w-[680px] mx-auto">
          <p className="text-xs md:text-sm tracking-widest uppercase text-[#E8A020] mb-4 font-semibold text-center">Your voice matters</p>
          <h2 className="font-serif text-2xl md:text-[2rem] font-normal text-white text-center mb-4 leading-tight">Tell us about your experience accessing pharmacy services</h2>
          <p className="text-base md:text-lg text-white/75 text-center leading-relaxed mb-8 md:mb-10">All responses are confidential and help support this NHS pharmacy application.</p>
          
          <SurveyForm />
        </div>
      </div>
    </div>
  );
}
