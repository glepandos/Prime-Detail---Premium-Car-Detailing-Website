const questions = [
  [
    "Какой комплекс выбрать?",
    "Для регулярного ухода подойдёт базовый комплекс. Полировка помогает восстановить внешний вид лака, а защитные покрытия упрощают последующий уход. Точный объём работ определяем после осмотра."
  ],
  [
    "Чем отличаются полировка, керамика и плёнка?",
    "Полировка работает с поверхностью лака. Керамическое покрытие помогает в уходе и защите поверхности. Плёнка создаёт физический барьер поверх кузова. Эти процедуры могут дополнять друг друга."
  ],
  [
    "Заявка сразу подтверждает запись?",
    "Нет. Сначала согласуем с вами доступное время, состояние автомобиля и объём работ. Только после этого визит считается подтверждённым."
  ],
  [
    "Что написать в комментарии?",
    "Укажите желаемый результат, известные повреждения и предыдущие покрытия. Это поможет подготовиться к осмотру и консультации."
  ],
  [
    "В галерее показаны работы студии?",
    "Сейчас в галерее используются иллюстративные стоковые снимки. Это разные автомобили, а не подтверждённый результат обработки одного кузова."
  ]
];

export function FAQ() {
  return <section id="faq" className="material-background px-6 py-24 md:py-32 border-t border-white/5">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><p className="section-tag">Перед визитом</p><h2 className="section-title">Важные вопросы.<br /><span className="text-emerald-400">Честные ответы.</span></h2><p className="section-description">Всё, что стоит знать перед выбором ухода для вашего автомобиля.</p></div>
      <div>{questions.map(([question, answer]) => <details key={question} className="group border-b border-white/10 py-6"><summary className="flex cursor-pointer items-center justify-between gap-6 text-lg text-white/90"><span>{question}</span><span className="text-emerald-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span></summary><p className="pt-4 pr-8 leading-relaxed text-white/60">{answer}</p></details>)}</div>
    </div>
  </section>;
}
