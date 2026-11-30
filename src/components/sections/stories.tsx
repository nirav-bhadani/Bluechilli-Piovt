import { pivot } from "@/lib/site";
import { StoriesSlider } from "./stories-slider";

/** "I felt I was in the right place": intro copy with the quote slider. */
export function Stories() {
  return (
    <section className="home-overlay-slider-section block-limeGreen">
      <div className="home-overlay-slider-inner">
        <div className="home-overlay-slider-flex">
          <div className="home-overlay-slider-content">
            <h2 className="main-header">I felt I was in the right place</h2>
            <p className="intro-header">
              Calm. Safe. Connected. That is how every Pivot classroom feels.
            </p>
            <div className="home-overlay-slider-text">
              <p>
                Young people arrive at Pivot with many different stories. Some have been out of
                education for months or years. Some are rebuilding after trauma or loss. All are
                looking for a place where they belong.
              </p>
              <p>
                Pivot is a specialist education provider for children and young people aged 5–18
                with Social, Emotional and Mental Health (SEMH) needs, with schools in Leeds and
                Kirklees. We build trust before timetables. Because when trust grows, learning
                follows.
              </p>
            </div>
            <div className="cta-btn-wrapper">
              <a className="site-block-button" href={pivot("/for-parents-carers/is-pivot-right/")}>
                Find out if Pivot is right for my child
              </a>
            </div>
          </div>
          <StoriesSlider />
        </div>
      </div>
    </section>
  );
}
