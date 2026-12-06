import { Check, Instagram, MessageCircle, Phone, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { STUDIO_DESIGNER } from '../data/projects';
import { INQUIRY_TYPOLOGIES, validateInquiryForm, type InquiryFormInput } from '../utils/portfolio';

export interface SubmittedInquiry extends InquiryFormInput {
  id: string;
  submittedAt: string;
}

interface CommissionModalProps {
  open: boolean;
  defaultTypology?: string;
  onClose: () => void;
  onSubmitSuccess: (inquiry: SubmittedInquiry) => void;
}

const INITIAL_FORM: InquiryFormInput = {
  name: '',
  email: '',
  typology: '',
  areaScale: '500 - 2,000 m²',
  brief: '',
};

export function CommissionModal({
  open,
  defaultTypology = '',
  onClose,
  onSubmitSuccess,
}: CommissionModalProps) {
  const [form, setForm] = useState<InquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedInquiry | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && defaultTypology) {
      setForm((prev) => ({ ...prev, typology: defaultTypology }));
    }
    if (open) {
      const timer = window.setTimeout(() => nameInputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
  }, [open, defaultTypology]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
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
    setSubmittedRecord(record);
    onSubmitSuccess(record);
    setForm(INITIAL_FORM);
  };

  const handleClose = () => {
    setSubmittedRecord(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Contact ${STUDIO_DESIGNER.company}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/82 p-4 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg rounded-xl border border-[#F4F0E8]/15 bg-[#16161B] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#D2AF7F]">
              Direct Inquiry · {STUDIO_DESIGNER.name} ({STUDIO_DESIGNER.location})
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#F4F0E8]">
              Contact {STUDIO_DESIGNER.company}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close commission form"
            className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F0E8]/15 text-[#B4ADA2] transition-colors duration-200 hover:border-[#C8A474] hover:bg-[#1E1E25] hover:text-[#F4F0E8]"
          >
            <X
              className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:rotate-90"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Direct Phone, WhatsApp & Instagram Redirect Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-y border-[#F4F0E8]/10 py-3 text-xs">
          <a
            href={STUDIO_DESIGNER.phoneUrl}
            className="inline-flex items-center gap-1.5 font-medium text-[#F4F0E8] hover:text-[#D2AF7F]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
            Call {STUDIO_DESIGNER.phoneNumber}
          </a>
          <span className="text-[#8E877D]" aria-hidden="true">·</span>
          <a
            href={STUDIO_DESIGNER.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#F4F0E8] hover:text-[#D2AF7F]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
            WhatsApp {STUDIO_DESIGNER.whatsappNumber}
          </a>
          <span className="text-[#8E877D]" aria-hidden="true">·</span>
          <a
            href={STUDIO_DESIGNER.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#F4F0E8] hover:text-[#D2AF7F]"
          >
            <Instagram className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
            @{STUDIO_DESIGNER.instagramHandle}
          </a>
        </div>

        {submittedRecord ? (
          <div className="mt-6 rounded-lg border border-[#C8A474]/40 bg-[#0B0B0D] p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#D2AF7F]">
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Brief Logged · {submittedRecord.id}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#B4ADA2]">
              Thank you, {submittedRecord.name}. Your {submittedRecord.typology.toLowerCase()} visualization brief has been recorded for {STUDIO_DESIGNER.name} and the {STUDIO_DESIGNER.company} Mumbai studio at {submittedRecord.submittedAt}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#EAE3D5] px-4 py-2.5 text-xs font-semibold text-[#0B0B0D] hover:bg-[#FFFFFF]"
            >
              Return to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="modal-inquiry-name" className="block text-xs font-medium text-[#B4ADA2]">
                Name or Architectural Practice
              </label>
              <input
                ref={nameInputRef}
                id="modal-inquiry-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Your name or architectural studio"
                className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="modal-inquiry-email" className="block text-xs font-medium text-[#B4ADA2]">
                Email Address
              </label>
              <input
                id="modal-inquiry-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="name@studio.com"
                className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="modal-inquiry-typology" className="block text-xs font-medium text-[#B4ADA2]">
                  Project Typology
                </label>
                <select
                  id="modal-inquiry-typology"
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
                <label htmlFor="modal-inquiry-scale" className="block text-xs font-medium text-[#B4ADA2]">
                  Estimated Scale
                </label>
                <select
                  id="modal-inquiry-scale"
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
              <label htmlFor="modal-inquiry-brief" className="block text-xs font-medium text-[#B4ADA2]">
                Architectural Scope &amp; Deliverables
              </label>
              <textarea
                id="modal-inquiry-brief"
                rows={3}
                value={form.brief}
                onChange={(e) => setForm((f) => ({ ...f, brief: e.target.value }))}
                placeholder="Describe site context, required 3D stills, or architectural goals..."
                className="mt-1.5 w-full rounded-lg border border-[#F4F0E8]/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#7F7970] focus:border-[#C8A474] focus:bg-[#111115] focus:outline-none"
              />
              {errors.brief && <p className="mt-1 text-xs text-rose-400">{errors.brief}</p>}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-[#F4F0E8]/15 px-4 py-2.5 text-xs font-medium text-[#B4ADA2] hover:border-[#C8A474] hover:text-[#F4F0E8]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#EAE3D5] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] hover:bg-[#FFFFFF]"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
