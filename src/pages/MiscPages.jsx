import { Link } from 'react-router-dom';
import { FOCUS_AREAS, FLAGSHIP_PROGRAMS, SCHOLARSHIP_PROGRAM } from '../constants';
import { Button } from '../components/ui';
import { GenericContentPage } from './ContentPages';
import './PageTemplate.css';

function ProgramsPage() {
  return (
    <GenericContentPage
      title="Our Programs"
      subtitle="Comprehensive grassroots initiatives across child welfare, girls empowerment, education, health, and sustainability"
    >
      {/* Scholarship Program Card */}
      <div
        style={{
          marginTop: '2rem',
          padding: '1.75rem',
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, rgba(27, 94, 59, 0.08) 0%, rgba(76, 175, 80, 0.14) 100%)',
          border: '2px solid var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem',
        }}
      >
        <div style={{ flex: '1 1 320px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.7rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              background: 'var(--color-accent)',
              color: 'var(--color-white)',
              padding: '3px 10px',
              borderRadius: 'var(--radius-full)',
              marginBottom: '0.5rem',
            }}
          >
            🎓 Education &amp; Merit Support
          </span>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--color-primary-dark)', marginBottom: '0.35rem' }}>
            {SCHOLARSHIP_PROGRAM.title}
          </h2>
          <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
            {SCHOLARSHIP_PROGRAM.description}
          </p>
        </div>
        <Button to="/programs/scholarship" variant="primary" size="md">
          Explore &amp; Apply →
        </Button>
      </div>

      {/* Flagship Programs */}
      <h2 style={{ marginTop: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary-dark)' }}>
        Flagship Programs &amp; Activities
      </h2>
      <div className="feature-grid">
        {FLAGSHIP_PROGRAMS.map((program) => (
          <div key={program.id} className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }} aria-hidden="true">{program.icon}</span>
              <h3 style={{ margin: 0 }}>{program.title}</h3>
            </div>
            <p style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '0.8125rem', marginBottom: '0.4rem' }}>
              {program.subtitle}
            </p>
            <p style={{ marginBottom: '0.75rem' }}>{program.description}</p>
            <Link to={program.path} style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              Learn More →
            </Link>
          </div>
        ))}
      </div>

      {/* Focus Areas */}
      <h2 style={{ marginTop: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary-dark)' }}>
        Thematic Focus Areas
      </h2>
      <div className="feature-grid" style={{ paddingBottom: '2.5rem' }}>
        {FOCUS_AREAS.map((area) => (
          <div key={area.id} className="feature-card">
            <h3>{area.title}</h3>
            <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem', listStyle: 'disc' }}>
              {area.programs.map((p) => (
                <li key={p} style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GenericContentPage>
  );
}

function ProjectsPage() {
  const udaan = FLAGSHIP_PROGRAMS.find((p) => p.id === 'udaan');
  const childcarePlus = FLAGSHIP_PROGRAMS.find((p) => p.id === 'childcare-plus');
  const agriculture = FOCUS_AREAS.find((f) => f.id === 'agriculture');

  const projects = [
    udaan,
    childcarePlus,
    agriculture && {
      ...agriculture,
      title: 'Agriculture',
      subtitle: agriculture.title,
      description: `Grassroots initiatives in ${agriculture.programs.join(', ')} empowering rural farmers and sustainable livelihoods.`,
      icon: '🌱',
    },
  ].filter(Boolean);

  return (
    <GenericContentPage
      title="Our Projects"
      subtitle="Focused grassroots projects driving sustainable change across communities"
    >
      <div className="feature-grid" style={{ padding: '2.5rem 0' }}>
        {projects.map((project) => (
          <div key={project.id} className="feature-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              {project.icon && (
                <span style={{ fontSize: '1.5rem' }} aria-hidden="true">
                  {project.icon}
                </span>
              )}
              <h3 style={{ margin: 0 }}>{project.title}</h3>
            </div>
            {project.subtitle && (
              <p style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '0.8125rem', marginBottom: '0.4rem' }}>
                {project.subtitle}
              </p>
            )}
            <p style={{ marginBottom: '0.75rem' }}>{project.description}</p>
            <Link to={project.path} style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              Learn More →
            </Link>
          </div>
        ))}
      </div>
    </GenericContentPage>
  );
}

function ImpactPage() {
  return (
    <GenericContentPage title="Our Impact" subtitle="Measuring change across communities in India">
      <div className="dashboard-stats" style={{ padding: '2rem 0' }}>
        {[
          { value: '50,000+', label: 'Beneficiaries' },
          { value: '500+', label: 'Villages Covered' },
          { value: '5,000+', label: 'Women Empowered' },
          { value: '1,000+', label: 'Farmers Trained' },
          { value: '50+', label: 'Water Bodies Conserved' },
          { value: '95%', label: 'Funds Utilized' },
        ].map((stat) => (
          <div key={stat.label} className="dashboard-stat">
            <div className="dashboard-stat__value">{stat.value}</div>
            <div className="dashboard-stat__label">{stat.label}</div>
          </div>
        ))}
      </div>
    </GenericContentPage>
  );
}

function NotFoundPage() {
  return (
    <section className="content-section">
      <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h1 style={{ fontSize: '4rem', color: 'var(--color-primary)' }}>404</h1>
        <h2>Page Not Found</h2>
        <p style={{ color: 'var(--color-text-muted)', margin: '1rem 0 2rem' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <a href="/" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
          Return to Home
        </a>
      </div>
    </section>
  );
}

export { ProgramsPage, ProjectsPage, ImpactPage, NotFoundPage };
