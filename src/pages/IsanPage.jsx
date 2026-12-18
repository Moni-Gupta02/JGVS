import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ISAN_HERO,
  ISAN_OVERVIEW,
  ISAN_STRUCTURE,
  ISAN_MEMBERS,
  ISAN_COLLABORATION_AREAS,
  ISAN_PRESENCE,
  ISAN_BOTTOM_PILLARS,
  ISAN_ORG_TYPES,
} from '../constants';
import { INDIAN_STATES } from '../constants/forms';
import { submitApplicationForm } from '../services/formSubmission';
import { isValidEmail, isValidPhone } from '../utils';
import { FormField } from '../components/ui';
import FormSubmissionSuccess from '../components/forms/FormSubmissionSuccess';
import './IsanPage.css';

function IsanIcon({ name, size = 22 }) {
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
    case 'handshake':
      return (
        <svg {...props}>
          <path d="M11 17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5l4-3 4 3" />
          <path d="M13 7l4-3 4 3v5a2 2 0 0 1-2 2h-3" />
          <path d="M8 12l4 4 4-4" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...props}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case 'building':
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M9 21v-3h6v3" />
        </svg>
      );
    case 'community':
      return (
        <svg {...props}>
          <circle cx="12" cy="7" r="3" />
          <circle cx="5" cy="9" r="2.5" />
          <circle cx="19" cy="9" r="2.5" />
          <path d="M12 12c-3 0-5 2-5 4.5V19h10v-2.5C17 14 15 12 12 12z" />
          <path d="M2 19v-1.5C2 15.5 3.5 14 5.5 14" />
          <path d="M22 19v-1.5c0-2-1.5-3.5-3.5-3.5" />
        </svg>
      );
    case 'institution':
      return (
        <svg {...props}>
          <path d="M3 10h18L12 4 3 10z" />
          <path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 18h18" />
        </svg>
      );
    case 'child':
      return (
        <svg {...props}>
          <circle cx="12" cy="9" r="4" />
          <path d="M6 21v-2a6 6 0 0 1 12 0v2" />
          <path d="M9 9h.01M15 9h.01" />
        </svg>
      );
    case 'woman':
      return (
        <svg {...props}>
          <circle cx="12" cy="6" r="3.5" />
          <path d="M8 21l2-9h4l2 9" />
          <path d="M7 16h10" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          <path d="M7 12h2l1.5-2.5 2 5 1.5-2.5H17" />
        </svg>
      );
    case 'plant':
    case 'leaf':
    case 'sprout':
      return (
        <svg {...props}>
          <path d="M12 21V9" />
          <path d="M12 13c0-4 3.5-7 7.5-7 0 4-3.5 7-7.5 7z" />
          <path d="M12 16c0-3.5-3.5-6.5-7.5-6.5 0 3.5 3.5 6.5 7.5 6.5z" />
        </svg>
      );
    case 'scales':
      return (
        <svg {...props}>
          <path d="M12 3v18M5 7h14" />
          <path d="M5 7l-3 7h6l-3-7zM19 7l-3 7h6l-3-7z" />
          <path d="M8 21h8" />
        </svg>
      );
    case 'cap':
      return (
        <svg {...props}>
          <path d="M22 10L12 5 2 10l10 5 10-5z" />
          <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
        </svg>
      );
    case 'sunrise':
    case 'sun':
      return (
        <svg {...props}>
          <path d="M17 18a5 5 0 0 0-10 0" />
          <line x1="12" y1="9" x2="12" y2="2" />
          <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
          <line x1="1" y1="18" x2="3" y2="18" />
          <line x1="21" y1="18" x2="23" y2="18" />
          <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
          <line x1="3" y1="22" x2="21" y2="22" />
        </svg>
      );
    case 'women':
      return (
        <svg {...props}>
          <circle cx="8" cy="7" r="2.5" />
          <circle cx="16" cy="7" r="2.5" />
          <path d="M4 20v-2a4 4 0 0 1 8 0v2M12 20v-2a4 4 0 0 1 8 0v2" />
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

const INITIAL_MEMBERSHIP_FORM = {
  organisationName: '',
  contactPerson: '',
  orgType: '',
  email: '',
  phone: '',
  district: '',
  state: '',
  collaborationArea: '',
  message: '',
};

const STATE_OPTIONS = [
  { value: '', label: 'Select state' },
  ...INDIAN_STATES.map((s) => ({ value: s, label: s })),
];

const COLLABORATION_OPTIONS = [
  { value: '', label: 'Select primary focus area' },
  ...ISAN_COLLABORATION_AREAS.map((area) => ({
    value: area.title,
    label: area.title,
  })),
];

function IsanPage() {
  const [showMoreOverview, setShowMoreOverview] = useState(false);
  const [memberOffset, setMemberOffset] = useState(0);
  const [showAllMembers, setShowAllMembers] = useState(false);
  const [activePin, setActivePin] = useState(ISAN_PRESENCE.mapPins[1]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState(INITIAL_MEMBERSHIP_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const visibleCount = 4;
  const maxOffset = Math.max(0, ISAN_MEMBERS.length - visibleCount);
  const displayedMembers = showAllMembers
    ? ISAN_MEMBERS
    : ISAN_MEMBERS.slice(memberOffset, memberOffset + visibleCount);

  const handlePrevMembers = () => {
    setMemberOffset((prev) => (prev <= 0 ? maxOffset : prev - 1));
  };

  const handleNextMembers = () => {
    setMemberOffset((prev) => (prev >= maxOffset ? 0 : prev + 1));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenMembershipForm = () => {
    setShowForm(true);
    setTimeout(() => scrollToSection('isan-membership-form'), 60);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.organisationName.trim()) next.organisationName = 'Organisation or group name is required';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact person name is required';
    if (!form.orgType) next.orgType = 'Select organisation type';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address';
    if (!form.phone.trim()) next.phone = 'Mobile number is required';
    else if (!isValidPhone(form.phone)) next.phone = 'Enter a valid mobile number';
    if (!form.state) next.state = 'State is required';
    if (!form.collaborationArea) next.collaborationArea = 'Select primary area of collaboration';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = await submitApplicationForm({
        formCode: 'ISAN',
        formTitle: 'ISAN Network Membership Application',
        structuredData: {
          '01. Personal Details': {
            'Full Name': form.contactPerson,
            Organisation: form.organisationName,
            Email: form.email,
            'Mobile Number': form.phone,
          },
          '02. Network & Location Details': {
            'Organisation Type': form.orgType,
            District: form.district || 'Not specified',
            State: form.state,
            'Primary Collaboration Area': form.collaborationArea,
          },
          '03. Collaboration Profile': {
            Note: form.message || 'Interested in joining ISAN Network with SAARK Philanthropy Foundation.',
          },
        },
      });
      setSubmissionResult(result);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmissionResult(null);
    setForm(INITIAL_MEMBERSHIP_FORM);
    setErrors({});
  };

  return (
    <div className="isan-page">
      {/* Hero Banner */}
      <section className="isan-hero">
        <div className="container isan-hero__inner">
          <div className="isan-hero__content">
            <span className="isan-hero__eyebrow">{ISAN_HERO.eyebrow}</span>
            <h1 className="isan-hero__title">
              <span className="isan-hero__title-primary">{ISAN_HERO.titlePrimary}</span>{' '}
              <span className="isan-hero__title-accent">{ISAN_HERO.titleAccent}</span>
            </h1>
            <p className="isan-hero__tagline">{ISAN_HERO.tagline}</p>
            <p className="isan-hero__description">{ISAN_HERO.description}</p>

            <div className="isan-hero__stats">
              {ISAN_HERO.stats.map((stat) => (
                <div key={stat.id} className="isan-stat-box">
                  <span className="isan-stat-box__icon">
                    <IsanIcon name={stat.icon} size={22} />
                  </span>
                  <div className="isan-stat-box__value">{stat.value}</div>
                  <div className="isan-stat-box__label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="isan-hero__actions">
              <button
                type="button"
                className="isan-btn isan-btn--primary"
                onClick={() => scrollToSection('isan-dashboard')}
              >
                Explore ISAN Network <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="isan-hero__media">
            <div className="isan-hero__photo-frame">
              <img
                src={ISAN_HERO.image}
                alt="ISAN Network community engagement across India"
                className="isan-hero__photo"
              />
              <div className="isan-hero__photo-fade" aria-hidden="true" />
              <div className="isan-hero__ribbon">
                <span>{ISAN_HERO.ribbonText}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard Grid */}
      <section className="isan-dashboard" id="isan-dashboard">
        <div className="container">
          {/* Upper Row: Overview | Structure | Members */}
          <div className="isan-grid-top">
            {/* Network Overview (no ISAN logo) */}
            <article className="isan-card isan-overview-card" id="network-overview">
              <div className="isan-card__header">
                <h2 className="isan-card__title">{ISAN_OVERVIEW.title}</h2>
              </div>
              <p className="isan-overview__text">{ISAN_OVERVIEW.summary}</p>

              <div className="isan-overview__pillars" aria-label="ISAN Network core actions">
                {ISAN_OVERVIEW.corePillars.map((pillar) => (
                  <span key={pillar} className="isan-overview__pillar-pill">
                    {pillar}
                  </span>
                ))}
              </div>

              {showMoreOverview && (
                <ul className="isan-overview__points">
                  {ISAN_OVERVIEW.expandedPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}

              <div className="isan-overview__footer">
                <button
                  type="button"
                  className="isan-btn isan-btn--primary isan-btn--sm"
                  onClick={() => setShowMoreOverview((prev) => !prev)}
                >
                  {showMoreOverview ? 'Show Less' : 'Know More'} <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>

            {/* Network Structure */}
            <article className="isan-card isan-structure-card" id="network-structure">
              <div className="isan-card__header">
                <h2 className="isan-card__title">{ISAN_STRUCTURE.title}</h2>
              </div>

              <div className="isan-diagram">
                <div className="isan-diagram__root">
                  <strong>{ISAN_STRUCTURE.root.title}</strong>
                  <span>{ISAN_STRUCTURE.root.subtitle}</span>
                </div>

                <div className="isan-diagram__connector-top" aria-hidden="true">
                  <span className="isan-diagram__stem" />
                  <span className="isan-diagram__bar" />
                </div>

                <div className="isan-diagram__tiers">
                  {ISAN_STRUCTURE.tiers.map((tier) => (
                    <div key={tier.id} className="isan-diagram__tier">
                      <span className="isan-diagram__tier-icon">
                        <IsanIcon name={tier.icon} size={20} />
                      </span>
                      <span className="isan-diagram__tier-label">{tier.label}</span>
                    </div>
                  ))}
                </div>

                <div className="isan-diagram__connector-bottom" aria-hidden="true">
                  <span className="isan-diagram__bar" />
                  <span className="isan-diagram__stem" />
                </div>

                <div className="isan-diagram__footer">
                  <strong>{ISAN_STRUCTURE.footer.title}</strong>
                  <span>{ISAN_STRUCTURE.footer.levels.join(' • ')}</span>
                </div>
              </div>
            </article>

            {/* Our Network Members */}
            <article className="isan-card isan-members-card" id="network-members">
              <div className="isan-card__header isan-card__header--between">
                <h2 className="isan-card__title">Our Network Members</h2>
                <button
                  type="button"
                  className="isan-pill-btn"
                  onClick={() => setShowAllMembers((prev) => !prev)}
                >
                  {showAllMembers ? 'Compact View' : 'View All Members'} <span aria-hidden="true">→</span>
                </button>
              </div>

              <div className="isan-members-carousel">
                {!showAllMembers && (
                  <button
                    type="button"
                    className="isan-carousel-arrow"
                    onClick={handlePrevMembers}
                    aria-label="Previous network members"
                  >
                    ‹
                  </button>
                )}

                <div
                  className={`isan-members-grid ${
                    showAllMembers ? 'isan-members-grid--expanded' : ''
                  }`}
                >
                  {displayedMembers.map((member) => (
                    <div key={member.id} className="isan-member-card">
                      <div
                        className="isan-member-card__emblem"
                        style={{
                          backgroundColor: member.badgeColor,
                          color: member.accentColor,
                        }}
                      >
                        <IsanIcon name={member.icon} size={24} />
                      </div>
                      <h3 className="isan-member-card__name">{member.name}</h3>
                      <p className="isan-member-card__state">{member.state}</p>
                      {showAllMembers && (
                        <span className="isan-member-card__focus">{member.focus}</span>
                      )}
                    </div>
                  ))}
                </div>

                {!showAllMembers && (
                  <button
                    type="button"
                    className="isan-carousel-arrow"
                    onClick={handleNextMembers}
                    aria-label="Next network members"
                  >
                    ›
                  </button>
                )}
              </div>
            </article>
          </div>

          {/* Lower Row: Areas of Collaboration | Our Presence - India | Become a Network Member */}
          <div className="isan-grid-bottom">
            {/* Areas of Collaboration */}
            <article className="isan-card isan-collab-card" id="areas-of-collaboration">
              <div className="isan-card__header">
                <h2 className="isan-card__title">Areas of Collaboration</h2>
              </div>
              <div className="isan-collab-grid">
                {ISAN_COLLABORATION_AREAS.map((area) => (
                  <Link
                    key={area.id}
                    to={area.path}
                    className="isan-collab-item"
                    title={area.description}
                  >
                    <span
                      className="isan-collab-item__icon"
                      style={{ backgroundColor: area.bg, color: area.color }}
                    >
                      <IsanIcon name={area.icon} size={22} />
                    </span>
                    <span className="isan-collab-item__title">{area.title}</span>
                  </Link>
                ))}
              </div>
            </article>

            {/* Our Presence - India */}
            <article className="isan-card isan-presence-card" id="our-presence">
              <div className="isan-card__header">
                <h2 className="isan-card__title">{ISAN_PRESENCE.title}</h2>
              </div>

              <div className="isan-presence__body">
                <div className="isan-india-map">
                  <svg
                    viewBox="0 0 280 310"
                    className="isan-india-map__svg"
                    role="img"
                    aria-label="Map of India showing ISAN Network presence across states and districts"
                  >
                    <path
                      d="M114 14 L128 19 L137 26 L133 38 L142 46 L136 58 L144 68 L148 80 L166 91 L188 100 L206 102 L222 93 L236 86 L248 92 L258 99 L262 110 L252 122 L242 128 L238 144 L228 146 L221 132 L212 134 L214 146 L204 146 L198 134 L189 144 L196 158 L184 172 L166 190 L146 210 L137 234 L129 258 L121 284 L112 292 L105 284 L96 254 L86 226 L80 198 L73 176 L72 158 L54 156 L42 145 L46 132 L36 125 L48 113 L65 112 L74 96 L84 82 L88 64 L82 48 L92 32 L102 22 Z"
                      className="isan-india-map__land"
                    />
                    {ISAN_PRESENCE.mapPins.map((pin) => {
                      const isActive = activePin?.id === pin.id;
                      return (
                        <g
                          key={pin.id}
                          transform={`translate(${pin.x}, ${pin.y})`}
                          className={`isan-map-pin ${isActive ? 'isan-map-pin--active' : ''}`}
                          onMouseEnter={() => setActivePin(pin)}
                          onClick={() => setActivePin(pin)}
                        >
                          <circle r={isActive ? 9 : 6} className="isan-map-pin__pulse" />
                          <path
                            d="M0 -13 C-4.5 -13 -8 -9.5 -8 -5 C-8 0.5 0 8 0 8 C0 8 8 0.5 8 -5 C8 -9.5 4.5 -13 0 -13 Z"
                            className="isan-map-pin__marker"
                          />
                          <circle cx="0" cy="-5" r="2.6" fill="#ffffff" />
                        </g>
                      );
                    })}
                  </svg>
                  {activePin && (
                    <div className="isan-india-map__caption">
                      <span aria-hidden="true">📍</span> {activePin.label}
                    </div>
                  )}
                </div>

                <div className="isan-presence__metrics">
                  {ISAN_PRESENCE.metrics.map((metric) => (
                    <div key={metric.id} className="isan-presence-metric">
                      <span className="isan-presence-metric__icon">
                        <IsanIcon name={metric.icon} size={22} />
                      </span>
                      <div>
                        <div className="isan-presence-metric__value">{metric.value}</div>
                        <div className="isan-presence-metric__label">{metric.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Become a Network Member Banner */}
            <article className="isan-member-cta-card">
              <img
                src="/images/indian-women-shg.jpg"
                alt="Community members joining hands with SAARK Philanthropy Foundation"
                className="isan-member-cta-card__bg"
              />
              <div className="isan-member-cta-card__overlay" />
              <div className="isan-member-cta-card__content">
                <h2>Become a Network Member</h2>
                <p>
                  Join hands with SPF to strengthen collaboration, knowledge sharing and community
                  development.
                </p>
                <button
                  type="button"
                  className="isan-btn-gold"
                  onClick={handleOpenMembershipForm}
                >
                  Apply for Membership <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Membership Application Section */}
      {showForm && (
        <section className="isan-membership-section" id="isan-membership-form">
          <div className="container">
            {submissionResult ? (
              <FormSubmissionSuccess
                applicationId={submissionResult.applicationId}
                formTitle="ISAN Network Membership Application"
                mailtoUrl={submissionResult.mailtoUrl}
                whatsappUrl={submissionResult.whatsappUrl}
                formattedSummary={submissionResult.formattedSummary}
                applicantName={form.contactPerson}
                applicantEmail={form.email}
                onReset={handleResetForm}
              />
            ) : (
              <div className="isan-form-card">
                <div className="isan-form-card__header">
                  <div>
                    <span className="isan-form-card__badge">ISAN Network Collaboration</span>
                    <h2>Apply for ISAN Network Membership</h2>
                    <p>
                      Partner with SAARK Philanthropy Foundation to co-create grassroots impact across
                      India.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="isan-form-card__close"
                    onClick={() => setShowForm(false)}
                    aria-label="Close membership application form"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="isan-form" noValidate>
                  <div className="isan-form__grid">
                    <FormField
                      label="Organisation / Group Name"
                      name="organisationName"
                      value={form.organisationName}
                      onChange={handleChange}
                      error={errors.organisationName}
                      placeholder="e.g., Gram Vikas Sansthan"
                      required
                    />
                    <FormField
                      label="Contact Person Name"
                      name="contactPerson"
                      value={form.contactPerson}
                      onChange={handleChange}
                      error={errors.contactPerson}
                      placeholder="Full name"
                      required
                    />
                    <FormField
                      label="Organisation Type"
                      name="orgType"
                      type="select"
                      value={form.orgType}
                      onChange={handleChange}
                      options={ISAN_ORG_TYPES}
                      error={errors.orgType}
                      required
                    />
                    <FormField
                      label="Primary Area of Collaboration"
                      name="collaborationArea"
                      type="select"
                      value={form.collaborationArea}
                      onChange={handleChange}
                      options={COLLABORATION_OPTIONS}
                      error={errors.collaborationArea}
                      required
                    />
                    <FormField
                      label="Email Address"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="organisation@example.org"
                      required
                    />
                    <FormField
                      label="Mobile Number"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      placeholder="8090517004"
                      required
                    />
                    <FormField
                      label="District"
                      name="district"
                      value={form.district}
                      onChange={handleChange}
                      placeholder="District name"
                    />
                    <FormField
                      label="State"
                      name="state"
                      type="select"
                      value={form.state}
                      onChange={handleChange}
                      options={STATE_OPTIONS}
                      error={errors.state}
                      required
                    />
                  </div>

                  <FormField
                    label="Brief Profile & Collaboration Interest"
                    name="message"
                    type="textarea"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your active communities, ongoing work, and how you would like to collaborate with ISAN Network..."
                  />

                  <div className="isan-form__actions">
                    <button
                      type="submit"
                      className="isan-btn isan-btn--primary"
                      disabled={submitting}
                    >
                      {submitting ? 'Submitting Application...' : 'Submit Membership Application →'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bottom Green Pillars Strip */}
      <section className="isan-bottom-strip" aria-label="ISAN Network pillars">
        <div className="container isan-bottom-strip__inner">
          <div className="isan-bottom-strip__pillars">
            {ISAN_BOTTOM_PILLARS.map((pillar) => (
              <div key={pillar.id} className="isan-pillar">
                <span className="isan-pillar__icon">
                  <IsanIcon name={pillar.icon} size={22} />
                </span>
                <span className="isan-pillar__label">{pillar.label}</span>
              </div>
            ))}
          </div>
          <p className="isan-bottom-strip__motto">Together for a Better Society.</p>
        </div>
      </section>
    </div>
  );
}

export default IsanPage;
