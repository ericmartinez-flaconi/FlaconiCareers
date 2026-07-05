export default function OfficeLocations({ dict }) {
  const offices = [
    { title: dict.locations.berlin_title, desc: dict.locations.berlin_desc, type: "HQ" },
    { title: dict.locations.halle_title, desc: dict.locations.halle_desc, type: "Logistics" }
  ];

  return (
    <section className="section-container">
      <h2 className="text-3xl font-bold mb-12 text-center">{dict.locations.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {offices.map((office) => (
          <div key={office.title} className="border border-flaconi-border p-8 rounded-xl hover:shadow-lg transition-shadow bg-white">
            <span className="text-xs font-bold text-flaconi-pink uppercase tracking-widest">{office.type}</span>
            <h3 className="text-2xl font-bold mt-2 mb-4 text-flaconi-dark">{office.title}</h3>
            <p className="text-flaconi-muted leading-relaxed">
              {office.desc}
            </p>
            <button className="mt-8 text-sm font-bold border-b-2 border-flaconi-pink pb-1 hover:text-flaconi-pink transition">
              Explore this location
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
