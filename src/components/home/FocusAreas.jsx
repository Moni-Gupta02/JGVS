import { FOCUS_AREAS, SCHOLARSHIP_PROGRAM } from '../../constants';
import { SectionHeader, Card, Button } from '../ui';
import './FocusAreas.css';

function FocusAreas() {
  return (
    <section className="section section--alt focus-areas">
      <div className="container">
        <SectionHeader title="Our Focus Areas" />
        <div className="focus-areas__grid">
          {FOCUS_AREAS.map((area) => (
            <Card
              key={area.id}
              variant="focus"
              image={area.image}
              imageAlt={area.title}
              title={area.title}
              to={area.path}
            />
          ))}
        </div>

        {/* Scholarship Program Spotlight */}
        <div className="scholarship-spotlight">
          <div className="scholarship-spotlight__content">
            <span className="scholarship-spotlight__tag">
              <span aria-hidden="true">🎓</span> Scholarship Program
            </span>
            <h3 className="scholarship-spotlight__title">{SCHOLARSHIP_PROGRAM.title}</h3>
            <p className="scholarship-spotlight__desc">{SCHOLARSHIP_PROGRAM.description}</p>
          </div>
          <div className="scholarship-spotlight__actions">
            <Button to="/programs/scholarship" variant="primary" size="md">
              Apply for Scholarship →
            </Button>
          </div>
        </div>

        <div className="focus-areas__cta">
          <Button to="/programs" variant="primary" size="lg">
            View All Programs
          </Button>
        </div>
      </div>
    </section>
  );
}

export default FocusAreas;
