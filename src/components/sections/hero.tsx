import { pivot } from "@/lib/site";
import { HeroChat } from "@/components/chat/hero-chat";
import { VideoTour } from "./video-tour";

/**
 * Home hero, as on pivot-group.uk: the Leeds academy photo with the headline
 * on the left. The assistant card takes the right-hand side, where the live
 * site has its two link cards ("Video Tours" and "Read Latest Post"). Those
 * cards move into a strip directly under the hero so nothing is lost.
 */
export function Hero() {
  return (
    <>
      <section className="pivot-hero-section pivot-hero-width-full pv-hero">
        <div className="pivot-hero-inner">
          <figure className="pivot-hero-bg-wrap">
            <picture>
              <img
                src="/images/pivot-academy-leeds-killingbeck-cp.jpg"
                width={1920}
                height={1451}
                alt="Pivot Group"
                loading="eager"
                fetchPriority="high"
              />
            </picture>
          </figure>
          <div className="pivot-hero-flex">
            <div className="pivot-hero-content-wrapper">
              <aside className="pivot-hero-content">
                <h1>Supporting young people to re&#8209;engage, rebuild and succeed.</h1>
                <h2 className="hero-header-two">
                  Specialist Independent Education in Leeds, Kirklees, Wakefield and Bradford
                </h2>
              </aside>
            </div>
            <div className="pv-hero-chat">
              <HeroChat />
            </div>
          </div>
        </div>
      </section>

      <section className="pv-hero-links" aria-label="Quick links">
        <div className="pivot-hero-video-bento">
          <div className="top-row">
            <VideoTour
              src={pivot("/wp-content/uploads/2026/09/Pivot-Academy-Leeds-tour-2026-copy.mp4")}
              poster="/images/leeds-lower-wo-bins-1-768x512.png"
              label="Play Video Tours video"
            />
            <a className="text-wrap" href={pivot("/our-schools/pivot-leeds/")}>
              <h3>Video Tours</h3>
              <p>Go on a tour of our Leeds academy.</p>
            </a>
          </div>
          <div className="bottom-row">
            <div className="image-wrap">
              <img
                decoding="async"
                width={500}
                height={334}
                src="/images/how-we-work-3_resized.webp"
                alt=""
                loading="eager"
              />
            </div>
            <a className="text-wrap" href={pivot("/newsroom/")}>
              <h3>Read Latest Post</h3>
              <p>Visit our newsroom.</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
