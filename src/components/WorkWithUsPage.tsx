import React, { useState } from 'react';
import { SubpageHeader } from './SubpageHeader';
import { PageSectionKey } from '../types/navigation';

interface WorkWithUsPageProps {
  onNavigate: (section: PageSectionKey) => void;
}

export const WorkWithUsPage: React.FC<WorkWithUsPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState('');
  const [currentCtc, setCurrentCtc] = useState('');
  const [expectedCtc, setExpectedCtc] = useState('');
  const [experience, setExperience] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('');
  const [resumeFile, setResumeFile] = useState<string>('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your contact number.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!profile.trim()) {
      setError('Please enter the profile you are applying for.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setProfile('');
    setCurrentCtc('');
    setExpectedCtc('');
    setExperience('');
    setNoticePeriod('');
    setResumeFile('');
    setError('');
    setSubmitted(false);
  };

  return (
    <>
      <SubpageHeader
        title="Work With Us"
        breadcrumbLabel="Work With Us"
        onNavigate={onNavigate}
      />

      {/* WORK WITH US FORM */}
      <section className="work-with-us">
        <div className="tpv-container text-center" style={{ marginBottom: 50 }}>
          <p className="text-[16px] text-[#333333]">
            TPV is constantly on lookout for competent talent at all levels and we would
            encourage professionals to post their resumes or email us on{' '}
            <a href="mailto:shyam@thakkarcement.com">shyam@thakkarcement.com</a>
          </p>
        </div>

        <div className="tpv-container">
          {error && (
            <p
              id="error"
              className="width-80 mb-5 text-[15px] text-white bg-[#EFC4C7] border border-[#D48186] px-4 py-2"
            >
              {error}
            </p>
          )}

          {!submitted ? (
            <form
              className="width-80 space-y-4"
              id="contact_form_second"
              name="contact_form_second"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-name">
                  Your Name
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-name"
                    type="text"
                    className="form-control-tpv"
                    name="review_name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-phone">
                  Your Contact No
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-phone"
                    type="tel"
                    className="form-control-tpv"
                    name="review_phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-email">
                  Your Email Add
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-email"
                    type="email"
                    className="form-control-tpv"
                    name="review_mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-profile">
                  Profile Applying For
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-profile"
                    type="text"
                    className="form-control-tpv"
                    name="review_profile_name"
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-current-ctc">
                  Current CTC{' '}
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-current-ctc"
                    type="text"
                    className="form-control-tpv"
                    name="review_current_ctc"
                    value={currentCtc}
                    onChange={(e) => setCurrentCtc(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-expected-ctc">
                  Expected CTC{' '}
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-expected-ctc"
                    type="text"
                    className="form-control-tpv"
                    name="review_expected_ctc"
                    value={expectedCtc}
                    onChange={(e) => setExpectedCtc(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-experience">
                  Total Years Of Experience{' '}
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-experience"
                    type="text"
                    className="form-control-tpv"
                    name="review_total_exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="wwu-notice">
                  Notice Period{' '}
                </label>
                <div className="sm:col-span-9">
                  <input
                    id="wwu-notice"
                    type="text"
                    className="form-control-tpv"
                    name="review_notice_period"
                    value={noticePeriod}
                    onChange={(e) => setNoticePeriod(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <label className="control-label sm:col-span-3" htmlFor="car_cv">
                  Attach your Resume / CV{' '}
                </label>
                <div className="sm:col-span-9">
                  <input
                    className="upload text-sm text-[#333333]"
                    type="file"
                    name="review_car_cv"
                    id="car_cv"
                    accept=".doc,.docx,.pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setResumeFile(file ? file.name : '');
                    }}
                  />
                  {resumeFile && (
                    <span className="block text-xs text-[#0855a1] mt-1">
                      Selected: {resumeFile}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
                <div className="sm:col-start-4 sm:col-span-9">
                  <button
                    className="tpv-btn btn-radius tpv-btn-primary"
                    type="submit"
                    data-text="Send Message"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="width-80 py-6">
              <p
                id="messagebox_success"
                style={{ color: '#9f247c', fontSize: 15, fontWeight: 600 }}
              >
                Thank You! Your application has been received. We will contact you shortly.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="bg-[#5cb85c] hover:bg-[#449d44] text-white px-5 py-2.5 rounded text-sm font-medium cursor-pointer"
              >
                Submit Another Enquiry
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
