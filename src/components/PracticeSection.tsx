import { ArrowUpRight, Instagram, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_DESIGNER, STUDIO_TEAM } from '../data/projects';
import { StackedLines } from './MotionPrimitives';

interface PracticeSectionProps {
  onOpenCommission: () => void;
}

export function PracticeSection({ onOpenCommission }: PracticeSectionProps) {
  return (
    <section
      id="practice"
      aria-label="Studio Leadership & Team"
      className="bg-[#131317] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Owner Profile */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Studio Owner &amp; Practice · {STUDIO_DESIGNER.location}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E8] sm:text-4xl [text-wrap:balance]">
              <StackedLines inView lines={[STUDIO_DESIGNER.name]} />
            </h2>
            <p className="mt-1 text-xs font-medium text-[#9C958B]">
              {STUDIO_DESIGNER.role}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#B4ADA2]">
              {STUDIO_DESIGNER.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenCommission}
                className="group inline-flex items-center gap-2 rounded-full bg-[#EAE3D5] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0"
              >
                Schedule Consultation
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
              <a
                href={STUDIO_DESIGNER.phoneUrl}
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E8]/15 bg-[#0B0B0D] px-4 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                Phone · {STUDIO_DESIGNER.phoneNumber}
              </a>
              <a
                href={STUDIO_DESIGNER.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E8]/15 bg-[#0B0B0D] px-4 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                WhatsApp · {STUDIO_DESIGNER.whatsappNumber}
              </a>
              <a
                href={STUDIO_DESIGNER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F0E8]/15 bg-[#0B0B0D] px-4 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] whitespace-nowrap shrink-0"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                @{STUDIO_DESIGNER.instagramHandle}
              </a>
            </div>
          </div>

          {/* Studio Leadership & Team Members */}
          <div className="border-t border-[#F4F0E8]/12 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:border-[#F4F0E8]/12 lg:pt-0 lg:pl-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
                  Leadership Team · {STUDIO_DESIGNER.company} Mumbai
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F0E8]">
                  <StackedLines
                    inView
                    lines={['Architects, project managers', '& team leaders']}
                  />
                </h3>
              </div>
              <p className="text-xs text-[#9C958B]">
                Exterior &amp; Interior 3D Division
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STUDIO_TEAM.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 25,
                    delay: (index * 90) / 1000,
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-[#F4F0E8]/10 bg-[#1B1B22] p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hover:-translate-y-1.5 md:hover:border-[#C8A474]/40"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#8E877D] tabular-nums">
                      {member.index}
                    </span>
                    <h4 className="mt-2 font-display text-lg font-semibold text-[#F4F0E8]">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#D2AF7F]">{member.role}</p>
                  </div>
                  <p className="mt-4 border-t border-[#F4F0E8]/10 pt-3 text-xs leading-relaxed text-[#B4ADA2]">
                    {member.focus}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
