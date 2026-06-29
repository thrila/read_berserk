import { useEffect, useState } from 'react';
import './index.css';

const REASONS = [
  {
    n: 'I',
    title: 'The Greatest Protagonist in Fiction',
    body: 'Guts is not a hero chosen by fate. He was born from a corpse, raised as a child soldier, and sold to a mercenary by his adopted father. Every inch of his strength was forged through suffering — no shortcuts, no destiny. He is what a human being looks like at the absolute limit.'
  },
  {
    n: 'II',
    title: 'Unrivaled Artwork',
    body: 'Kentaro Miura spent 35 years crafting panels of supernatural detail. Battle scenes that feel physically punishing. Architectural spreads drawn with the obsession of a cathedral builder. Every page is a canvas, every spread an oil painting. It is the most visually ambitious manga ever created.'
  },
  {
    n: 'III',
    title: 'A Story About Trauma & Survival',
    body: 'Berserk does not flinch from what breaks people. It is a meditation on trauma — how it scars, isolates, and defines. But it is also about choosing to move forward anyway. Not because the pain disappears, but because giving up means the darkness wins.'
  },
  {
    n: 'IV',
    title: 'The Perfect Villain',
    body: 'Griffith is not evil because he is cruel. He is evil because he is charismatic, brilliant, and makes sense until the moment he does not. His fall is the most devastating in all of fiction, and the friendship he betrays is what makes it unforgivable.'
  },
  {
    n: 'V',
    title: 'World-Building Without Equal',
    body: "The world of Berserk expands like a dark fantasy atlas — from bleak medieval Europe to surreal astral realms. Elves, sea monsters, ancient kingdoms, theological horror. Miura built a mythology as deep as Tolkien's, filtered through the aesthetic of Hieronymus Bosch."
  },
  {
    n: 'VI',
    title: 'It Will Change You',
    body: 'People do not finish Berserk and return unchanged. It reframes what you ask of art: the courage to confront darkness, the discipline to show beauty in the same frame, the honesty to let consequences stand. It is not entertainment. It is an experience.'
  },
];

const CHARS = [
  {
    icon: '⚔️',
    name: 'Guts',
    title: 'The Black Swordsman',
    desc: "A lone mercenary branded for death, wielding a blade as tall as a man. He fights not because he will win — but because he refuses to die on anyone else's terms."
  },
  {
    icon: '🌙',
    name: 'Griffith',
    title: 'The White Hawk',
    desc: "A mercenary commander of divine ambition and inhuman charisma. To follow Griffith is to believe in something greater than yourself — until you learn what that costs."
  },
  {
    icon: '🗡️',
    name: 'Casca',
    title: 'Commander of the Band',
    desc: "The only female commander of the Band of the Hawk. A warrior who carved her place in a world that wanted her nowhere. Her story is Berserk's beating heart."
  },
  {
    icon: '✨',
    name: 'Puck',
    title: 'Wind Spirit',
    desc: "A mischievous elf who chooses to travel with Guts. His levity is not decoration — it is the proof that Guts has not yet become the monster the world tried to make him."
  },
];

