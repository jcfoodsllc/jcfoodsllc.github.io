const CARDS = [
  {
    role: 'The Original · MD Fried Chicken',
    emoji: '🍗',
    title: 'Big Crunch Energy',
    blurb:
      'Runs the fryer like a conductor runs an orchestra. Has never said "it needs more salt" about anything.',
  },
  {
    role: 'The Sweet One · Vivi Bubble Tea',
    emoji: '🧋',
    title: 'Ms. Chew',
    blurb:
      'Shakes every cup like it owes her money. Can build you a 50% sugar, 70% ice, extra pudding dream on the first try.',
  },
  {
    role: 'The Best of Both',
    emoji: '🤝',
    title: 'The Combo',
    blurb:
      'Not a person. A destiny. Sando in one hand, boba in the other, nobody in between. This is the whole business model.',
  },
]

export default function Family() {
  return (
    <section className="section family" id="family">
      <div className="wrap">
        <div className="section-head">
          <span className="sticker pink">The Family</span>
          <h2>Two Brands. One Big Family.</h2>
          <p>
            Same counter. Same crew. Two legendary menus.
          </p>
        </div>
        <div className="family-grid">
          {CARDS.map((c) => (
            <article className="family-card" key={c.title}>
              <div className="avatar" role="img" aria-label={c.title}>
                {c.emoji}
              </div>
              <div className="role">{c.role}</div>
              <h3>{c.title}</h3>
              <p>{c.blurb}</p>
            </article>
          ))}
        </div>
        <p className="family-disclaimer">
          *Meet the real crew when we open — these cards are placeholders
          with placeholder energy. The chicken and the tea, however, are extremely real.
        </p>
      </div>
    </section>
  )
}