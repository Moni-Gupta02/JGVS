import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LEADERSHIP_HERO,
  LEADERSHIP_DIRECTORS,
  LEADERSHIP_PILLARS,
  LEADERSHIP_BOTTOM_VALUES,
} from '../constants';
import './LeadershipPage.css';

function LeadershipIcon({ name, size = 22 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'users':
      return (
        <svg {...props}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'plant':
    case 'leaf':
      return (
        <svg {...props}>
          <path d="M12 21V9" />
          <path d="M12 13c0-4 3.5-7 7.5-7 0 4-3.5 7-7.5 7z" />
          <path d="M12 16c0-3.5-3.5-6.5-7.5-6.5 0 3.5 3.5 6.5 7.5 6.5z" />
        </svg>
      );
    case 'cap':
      return (
        <svg {...props}>
          <path d="M22 10L12 5 2 10l10 5 10-5z" />
          <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
        </svg>
      );
    case 'map':
      return (
        <svg {...props}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'handshake':
      return (
        <svg {...props}>
          <path d="M11 17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5l4-3 4 3" />
          <path d="M13 7l4-3 4 3v5a2 2 0 0 1-2 2h-3" />
          <path d="M8 12l4 4 4-4" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

function LeadershipPage() {
  const [selectedDirector, setSelectedDirector] = useState(null);

  return (
    <div className="leadership-page">
      {/* Hero Banner */}
      <section className="leadership-hero">
        <div className="container leadership-hero__inner">
          <div className="leadership-hero__text">
            <h1 className="leadership-hero__title">{LEADERSHIP_HERO.title}</h1>
            <p className="leadership-hero__tagline">{LEADERSHIP_HERO.tagline}</p>
            <p className="leadership-hero__description">{LEADERSHIP_HERO.description}</p>
          </div>
          <div className="leadership-hero__badge-wrap">
            <div className="leadership-hero__motto-box">
              <span>{LEADERSHIP_HERO.badgeText}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Leadership Content */}
      <section className="leadership-content">
        <div className="container">
          {/* Board of Directors Header Bar */}
          <div className="leadership-section-bar">
            <div className="leadership-section-bar__left">
              <span className="leadership-section-bar__icon">
                <LeadershipIcon name="users" size={20} />
              </span>
              <h2 className="leadership-section-bar__title">Board of Directors</h2>
              <span className="leadership-section-bar__divider">|</span>
              <span className="leadership-section-bar__sub">Governance &amp; Strategic Direction</span>
            </div>
            <p className="leadership-section-bar__note">
              Our Board provides strategic direction and institutional oversight.
            </p>
          </div>

          {/* Two Director Cards (only the 2 uploaded director photos) */}
          <div className="leadership-directors-grid">
            {LEADERSHIP_DIRECTORS.map((director) => (
              <article key={director.id} className="director-card">
                <div className="director-card__photo-wrap">
                  <img
                    src={director.image}
                    alt={`${director.name} - ${director.role}`}
                    className="director-card__photo"
                  />
                </div>
                <div className="director-card__body">
                  <h3 className="director-card__name">{director.name}</h3>
                  <p className="director-card__role">{director.role}</p>
                  <p className="director-card__bio">{director.shortBio}</p>
                  <ul className="director-card__tags">
                    {director.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="director-card__btn"
                    onClick={() => setSelectedDirector(director)}
                  >
                    View Profile <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Leadership Pillars */}
          <div className="leadership-pillars-grid">
            {LEADERSHIP_PILLARS.map((pillar) => (
              <article key={pillar.id} className="leadership-pillar-card">
                <div className="leadership-pillar-card__icon">
                  <LeadershipIcon name={pillar.icon} size={24} />
                </div>
                <div className="leadership-pillar-card__content">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <Link to={pillar.path} className="leadership-pillar-card__btn">
                    {pillar.ctaLabel} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Green Strip (without any logo) */}
      <section className="leadership-bottom-strip" aria-label="Leadership impact values">
        <div className="container leadership-bottom-strip__inner">
          <div className="leadership-bottom-strip__values">
            {LEADERSHIP_BOTTOM_VALUES.map((item) => (
              <div key={item.id} className="leadership-value-item">
                <span className="leadership-value-item__icon">
                  <LeadershipIcon name={item.icon} size={20} />
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          <p className="leadership-bottom-strip__motto">
            Together for an Inclusive, Empowered and Sustainable Society
          </p>
        </div>
      </section>

      {/* Director Profile Modal */}
      {selectedDirector && (
        <div
          className="director-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="director-modal-title"
          onClick={() => setSelectedDirector(null)}
        >
          <div className="director-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="director-modal__close"
              onClick={() => setSelectedDirector(null)}
              aria-label="Close profile dialog"
            >
              ✕
            </button>
            <div className="director-modal__grid">
              <img
                src={selectedDirector.image}
                alt={selectedDirector.name}
                className="director-modal__photo"
              />
              <div>
                <span className="director-modal__badge">{selectedDirector.role}</span>
                <h2 id="director-modal-title" className="director-modal__name">
                  {selectedDirector.name}
                </h2>
                <p className="director-modal__bio">{selectedDirector.fullBio}</p>
                <h3 className="director-modal__subhead">Key Leadership Focus</h3>
                <ul className="director-modal__list">
                  {selectedDirector.focusAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeadershipPage;
