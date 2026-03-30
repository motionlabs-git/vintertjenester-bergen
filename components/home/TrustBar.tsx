const stats = [
  { label: "24/7 beredskap",    description: "Alltid tilgjengelig" },
  { label: "Raske responstider", description: "Ute innen timer" },
  { label: "Erfarne fagfolk",    description: "Profesjonelt utstyr" },
  { label: "Bergen-basert",      description: "Lokalkunnskap" },
];

export default function TrustBar() {
  return (
    <section className="bg-[#1C3A5F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col px-6 py-4 ${
                i < stats.length - 1 ? "lg:border-r border-white/10" : ""
              }`}
            >
              <p className="font-serif text-white font-bold text-lg leading-snug">
                {stat.label}
              </p>
              <p className="text-[#D6EAF8]/80 text-sm mt-0.5">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