// Gallery images — official wiki/promotional art from the Berserk fandom wiki
const GALLERY = [
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/5/50/Berserk_Manga_Vol_1.jpg',
    caption: 'Volume 1 — Where It Begins',
    tag: 'Manga Cover',
  },
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/6/6d/Berserk_Manga_Vol_38.jpg',
    caption: 'Volume 38 — The Boat to Elfhelm',
    tag: 'Manga Cover',
  },
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/3/3b/Berserk_Manga_Vol_13.jpg',
    caption: 'Volume 13 — The Eclipse',
    tag: 'Manga Cover',
  },
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/a/a6/Anime2016_Guts_Key_Visual.png',
    caption: 'Guts — The Black Swordsman',
    tag: 'Anime Key Art',
  },
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/2/2e/Griffith_anime_%282016%29.png',
    caption: 'Griffith — Before the Fall',
    tag: 'Anime Key Art',
  },
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/1/1d/Casca_2016_anime.png',
    caption: 'Casca — Warrior of the Hawk',
    tag: 'Anime Key Art',
  },
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/2/28/Skull_Knight_Anime_%282016%29.png',
    caption: 'Skull Knight — The Wandering Vagrant',
    tag: 'Anime Key Art',
  },
  {
    src: 'https://static.wikia.nocookie.net/berserk/images/e/ec/Berserk_Manga_Vol_41.jpg',
    caption: 'Volume 41 — The Continuation',
    tag: 'Manga Cover',
  },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Lightbox({ img, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lightbox-close" onClick={onClose} aria-label="Close">✕</button>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <img src={img.src} alt={img.caption} />
        <div className="lightbox-caption">
          <span className="lightbox-tag">{img.tag}</span>
          <span className="lightbox-title">{img.caption}</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [imgErrors, setImgErrors] = useState({});

  const handleImgError = (idx) => {
    setImgErrors(prev => ({ ...prev, [idx]: true }));
  };

  return (
    <>
      {/* NAV */}
      <nav>
        <a href="#" className="nav-logo">Read Berserk</a>
        <ul className="nav-links">
          <li><a href="#why">Why Read</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#characters">Characters</a></li>
          <li><a href="#legacy">Legacy</a></li>
        </ul>
        <a
          href="https://berserk.fandom.com/wiki/Berserk_Wiki"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          Start Reading
        </a>
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span/><span/><span/>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--ash)', fontSize: '1.5rem', cursor: 'pointer' }}
          aria-label="Close menu"
        >✕</button>
        <a href="#why" onClick={() => setMenuOpen(false)}>Why Read</a>
        <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
        <a href="#characters" onClick={() => setMenuOpen(false)}>Characters</a>
        <a href="#legacy" onClick={() => setMenuOpen(false)}>Legacy</a>
        <a
          href="https://berserk.fandom.com/wiki/Berserk_Wiki"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          style={{ color: 'var(--blood-bright)' }}
        >Start Reading</a>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="brand-rune-wrap">
          <img
            src="/brand.jpg"
            alt="The Brand of Sacrifice"
            className="brand-rune-img"
          />
        </div>
        <p className="hero-eyebrow">The Manga That Changed Everything</p>
        <h1 className="hero-title">Read <span>Berserk</span></h1>
        <p className="hero-sub">
          A story about a man with no fate, a world without mercy,
          and the relentless human will to keep moving forward
          even when the darkness has already won.
        </p>
        <div className="hero-actions">
          <a href="#why" className="btn-primary">Why You Must Read This</a>
          <a
            href="https://berserk.fandom.com/wiki/Berserk_Wiki"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Enter the World
          </a>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span>Scroll</span>
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
            <path d="M8 2v16M2 12l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* QUOTE */}
      <section className="quote-section">
        <div className="blood-divider" aria-hidden="true">
          <span className="rune-small">✦</span>
        </div>
        <blockquote className="quote-text reveal" style={{marginTop: '3rem', marginBottom: '3rem'}}>
          In this world, is the destiny of mankind controlled by some transcendental entity or law?
          Is it like the hand of God, hovering above? At least, it is true that man has no control,
          even over his own will.
        </blockquote>
        <p className="quote-attr reveal">— Kentaro Miura, Berserk Vol. 3</p>
        <div className="blood-divider" style={{marginTop: '3rem'}} aria-hidden="true">
          <span className="rune-small">✦</span>
        </div>
      </section>

      {/* WHY READ */}
      <section className="why-section" id="why">
        <p className="section-label reveal">Six Reasons</p>
        <h2 className="section-title reveal">Why Berserk is<br/>Unmissable</h2>
        <p className="section-body reveal">
          Most stories ask you to enjoy them. Berserk demands something more.
          It is a work that treats its reader as an adult — capable of sitting
          with real darkness and finding something true inside it.
        </p>
        <div className="reasons-grid">
          {REASONS.map((r, i) => (
            <div key={i} className="reason-card reveal">
              <div className="reason-number">{r.n}</div>
              <h3 className="reason-title">{r.title}</h3>
              <p className="reason-body">{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section" id="gallery">
        <div className="gallery-inner">
          <p className="section-label reveal">The Art</p>
          <h2 className="section-title reveal">Miura's Vision</h2>
          <p className="section-body reveal" style={{marginBottom: '3rem'}}>
            Every volume cover is a statement. Every panel, a painting. Here is a glimpse
            into the world Kentaro Miura spent a lifetime building.
          </p>
          <div className="gallery-grid">
            {GALLERY.map((img, i) => (
              !imgErrors[i] && (
                <button
                  key={i}
                  className="gallery-card reveal"
                  onClick={() => setLightboxImg(img)}
                  aria-label={`View ${img.caption}`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="gallery-img-wrap">
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      onError={() => handleImgError(i)}
                    />
                    <div className="gallery-overlay">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>
                      </svg>
                    </div>
                  </div>
                  <div className="gallery-meta">
                    <span className="gallery-tag">{img.tag}</span>
                    <span className="gallery-caption">{img.caption}</span>
                  </div>
                </button>
              )
            ))}
          </div>
        </div>
      </section>

      {/* DARK TRUTH */}
      <section className="truth-section" id="legacy">
        <div className="truth-inner">
          <p className="section-label reveal">The Legacy</p>
          <h2 className="truth-title reveal">35 Years.<br/>One Vision.</h2>
          <div className="truth-columns">
            <div className="truth-col">
              <p className="reveal">
                Kentaro Miura began serializing Berserk in 1989. He worked on it for over
                three decades, often taking hiatuses that fans learned to accept as the
                price of his perfectionism. <strong>Every panel justified the wait.</strong>
              </p>
              <p className="reveal">
                The manga's influence is total. <strong>Dark Souls, Bloodborne, Dragon's Dogma,
                Final Fantasy XIV</strong> — entire genres of dark fantasy exist because of the
                world Miura built. He did not follow a tradition. He became one.
              </p>
            </div>
            <div className="truth-col">
              <p className="reveal">
                When Miura passed in May 2021, the grief was global. Fans gathered in cities
                across the world. Artists posted tributes. Game directors mourned publicly.
                <strong> A manga author had built something that felt like a shared homeland</strong>
                for millions of readers who had never met each other.
              </p>
              <p className="reveal">
                His studio, Studio Gaga, now continues the work with the blessing of his family,
                guided by the notes and plans Miura left behind. <strong>The story continues,
                because it must.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-inner">
          <p className="section-label reveal">By the Numbers</p>
          <div className="stats-grid">
            {[
              { v: '35+', l: 'Years in Serialization' },
              { v: '41', l: 'Volumes Published' },
              { v: '50M+', l: 'Copies in Circulation' },
              { v: '1989', l: 'Year It Began' },
            ].map((s, i) => (
              <div key={i} className="stat-item reveal">
                <div className="stat-value">{s.v}</div>
                <div className="stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHARACTERS */}
      <section className="chars-section" id="characters">
        <p className="section-label reveal">The Cast</p>
        <h2 className="section-title reveal">Unforgettable Souls</h2>
        <div className="chars-grid">
          {CHARS.map((c, i) => (
            <div key={i} className="char-card reveal">
              <span className="char-icon">{c.icon}</span>
              <div className="char-name">{c.name}</div>
              <div className="char-title">{c.title}</div>
              <p className="char-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-rune-wrap">
            <img src="/brand.jpg" alt="Brand of Sacrifice" className="cta-rune-img" />
          </div>
          <h2 className="cta-title reveal">Your Eclipse<br/>Awaits</h2>
          <p className="cta-body reveal">
            Every reader has a moment when Berserk shifts from a manga they're
            reading to a world they inhabit. You are about to find yours.
            Start from the beginning. Trust the darkness.
          </p>
          <a
            href="https://berserk.fandom.com/wiki/Berserk_Wiki"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary reveal"
            style={{fontSize: '0.85rem', padding: '1.1rem 3rem'}}
          >
            Begin the Journey
          </a>
          <p className="cta-warning reveal">
            Warning: You will not sleep. You will not stop. You have been warned.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Read Berserk</div>
        <p className="footer-note">
          A tribute to Kentaro Miura (1966–2021) — for building a world worth getting lost in.
        </p>
        <ul className="footer-links">
          <li><a href="https://berserk.fandom.com/wiki/Berserk_Wiki" target="_blank" rel="noopener noreferrer">Wiki</a></li>
          <li><a href="https://en.wikipedia.org/wiki/Berserk_(manga)" target="_blank" rel="noopener noreferrer">About</a></li>
        </ul>
      </footer>

      {/* LIGHTBOX */}
      {lightboxImg && (
        <Lightbox img={lightboxImg} onClose={() => setLightboxImg(null)} />
      )}
    </>
  );
}
