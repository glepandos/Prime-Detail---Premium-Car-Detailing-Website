const questions = [
  ['Which package should I choose?', 'Essential Detail covers regular care. Paint Correction focuses on paint imperfections. Ceramic Pro Plus adds longer-term surface protection. The right option depends on your paint condition and goals; an inspection helps confirm the scope.'],
  ['How are paint correction, ceramic coating and film different?', 'Correction refines the paint surface. Ceramic coatings help with cleaning and surface protection. Protective film provides a physical layer over painted panels. They can complement each other.'],
  ['Is my booking confirmed when I submit?', 'A request is not a confirmed appointment. The studio needs to confirm availability, vehicle condition and the final scope with you first.'],
  ['What should I include in my request?', 'Include the model and year, your preferred date and the result you want. Mention existing damage, previous coatings or film in the notes.'],
  ['Are the before and after photos completed customer work?', 'The gallery currently uses illustrative stock photographs. They do not show the same vehicle or verified customer results.'],
];

export function FAQ() {
  return <section id="faq" className="material-background px-6 py-24 md:py-32 border-t border-white/5">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="section-tag">Before you book</p><h2 className="section-title">Good questions.<br /><span className="text-emerald-400">Clear answers.</span></h2><p className="section-description">Know what your vehicle needs before choosing its next treatment.</p></div>
      <div>{questions.map(([question, answer]) => <details key={question} className="group border-b border-white/10 py-6"><summary className="flex cursor-pointer items-center justify-between gap-6 text-lg text-white/90"><span>{question}</span><span className="text-emerald-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span></summary><p className="pt-4 pr-8 leading-relaxed text-white/60">{answer}</p></details>)}</div>
    </div>
  </section>;
}
