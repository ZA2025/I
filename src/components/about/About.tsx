import React from 'react'
import styles from "./about.module.scss"

export const About = () => {
  return (
    <section id='about' className={styles.about}>
      <div className={styles.aboutFrame}>
       
        <h2 className={styles.aboutTitle}>{"{ A }"} About</h2>
        <div className={styles.aboutCol}>
           
          <div className={styles.aboutProfileImage}>
            <svg viewBox="0 0 128 185" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">

              <path d="M7 184 C7 145 12 125 18 98 C23 62 31 28 56 22 C62 18 65 20 67 23 C74 17 86 20 94 29 C110 47 113 78 117 105 C122 133 125 155 125 184" />
              <path d="M12 142 C17 106 21 70 38 44 C45 32 56 29 64 33" />
              <path d="M116 142 C111 101 108 67 91 44 C83 32 73 29 67 33" />
              <path d="M24 94 C29 66 45 48 64 39" />
              <path d="M104 94 C98 66 82 48 72 39" />
              <path d="M33 63 C34 91 42 108 64 109 C86 108 94 91 95 63" />
              <path d="M33 63 C28 63 27 69 30 77" />
              <path d="M95 63 C100 63 101 69 98 77" />

              <path className='glasses' d="M33 67 C39 63 52 63 60 66 L60 78 C59 87 54 92 46 92 C37 92 34 85 33 76 Z" />
              <path className='glasses' d="M68 66 C76 63 89 63 95 67 L95 76 C94 85 91 92 82 92 C74 92 69 87 68 78 Z" />
              <path d="M60 69 C63 67 65 67 68 69" />
              <path d="M39 59 Q47 54 55 59" />
              <path d="M74 59 Q82 54 90 59" />
              <path d="M66 78 Q69 83 65 85" />
              <path d="M57 91 Q65 97 74 91" />

              <path d="M52 106 L52 119 C52 130 43 133 34 137" />
              <path d="M76 106 L76 119 C76 130 85 133 94 137" />

              <path d="M34 137 C45 151 82 151 94 137" />
              <path d="M39 134 C51 148 77 148 89 134" />

              <path d="M34 137 C17 144 11 151 9 184" />
              <path d="M94 137 C111 144 117 151 119 184" />
              <path d="M30 145 C20 155 19 169 21 184" />
              <path d="M98 145 C108 155 109 169 107 184" />
            </svg>
          </div>
           
          <h3 className="text-4xl leading-[1.1] tracking-[-.055em] md:text-6xl">A developer’s brain.<br />A designer’s eye.<br />
          <span className="font-serif italic text-[#fe0105]">A curious heart.</span></h3>
          <p className="mt-7 text-base leading-7">I’m an independent creative developer turning thoughtful design into websites with personality. I like clean code, big type, and the tiny details that make you stop scrolling.</p>
          
          <a className="mt-7 inline-flex min-h-11 items-center gap-10 border-b border-black font-medium" href="mailto:hello@frontend.com"><span>A good project starts with a hello </span><strong> ↗</strong></a>
          
        </div>

        {/* <div className={styles.aboutRow}>
        <div className="mt-16 grid gap-7 border-t border-black pt-7 sm:grid-cols-3">{[['01', 'Creative development', 'Responsive, accessible websites with thoughtful interactions.'], ['02', 'Design to code', 'Bringing every intentional pixel to life, without losing the feeling.'], ['03', 'The finishing touches', 'Motion, micro-interactions, and those “oh, that’s nice” moments.']].map(([n, title, text]) => <div key={n}><span className="text-xs">{n} /</span><h3 className="mt-4 text-lg font-medium">{title}</h3><p className="mt-2 max-w-xs text-sm leading-6 text-[#494949]">{text}</p></div>)}</div>
        </div> */}
      </div>

    </section>
  )
}
