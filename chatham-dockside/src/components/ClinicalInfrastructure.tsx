import { Stethoscope, ClipboardCheck, ShieldPlus } from "lucide-react";

export default function ClinicalInfrastructure() {
  const rooms = [
    { name: "Consultation Room 1", size: "2.9 m²", desc: "Private clinical consultations" },
    { name: "Cosmetic / Treatment Room", size: "2.5 m²", desc: "Minor procedures and cosmetic services" },
    { name: "Consultation Rooms 2 & 3", size: "2.3 - 2.4 m²", desc: "NMS, medication reviews, Pharmacy First" },
    { name: "Consultation Room 4", size: "3.5 m²", desc: "Independent prescriber consultations" },
    { name: "Consultation Room 5", size: "5.6 m²", desc: "Complex clinical assessments" },
  ];

  return (
    <section id="infrastructure" className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[#1A7B72] font-semibold text-sm tracking-wider uppercase mb-2">Clinical Infrastructure</h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#041E42]">
            Five consultation rooms and an independent prescriber on site
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Floor plan representation */}
          <div className="bg-[#F8F6F0] p-6 rounded-xl border border-gray-100 flex flex-col items-center justify-center min-h-[300px]">
            <h4 className="text-[#041E42] font-semibold uppercase tracking-wider mb-6 w-full text-left">Floor Plan — Unit 39</h4>
            <div className="relative w-full aspect-square max-w-[280px] bg-white border-2 border-[#1A7B72] rounded-md p-2">
              <div className="grid grid-cols-3 grid-rows-4 gap-2 h-full">
                {/* Left side rooms */}
                <div className="col-start-1 row-start-1 bg-[#E8F3F1] border border-[#1A7B72]/30 rounded text-[10px] flex items-center justify-center text-center p-1 font-medium text-[#041E42]">CONSULT 1<br/>2.9 m²</div>
                <div className="col-start-1 row-start-2 bg-[#E8F3F1] border border-[#1A7B72]/30 rounded text-[10px] flex items-center justify-center text-center p-1 font-medium text-[#041E42]">COSMETIC<br/>2.5 m²</div>
                <div className="col-start-1 row-start-3 bg-[#E8F3F1] border border-[#1A7B72]/30 rounded text-[10px] flex items-center justify-center text-center p-1 font-medium text-[#041E42]">CONSULT 2<br/>2.4 m²</div>
                <div className="col-start-1 row-start-4 bg-[#E8F3F1] border border-[#1A7B72]/30 rounded text-[10px] flex items-center justify-center text-center p-1 font-medium text-[#041E42]">CONSULT 3<br/>2.3 m²</div>
                
                {/* Center / Dispensary */}
                <div className="col-start-2 row-start-3 row-span-2 col-span-1 bg-[#E8F3F1] border border-[#1A7B72] rounded flex items-center justify-center text-xs font-bold text-[#1A7B72]">DISPENSARY<br/>33.9 m²</div>

                {/* Right side rooms */}
                <div className="col-start-3 row-start-1 bg-[#FFF9EB] border border-[#F6B128]/50 rounded text-[10px] flex items-center justify-center text-center p-1 font-medium text-[#041E42]">RX COLLECTION<br/>1.0 m²</div>
                <div className="col-start-3 row-start-2 bg-[#E8F3F1] border border-[#1A7B72]/30 rounded text-[10px] flex items-center justify-center text-center p-1 font-medium text-[#041E42]">CONSULT 4<br/>3.5 m²</div>
                <div className="col-start-3 row-start-3 row-span-2 bg-[#E8F3F1] border border-[#1A7B72]/30 rounded text-[10px] flex items-center justify-center text-center p-1 font-medium text-[#041E42]">CONSULT 5<br/>5.6 m²</div>
              </div>
            </div>
          </div>

          {/* Room details */}
          <div className="flex flex-col space-y-3 justify-center">
            {rooms.map((room, idx) => (
              <div key={idx} className="bg-[#F8F6F0] p-4 rounded-lg border border-gray-100 flex items-start justify-between">
                <div>
                  <h4 className="text-[#041E42] font-semibold">{room.name}</h4>
                  <p className="text-gray-600 text-sm mt-1">{room.desc}</p>
                </div>
                <span className="text-[#1A7B72] font-medium text-sm whitespace-nowrap ml-4">{room.size}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Prescribing Practitioner Section */}
        <div className="bg-[#041E42] rounded-xl p-8 text-white">
          <h3 className="text-[#F6B128] font-semibold text-sm tracking-wider uppercase mb-3">Access to a prescribing practitioner</h3>
          <h4 className="text-2xl font-bold mb-4">An independent prescribing doctor is employed as Clinical Lead from day one</h4>
          <p className="text-white/80 mb-8 leading-relaxed max-w-3xl">
            The Superintendent Pharmacist holds an Independent Prescriber accreditation. An employed prescribing doctor serves as Clinical Lead — ensuring a prescribing clinician is always available regardless of which clinician is on duty.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-5">
              <Stethoscope className="w-6 h-6 text-[#F6B128] mb-4" />
              <h5 className="font-semibold text-lg mb-2">Clinical Lead</h5>
              <p className="text-white/70 text-sm leading-relaxed">Employed prescribing doctor on site</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-5">
              <ClipboardCheck className="w-6 h-6 text-[#F6B128] mb-4" />
              <h5 className="font-semibold text-lg mb-2">Prescribe on the spot</h5>
              <p className="text-white/70 text-sm leading-relaxed">No A&E visit needed for suitable conditions</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-5">
              <ShieldPlus className="w-6 h-6 text-[#F6B128] mb-4" />
              <h5 className="font-semibold text-lg mb-2">Reduces urgent care pressure</h5>
              <p className="text-white/70 text-sm leading-relaxed">Minor conditions managed in the community</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
