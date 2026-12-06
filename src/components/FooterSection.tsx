import { Check, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STUDIO_DESIGNER, STUDIO_TEAM } from '../data/projects';
import { INQUIRY_TYPOLOGIES, validateInquiryForm, type InquiryFormInput } from '../utils/portfolio';
import type { SubmittedInquiry } from './CommissionModal';
import { StackedLines } from './MotionPrimitives';

interface FooterSectionProps {
  submittedInquiries: SubmittedInquiry[];
  onSubmitSuccess: (inquiry: SubmittedInquiry) => void;
}

const INITIAL_INLINE_FORM: InquiryFormInput = {
  name: '',
  email: '',
  typology: '',
  areaScale: '500 - 2,000 m²',
  brief: '',
};

export function FooterSection({ submittedInquiries, onSubmitSuccess }: FooterSectionProps) {
  const [form, setForm] = useState<InquiryFormInput>(INITIAL_INLINE_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedInquiry | null>(null);

  const handleInlineSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const record: SubmittedInquiry = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      brief: form.brief.trim(),
      id: `ERA-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setErrors({});
    setLastSubmitted(record);
    onSubmitSuccess(record);
    setForm(INITIAL_INLINE_FORM);
  };

  return (
    <footer id="contact" className="bg-[#0B0B0D] pt-16 pb-12">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Studio Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
                {STUDIO_DESIGNER.location}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E8] sm:text-4xl [text-wrap:balance]">
                <StackedLines
                  inView
                  lines={[`Contact ${STUDIO_DESIGNER.company}`]}
                />
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B4ADA2]">
                Connect with owner {STUDIO_DESIGNER.name} and the {STUDIO_DESIGNER.company} team in Mumbai to share CAD/BIM drawings, interior visualization scopes, or building render schedules. {STUDIO_DESIGNER.responseNote}.
              </p>

              <div className="mt-7 space-y-3 border-y border-[#F4F0E8]/12 py-6 text-sm">
                <a
                  href={STUDIO_DESIGNER.phoneUrl}
                  className="flex items-center gap-3 text-[#F4F0E8] transition-colors hover:text-[#D2AF7F]"
                >
                  <Phone className="h-4 w-4 text-[#D2AF7F]" aria-hidden="true" />
                  <span>
                    Phone · <span className="font-mono tabular-nums">+91 {STUDIO_DESIGNER.phoneNumber}</span>
                  </span>
                </a>
                <a
                  href={STUDIO_DESIGNER.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#F4F0E8] transition-colors hover:text-[#D2AF7F]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D2AF7F]" aria-hidden="true" />
                  <span>
                    WhatsApp · <span className="font-mono tabular-nums">+91 {STUDIO_DESIGNER.whatsappNumber}</span>
                  </span>
                </a>
                <a
                  href={STUDIO_DESIGNER.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#F4F0E8] transition-colors hover:text-[#D2AF7F]"
                >
                  <Instagram className="h-4 w-4 text-[#D2AF7F]" aria-hidden="true" />
                  <span>Instagram · @{STUDIO_DESIGNER.instagramHandle}</span>
                </a>
                <a
                  href={`mailto:${STUDIO_DESIGNER.email}`}
                  className="flex items-center gap-3 text-[#B4ADA2] transition-colors hover:text-[#F4F0E8]"
                >
                  <Mail className="h-4 w-4 text-[#D2AF7F]" aria-hidden="true" />
                  <span>{STUDIO_DESIGNER.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 text-xs text-[#9C958B] sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-[#F4F0E8]">
                  <MapPin className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                  Studio Office
                </p>
                <p className="mt-1.5 leading-relaxed text-[#B4ADA2]">
                  {STUDIO_DESIGNER.company} Visualization Studio
                  <br />
                  Mumbai, Maharashtra
                  <br />
                  India
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F4F0E8]">Studio Leadership</p>
                <ul className="mt-1.5 space-y-1 text-[#B4ADA2]">
                  {STUDIO_TEAM.map((member) => (
                    <li key={member.name}>
                      <span className="font-medium text-[#F4F0E8]">{member.name}</span> · {member.role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Live Inline Contact Form */}
          <div className="rounded-xl border border-[#F4F0E8]/12 bg-[#18181D] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#F4F0E8]">
              Send a Project Brief
            </h3>
            <p className="mt-1 text-xs text-[#9C958B]">
              Share your building typology and visualization timeline directly with the Mumbai studio.
            </p>

            {lastSubmitted && (
              <div className="mt-5 rounded-xl border border-[#C8A474]/40 bg-[#0B0B0D] p-4 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#D2AF7F]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Inquiry Received · {lastSubmitted.id}</span>
                </div>
                <p className="mt-1.5 text-[#B4ADA2]">
                  Thank you, {lastSubmitted.name}. Your {lastSubmitted.typology.toLowerCase()} project brief was logged at {lastSubmitted.submittedAt}.
                </p>
              </div>
            )}

            <form onSubmit={handleInlineSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="footer-name" className="block text-xs font-medium text-[#B4ADA2]">
                    Name or Architectural Practice
                  </label>
                  <input
                    id="footer-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name or architectural studio"
                    className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="footer-email" className="block text-xs font-medium text-[#B4ADA2]">
                    Email Address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="name@studio.com"
                    className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="footer-typology" className="block text-xs font-medium text-[#B4ADA2]">
                    Project Typology
                  </label>
                  <select
                    id="footer-typology"
                    value={form.typology}
                    onChange={(e) => setForm((f) => ({ ...f, typology: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#F4F0E8] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
                  >
                    <option value="">Select typology...</option>
                    {INQUIRY_TYPOLOGIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.typology && (
                    <p className="mt-1 text-xs text-rose-400">{errors.typology}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="footer-scale" className="block text-xs font-medium text-[#B4ADA2]">
                    Estimated Scale
                  </label>
                  <select
                    id="footer-scale"
                    value={form.areaScale}
                    onChange={(e) => setForm((f) => ({ ...f, areaScale: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3 py-2.5 text-sm text-[#F4F0E8] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
                  >
                    <option value="Under 500 m²">Under 500 m²</option>
                    <option value="500 - 2,000 m²">500 - 2,000 m²</option>
                    <option value="2,000 - 10,000 m²">2,000 - 10,000 m²</option>
                    <option value="10,000+ m²">10,000+ m²</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="footer-brief" className="block text-xs font-medium text-[#B4ADA2]">
                  Architectural Scope &amp; Deliverables
                </label>
                <textarea
                  id="footer-brief"
                  rows={3}
                  value={form.brief}
                  onChange={(e) => setForm((f) => ({ ...f, brief: e.target.value }))}
                  placeholder="Describe your building site, interior or exterior 3D stills, or target presentation date..."
                  className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
                />
                {errors.brief && <p className="mt-1 text-xs text-rose-400">{errors.brief}</p>}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="rounded-lg bg-[#EAE3D5] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF]"
                >
                  Send Project Brief
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Live logged commission inquiries list */}
        {submittedInquiries.length > 0 && (
          <div
            className="mt-12 rounded-xl border border-[#F4F0E8]/12 bg-[#18181D] p-6"
            data-testid="submitted-inquiries-list"
          >
            <p className="text-xs font-medium text-[#D2AF7F]">
              Logged Commission Inquiries ({submittedInquiries.length})
            </p>
            <div className="mt-4 divide-y divide-[#F4F0E8]/10">
              {submittedInquiries.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
                >
                  <div>
                    <span className="font-mono text-[#9C958B]">{item.id}</span>
                    <span className="mx-2 text-[#8E877D]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-[#F4F0E8]">{item.name}</span>
                    <span className="mx-2 text-[#8E877D]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#B4ADA2]">
                      {item.typology} ({item.areaScale})
                    </span>
                  </div>
                  <span className="text-[#9C958B]">Logged at {item.submittedAt}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#F4F0E8]/12 pt-8 text-xs text-[#9C958B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {STUDIO_DESIGNER.company} · {STUDIO_DESIGNER.location}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#projects" className="hover:text-[#F4F0E8]">
              Exterior
            </a>
            <a href="#interiors" className="hover:text-[#F4F0E8]">
              Interiors
            </a>
            <a href="#practice" className="hover:text-[#F4F0E8]">
              Team
            </a>
            <a
              href={STUDIO_DESIGNER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D2AF7F]"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
