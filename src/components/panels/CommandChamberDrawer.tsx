import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Monitor,
  X,
} from 'lucide-react';
import { personalConfig } from '../../config/personal';
import { siteConfig } from '../../config/site';
import { technicalArsenal } from '../../data/skills';
import {
  submitContactEnquiry,
  type ContactSubmissionResult,
} from '../../services/contactService';
import type { CommandComputerId } from '../../three/scenes/CommandChamberScene';
import { downloadResumePdf } from '../../utils/pdfGenerator';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../utils/validation';

interface CommandChamberDrawerProps {
  open: boolean;
  activeComputer: CommandComputerId;
  onSelectComputer: (computer: CommandComputerId) => void;
  onClose: () => void;
}

export function CommandChamberDrawer({
  open,
  activeComputer,
  onSelectComputer,
  onClose,
}: CommandChamberDrawerProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    enquiryType: 'general',
    serviceInterest: '',
    timeline: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const populatedSkillCategories = technicalArsenal.filter(
    (cat) => cat.skills.length > 0,
  );

  const handleChange = (field: keyof ContactFormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (result) setResult(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const res = await submitContactEnquiry(values);
    setSubmitting(false);
    setResult(res);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: 'rgba(10, 8, 8, 0.8)' }}
      role="dialog"
      aria-modal="true"
      aria-label="First Floor Command Chamber Terminal"
      onClick={onClose}
    >
      <div
        className="luxury-scroll max-w-5xl w-full max-h-[88vh] overflow-y-auto rounded-2xl p-6 md:p-8"
        style={{
          backgroundColor: '#141110',
          border: '1px solid rgba(166, 40, 62, 0.65)',
          color: '#F0E5D0',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header & Computer Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#C99A36]/25">
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: '#E0B758' }}>
              First Floor · Command Chamber
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Workstation Terminal
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex p-1 rounded-xl bg-[#211C1B] border border-[#C99A36]/30">
              <button
                type="button"
                onClick={() => onSelectComputer('computer-01')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor:
                    activeComputer === 'computer-01' ? '#781D2D' : 'transparent',
                  color: '#F0E5D0',
                }}
              >
                <Monitor size={13} aria-hidden="true" />
                <span>Computer 01 · Identity & Contact</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectComputer('computer-02')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor:
                    activeComputer === 'computer-02' ? '#C99A36' : 'transparent',
                  color:
                    activeComputer === 'computer-02' ? '#141110' : '#CFC2AB',
                }}
              >
                <Monitor size={13} aria-hidden="true" />
                <span>Computer 02 · Technical Arsenal</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Command Chamber terminal"
              className="h-10 w-10 rounded-lg flex items-center justify-center cursor-pointer"
              style={{
                backgroundColor: '#211C1B',
                color: '#F0E5D0',
                border: '1px solid rgba(201, 154, 54, 0.35)',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* COMPUTER 01 — PERSONAL IDENTITY & CONTACT */}
        {activeComputer === 'computer-01' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Personal Identity Card */}
            <div className="lg:col-span-5 space-y-5">
              <div
                className="p-5 rounded-xl flex items-center gap-4"
                style={{
                  backgroundColor: '#1B1615',
                  border: '1px solid rgba(201, 154, 54, 0.3)',
                }}
              >
                <img
                  src={personalConfig.portraitImage}
                  alt={personalConfig.owner}
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 rounded-xl object-cover shrink-0 border border-[#C99A36]/50"
                />
                <div>
                  <h3 className="font-display text-xl font-bold">
                    {personalConfig.owner}
                  </h3>
                  <p className="text-xs mt-1" style={{ color: '#E0B758' }}>
                    {personalConfig.subtitle}
                  </p>
                </div>
              </div>

              <div
                className="p-5 rounded-xl space-y-3 text-sm"
                style={{
                  backgroundColor: '#1B1615',
                  border: '1px solid rgba(201, 154, 54, 0.25)',
                }}
              >
                <div>
                  <p className="text-xs" style={{ color: '#BFB29A' }}>Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-1 font-semibold hover:underline"
                    style={{ color: '#F0E5D0' }}
                  >
                    <span>{siteConfig.email}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
                <div className="flex flex-wrap gap-4 pt-2 border-t border-[#C99A36]/15">
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold hover:underline"
                    style={{ color: '#E0B758' }}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold hover:underline"
                    style={{ color: '#E0B758' }}
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={downloadResumePdf}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer"
                style={{
                  backgroundColor: '#C99A36',
                  color: '#141110',
                }}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume PDF</span>
              </button>
            </div>

            {/* Direct Contact Form */}
            <div
              className="lg:col-span-7 p-6 rounded-xl"
              style={{
                backgroundColor: '#1B1615',
                border: '1px solid rgba(166, 40, 62, 0.45)',
              }}
            >
              <h3 className="font-display text-lg font-bold mb-4">
                Send Direct Message
              </h3>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    value={values.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cmd-name" className="block text-xs font-semibold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="cmd-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#141110] border border-[#C99A36]/30 text-[#F0E5D0]"
                    />
                    {errors.name && (
                      <p className="text-xs mt-1 text-red-400">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="cmd-email" className="block text-xs font-semibold mb-1.5">
                      Email *
                    </label>
                    <input
                      id="cmd-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#141110] border border-[#C99A36]/30 text-[#F0E5D0]"
                    />
                    {errors.email && (
                      <p className="text-xs mt-1 text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="cmd-subject" className="block text-xs font-semibold mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="cmd-subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Role, project collaboration, or general note"
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#141110] border border-[#C99A36]/30 text-[#F0E5D0]"
                  />
                  {errors.subject && (
                    <p className="text-xs mt-1 text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cmd-message" className="block text-xs font-semibold mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="cmd-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Write your message..."
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#141110] border border-[#C99A36]/30 text-[#F0E5D0]"
                  />
                  {errors.message && (
                    <p className="text-xs mt-1 text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
                  style={{
                    backgroundColor: '#781D2D',
                    color: '#F0E5D0',
                    border: '1px solid #C99A36',
                  }}
                >
                  <span>
                    {submitting
                      ? 'Preparing...'
                      : siteConfig.contactEndpoint
                        ? 'Send Message'
                        : 'Prepare Email Message'}
                  </span>
                </button>
              </form>

              {result && (
                <div className="mt-4 p-4 rounded-xl bg-[#141110] border border-[#C99A36]/40">
                  <div className="flex items-start gap-2.5 mb-3">
                    {result.ok ? (
                      <Check size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
                    )}
                    <p className="text-xs leading-relaxed">{result.message}</p>
                  </div>
                  {result.mailtoHref && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={result.mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C99A36] text-[#141110]"
                      >
                        <Mail size={13} />
                        <span>Open Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#261F1E] text-[#F0E5D0] border border-[#C99A36]/30 cursor-pointer"
                      >
                        <Copy size={13} />
                        <span>{copied ? 'Copied' : 'Copy Brief'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* COMPUTER 02 — TECHNICAL ARSENAL DASHBOARD */}
        {activeComputer === 'computer-02' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm" style={{ color: '#BFB29A' }}>
                Verified skills organized by engineering domain—distinguishing Proficient, Familiar, and Learning levels without unconfirmed filler.
              </p>
              <div className="flex items-center gap-4 text-xs">
                <span style={{ color: '#E0B758' }}>Proficient</span>
                <span aria-hidden="true">·</span>
                <span style={{ color: '#F0E5D0' }}>Familiar</span>
                <span aria-hidden="true">·</span>
                <span style={{ color: '#BFB29A' }}>Learning</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {populatedSkillCategories.map((group) => (
                <div
                  key={group.category}
                  className="p-5 rounded-xl"
                  style={{
                    backgroundColor: '#1B1615',
                    border: '1px solid rgba(201, 154, 54, 0.28)',
                  }}
                >
                  <h3
                    className="font-display text-sm font-bold mb-3 pb-2 border-b border-[#C99A36]/20"
                    style={{ color: '#E0B758' }}
                  >
                    {group.category}
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="font-medium text-[#F0E5D0]">
                          {skill.name}
                        </span>
                        <span
                          className="font-mono-tabular text-[11px]"
                          style={{
                            color:
                              skill.level === 'Proficient'
                                ? '#E0B758'
                                : skill.level === 'Familiar'
                                  ? '#D5C7AE'
                                  : '#9E8F77',
                          }}
                        >
                          {skill.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
