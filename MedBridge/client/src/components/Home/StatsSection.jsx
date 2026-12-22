const stats = [
  { value: "2,500+", label: "Medicines Donated" },
  { value: "1,200+", label: "Patients Helped" },
  { value: "300+", label: "Active Donors" },
  { value: "25+", label: "Partner Organizations" },
];

function StatsSection() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-[0_20px_60px_-20px_rgba(37,99,235,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-20px_rgba(37,99,235,0.35)]"
            >
              <p className="text-4xl font-bold text-blue-600">{stat.value}</p>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                {stat.label}
              </p>
              <div className="mt-4 h-1.5 w-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
