import Image from "next/image";
import styles from "./hero.module.scss";
import { Fragment } from "react";
import F from "@/public/letters/1_F.svg";
import R from "@/public/letters/2_R.svg";
import O from "@/public/letters/O.svg";
import N from "@/public/letters/3_N.svg";
import T from "@/public/letters/4_T.svg";
import E from "@/public/letters/E.svg";
import D from "@/public/letters/6_D.svg";
import V from "@/public/letters/V.svg";
import L from "@/public/letters/L.svg";
import P from "@/public/letters/P.svg";

export const Hero = () => {
  const rows = [
    [F, R, O, N, T, E, N, D],
    [D, E, V, E, L, O, P, E, R],
  ];

  return (
    <div className={styles.hero}>
      <div className={styles.heroFrame}>
        <div className={styles.heroTopline}>
          <span>Portfolio / Selected work</span>
          <span>Scroll to explore</span>
        </div>
        <h1 id="portfolio-title" className="sr-only">Front End</h1>

        {/* <div className={styles.elasticTitle} aria-hidden="true">
                    <svg viewBox="0 0 1000 235" preserveAspectRatio="none">
                        <text
                            className={styles.elasticOutline}
                            x="0"
                            y="224"
                            textLength="1000"
                            lengthAdjust="spacingAndGlyphs"
                        >
                            DEVELOPER
                        </text>
                    </svg>
                </div> */}

        {/* <div className={styles.elasticTitle} aria-hidden="true">
                    <svg viewBox="0 0 1000 235" preserveAspectRatio="none">
                        <text
                            className={styles.elasticFill}
                            x="0"
                            y="102"
                            textLength="1000"
                            lengthAdjust="spacingAndGlyphs"
                        >
                            FRONT END
                        </text>
                    </svg>
                </div> */}
        <div className={styles.wordmark}>
          {rows.map((letters, rowIndex) => (
            <div className={styles.row} key={rowIndex}>
              {letters.map((Letter, index) => (
                <Fragment key={index}>
                  <div
                    className={[
                      styles.letter,
                      rowIndex === 0 && index === 5
                        ? styles.wordStart
                        : "",
                    ].join(" ")}
                  >
                    <Letter
                      viewBox="0 0 58 100"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </div>

                  {Letter === E &&
                    index === letters.indexOf(E) && (
                      <div className={styles.stretch}>
                        <svg
                          viewBox="0 0 58 100"
                          width="100%"
                          height="100%"
                          preserveAspectRatio="none"
                        >
                          <rect x="0" y="2" width="58" height="18" />
                          <rect x="0" y="40" width="58" height="18" />
                          <rect x="0" y="76" width="58" height="18" />
                        </svg>
                      </div>
                    )}
                </Fragment>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.heroAbout}>
          <span>Independent creative developer</span>
        </div>
        <a className={styles.heroContact} href="mailto:hanona2037@gmail.com"><span>Start a project</span><strong>hello@frontend.dev ↗</strong></a>
      </div>
    </div>
  )
}
