/**
 * Home page sections, in the order they appear on pivot-group.uk.
 * Markup and class names match the live site so the theme stylesheet
 * (public/css/pivot-theme.css) styles them. Links go to the live pages.
 */

/** "Find your route": the two audience cards and three icon tiles. */
export function FindYourRoute() {
  return (
    <section className="homepage-cta-section">
      <div className="homepage-cta-inner">
        <h2>Find your route</h2>
        <div className="homepage-cta-flex">
          <div className="extra-content-wrap">
            <div className="left-content">
              <div className="text-wrap">
                <img
                  decoding="async"
                  className="extra-content-img"
                  src="/images/pivot-academy-img4_cp.jpg"
                  alt=""
                  loading="lazy"
                />
                <h3>For Local Authorities</h3>
                <p className="bold">
                  &quot;We know how much it takes to place a child’s future in someone else’s hands.
                  We work to earn that trust every day.&quot;
                </p>
                <p className="body-text">
                  We work with local authorities across Yorkshire and Humberside. Transparent
                  outcomes. Co-designed provision. A partner that shows up. We succeed when children
                  succeed.
                </p>
              </div>
              <div className="button-wrap">
                <a
                  className="card-block-button"
                  href="https://pivot-group.uk/for-local-authorities/contact-referrals/"
                >
                  Request a consultation{" "}
                  <svg
                    width={23}
                    height={23}
                    viewBox="0 0 23 23"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                    focusable="false"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 11.39h21.366M10.683.707l10.683 10.683-10.683 10.683" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="right-content">
              <div className="text-wrap">
                <img
                  decoding="async"
                  className="extra-content-img"
                  src="/images/pivot-academy-3_cp.jpg"
                  alt=""
                  loading="lazy"
                />
                <h3>For Parents &amp; Carers</h3>
                <p className="bold">
                  &quot;For the first time, it felt like somewhere that truly understood what my
                  child needed.&quot;
                </p>
                <p className="body-text">
                  That is what Dawn, a Pivot parent, told us. We hear it again and again. When
                  families visit, something shifts. Come and see why.
                </p>
              </div>
              <div className="button-wrap">
                <a
                  className="card-block-button"
                  href="https://pivot-group.uk/for-parents-carers/is-pivot-right/"
                >
                  Find out if Pivot is right for my child{" "}
                  <svg
                    width={23}
                    height={23}
                    viewBox="0 0 23 23"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                    focusable="false"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 11.39h21.366M10.683.707l10.683 10.683-10.683 10.683" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="pivot-icon-cta-grid">
            <div className="pivot-icon-cta-card">
              <img
                className="icon-img"
                src="/images/location-ping-black.svg"
                alt=""
                width={81}
                height={119}
                loading="lazy"
                decoding="async"
              />
              <p>See Pivot academy for yourself and meet the team.</p>
              <a className="site-block-button" href="https://pivot-group.uk/contact/book-a-visit/">
                Book a Visit{" "}
              </a>
            </div>
            <div className="pivot-icon-cta-card">
              <img
                className="icon-img"
                src="/images/people_icon_black.svg"
                alt=""
                width={171}
                height={106}
                loading="lazy"
                decoding="async"
              />
              <p>For local authorities and professionals placing a student.</p>
              <a
                className="site-block-button"
                href="https://pivot-group.uk/for-local-authorities/contact-referrals/"
              >
                Consultation Process{" "}
              </a>
            </div>
            <div className="pivot-icon-cta-card">
              <img
                className="icon-img"
                src="/images/handshake_icon_black.svg"
                alt=""
                width={167}
                height={107}
                loading="lazy"
                decoding="async"
              />
              <p>See current vacancies and join our team.</p>
              <a className="site-block-button" href="https://pivot-group.uk/work-for-us/">
                Work With Us{" "}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Our Schools intro with the Pivot Leeds and Pivot Kirklees cards. */
export function OurSchools() {
  return (
    <section className="pivot-schools-section pivot-hero-width">
      <div className="pivot-school-inner">
        <div className="header-section">
          <div className="text-wrap">
            <h2>Our Schools</h2>
            <h3>
              Two specialist academies. One shared purpose. Every learner found their place.
            </h3>{" "}
            <p>
              Pivot has specialist schools in <strong>Leeds</strong> and <strong>Kirklees </strong>
              with outreach sites in Wakefield and Bradford. Both hold ‘Significant Strength in
              Leadership and Management’, the highest grading under ISI inspection.
            </p>
            <p>
              Each school is small enough to know every learner by name, and structured enough to
              move them forward.
            </p>
          </div>
          <div className="cta-btn-wrapper">
            <a className="site-block-button" href="https://pivot-group.uk/our-schools/">
              Explore Our Schools
            </a>
          </div>
        </div>
      </div>
      <div className="school-card-wrap">
        <div className="leeds-school">
          <div className="image__wrap">
            <img
              width={1024}
              height={683}
              src="/images/leeds-lower-wo-bins-1-1024x683.png"
              className="attachment-large size-large"
              alt=""
              loading="lazy"
              decoding="async"
            />{" "}
          </div>
          <div className="text__body">
            <h2>Pivot Leeds</h2>
            <h3>Specialist provision for learners aged 7–16.</h3>
            <p>
              Four buildings in east Leeds, Venture, Links 3, Links 4 and Elevate. Therapeutic,
              nurture-based provision for learners with autism, EBSA, complex social interaction
              needs and emotional challenges.
            </p>
            <div className="cta-btn-wrapper">
              <a
                className="site-block-button"
                href="https://pivot-group.uk/our-schools/pivot-leeds/"
              >
                Visit Pivot Leeds
              </a>{" "}
              <a className="site-block-button" href="https://pivot-group.uk/contact/book-a-visit/">
                Book a Visit
              </a>{" "}
            </div>
          </div>
        </div>
        <div className="kirklees-school">
          <div className="image__wrap">
            <img
              width={1024}
              height={702}
              src="/images/kirklees-1024x702.jpg"
              className="attachment-large size-large"
              alt="Kirkless new location"
              loading="lazy"
              decoding="async"
            />{" "}
          </div>
          <div className="text__body">
            <h2>Pivot Kirklees</h2>
            <h3>Specialist SEMH provision for learners aged 5–18.</h3>
            <p>
              Therapeutic, nurture provision for neurodiverse learners across Kirklees. Extended
              through Salus House, the Pivot Outreach Programme (POP) , Bradford and Wakefield.
            </p>
            <div className="cta-btn-wrapper">
              <a
                className="site-block-button"
                href="https://pivot-group.uk/our-schools/pivot-kirklees/"
              >
                Visit Pivot Kirklees
              </a>{" "}
              <a className="site-block-button" href="https://pivot-group.uk/contact/book-a-visit/">
                Book a Visit
              </a>{" "}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Because children deserve better" (Charter 2030). */
export function CharterIntro() {
  return (
    <section className="homepage-content-v2-section block-navyBlue">
      <div className="homepage-content-v2-inner">
        <div className="homepage-content-v2-flex">
          <div className="homepage-content-v2-wrap">
            <h2 className="main-header">Because children deserve better.</h2>
            <p className="second-header">
              Not as a policy or a slogan. As a daily practice. One decision, one conversation, one
              act of belief at a time.
            </p>
            <div className="homepage-content-text">
              <p className="p1">
                Pivot began with children who had been told they did not fit. Families who had run
                out of options. Staff who still believed something better was possible. That is
                still who we are.
              </p>
              <p className="p1">
                Learning does not begin with targets or tests. It begins when a young person feels
                seen, heard and valued. Our role is not to fix children, but to understand them. To
                give time, consistency and space to rebuild trust.
              </p>
            </div>
            <div className="cta-btn-wrapper">
              <a
                className="site-block-button"
                href="https://pivot-group.uk/about-pivot/the-2030-charter/"
                target="_self"
              >
                Read the Charter 2030
              </a>
              <a
                className="site-block-button"
                href="https://pivot-group.uk/about-pivot/"
                target="_self"
              >
                About Pivot
              </a>
            </div>
          </div>
          <div className="image-content-v2-wrap">
            <div className="homepage-content-v2-image">
              <img
                width={938}
                height={794}
                src="/images/charter_brochure.jpg"
                className="first-img"
                alt=""
                loading="lazy"
                decoding="async"
              />{" "}
            </div>
            <div className="image-attr-wrap">
              <p className="name-attr">Pivot Charter 2030</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** How we work: what / how / why. */
export function HowWeWork() {
  return (
    <section className="pivot-work-section">
      <div className="pivot-work-inner">
        <div className="header-section">
          <h2>How we work</h2>
        </div>
        <div className="work-card-wrap">
          <div className="how-work-card work-1">
            <div className="image__wrap">
              <img decoding="async" src="/images/how-we-work-2.jpg" alt="" loading="lazy" />
            </div>
            <div className="text__body">
              <h3>What we do</h3>
              <h4>We create futures through belonging.</h4>
              <p>
                We help young people re-engage with learning, rebuild confidence and prepare for
                what comes next, college, training, employment and independent life.
              </p>
            </div>
          </div>
          <div className="how-work-card work-2">
            <div className="image__wrap">
              <img decoding="async" src="/images/how-we-work-3.jpg" alt="" loading="lazy" />
            </div>
            <div className="text__body">
              <h3>How we do it</h3>
              <h4>We build trust before we build timetables.</h4>
              <p>
                Pivot didn’t begin with buildings or timetables. We listen first. We adapt to each
                learner. We create calm, consistent spaces where growth feels possible. Our
                stage-not-age curriculum responds to each learner&#039;s starting point.
              </p>
            </div>
          </div>
          <div className="how-work-card work-3">
            <div className="image__wrap">
              <img decoding="async" src="/images/pivot-academy-3_cp.jpg" alt="" loading="lazy" />
            </div>
            <div className="text__body">
              <h3>Why we do it</h3>
              <h4>Because children deserve better.</h4>
              <p>
                Not as a policy or a slogan. As a daily practice. One decision, one conversation,
                one act of belief at a time.
              </p>
            </div>
          </div>
        </div>
        <div className="cta-btn-wrapper">
          <a className="site-block-button btn-pink" href="https://pivot-group.uk/our-approach/">
            Our Approach
          </a>
        </div>
      </div>
    </section>
  );
}

/** Outcome statistics. */
export function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-section-inner">
        <div
          className="home-stats-grid stat-pink"
          style={{ "--columns": 6 } as React.CSSProperties}
        >
          <div className="stat-card">
            <h3>82%</h3>
            <div className="text-wrap">
              <p>EHCP targets met or exceeded</p>
            </div>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <div className="text-wrap">
              <p>Leavers confirmed into education, training or employment</p>
            </div>
          </div>
          <div className="stat-card">
            <h3>~90%</h3>
            <div className="text-wrap">
              <p>EBSA attendance recovery from 0% → ~90%</p>
            </div>
          </div>
          <div className="stat-card">
            <h3>96%</h3>
            <div className="text-wrap">
              <p>GCSE English pass rate</p>
            </div>
          </div>
          <div className="stat-card">
            <h3>90%</h3>
            <div className="text-wrap">
              <p>GCSE Maths pass rate</p>
            </div>
          </div>
          <div className="stat-card">
            <h3>180+</h3>
            <div className="text-wrap">
              <p>Staff since 2020 (from 49)</p>
            </div>
          </div>
        </div>
        <div className="cta-btn-wrapper">
          <a
            className="site-block-button"
            href="https://pivot-group.uk/our-approach/outcomes-impact/"
            target="_self"
          >
            Our Outcomes &amp; Impact
          </a>
        </div>
      </div>
    </section>
  );
}

/** PivotLife intro and gallery. */
export function PivotLife() {
  return (
    <section className="pivotlife-intro-section">
      <div className="pivotlife-intro-inner">
        <div className="pivot-life-intro-flex">
          <div className="header-section">
            <div className="text-wrap">
              <h2>PivotLife</h2>
              <h3>This is what belonging looks like.</h3>
              <p>
                Learner voice. Creative projects. Activities, celebrations and staff stories.
                PivotLife is our window into the everyday, the moments that do not make the
                headlines but are the reason everything else works.
              </p>
            </div>
            <div className="cta-btn-wrapper">
              <a className="site-block-button btn-pink" href="https://pivot-group.uk/pivotlife/">
                Explore PivotLife
              </a>
            </div>
          </div>
          <div className="pivot-gallery-wrap">
            <div className="gallery-card">
              <div className="image__wrap">
                <img src="/images/pivotlife1.jpg" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="gallery-card">
              <div className="image__wrap">
                <img src="/images/pivotlife2.jpg" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="gallery-card">
              <div className="image__wrap">
                <img src="/images/pivotlife3.jpg" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Newsroom intro and the three latest posts. */
export function Newsroom() {
  return (
    <section className="newsroom-col4">
      <div className="newsroom-col4-inner">
        <div className="newsroom-col4-flex">
          <div className="newsroom-content">
            <h2>Newsroom</h2>
            <h3 className="italic-h2">
              Where Pivot speaks, about what we know, what we believe, and what we are building.
            </h3>
            <div className="content-block-text">
              <p className="p1">
                News from our schools. Thought leadership on SEND reform. Research, press releases
                and the conversations that matter for the future of specialist education.
              </p>
            </div>
            <div className="cta-btn-wrapper">
              <a
                className="site-block-button"
                href="https://pivot-group.uk/newsroom/"
                target="_self"
              >
                Visit the Newsroom
              </a>
            </div>
          </div>
          <div className="newsroom-cards-grid">
            <article className="news-card block-lightGray">
              <div className="card__image">
                <img
                  decoding="async"
                  width={1024}
                  height={576}
                  src="/images/videoframe_17219-1024x576.png"
                  className="attachment-large size-large wp-post-image"
                  alt="Partners, not pathways: what we said on The SENDcast, and what happens next"
                  loading="lazy"
                />{" "}
              </div>
              <div className="card__content">
                <div className="card-title-wrap">
                  <h3 className="card__title">
                    <a
                      href="https://pivot-group.uk/pivot-news/partners-not-pathways-what-we-said-on-the-sendcast-and-what-happens-next/"
                      className="card__link"
                    >
                      Partners, not pathways: what we said on The SENDcast, and what happens next
                    </a>
                  </h3>
                </div>
              </div>
              <div className="card__text">
                <p className="card-text_inner">
                  When Dale Pickles asked us on The SENDcast what the partnership between specialist
                  and mainstream schools looks like right now, Michael&#039;s answer was&#8230;
                </p>
              </div>
              <div className="news-post-date">
                <span className="card__category">Press Releases</span>
                <span className="card-date">Date: 15-11-2026</span>
              </div>
            </article>
            <article className="news-card block-lightGray">
              <div className="card__image">
                <img
                  decoding="async"
                  width={1024}
                  height={683}
                  src="/images/pivot-leeds-bbc-_dsc0894-1024x683.jpg"
                  className="attachment-large size-large wp-post-image"
                  alt="When Look North Came to Pivot"
                  loading="lazy"
                />{" "}
              </div>
              <div className="card__content">
                <div className="card-title-wrap">
                  <h3 className="card__title">
                    <a
                      href="https://pivot-group.uk/pivot-news/when-yorkshire-came-to-pivot/"
                      className="card__link"
                    >
                      When Look North Came to Pivot
                    </a>
                  </h3>
                </div>
              </div>
              <div className="card__text">
                <p className="card-text_inner">
                  BBC Look North spent a day at Pivot Leeds this summer. Here’s what they saw.
                </p>
              </div>
              <div className="news-post-date">
                <span className="card__category">Media Coverage</span>
                <span className="card-date">Date: 02-11-2026</span>
              </div>
            </article>
            <article className="news-card block-lightGray">
              <div className="card__image">
                <img
                  decoding="async"
                  width={768}
                  height={1024}
                  src="/images/20261102_174530-1-768x1024-1.jpg"
                  className="attachment-large size-large wp-post-image"
                  alt="Yorkshire Post Opinion"
                  loading="lazy"
                />{" "}
              </div>
              <div className="card__content">
                <div className="card-title-wrap">
                  <h3 className="card__title">
                    <a
                      href="https://pivot-group.uk/pivot-news/yorkshire-post-opinion/"
                      className="card__link"
                    >
                      Yorkshire Post Opinion
                    </a>
                  </h3>
                </div>
              </div>
              <div className="card__text">
                <p className="card-text_inner">
                  Michael Smith, founder and Chairman of Pivot Group, on what a decade running
                  specialist SEND provision in Yorkshire has taught him, and what the&#8230;
                </p>
              </div>
              <div className="news-post-date">
                <span className="card__category">Media Coverage</span>
                <span className="card-date">Date: 02-11-2026</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Make a difference every day" (careers). */
export function WorkForUs() {
  return (
    <section className="pivot-home-job-section">
      <div className="pivot-home-job-inner">
        <div className="job-section-bg" aria-hidden="true"></div>
        <div className="pivot-home-job-flex">
          <div className="header-section">
            <div className="text-wrap">
              <h2>Make a difference every day.</h2>
              <h3>People are not part of the work at Pivot. They are the work.</h3>
              <p>
                You will work with young people who have often been failed elsewhere. The difference
                you make here is real and visible, every single day. We invest in the people who
                make that possible.
              </p>
              <p>
                Funded qualifications. Leadership development. Trauma-informed training. Coaching
                and wellbeing support. Clear progression routes. And a team that genuinely looks
                after one another.
              </p>
            </div>
            <div className="cta-btn-wrapper">
              <a
                className="site-block-button"
                href="https://pivot-group.uk/work-for-us/"
                target="_self"
              >
                Work For Us
              </a>
              <a
                className="site-block-button"
                href="https://pivot-group.uk/work-for-us/vacancies/"
                target="_self"
              >
                View Vacancies
              </a>
            </div>
          </div>
          <div className="pivot-job-gallery-wrap">
            <div className="gallery-card">
              <div className="image__wrap">
                <img
                  width={1024}
                  height={308}
                  src="/images/ourvalues-header-scaled-1-1024x308.jpg"
                  className="attachment-large size-large"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />{" "}
              </div>
            </div>
            <div className="gallery-card">
              <div className="image__wrap">
                <img
                  width={643}
                  height={429}
                  src="/images/how-we-work-3.jpg"
                  className="attachment-large size-large"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Accreditation logos and policy links. */
export function Accreditations() {
  return (
    <section className="mini-accred-section ">
      <div className="mini-accred-inner">
        <div className="mini-accred-flex">
          <div className="mini-accred-logo-grid">
            <div className="mini-accred-logo-box">
              <img
                className="mini-accred-logo-img"
                src="/images/dfe_lg_gray_icon.svg"
                alt="Official Department of Education Logo"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mini-accred-logo-box">
              <img
                className="mini-accred-logo-img"
                src="/images/isi_lg_gray_icon.svg"
                alt="Official Independent Schools Inspectorate logo"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mini-accred-logo-box">
              <img
                className="mini-accred-logo-img"
                src="/images/op_compas_lg_gray_icon.svg"
                alt="Official Operation Compass Logo"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mini-accred-logo-box">
              <img
                className="mini-accred-logo-img"
                src="/images/mhealth_lg_gray_icon.svg"
                alt="School mental health gold award logo"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="mini-accred-cta-wrapper">
            <a
              className="site-block-button"
              href="https://pivot-group.uk/about-pivot/safeguarding/"
              target="_self"
            >
              Safeguarding
            </a>
            <a
              className="site-block-button"
              href="https://pivot-group.uk/about-pivot/inspection-reports/"
              target="_self"
            >
              Inspection Reports
            </a>
            <a
              className="site-block-button"
              href="https://pivot-group.uk/about-pivot/policies/"
              target="_self"
            >
              Policies
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
