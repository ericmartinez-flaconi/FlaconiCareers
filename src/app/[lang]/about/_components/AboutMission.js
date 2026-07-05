export default function AboutMission({ dict }) {
  return (
    <section className="section-container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6 text-flaconi-dark">{dict.about.mission_title}</h2>
          <p className="text-lg text-flaconi-muted mb-8 leading-relaxed">
            {dict.about.mission_text}
          </p>
          <div className="inline-block bg-flaconi-bgSubtle border border-flaconi-border px-6 py-4 rounded-lg">
            <span className="text-flaconi-pink font-bold text-2xl">{dict.about.mission_stat}</span>
          </div>
        </div>
        <div className="bg-flaconi-pink aspect-video rounded-2xl flex items-center justify-center text-white italic text-xl p-12 text-center">
          "Beauty is not just what we sell, it's what we empower."
        </div>
      </div>
    </section>
  );
}
