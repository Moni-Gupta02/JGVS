import { ABOUT_SECTIONS } from '../../constants';
import { SectionHeader } from '../ui';
import './AboutSAARK.css';

const VALUE_ICONS = {
  integrity: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  compassion: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  sustainability: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  innovation: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  ),
  collaboration: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

function AboutSAARK() {
  return (
    <section className="section about-saark" id="about">
      <div className="container">
        <SectionHeader
          title="About SAARK"
          subtitle="Transforming lives through sustainable community development"
        />

        {/* Section 8 Registration Spotlight Banner */}
        <div className="about-saark__reg-banner">
          <div className="reg-banner__icon" aria-hidden="true">🏛️</div>
          <div className="reg-banner__content">
            <span className="reg-banner__badge">
              <span aria-hidden="true">🏅</span> Official Registration Spotlight
            </span>
            <h3 className="reg-banner__title">
              Company Started in 2020 &bull; Registered in 2023 as per Section 8
            </h3>
            <p className="reg-banner__desc">
              SAARK Philanthropy Foundation began operations in <strong>2020</strong> and was officially incorporated and registered in <strong>2023</strong> under Section 8 of the Companies Act, 2013 (Non-Profit). We are committed to high-impact grassroots work in <strong>Child Protection</strong>, <strong>Girls Improvement &amp; Empowerment</strong>, healthcare, and sustainable rural livelihood.
            </p>
          </div>
        </div>

        <div className="about-saark__grid">
          <div className="about-card">
            <h3 className="about-card__title">
              <span aria-hidden="true">👁️</span> Our Vision
            </h3>
            <p>{ABOUT_SECTIONS.vision}</p>
          </div>
          <div className="about-card">
            <h3 className="about-card__title">
              <span aria-hidden="true">🎯</span> Our Mission
            </h3>
            <p>{ABOUT_SECTIONS.mission}</p>
          </div>
        </div>

        <div className="about-saark__values">
          <h3 className="about-section-title">Core Values</h3>
          <div className="values-grid">
            {ABOUT_SECTIONS.values.map((value) => (
              <div key={value.title} className="value-item">
                <div className="value-item__icon" aria-hidden="true">
                  {VALUE_ICONS[value.icon] || '🌿'}
                </div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-saark__journey">
          <h3 className="about-section-title">Our Journey &amp; Key Milestones</h3>
          <div className="timeline-horizontal">
            {ABOUT_SECTIONS.journey.map((item) => (
              <div
                key={item.year}
                className={`timeline-step ${
                  item.year === '2020' || item.year === '2023' ? 'timeline-step--highlight' : ''
                }`}
              >
                <div className="timeline-step__marker">
                  <span className="timeline-step__dot" />
                  <span className="timeline-step__year">{item.year}</span>
                </div>
                <div className="timeline-step__card">
                  {item.year === '2020' && (
                    <span className="timeline-step__tag">
                      <span aria-hidden="true">🚀</span> Company Started
                    </span>
                  )}
                  {item.year === '2023' && (
                    <span className="timeline-step__tag timeline-step__tag--reg">
                      <span aria-hidden="true">📜</span> Registered as per Section 8
                    </span>
                  )}
                  <p className="timeline-step__event">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSAARK;
