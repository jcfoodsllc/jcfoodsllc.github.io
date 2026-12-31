const CARDS = [
  {
    role: 'The OG Dreamer',
    emoji: '🍗',
    name: 'Cody',
    pic: './assets/family/cody.jpg',
    blurb:
      "Creating an eclectic, hip third-space on the South Shore has always been his dream. That and endless buckets of fried chicken.",
  },
  {
    role: 'The Sweet One',
    emoji: '🧋',
    name: 'Miss Monique',
    pic: './assets/family/monique.jpg',
    blurb:
      "Shakes every cup like it owes her money but loves everyone like they are her children. Stop in and say hi!",
  },
  {
    role: 'The Backbone',
    emoji: '🤝',
    name: 'Jonathan',
    pic: './assets/family/jonathan.jpg',
    blurb:
      'Our resident cool guy but he has the sweetest smile. This master in the kitchen has got you covered.',
  },
  {
    role: 'The Daughter',
    emoji: '🧋',
    name: 'Vivi',
    pic: './assets/family/ivy.jpg',
    blurb:
      'She made this website! Her favorites are the popcorn chicken and kumquat tea.',
  },
]

export default function Family() {
  return (
    <section className="section family" id="family">
      <div className="wrap">
        <div className="section-head">
          <span className="sticker pink">The Family</span>
          <h2>Two Brands.<br/>One Big Family.</h2>
          <p>
            Same counter. Same crew. Two legendary menus.
          </p>
        </div>
        <div className="family-grid">
          {CARDS.map((c) => (
            <article className="family-card" key={c.title}>
              <div className="pic" role="img" aria-label={c.name}>
                <img src={c.pic} alt={c.emoji}/>
              </div>
              <div className="role">{c.role}</div>
              <h3>{c.name}</h3>
              <p>{c.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}