import React from 'react'

export const Contact = () => {
    return (
        <div id="contact" className='contact bg-[#ffc0d8]'>
            <div className='frame'>
                <h2 className='title'>E / Contact</h2>

                <section
                    id="contact"
                    className="relative mx-auto flex w-full max-w-315 flex-col px-5 py-5 xl:px-2.5 xl:py-10 text-left text-[#fe0105]"
                >
                     
                    {/* Paper plane */}
                    <svg
                        className="absolute right-3.75 top-6.75 w-30 rotate-25"
                        viewBox="0 0 64 48"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                    >
                        <path d="M2 34L62 1L45 46L30 33L2 34Z" />
                        <path d="M30 33L62 1L36 40" />
                        <path d="M30 33L31 45L38 38" />
                    </svg>

                    {/* Main heading */}
                    <h2 className="mt-22 text-[clamp(70px,12vw,160px)] font-normal leading-[0.9] tracking-[-0.075em]">
                        Your next big thing.
                        <br />
                        <span className="font-serif italic">
                            Let’s make it real.
                        </span>
                    </h2>

                    {/* Bottom content */}
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-10">

                        <p className="text-[16px] leading-[1.8]">
                            Have an idea, a question, or just a really good joke?
                            <br />
                            My inbox is a pretty friendly place.
                        </p>

                        <a
                            href="mailto:hello@yourportfolio.com"
                            className="inline-flex min-h-10.5 items-center gap-8 rounded-full border bg-[#fe0105] px-6! py-2 text-[16px] transition-colors duration-300 hover:bg-[#41403f] text-[#ffc0d8]"
                        >
                            Say hello

                        </a>

                    </div>
                </section>

            </div>
        </div>
    )
}
