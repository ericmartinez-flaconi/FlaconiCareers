export default function HiringProcess({ dict }) {
  const steps = [
    { number: "01", title: dict.hire.step1, desc: "Submit your profile and show us why you're a fit." },
    { number: "02", title: dict.hire.step2, desc: "Meet the team and share your expertise." },
    { number: "03", title: dict.hire.step3, desc: "Welcome to the family! Let's build beauty together." }
  ];

  return (
    <section className="section-container">
      <h2 className="text-3xl font-bold mb-16 text-center text-flaconi-dark">{dict.hire.title}</h2>
      <div className="relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-flaconi-border -translate-y-1/2 hidden md:block" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          {steps.map((step) => (
            <div key={step.number} className="bg-white p-8 border border-flaconi-border rounded-xl text-center shadow-sm">
              <div className="w-12 h-12 bg-flaconi-pink text-white rounded-full flex items-center justify-center mx-auto mb-6 font-bold">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-4 text-flaconi-dark">{step.title}</h3>
              <p className="text-flaconi-muted text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
