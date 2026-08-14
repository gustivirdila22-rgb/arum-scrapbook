import { useEffect, useRef, useState } from 'react'

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [fact, setFact] = useState(
    'Arum is probably scrolling TikTok right now.'
  )
  const [mood, setMood] = useState(38)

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
    const randomIndex = Math.floor(Math.random() * facts.length)
    setFact(facts[randomIndex])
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

  return (
    <main className="bg-[#f5f3ef] text-[#1f1f1f] overflow-hidden">

      {/* AUDIO */}

      <audio
        ref={audioRef}
        src="/music/fallingforyou.mp3"
      />


      {/* HEADER */}

      <header className="max-w-5xl mx-auto px-6 pt-7">

        <div className="flex items-center justify-between">

          <button
            onClick={backToTop}
            className="
              group
              flex
              items-center
              gap-2
              hover:opacity-60
              transition
            "
          >
            <span
              className="
                font-[Space_Grotesk]
                text-lg
                font-semibold
                tracking-tight
              "
            >
              arum
            </span>

            <span
              className="
                w-1.5
                h-1.5
                rounded-full
                bg-[#8F3138]
                group-hover:scale-150
                transition
              "
            />
          </button>

          <div className="flex items-center gap-4">

            <span
              className="
                hidden
                sm:block
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-black/30
              "
            >
              personal archive
            </span>

            <span className="text-xs text-black/35 font-mono">
              01
            </span>

          </div>

        </div>

        <div className="mt-5 h-px bg-black/10" />

      </header>


      {/* SECTION 01 */}

      <section
        className="
          max-w-5xl
          mx-auto
          min-h-[88vh]
          px-6
          flex
          items-center
        "
      >

        <div
          className="
            w-full
            grid
            md:grid-cols-2
            gap-16
            items-center
          "
        >

          <div>

            <p className="text-sm text-black/45 mb-5">
              hi, i'm
            </p>

            <h1
              className="
                font-[Space_Grotesk]
                text-7xl
                md:text-8xl
                font-bold
                tracking-[-0.07em]
                leading-none
              "
            >
              Arum<span className="text-[#8F3138]">.</span>
            </h1>

            <p
              className="
                mt-8
                max-w-md
                text-lg
                leading-relaxed
                text-black/60
              "
            >
              almost 20, ambivert, professional night owl,
              and somehow only productive after dark.
            </p>

            <button
              onClick={() => scrollToSection('about')}
              className="
                mt-8
                px-5
                py-2.5
                border
                border-black/20
                rounded-full
                text-sm
                hover:bg-black
                hover:text-white
                hover:-translate-y-0.5
                transition-all
              "
            >
              take a look →
            </button>

          </div>


          {/* MUSIC PLAYER */}

          <div className="flex justify-center md:justify-end">

            <div
              className="
                relative
                w-full
                max-w-sm
                bg-white
                p-7
                border
                border-black/10
                shadow-[4px_5px_0_rgba(0,0,0,0.06)]
                rotate-1
                hover:rotate-0
                transition-transform
                duration-300
              "
            >

              <p
                className="
                  text-xs
                  uppercase
                  tracking-widest
                  text-black/35
                "
              >
                currently listening
              </p>

              <div className="mt-10">

                <p
                  className="
                    font-[Space_Grotesk]
                    text-3xl
                    font-semibold
                  "
                >
                  fallingforyou
                </p>

                <p className="mt-2 text-sm text-black/45">
                  The 1975
                </p>

              </div>

              <div className="mt-10 flex items-center gap-4">

                <button
                  onClick={toggleMusic}
                  className="
                    w-10
                    h-10
                    rounded-full
                    border
                    border-black/20
                    flex
                    items-center
                    justify-center
                    text-xs
                    hover:bg-black
                    hover:text-white
                    transition
                  "
                >
                  {isPlaying ? 'Ⅱ' : '▶'}
                </button>

                <div
                  className="
                    flex-1
                    h-px
                    bg-black/15
                    overflow-hidden
                  "
                >
                  <div
                    className={`
                      h-full
                      bg-black
                      transition-all
                      duration-700
                      ${isPlaying ? 'w-2/3' : 'w-1/3'}
                    `}
                  />
                </div>

              </div>

              <p className="mt-8 text-xs text-black/30">
                {isPlaying ? 'now playing' : 'currently on repeat'}
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* SECTION 02 — ABOUT */}

      <section
        id="about"
        className="max-w-5xl mx-auto min-h-screen px-6 py-28"
      >

        <div className="relative">

          <p
            className="
              text-xs
              uppercase
              tracking-[0.25em]
              text-black/35
            "
          >
            02 / a little bit about me
          </p>

          <h2
            className="
              mt-8
              font-[Space_Grotesk]
              text-5xl
              md:text-7xl
              font-bold
              tracking-[-0.05em]
              max-w-3xl
            "
          >
            still figuring
            <br />
            <span className="text-black/35">
              things out.
            </span>
          </h2>

          <div
            className="
              mt-10
              md:absolute
              md:right-10
              md:top-10
              rotate-[-3deg]
              text-sm
              text-black/45
            "
          >
            <span className="block">
              ↓ this is basically me
            </span>

            <span className="block mt-1">
              on most days
            </span>
          </div>

          <div
            className="
              mt-20
              grid
              md:grid-cols-12
              gap-8
              items-start
            "
          >

            <div className="md:col-span-7">

              <div
                className="
                  bg-white
                  border
                  border-black/10
                  p-8
                  md:p-10
                  shadow-[5px_6px_0_rgba(0,0,0,0.04)]
                  rotate-[-1deg]
                  hover:rotate-0
                  transition-transform
                  duration-300
                "
              >

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-black/30
                  "
                >
                  personality
                </p>

                <p
                  className="
                    mt-8
                    font-[Space_Grotesk]
                    text-5xl
                    md:text-6xl
                    font-semibold
                  "
                >
                  ambivert.
                </p>

                <p
                  className="
                    mt-5
                    max-w-lg
                    text-base
                    md:text-lg
                    leading-relaxed
                    text-black/55
                  "
                >
                  I like people. I also really like being
                  left alone. It depends on the day,
                  honestly.
                </p>

              </div>

            </div>


            <div
              className="
                md:col-span-5
                space-y-6
                md:pt-12
              "
            >

              <div className="border-t border-black/15 pt-5">

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-black/30
                  "
                >
                  zodiac
                </p>

                <p
                  className="
                    mt-3
                    font-[Space_Grotesk]
                    text-3xl
                    font-semibold
                  "
                >
                  Virgo
                </p>

              </div>


              <div className="border-t border-black/15 pt-5">

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-black/30
                  "
                >
                  most productive
                </p>

                <p
                  className="
                    mt-3
                    font-[Space_Grotesk]
                    text-3xl
                    font-semibold
                  "
                >
                  after 10 PM
                </p>

                <p className="mt-2 text-sm text-black/40">
                  motivation apparently has office hours.
                </p>

              </div>


              <div className="border-t border-black/15 pt-5">

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-black/30
                  "
                >
                  current status
                </p>

                <p className="mt-3 text-lg text-black/60">
                  figuring things out, as usual.
                </p>

              </div>

            </div>

          </div>


          <div className="mt-24 max-w-xl ml-auto text-right">

            <p
              className="
                font-[Space_Grotesk]
                text-2xl
                md:text-3xl
                leading-snug
              "
            >
              “I'll do it later.”
            </p>

            <p className="mt-2 text-xs text-black/35">
              — me, probably
            </p>

          </div>

        </div>

      </section>


      {/* SECTION 03 — THINGS I LIKE */}

      <section
        id="likes"
        className="max-w-5xl mx-auto px-6 py-28"
      >

        <p
          className="
            text-xs
            uppercase
            tracking-[0.25em]
            text-black/35
          "
        >
          03 / things I like
        </p>

        <div
          className="
            mt-8
            flex
            flex-col
            md:flex-row
            md:items-end
            justify-between
            gap-8
          "
        >

          <h2
            className="
              font-[Space_Grotesk]
              text-5xl
              md:text-7xl
              font-bold
              tracking-[-0.05em]
            "
          >
            little things
            <br />
            <span className="text-black/35">
              that make me happy.
            </span>
          </h2>

          <p
            className="
              max-w-xs
              text-sm
              leading-relaxed
              text-black/45
            "
          >
            Nothing too deep.
            Just things I keep coming back to.
          </p>

        </div>


        <div
          className="
            mt-20
            grid
            md:grid-cols-12
            gap-6
            items-start
          "
        >

          <div className="md:col-span-5">

            <div
              className="
                bg-white
                border
                border-black/10
                p-8
                shadow-[4px_5px_0_rgba(0,0,0,0.05)]
                rotate-[-2deg]
                hover:rotate-0
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <p className="text-xs uppercase tracking-widest text-black/30">
                comfort food
              </p>

              <h3
                className="
                  mt-8
                  font-[Space_Grotesk]
                  text-4xl
                  font-semibold
                "
              >
                Bakso Malang
              </h3>

              <p className="mt-4 text-sm text-black/45 leading-relaxed">
                honestly, this deserves its own category.
              </p>

            </div>

          </div>


          <div className="md:col-span-4 md:mt-14">

            <div
              className="
                bg-[#e9e5dc]
                p-7
                shadow-[4px_5px_0_rgba(0,0,0,0.04)]
                rotate-[2deg]
                hover:rotate-0
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <p className="text-xs uppercase tracking-widest text-black/30">
                drink of choice
              </p>

              <h3
                className="
                  mt-7
                  font-[Space_Grotesk]
                  text-3xl
                  font-semibold
                "
              >
                Es Teh Kampul
              </h3>

              <p className="mt-3 text-sm text-black/45">
                Solo knows what it's doing.
              </p>

            </div>

          </div>


          <div className="md:col-span-3">

            <div
              className="
                bg-white
                border
                border-black/10
                p-6
                rotate-[-1deg]
                hover:rotate-0
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <p className="text-xs uppercase tracking-widest text-black/30">
                currently obsessed
              </p>

              <h3
                className="
                  mt-7
                  font-[Space_Grotesk]
                  text-2xl
                  font-semibold
                "
              >
                The 1975
              </h3>

              <p className="mt-3 text-sm text-black/45">
                fallingforyou on repeat.
              </p>

            </div>

          </div>


          <div className="md:col-span-4 md:ml-10 md:mt-8">

            <div
              className="
                bg-[#8F3138]
                text-white
                p-8
                rotate-[1deg]
                shadow-[5px_6px_0_rgba(0,0,0,0.08)]
                hover:rotate-0
                transition-transform
                duration-300
              "
            >

              <p className="text-xs uppercase tracking-widest text-white/60">
                apparently
              </p>

              <h3
                className="
                  mt-6
                  font-[Space_Grotesk]
                  text-4xl
                  font-semibold
                "
              >
                red.
              </h3>

              <p className="mt-3 text-sm text-white/65">
                Most of my stuff is red. Don't ask why.
              </p>

            </div>

          </div>


          <div className="md:col-span-5 md:mt-20">

            <div className="border-t border-black/15 pt-6">

              <p className="text-xs uppercase tracking-widest text-black/30">
                currently watching
              </p>

              <h3
                className="
                  mt-5
                  font-[Space_Grotesk]
                  text-3xl
                  font-semibold
                "
              >
                Teach You a Lesson
              </h3>

              <p className="mt-3 text-sm text-black/45">
                yes, another drama.
              </p>

            </div>

          </div>


          <div className="md:col-span-3 md:mt-8">

            <div
              className="
                bg-white
                border
                border-black/10
                p-6
                rotate-[2deg]
                hover:rotate-0
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <p className="text-xs uppercase tracking-widest text-black/30">
                daily activity
              </p>

              <h3
                className="
                  mt-6
                  font-[Space_Grotesk]
                  text-2xl
                  font-semibold
                "
              >
                scrolling TikTok
              </h3>

              <p className="mt-3 text-sm text-black/45">
                productive? no. entertaining? absolutely.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* SECTION 04 — THE ARUM OPERATING SYSTEM */}

<section className="max-w-5xl mx-auto px-6 py-32">

  <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">

    <div>

      <p
        className="
          text-xs
          uppercase
          tracking-[0.25em]
          text-black/35
        "
      >
        04 / the arum operating system
      </p>

      <h2
        className="
          mt-8
          font-[Space_Grotesk]
          text-5xl
          md:text-7xl
          font-bold
          tracking-[-0.05em]
        "
      >
        system
        <br />
        <span className="text-black/35">
          diagnostics.
        </span>
      </h2>

    </div>


    <p
      className="
        max-w-xs
        text-sm
        leading-relaxed
        text-black/45
      "
    >
      A completely unnecessary but
      surprisingly accurate analysis
      of how Arum operates.
    </p>

  </div>


  {/* SYSTEM CARD */}

  <div
    className="
      mt-20
      bg-[#1f1f1f]
      text-white
      p-7
      md:p-10
      shadow-[7px_8px_0_rgba(0,0,0,0.08)]
      rotate-[0.5deg]
    "
  >

    {/* CARD HEADER */}

    <div
      className="
        flex
        flex-col
        sm:flex-row
        sm:items-center
        justify-between
        gap-4
        border-b
        border-white/10
        pb-5
      "
    >

      <div className="flex items-center gap-3">

        <span
          className="
            w-2
            h-2
            rounded-full
            bg-[#8F3138]
            animate-pulse
          "
        />

        <p
          className="
            text-xs
            uppercase
            tracking-[0.2em]
            text-white/50
          "
        >
          arum.exe
        </p>

      </div>


      <p className="text-xs text-white/30 font-mono">
        STATUS: ONLINE
      </p>

    </div>


    {/* SYSTEM STATS */}

    <div className="mt-8 space-y-7">

      {/* Sleep */}

      <div>

        <div className="flex justify-between items-end mb-2">

          <span className="text-sm text-white/60">
            sleep schedule
          </span>

          <span className="text-xs text-white/30 font-mono">
            unstable
          </span>

        </div>

        <div className="h-2 bg-white/10 overflow-hidden">

          <div
            className="
              h-full
              bg-white/60
              w-[38%]
            "
          />

        </div>

      </div>


      {/* Productivity */}

      <div>

        <div className="flex justify-between items-end mb-2">

          <span className="text-sm text-white/60">
            productivity
          </span>

          <span className="text-xs text-white/30 font-mono">
            night-based
          </span>

        </div>

        <div className="h-2 bg-white/10 overflow-hidden">

          <div
            className="
              h-full
              bg-white/60
              w-[72%]
            "
          />

        </div>

      </div>


      {/* Social Battery */}

      <div>

        <div className="flex justify-between items-end mb-2">

          <span className="text-sm text-white/60">
            social battery
          </span>

          <span className="text-xs text-white/30 font-mono">
            67%
          </span>

        </div>

        <div className="h-2 bg-white/10 overflow-hidden">

          <div
            className="
              h-full
              bg-white/60
              w-[67%]
            "
          />

        </div>

      </div>


      {/* Motivation */}

      <div>

        <div className="flex justify-between items-end mb-2">

          <span className="text-sm text-white/60">
            motivation
          </span>

          <span className="text-xs text-white/30 font-mono">
            loading...
          </span>

        </div>

        <div className="h-2 bg-white/10 overflow-hidden">

          <div
            className="
              h-full
              bg-white/60
              w-[45%]
              animate-pulse
            "
          />

        </div>

      </div>

    </div>


    {/* SYSTEM INFO */}

    <div
      className="
        mt-10
        pt-6
        border-t
        border-white/10
        grid
        grid-cols-2
        md:grid-cols-4
        gap-6
      "
    >

      <div>

        <p className="text-[10px] uppercase tracking-widest text-white/30">
          default mode
        </p>

        <p className="mt-2 text-sm text-white/70">
          chaotic
        </p>

      </div>


      <div>

        <p className="text-[10px] uppercase tracking-widest text-white/30">
          main activity
        </p>

        <p className="mt-2 text-sm text-white/70">
          scrolling
        </p>

      </div>


      <div>

        <p className="text-[10px] uppercase tracking-widest text-white/30">
          peak hour
        </p>

        <p className="mt-2 text-sm text-white/70">
          10 PM+
        </p>

      </div>


      <div>

        <p className="text-[10px] uppercase tracking-widest text-white/30">
          current state
        </p>

        <p className="mt-2 text-sm text-white/70">
          functioning
        </p>

      </div>

    </div>

  </div>


  {/* DAILY CYCLE */}

  <div className="mt-24">

    <div className="flex items-center gap-4">

      <p
        className="
          text-xs
          uppercase
          tracking-[0.2em]
          text-black/35
        "
      >
        daily cycle
      </p>

      <div className="h-px bg-black/10 flex-1" />

    </div>


    <div className="mt-8">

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
          className="
            group
            flex
            items-center
            gap-6
            md:gap-10
            py-5
            border-b
            border-black/10
            hover:pl-3
            transition-all
          "
        >

          <span
            className="
              w-14
              text-xs
              font-mono
              text-black/30
            "
          >
            {time}
          </span>


          <span
            className="
              w-2
              h-2
              rounded-full
              bg-black/15
              group-hover:bg-[#8F3138]
              group-hover:scale-150
              transition
            "
          />


          <p
            className="
              font-[Space_Grotesk]
              text-lg
              md:text-xl
              font-medium
              group-hover:translate-x-1
              transition
            "
          >
            {activity}
          </p>


          <span
            className="
              ml-auto
              hidden
              sm:block
              text-[10px]
              font-mono
              text-black/20
            "
          >
            0{index + 1}
          </span>

        </div>

      ))}

    </div>

  </div>


  {/* SMALL NOTE */}

  <div className="mt-16 flex justify-end">

    <p
      className="
        max-w-xs
        text-right
        text-xs
        leading-relaxed
        text-black/30
        rotate-[-2deg]
      "
    >
      system is functioning normally.
      <br />
      probably.
    </p>

  </div>

</section>


      {/* SECTION 05 — RANDOM */}

      <section
        className="
          max-w-5xl
          mx-auto
          px-6
          py-32
          min-h-screen
          flex
          items-center
        "
      >

        <div className="w-full">

          <p
            className="
              text-xs
              uppercase
              tracking-[0.25em]
              text-black/35
            "
          >
            05 / random arum
          </p>

          <h2
            className="
              mt-8
              font-[Space_Grotesk]
              text-5xl
              md:text-7xl
              font-bold
              tracking-[-0.05em]
            "
          >
            ask me
            <br />
            <span className="text-black/35">
              something.
            </span>
          </h2>


          <div
            className="
              mt-16
              grid
              md:grid-cols-2
              gap-12
              items-start
            "
          >

            {/* RANDOM FACT */}

            <div>

              <button
                onClick={randomFact}
                className="
                  px-6
                  py-3
                  rounded-full
                  bg-black
                  text-white
                  text-sm
                  hover:scale-105
                  active:scale-95
                  transition
                "
              >
                surprise me →
              </button>


              <div
                className="
                  mt-8
                  max-w-md
                  bg-white
                  border
                  border-black/10
                  p-7
                  rotate-[-1deg]
                  shadow-[4px_5px_0_rgba(0,0,0,0.04)]
                "
              >

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-black/30
                  "
                >
                  random fact
                </p>

                <p
                  className="
                    mt-5
                    font-[Space_Grotesk]
                    text-xl
                    leading-relaxed
                  "
                >
                  {fact}
                </p>

              </div>

            </div>


            {/* MOOD */}

            <div className="md:pt-10 md:pl-8">

              <p
                className="
                  text-xs
                  uppercase
                  tracking-widest
                  text-black/30
                "
              >
                how productive is Arum today?
              </p>


              <div className="mt-8">

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={mood}
                  onChange={(event) => setMood(Number(event.target.value))}
                  className="
                    w-full
                    accent-[#8F3138]
                    cursor-pointer
                  "
                />

                <div
                  className="
                    mt-3
                    flex
                    justify-between
                    text-xs
                    text-black/30
                  "
                >
                  <span>not today</span>
                  <span>dangerously productive</span>
                </div>

              </div>


              <div className="mt-10">

                <p
                  className="
                    font-[Space_Grotesk]
                    text-6xl
                    font-bold
                    tracking-tight
                  "
                >
                  {mood}%
                </p>

                <p
                  className="
                    mt-3
                    max-w-sm
                    text-black/50
                    leading-relaxed
                  "
                >
                  {getMoodText()}
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* SECTION 06 — END */}

      <section className="max-w-5xl mx-auto px-6 py-32">

        <div
  className="
    border-t
    border-black/15
    pt-10
    flex
    flex-col
    md:flex-row
    justify-between
    gap-10
  "
>

  <div>

    <p
      className="
        font-[Space_Grotesk]
        text-4xl
        md:text-6xl
        font-semibold
        tracking-[-0.04em]
      "
    >
      that's enough
      <br />
      Arum for today.
    </p>

    <p className="mt-5 text-sm text-black/40">
      thanks for stopping by.
    </p>

  </div>


  <div
    className="
      flex
      flex-col
      md:items-end
      justify-end
      gap-2
      text-sm
      text-black/40
    "
  >

    <p>
      see you on the other side.
    </p>

    <p className="text-black/25">
      probably still scrolling.
    </p>

  </div>

</div>

       <footer
  className="
    mt-24
    pt-8
    border-t
    border-black/10
    flex
    flex-col
    sm:flex-row
    justify-between
    items-start
    sm:items-center
    gap-6
    text-xs
    text-black/35
  "
>

  <div>

    <p className="font-medium text-black/50">
      arum © 2026
    </p>

    <p className="mt-1">
      just a little corner of the internet.
    </p>

  </div>


  <div className="flex items-center gap-6">

    <a
      href="https://instagram.com/arumvr_"
      target="_blank"
      rel="noopener noreferrer"
      className="
        group
        flex
        items-center
        gap-2
        hover:text-black
        transition
      "
    >

      <span>
        Instagram
      </span>

      <span
        className="
          group-hover:translate-x-1
          transition-transform
        "
      >
        ↗
      </span>

    </a>


    <button
      onClick={backToTop}
      className="
        hover:text-black
        transition
      "
    >
      back to top ↑
    </button>

  </div>

</footer>

      </section>

    </main>
  )
}

export default App