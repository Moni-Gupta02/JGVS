import { useState } from 'react';
import { SCHOLARSHIP_PROGRAM } from '../constants';
import { INDIAN_STATES } from '../constants/forms';
import { submitApplicationForm } from '../services/formSubmission';
import { isValidEmail, isValidPhone } from '../utils';
import { Button, FormField, SectionHeader } from '../components/ui';
import FormSubmissionSuccess from '../components/forms/FormSubmissionSuccess';
import './ScholarshipPage.css';

const INITIAL_FORM = {
  studentName: '',
  guardianName: '',
  email: '',
  phone: '',
  gender: '',
  dob: '',
  city: '',
  state: '',
  institutionName: '',
  educationLevel: '',
  scholarshipTrack: '',
  annualIncome: '',
  statement: '',
};

const TRACK_OPTIONS = [
  { value: '', label: 'Select scholarship track' },
  ...SCHOLARSHIP_PROGRAM.tracks.map((t) => ({
    value: t.title,
    label: `${t.title} (${t.badge})`,
  })),
];

const EDUCATION_LEVELS = [
  { value: '', label: 'Select current class / level' },
  { value: 'Primary (Classes 1-5)', label: 'Primary (Classes 1–5)' },
  { value: 'Middle School (Classes 6-8)', label: 'Middle School (Classes 6–8)' },
  { value: 'High School (Classes 9-10)', label: 'High School (Classes 9–10)' },
  { value: 'Senior Secondary (Classes 11-12)', label: 'Senior Secondary (Classes 11–12)' },
  { value: 'ITI / Vocational Diploma', label: 'ITI / Vocational Diploma' },
  { value: 'Undergraduate / College', label: 'Undergraduate / College' },
];

const GENDER_OPTIONS = [
  { value: '', label: 'Select gender' },
  { value: 'Female', label: 'Female' },
  { value: 'Male', label: 'Male' },
  { value: 'Other', label: 'Other' },
];

function ScholarshipPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.studentName.trim()) next.studentName = 'Student full name is required';
    if (!form.guardianName.trim()) next.guardianName = 'Parent / Guardian name is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address';
    if (!form.phone.trim()) next.phone = 'Mobile number is required';
    else if (!isValidPhone(form.phone)) next.phone = 'Enter a valid mobile number';
    if (!form.state) next.state = 'State is required';
    if (!form.institutionName.trim()) next.institutionName = 'School / College name is required';
    if (!form.educationLevel) next.educationLevel = 'Select your current education level';
    if (!form.scholarshipTrack) next.scholarshipTrack = 'Select a scholarship track';
    if (!form.statement.trim()) next.statement = 'Please share a brief note on your academic goals and need';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await submitApplicationForm({
        formCode: 'SCH',
        formTitle: 'SAARK Scholarship Program Application',
        structuredData: {
          '01. Personal Details': {
            'Full Name': form.studentName,
            'Parent / Guardian Name': form.guardianName,
            Email: form.email,
            'Mobile Number': form.phone,
            Gender: form.gender || 'Not specified',
            'Date of Birth': form.dob || 'Not specified',
            'City / Village': form.city || 'Not specified',
            State: form.state,
          },
          '02. Academic & Scholarship Details': {
            'School / College Name': form.institutionName,
            'Current Class / Level': form.educationLevel,
            'Scholarship Track': form.scholarshipTrack,
            'Annual Family Income (₹)': form.annualIncome || 'Not specified',
          },
          '03. Statement of Purpose & Financial Need': {
            Statement: form.statement,
          },
        },
      });
      setSubmissionResult(result);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="scholarship-page">
      <section className="scholarship-hero">
        <div className="container scholarship-hero__grid">
          <div>
            <span className="scholarship-hero__badge">
              <span aria-hidden="true">🎓</span> Education &amp; Merit Support
            </span>
            <h1>{SCHOLARSHIP_PROGRAM.title}</h1>
            <p>{SCHOLARSHIP_PROGRAM.description}</p>
            <div className="scholarship-hero__stats">
              {SCHOLARSHIP_PROGRAM.stats.map((stat) => (
                <div key={stat.label} className="scholarship-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="scholarship-hero__image">
            <img
              src="/images/indian-schoolgirls-rural.jpg"
              alt="Indian students supported by the SAARK Scholarship Program"
            />
          </div>
        </div>
      </section>

      <section className="scholarship-section">
        <div className="container">
          <SectionHeader
            title="Scholarship Tracks"
            subtitle="Supporting students from primary schooling through higher & digital education"
            icon="🎓"
          />

          <div className="scholarship-tracks-grid">
            {SCHOLARSHIP_PROGRAM.tracks.map((track) => (
              <article key={track.id} className="scholarship-track-card">
                <div className="scholarship-track-card__icon" aria-hidden="true">
                  {track.icon}
                </div>
                <span className="scholarship-track-card__badge">
                  <span aria-hidden="true">🏷️</span> {track.badge}
                </span>
                <h3>{track.title}</h3>
                <p>{track.description}</p>
              </article>
            ))}
          </div>

          {submissionResult ? (
            <FormSubmissionSuccess
              applicationId={submissionResult.applicationId}
              formTitle="SAARK Scholarship Program Application"
              mailtoUrl={submissionResult.mailtoUrl}
              whatsappUrl={submissionResult.whatsappUrl}
              formattedSummary={submissionResult.formattedSummary}
              applicantName={form.studentName}
              applicantEmail={form.email}
              onReset={handleReset}
            />
          ) : (
            <div className="scholarship-body" id="apply">
              <aside className="scholarship-sidebar">
                <h3>Eligibility Criteria</h3>
                <ul className="scholarship-eligibility-list">
                  {SCHOLARSHIP_PROGRAM.eligibility.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">✓</span>
                      <div>{item}</div>
                    </li>
                  ))}
                </ul>

                <h3>Selection Process</h3>
                <ol className="scholarship-steps">
                  {SCHOLARSHIP_PROGRAM.steps.map((step, i) => (
                    <li key={step.title}>
                      <span className="scholarship-steps__num">{i + 1}</span>
                      <div>
                        <strong>{step.title}</strong>
                        <p>{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </aside>

              <form className="scholarship-form" onSubmit={handleSubmit} noValidate>
                <div className="scholarship-form__header">
                  <h2>Scholarship Application Form</h2>
                  <p>Apply online for the SAARK Philanthropy Foundation Scholarship Program</p>
                </div>

                <fieldset className="scholarship-form__section">
                  <legend className="form-section-title">Student &amp; Guardian Details</legend>
                  <div className="form-row">
                    <FormField
                      label="Student Full Name"
                      name="studentName"
                      value={form.studentName}
                      onChange={handleChange}
                      error={errors.studentName}
                      required
                      placeholder="Enter student's full name"
                    />
                    <FormField
                      label="Parent / Guardian Name"
                      name="guardianName"
                      value={form.guardianName}
                      onChange={handleChange}
                      error={errors.guardianName}
                      required
                      placeholder="Father / Mother / Guardian name"
                    />
                  </div>
                  <div className="form-row">
                    <FormField
                      label="Email Address"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      error={errors.email}
                      required
                      placeholder="student@example.com"
                    />
                    <FormField
                      label="Mobile / WhatsApp Number"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      required
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="form-row">
                    <FormField
                      label="Gender"
                      name="gender"
                      type="select"
                      value={form.gender}
                      onChange={handleChange}
                      options={GENDER_OPTIONS}
                    />
                    <FormField
                      label="Date of Birth"
                      name="dob"
                      type="date"
                      value={form.dob}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-row">
                    <FormField
                      label="City / Village"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Village, Town or City"
                    />
                    <FormField
                      label="State"
                      name="state"
                      type="select"
                      value={form.state}
                      onChange={handleChange}
                      error={errors.state}
                      required
                      options={[{ value: '', label: 'Select state' }, ...INDIAN_STATES.map((s) => ({ value: s, label: s }))]}
                    />
                  </div>
                </fieldset>

                <fieldset className="scholarship-form__section">
                  <legend className="form-section-title">Academic &amp; Track Details</legend>
                  <div className="form-row">
                    <FormField
                      label="School / College / Institute Name"
                      name="institutionName"
                      value={form.institutionName}
                      onChange={handleChange}
                      error={errors.institutionName}
                      required
                      placeholder="Name of school or college"
                    />
                    <FormField
                      label="Current Class / Education Level"
                      name="educationLevel"
                      type="select"
                      value={form.educationLevel}
                      onChange={handleChange}
                      error={errors.educationLevel}
                      required
                      options={EDUCATION_LEVELS}
                    />
                  </div>
                  <div className="form-row">
                    <FormField
                      label="Scholarship Track"
                      name="scholarshipTrack"
                      type="select"
                      value={form.scholarshipTrack}
                      onChange={handleChange}
                      error={errors.scholarshipTrack}
                      required
                      options={TRACK_OPTIONS}
                    />
                    <FormField
                      label="Annual Family Income (₹)"
                      name="annualIncome"
                      type="number"
                      value={form.annualIncome}
                      onChange={handleChange}
                      placeholder="e.g. 120000"
                    />
                  </div>
                  <FormField
                    label="Statement of Purpose & Financial Need"
                    name="statement"
                    type="textarea"
                    value={form.statement}
                    onChange={handleChange}
                    error={errors.statement}
                    required
                    rows={4}
                    placeholder="Briefly describe your academic goals, achievements, and how this scholarship will support your education..."
                  />
                </fieldset>

                <div className="scholarship-form__footer">
                  <span className="scholarship-form__note">
                    No application fee. Supporting documents can be shared after submission.
                  </span>
                  <Button type="submit" variant="primary" size="md" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Scholarship Application'}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ScholarshipPage;
