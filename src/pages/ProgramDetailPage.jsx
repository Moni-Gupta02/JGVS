import { useParams, Link } from 'react-router-dom';
import { FLAGSHIP_PROGRAMS, FOCUS_AREAS } from '../constants';
import { Button } from '../components/ui';
import { GenericContentPage } from './ContentPages';
import './PageTemplate.css';

function ProgramDetailPage() {
  const { slug } = useParams();

  const flagship = FLAGSHIP_PROGRAMS.find(
    (p) => p.id === slug || p.path === `/programs/${slug}`
  );
  const focusArea = FOCUS_AREAS.find(
    (f) => f.id === slug || f.path === `/programs/${slug}`
  );

  const program = flagship || focusArea;

  if (!program) {
    return (
      <GenericContentPage
        title="Our Programs"
        subtitle="Explore SAARK Philanthropy Foundation's grassroots initiatives across India"
      >
        <div style={{ padding: '2.5rem 0', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            Explore all of our flagship programs and focus areas.
          </p>
          <Button to="/programs" variant="primary">
            View All Programs →
          </Button>
        </div>
      </GenericContentPage>
    );
  }

  const highlights = program.highlights || program.programs || [];

  return (
    <GenericContentPage
      title={program.title}
      subtitle={program.subtitle || 'SAARK Philanthropy Foundation Grassroots Initiative'}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          padding: '2.5rem 0',
          alignItems: 'center',
        }}
      >
        {program.image && (
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <img
              src={program.image}
              alt={program.title}
              style={{ width: '100%', height: '320px', objectFit: 'cover', objectPosition: 'center 20%' }}
            />
          </div>
        )}

        <div>
          {program.icon && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.8125rem',
                fontWeight: 700,
                background: 'rgba(76, 175, 80, 0.14)',
                color: 'var(--color-primary)',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                marginBottom: '0.75rem',
              }}
            >
              <span aria-hidden="true">{program.icon}</span> Flagship Programme
            </span>
          )}
          <h2 style={{ color: 'var(--color-primary-dark)', marginBottom: '0.75rem' }}>
            About {program.title}
          </h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            {program.description ||
              `Dedicated grassroots interventions under ${program.title} empowering underserved families and communities across India.`}
          </p>

          {highlights.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                Key Focus Areas
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {highlights.map((item) => (
                  <span
                    key={item}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      background: 'var(--color-white)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-primary-dark)',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    <span aria-hidden="true">✓</span> {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Button to="/donor/donate" variant="primary" size="md">
              Support This Program
            </Button>
            <Button to="/volunteer/register" variant="outline" size="md">
              Volunteer With Us
            </Button>
            <Link
              to="/programs"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--color-accent)',
                padding: '0 0.5rem',
              }}
            >
              ← All Programs
            </Link>
          </div>
        </div>
      </div>
    </GenericContentPage>
  );
}

export default ProgramDetailPage;
