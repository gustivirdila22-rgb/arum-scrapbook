import { useEffect, useRef, useState } from 'react'

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [fact, setFact] = useState(
    'Arum is probably scrolling TikTok right now.'
  )
  const [mood, setMood] = useState(38)
  const [cursor, setCursor] = useState({ x: -500, y: -500 })
  const [visibleSections, setVisibleSections] = useState({})
  const [factKey, setFactKey] = useState(0)

  const audioRef = useRef(null)

  const facts = [
    'Arum is probably scrolling TikTok right now.',
    'Productivity usually appears after 10 PM.',
    'Bakso Malang can instantly improve the mood.',
    'Es Teh Kampul is always a good idea.',
    'Most of her belongings are somehow red.',
    'Sleeping is the official solution to being lazy.',
    'Sometimes she just needs to find the right mood first.',
    'The 1975 has been on repeat lately.',
    'Sometimes the best plan is to have no plan.',
  ]

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const randomFact = () => {
    let randomIndex = Math.floor(Math.random() * facts.length)

    while (facts[randomIndex] === fact && facts.length > 1) {
      randomIndex = Math.floor(Math.random() * facts.length)
    }

    setFact(facts[randomIndex])
    setFactKey((prev) => prev + 1)
  }

  const toggleMusic = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch(() => {
          console.log('Audio could not be played.')
        })
    }
  }

  useEffect(() => {
    const audio = audioRef.current

    if (!audio) return

    const handleEnded = () => {
      setIsPlaying(false)
    }

    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (event) => {
      setCursor({
        x: event.clientX,
        y: event.clientY,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.dataset.reveal]: true,
            }))
          }
        })
      },
      {
        threshold: 0.1,
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  const getMoodText = () => {
    if (mood <= 20) {
      return 'absolutely not doing anything today.'
    }

    if (mood <= 40) {
      return 'yeah... we are taking it slow.'
    }

    if (mood <= 60) {
      return 'somewhere between productive and distracted.'
    }

    if (mood <= 80) {
      return 'okay, things are actually happening.'
    }

    return 'WHO GAVE HER THIS MUCH PRODUCTIVITY?'
  }

  const reveal = (id) =>
    visibleSections[id] ? 'reveal visible' : 'reveal'

  return (
    <main className="site-shell">
      {/* cursor */}
      <div
        className="cursor-glow"
        style={{
          left: cursor.x,
          top: cursor.y,
        }}
      />

      {/* floating decorations */}
      <div className="floating-decor decor-star">✦</div>
      <div className="floating-decor decor-heart">♡</div>
      <div className="floating-decor decor-cloud">☁</div>

      {/* audio */}
      <audio
        ref={audioRef}
        src="/music/fallingforyou.mp3"
      />

      {/* ================= HEADER ================= */}
      <header className="site-header">
        <div className="header-inner">
          <button
            onClick={backToTop}
            className="logo-button"
          >
            <span>arum</span>
            <span className="logo-heart">♡</span>
          </button>

          <div className="header-meta">
            <span className="header-note">
              personal scrapbook
            </span>

            <span className="header-number">
              01
            </span>
          </div>
        </div>

        <div className="header-line">
          <span />
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="hero-section">
        <div className="hero-deco hero-deco-star">✦</div>
        <div className="hero-deco hero-deco-heart">♡</div>
        <div className="hero-deco hero-deco-line">〰</div>

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-intro">
              <span className="intro-line" />
              <span>hi, i'm</span>
            </div>

            <h1 className="hero-title">
              Arum<span>.</span>
            </h1>

            <div className="hero-tags">
              <span>ALMOST 20</span>
              <b>•</b>
              <span>AMBIVERT</span>
              <b>•</b>
              <span>NIGHT OWL</span>
            </div>

            <div className="hero-description-wrap">
              <span className="tiny-star">✦</span>

              <p className="hero-description">
                A tiny corner of the internet where I
                keep random thoughts, favorite things,
                questionable decisions, and whatever
                happens after 10 PM.
              </p>
            </div>

            <div className="hero-actions">
              <button
                onClick={() => scrollToSection('about')}
                className="main-button"
              >
                explore my little world
                <span>→</span>
              </button>

              <p className="warning-note">
                ✎ warning: mildly chaotic
              </p>
            </div>
          </div>

          {/* MUSIC CARD */}
          <div className="music-area">
            <div className="scroll-note">
              keep
              <br />
              scrolling ↓
            </div>

            <div className="music-sticker">
              MUSIC LOG
            </div>

            <div className="tape tape-one" />
            <div className="tape tape-two" />

            <div className="music-card">
              <div className="music-card-top">
                <span>CURRENTLY LISTENING</span>

                <span className="music-number">
                  001
                </span>
              </div>

              <div className="record">
                <div className="record-lines">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <button
                  onClick={toggleMusic}
                  className={`record-center ${
                    isPlaying ? 'record-playing' : ''
                  }`}
                  aria-label="Play music"
                >
                  {isPlaying ? 'Ⅱ' : '♡'}
                </button>
              </div>

              <div className="music-info">
                <div>
                  <p className="music-title">
                    fallingforyou
                  </p>

                  <p className="music-artist">
                    The 1975
                  </p>
                </div>

                <div
                  className={`equalizer ${
                    isPlaying ? 'playing' : ''
                  }`}
                >
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="music-bottom">
                <span>
                  {isPlaying
                    ? 'now playing'
                    : 'currently on repeat'}
                </span>

                <span>♡</span>
              </div>
            </div>

            <div className="tiny-note">
              one of those songs
              <br />
              that stays around.
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="scroll-indicator"
        >
          <span>scroll to explore</span>
          <span className="scroll-arrow">↓</span>
        </button>
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        data-reveal="about"
        className={`section ${reveal('about')}`}
      >
        <div className="section-inner">
          <div className="section-heading">
            <p className="section-label">
              02 / a little bit about me
            </p>

            <span className="heading-doodle">
              ✎
            </span>
          </div>

          <h2 className="big-heading">
            still figuring
            <br />
            <span>things out.</span>
          </h2>

          <div className="about-grid">
            <div className="paper-card personality-card">
              <div className="paper-pin">✦</div>

              <p className="card-label">
                personality
              </p>

              <p className="personality-title">
                ambivert.
              </p>

              <p className="card-description">
                I like people. I also really like being
                left alone. It depends on the day,
                honestly.
              </p>

              <span className="card-scribble">
                makes sense? probably.
              </span>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <span className="card-label">
                  zodiac
                </span>

                <strong>Virgo</strong>
              </div>

              <div className="detail-item">
                <span className="card-label">
                  most productive
                </span>

                <strong>after 10 PM</strong>

                <small>
                  motivation apparently has office hours.
                </small>
              </div>

              <div className="detail-item">
                <span className="card-label">
                  current status
                </span>

                <strong>figuring things out.</strong>
              </div>
            </div>
          </div>

          <div className="quote-block">
            <p>“I'll do it later.”</p>
            <span>— me, probably</span>
          </div>
        </div>
      </section>

      {/* ================= LIKES ================= */}
      <section
        id="likes"
        data-reveal="likes"
        className={`section likes-section ${reveal('likes')}`}
      >
        <div className="section-inner">
          <div className="section-heading">
            <p className="section-label">
              03 / things I like
            </p>

            <span className="heading-doodle">
              ♡
            </span>
          </div>

          <div className="heading-row">
            <h2 className="big-heading">
              little things
              <br />
              <span>that make me happy.</span>
            </h2>

            <p className="heading-description">
              Nothing too deep.
              <br />
              Just things I keep coming back to.
            </p>
          </div>

          <div className="likes-grid">
            <div className="paper-card food-card">
              <span className="mini-icon">🍜</span>

              <p className="card-label">
                comfort food
              </p>

              <h3>Bakso Malang</h3>

              <p>
                honestly, this deserves its own category.
              </p>

              <span className="hand-note">
                always yes.
              </span>
            </div>

            <div className="paper-card drink-card">
              <span className="mini-icon">☕</span>

              <p className="card-label">
                drink of choice
              </p>

              <h3>Es Teh Kampul</h3>

              <p>
                Solo knows what it's doing.
              </p>
            </div>

            <div className="paper-card music-like-card">
              <span className="mini-icon">♪</span>

              <p className="card-label">
                currently obsessed
              </p>

              <h3>The 1975</h3>

              <p>
                fallingforyou on repeat.
              </p>
            </div>

            <div className="red-card">
              <span className="card-label">
                apparently
              </span>

              <h3>red.</h3>

              <p>
                Most of my stuff is red.
                Don't ask why.
              </p>

              <span className="red-heart">♡</span>
            </div>

            <div className="drama-note">
              <span className="card-label">
                currently watching
              </span>

              <h3>Teach You a Lesson</h3>

              <p>
                yes, another drama.
              </p>

              <span className="note-arrow">↗</span>
            </div>

            <div className="paper-card tiktok-card">
              <span className="mini-icon">⌁</span>

              <p className="card-label">
                daily activity
              </p>

              <h3>scrolling TikTok</h3>

              <p>
                productive? no.
                entertaining? absolutely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SYSTEM ================= */}
      <section
        data-reveal="system"
        className={`section system-section ${reveal('system')}`}
      >
        <div className="section-inner">
          <div className="heading-row system-heading">
            <div>
              <p className="section-label">
                04 / the arum operating system
              </p>

              <h2 className="big-heading">
                system
                <br />
                <span>diagnostics.</span>
              </h2>
            </div>

            <p className="heading-description">
              A completely unnecessary but
              surprisingly accurate analysis
              of how Arum operates.
            </p>
          </div>

          <div className="system-card">
            <div className="system-grid-pattern" />

            <div className="system-top">
              <div className="system-name">
                <span className="online-dot" />
                arum.exe
              </div>

              <span>STATUS: ONLINE</span>
            </div>

            <div className="system-bars">
              <div className="system-row">
                <div className="system-label">
                  <span>sleep schedule</span>
                  <small>unstable</small>
                </div>

                <div className="system-track">
                  <div className="system-fill fill-38" />
                </div>
              </div>

              <div className="system-row">
                <div className="system-label">
                  <span>productivity</span>
                  <small>night-based</small>
                </div>

                <div className="system-track">
                  <div className="system-fill fill-72" />
                </div>
              </div>

              <div className="system-row">
                <div className="system-label">
                  <span>social battery</span>
                  <small>67%</small>
                </div>

                <div className="system-track">
                  <div className="system-fill fill-67" />
                </div>
              </div>

              <div className="system-row">
                <div className="system-label">
                  <span>motivation</span>
                  <small>loading...</small>
                </div>

                <div className="system-track">
                  <div className="system-fill fill-45 loading-bar" />
                </div>
              </div>
            </div>

            <div className="system-stats">
              <div>
                <small>default mode</small>
                <strong>chaotic</strong>
              </div>

              <div>
                <small>main activity</small>
                <strong>scrolling</strong>
              </div>

              <div>
                <small>peak hour</small>
                <strong>10 PM+</strong>
              </div>

              <div>
                <small>current state</small>
                <strong>functioning</strong>
              </div>
            </div>
          </div>

          <div className="cycle-section">
            <div className="cycle-heading">
              <span>daily cycle</span>
              <div />
              <span>♡</span>
            </div>

            {[
              ['08:00', 'probably still sleepy'],
              ['12:00', 'functioning'],
              ['17:00', 'looking for food'],
              ['20:00', 'maybe productive'],
              ['23:00', 'suddenly has ideas'],
              ['02:00', 'why am I still awake'],
            ].map(([time, activity], index) => (
              <div
                key={time}
                className="cycle-item"
              >
                <span className="cycle-time">
                  {time}
                </span>

                <span className="cycle-dot" />

                <p>{activity}</p>

                <span className="cycle-number">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>

          <p className="system-note">
            system is functioning normally.
            <br />
            probably.
          </p>
        </div>
      </section>

      {/* ================= RANDOM ================= */}
      <section
        data-reveal="random"
        className={`section random-section ${reveal('random')}`}
      >
        <div className="section-inner">
          <div className="section-heading">
            <p className="section-label">
              05 / random arum
            </p>

            <span className="heading-doodle">
              ✦
            </span>
          </div>

          <h2 className="big-heading">
            ask me
            <br />
            <span>something.</span>
          </h2>

          <div className="random-grid">
            <div>
              <button
                onClick={randomFact}
                className="main-button dark-button"
              >
                surprise me
                <span>→</span>
              </button>

              <div
                key={factKey}
                className="fact-card"
              >
                <div className="fact-pin">✦</div>

                <p className="card-label">
                  random fact
                </p>

                <p>{fact}</p>
              </div>
            </div>

            <div className="mood-area">
              <p className="card-label">
                how productive is Arum today?
              </p>

              <div className="range-wrap">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={mood}
                  onChange={(event) =>
                    setMood(Number(event.target.value))
                  }
                />

                <div className="range-labels">
                  <span>not today</span>
                  <span>dangerously productive</span>
                </div>
              </div>

              <div className="mood-result">
                <strong>{mood}%</strong>

                <p>
                  {getMoodText()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= END ================= */}
      <section className="ending-section">
        <div className="section-inner">
          <div className="ending">
            <div>
              <p className="ending-title">
                that's enough
                <br />
                Arum for today.
              </p>

              <p className="ending-subtitle">
                thanks for stopping by ♡
              </p>
            </div>

            <div className="ending-note">
              <p>see you on the other side.</p>
              <span>
                probably still scrolling.
              </span>
            </div>
          </div>

          <footer className="footer"> 
            <div className="footer-links">
              <a
                href="https://instagram.com/arumvr_"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ↗
              </a>

              <button onClick={backToTop}>
                back to top ↑
              </button>
            </div>
          </footer>
        </div>
      </section>
    </main>
  )
}

export default App