import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import {
  DESIGNER_ARCHIVE,
  PRACTICE_PILLARS,
  STUDIO_DESIGNER,
  STUDIO_TEAM,
  TESTIMONIALS,
} from '../data/projects';

interface PracticeSectionProps {
  onOpenCommission: () => void;
}

export function PracticeSection({ onOpenCommission }: PracticeSectionProps) {
  return (
    <section
      id="practice"
      aria-label="Studio Leadership & Works Archive"
      className="bg-[#0B0B0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Owner Profile + Practice Methodology */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
              Studio Owner &amp; Practice · {STUDIO_DESIGNER.location}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E8] sm:text-4xl [text-wrap:balance]">
              {STUDIO_DESIGNER.name}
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#EAE3D5] px-4 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap shrink-0"
              >
                Schedule Consultation
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <a
                href={STUDIO_DESIGNER.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F4F0E8]/15 bg-[#15151A] px-3.5 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                WhatsApp · {STUDIO_DESIGNER.whatsappNumber}
              </a>
              <a
                href={STUDIO_DESIGNER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F4F0E8]/15 bg-[#15151A] px-3.5 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C8A474] whitespace-nowrap shrink-0"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D2AF7F]" aria-hidden="true" />
                @{STUDIO_DESIGNER.instagramHandle}
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#F4F0E8]/10 border-t border-[#F4F0E8]/12 lg:col-span-7">
            {PRACTICE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-6 first:pt-4">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-lg font-semibold text-[#F4F0E8]">
                    <span className="mr-2 font-mono text-sm text-[#D2AF7F]">{pillar.index} </span>
                    {pillar.title}
                  </h3>
                  <span className="text-xs text-[#9C958B]">{pillar.deliverable}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B4ADA2]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Leadership & Team Directory */}
        <div className="mt-16 border-t border-[#F4F0E8]/12 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
                Leadership Team · {STUDIO_DESIGNER.company} Mumbai
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F0E8]">
                Architects, project managers &amp; team leaders
              </h3>
            </div>
            <p className="text-xs text-[#9C958B]">
              Exterior &amp; Interior 3D Visualization Division
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_TEAM.map((member) => (
              <div
                key={member.name}
                className="flex flex-col justify-between rounded-xl border border-[#F4F0E8]/10 bg-[#15151A] p-6"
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
              </div>
            ))}
          </div>
        </div>

        {/* Chronological Works & Completed Credits Ledger */}
        <div className="mt-16 border-t border-[#F4F0E8]/12 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-[0.08em] text-[#D2AF7F]">
                Chronological Portfolio Record
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F0E8]">
                Works delivered by the studio
              </h3>
            </div>
            <p className="font-mono text-xs text-[#9C958B] tabular-nums">
              2024 – 2026 · Selected Architectural Credits
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#F4F0E8]/10 bg-[#15151A] px-4 sm:px-6">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#F4F0E8]/12 text-[#8E877D]">
                  <th className="py-3.5 pr-4 font-medium">Year</th>
                  <th className="py-3.5 pr-4 font-medium">Building / Project</th>
                  <th className="py-3.5 pr-4 font-medium">Location</th>
                  <th className="py-3.5 pr-4 font-medium">Scope Delivered</th>
                  <th className="py-3.5 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4F0E8]/10">
                {DESIGNER_ARCHIVE.map((record) => (
                  <tr
                    key={record.project}
                    className="transition-colors duration-150 hover:bg-[#1C1C23]"
                  >
                    <td className="py-4 pr-4 font-mono text-[#9C958B] tabular-nums">
                      {record.year}
                    </td>
                    <td className="py-4 pr-4 font-display text-sm font-medium text-[#F4F0E8] whitespace-nowrap">
                      {record.project}
                    </td>
                    <td className="py-4 pr-4 text-[#B4ADA2] whitespace-nowrap">{record.location}</td>
                    <td className="py-4 pr-4 text-[#B4ADA2]">{record.scope}</td>
                    <td className="py-4 text-right font-medium text-[#D2AF7F] whitespace-nowrap">
                      {record.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Attributable Client Proof placed adjacent to practice record */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#F4F0E8]/12 pt-12 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col justify-between rounded-xl border border-[#F4F0E8]/10 bg-[#15151A] p-7"
            >
              <p className="font-serif text-xl leading-relaxed italic text-[#F4F0E8]">
                “{item.quote}”
              </p>
              <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F0E8]/10 pt-4 text-xs">
                <div>
                  <span className="font-semibold text-[#F4F0E8]">{item.author}</span>
                  <span className="mx-1.5 text-[#8E877D]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#9C958B]">
                    {item.role}, {item.organization}
                  </span>
                </div>
                <span className="font-medium text-[#D2AF7F]">{item.outcome}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
