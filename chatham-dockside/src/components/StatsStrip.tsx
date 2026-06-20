export default function StatsStrip() {
  const stats = [
    { value: "74", label: "HOURS PER WEEK" },
    { value: "0", label: "SUNDAY PHARMACIES" },
    { value: "1.8m", label: "ANNUAL VISITORS" },
    { value: "5", label: "CONSULTATION ROOMS" },
    { value: "12k", label: "NEARBY STUDENTS" },
    { value: "300k", label: "DRIVE-TIME CATCHMENT" },
  ];

  return (
    <section className="bg-[#1A7B72] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center">
              <span className="text-4xl sm:text-5xl font-light mb-2">{stat.value}</span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-white/90">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
