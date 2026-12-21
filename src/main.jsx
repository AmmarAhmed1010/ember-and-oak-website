import AuthGate from './AuthGate.jsx'
import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useCoffeeMotion } from './useCoffeeMotion'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import './style.css'

const roasts = [
  { name: 'Oak House', level: 'Medium roast', notes: 'Milk chocolate · Caramel · Hazelnut', origin: 'Colombia', image: 'house', description: 'A balanced, comforting cup with a silky body and a lingering caramel sweetness.' },
  { name: 'Golden Hour', level: 'Light roast', notes: 'Bergamot · Peach · Honey', origin: 'Ethiopia', image: 'sunrise', description: 'Bright and delicately floral, with stone fruit sweetness and a clean finish.' },
  { name: 'Nightfall', level: 'Dark roast', notes: 'Dark cocoa · Molasses · Cedar', origin: 'Brazil', image: 'night', description: 'Deep, rounded and full-bodied, with dark chocolate notes that hold beautifully in milk.' },
  { name: 'Roaster’s Trio', level: 'Tasting set', notes: 'Chocolate · Peach · Cocoa', origin: 'Colombia, Ethiopia & Brazil', image: 'collection', description: 'Explore all three signature coffees together, from bright and floral to rich and full-bodied.' },
]
const methods = [
  { name: 'Pour over', ratio: '1:16', time: '3–4 min', guide: 'Bloom the grounds with a little hot water for 30 seconds. Pour slowly in circles, then let the brew drain.' },
  { name: 'French press', ratio: '1:15', time: '4 min', guide: 'Stir coarse grounds into hot water. Steep for four minutes, press gently and pour immediately.' },
  { name: 'Espresso', ratio: '1:2', time: '25–30 sec', guide: 'Dose finely ground coffee into the basket, tamp evenly and pull a double shot.' },
]
const links = [['Collection', 'collection'], ['Origins', 'origins'], ['Brewing', 'brewing']]
function Arrow({ diagonal = false }) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{diagonal ? <path d="M6 18 18 6M7 6h11v11" /> : <path d="M3 12h17m-6-6 6 6-6 6" />}</svg>
}
function Mark() {
  return <svg className="mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.2"/>
    <g stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 7c-3 3-5 6-4 10-4-4-8-3-6 2 1 2 2 3 4 5-5-3-8-1-5 3 2 3 6 5 11 8 5-3 9-5 11-8 3-4 0-6-5-3 2-2 3-3 4-5 2-5-2-6-6-2 1-4-1-7-4-10Z"/>
      <path d="M24 12v27m0-15-6-5m6 11 7-6m-7 10-7-5"/>
    </g>
    <circle cx="7" cy="24" r="1" fill="currentColor"/><circle cx="41" cy="24" r="1" fill="currentColor"/>
  </svg>
}
function Brand() {
  return <a href="#top" className="brand" aria-label="Ember and Oak home"><Mark/><span>EMBER <i>&amp;</i> OAK</span></a>
}
function App({ onSignOut, busy }) {
  const [roast, setRoast] = useState(0)
  const [method, setMethod] = useState(0)
  const [activeSection, setActiveSection] = useState('top')
  const reduced = useReducedMotion()
  const root = useRef(null)
  useCoffeeMotion(root)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      let current = 'top'
      for (const [, id] of links) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= 140) current = id
      }
      setActiveSection(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  const reveal = { 'data-reveal': '' }
  const selected = roasts[roast]
  return <div id="top" ref={root}>
    <header className="header">
      <div className="nav-wrap">
        <Brand/>
        <div className="header-actions">
          <a className="nav-cta" href="#collection">Roast guide <Arrow diagonal/></a>
          <button className="signin-trigger" onClick={onSignOut} disabled={busy}>Sign out</button>
        </div>
      </div>
      <nav className="nav" aria-label="Main navigation">
        {[['Home', 'top'], ...links].map(([label, id]) =>
          <a key={id} href={'#'+id} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
        )}
      </nav>
    </header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-content">
            <div>
              <p className="eyebrow"><span className="line"/> Small-batch specialty coffee</p>
              <h1 id="hero-title">Crafted for the<br/>Coffee Ritual</h1>
              <p className="hero-description">Thoughtfully sourced beans, slow roasted for a richer everyday ritual.</p>
              <a href="#collection" className="primary">Explore the collection <Arrow/></a>
            </div>
          </div>
          <div className="hero-foot"><span>EMBER &amp; OAK COFFEE CO.</span><span>Est. for the ritual</span></div>
        </div>
        <div className="hero-photo">
          <img src="/images/hero-wide.webp" alt="Ember & Oak house roast in a forest-green bag on sunlit stone" fetchPriority="high"/>
          <span className="photo-caption">The House Roast</span>
        </div>
      </section>
      <section id="collection" className="collection section-pad">
        <motion.div {...reveal} className="section-heading">
          <div><p className="eyebrow dark"><span className="line"/> The collection</p><h2>Signature roasts</h2></div>
          <p>Explore three distinctive profiles and our tasting set, each chosen for its natural character.</p>
        </motion.div>
        <div className="roast-layout">
          <div className="roast-image">
            <AnimatePresence mode="wait"><motion.img key={selected.image} src={'/images/'+selected.image+'.webp'} alt={selected.name === 'Roaster’s Trio' ? 'Three Ember & Oak coffee bags' : selected.name+' coffee bag'} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced ? 0 : .22}}/></AnimatePresence>
          </div>
          <div className="roast-details">
            <div className="roast-tabs" role="group" aria-label="Select a roast">
              {roasts.map((r,i) => <button key={r.name} aria-pressed={roast===i} onClick={() => setRoast(i)}>{r.name}</button>)}
            </div>
            <AnimatePresence mode="wait"><motion.div key={selected.name} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced ? 0 : .15}} className="roast-info" aria-live="polite">
              <p className="roast-level">{selected.level}</p><h3>{selected.name}</h3><p>{selected.description}</p>
              <dl><div><dt>Tasting notes</dt><dd>{selected.notes}</dd></div><div><dt>Origin</dt><dd>{selected.origin}</dd></div></dl>
            </motion.div></AnimatePresence>
          </div>
        </div>
      </section>
      <section id="origins" className="origin">
        <motion.div {...reveal} className="origin-photo"><img src="/images/origin.webp" loading="lazy" alt="Lush coffee-growing hills fading into morning mist"/></motion.div>
        <motion.div {...reveal} className="origin-copy"><p className="eyebrow"><span className="line"/> From the farm</p><h2>Rooted in origin</h2><p>Every cup begins with the people and places behind the bean. We seek coffees with a clear sense of place, celebrating the landscapes that shape their flavor.</p><a href="#collection" className="text-link">Explore our origins in the collection <Arrow/></a></motion.div>
      </section>
      <section id="brewing" className="brewing section-pad">
        <motion.div {...reveal} className="brew-photo"><img src="/images/brewing.webp" loading="lazy" alt="Glass pour-over brewer and ceramic coffee cup in warm sunlight"/></motion.div>
        <motion.div {...reveal} className="brew-copy"><p className="eyebrow dark"><span className="line"/> The brewing experience</p><h2>Make it your ritual</h2>
          <div className="method-tabs" role="group" aria-label="Brewing method">{methods.map((m,i) => <button key={m.name} aria-pressed={method===i} onClick={() => setMethod(i)}>{m.name}</button>)}</div>
          <div aria-live="polite"><p>{methods[method].guide}</p><div className="brew-meta"><span>Ratio <strong>{methods[method].ratio}</strong></span><span>Time <strong>{methods[method].time}</strong></span></div></div>
        </motion.div>
      </section>
      <section className="closing"><Mark/><h2>Good coffee. Every day.</h2><a href="#collection" className="primary">Find your roast <Arrow/></a></section>
    </main>
    <footer><div className="footer-title" aria-hidden="true">EMBER <i>&amp;</i> OAK</div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ember &amp; Oak</span><nav aria-label="Footer navigation">{links.map(([label,id]) => <a key={id} href={'#'+id}>{label}</a>)}</nav><a href="#top">Back to top ↑</a></div></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<AuthGate brand="EMBER & OAK">{({ onSignOut, busy }) => <App onSignOut={onSignOut} busy={busy}/>}</AuthGate>)

