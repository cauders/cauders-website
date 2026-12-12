import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, ShieldCheck, Clock, CheckCircle2, Lock } from 'lucide-react';
import ArrowBadge from './ArrowBadge';
import StandardizedHeading from './StandardizedHeading';
import ScrollFadeIn from './ScrollFadeIn';
import ZincGradientContainer from './ZincGradientContainer';

interface EngagementModel {
  number: string;
  image: string;
  title: string;
  subhead: string;
  description: string;
  promptQuestion: string;
  items: string[];
  slaHighlights: string[];
  ctaText: string;
  ctaHref: string;
}

const engagementModels: EngagementModel[] = [
  {
    number: '01',
    image:
      'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_256/v1792712759/image-Photoroom1_1_hecjtb.png',
    title: 'Project-Based Delivery',
    subhead: 'Fixed-scope or milestone-driven engineering for defined initiatives.',
    description:
      'Architect, build, and deploy custom software products, modern web platforms, or applied AI pipelines with deterministic milestones, strict acceptance criteria, and full transparency.',
    promptQuestion: 'Core Deliverables & Scope:',
    items: [
      'Custom Product & SaaS Engineering',
      'Platform Modernization & Refactoring',
      'Applied AI & Intelligent Automations',
      'API Gateway & Cloud Integration',
    ],
    slaHighlights: [
      'Source-code handover and IP terms defined in your agreement',
      'Milestone-gated reviews with agreed change control',
      'Post-handover defect period defined in your agreement',
    ],
    ctaText: 'Explore Our Services',
    ctaHref: '/services',
  },
  {
    number: '02',
    image:
      'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_256/v1792712760/image-Photoroom3_1_swfron.png',
    title: 'Dedicated Engineering Teams',
    subhead: 'Dedicated senior engineering pods scaled around your roadmap.',
    description:
      'Embed dedicated full-stack engineers, architects, and QA specialists directly into your delivery cadence. Engineers aligned with your codebase, tools, and technical leadership.',
    promptQuestion: 'Pod Capabilities & Roles:',
    items: [
      'Full-Stack Engineers (React, Next.js, Node, Python)',
      'Cloud & DevOps Specialists (AWS, GCP, Kubernetes)',
      'Embedded QA & Test Automation Leads',
      'Applied AI & Machine Learning Engineers',
    ],
    slaHighlights: [
      'Working-hours overlap and communication cadence agreed per engagement',
      'Collaboration tools and access arrangements established during onboarding',
      'Testing and deployment automation aligned with project requirements',
    ],
    ctaText: 'Explore Dedicated Teams',
    ctaHref: '/services/staff-augmentation/staff-augmentation-offshoring',
  },
  {
    number: '03',
    image:
      'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_256/v1792712759/image-Photoroom4_1_dvnidv.png',
    title: 'Strategic Partnerships',
    subhead: 'Structured partnerships with technology companies, consultancies, and business-development partners.',
    description:
      'Work with Cauders through referrals, co-delivery, white-label engineering, or market and channel partnerships, with roles, commercial terms, and confidentiality agreed in writing.',
    promptQuestion: 'Partnership Models:',
    items: [
      'Referral & Introduction',
      'Co-Delivery & Reciprocal',
      'White-Label Engineering',
      'Market & Channel',
    ],
    slaHighlights: [
      'Confidentiality arrangements before protected information is shared',
      'Senior engineers in qualified pre-sales discussions',
      'Commercial terms agreed in writing for each model',
    ],
    ctaText: 'Explore Partnership Models',
    ctaHref: '/partners',
  },
];

export default function EngagementModelsSection() {
  return (
    <ZincGradientContainer className="py-14 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[95rem] mx-auto">
        <div className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto mb-9 sm:mb-12">
          <ScrollFadeIn>
            <ArrowBadge
              href="/services"
              text="Engagement Models"
              variant="white"
              className="mb-2 md:mb-3"
            />
          </ScrollFadeIn>
          <StandardizedHeading
            lines={['Predictable Delivery, Flexible Engagement']}
            className="text-center font-medium !text-white"
          />
          <p className="mt-3 text-xs sm:text-sm md:text-base text-white/80 max-w-2xl font-light leading-relaxed">
            Choose the operational model aligned with your technical roadmap, team structure, and governance requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {engagementModels.map((model, idx) => (
            <ScrollFadeIn key={model.number} delay={idx * 120} className="h-full">
              <div className="group relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full bg-black/[0.14] border-[0.5px] border-primary/40 hover:border-primary/90 hover:bg-black/[0.20] backdrop-blur-[20px] transition-all duration-300 shadow-none hover:-translate-y-1 overflow-hidden">
                <div>
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="relative w-28 h-28 sm:w-32 sm:h-32 transition-transform duration-500 group-hover:scale-105">
                      <Image
                        src={model.image}
                        alt={model.title}
                        fill
                        sizes="(max-width: 768px) 112px, 128px"
                        className="object-contain"
                      />
                    </div>
                    <span className="font-headline font-medium text-4xl sm:text-5xl lg:text-6xl text-white/35 select-none tracking-tight">
                      {model.number}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-2">
                    {model.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-primary font-medium leading-relaxed mb-3">
                    {model.subhead}
                  </p>

                  <p className="text-xs sm:text-[0.825rem] text-white/85 leading-relaxed font-normal mb-5">
                    {model.description}
                  </p>

                  {/* Scope bullets */}
                  <div className="pt-3.5 border-t border-white/15">
                    <p className="text-xs sm:text-[0.825rem] font-semibold text-white mb-2.5">
                      {model.promptQuestion}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-[0.825rem] text-white/90">
                      {model.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-center gap-2">
                          <ChevronRight className="w-3.5 h-3.5 text-primary shrink-0 stroke-[2.5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Engagement Standards */}
                  <div className="pt-3.5 mt-3.5 border-t border-white/15">
                    <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary mb-2">
                      Engagement Standards:
                    </p>
                    <ul className="space-y-1.5 text-[11px] sm:text-xs text-white/80">
                      {model.slaHighlights.map((sla, slaIdx) => (
                        <li key={slaIdx} className="flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">✓</span>
                          <span>{sla}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/15">
                  <Link
                    href={model.ctaHref}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-primary transition-colors group/cta"
                  >
                    <span>{model.ctaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1 text-primary" />
                  </Link>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>

        {/* Enterprise Operational Standards & Governance Strip */}
        <ScrollFadeIn delay={220}>
          <div className="mt-6 lg:mt-7 rounded-3xl p-6 sm:p-8 bg-black/[0.14] border-[0.5px] border-primary/40 hover:border-primary/90 hover:bg-black/[0.20] backdrop-blur-[20px] transition-all duration-300 shadow-none overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6 pb-5 border-b border-white/15">
              <div>
                <span className="text-xs sm:text-sm font-medium text-primary block mb-1">
                  Operational Standards
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  How We Govern Engagements
                </h3>
              </div>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium text-white/85 bg-white/[0.08] border border-white/15 shrink-0 self-start md:self-center">
                Defined in each engagement agreement
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {/* Standard 1 */}
              <div className="flex flex-col">
                <div className="w-10 h-10 rounded-full bg-primary/15 border-[0.5px] border-primary/40 text-primary flex items-center justify-center shrink-0 mb-3">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="text-base font-semibold text-white tracking-tight mb-1.5">
                  Code &amp; IP Handover
                </h4>
                <p className="text-xs sm:text-[0.825rem] text-white/80 leading-relaxed font-normal">
                  Source-code handover, intellectual property ownership, and permitted use are defined in the applicable agreement, including the treatment of pre-existing and third-party components.
                </p>
              </div>

              {/* Standard 2 */}
              <div className="flex flex-col">
                <div className="w-10 h-10 rounded-full bg-primary/15 border-[0.5px] border-primary/40 text-primary flex items-center justify-center shrink-0 mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <h4 className="text-base font-semibold text-white tracking-tight mb-1.5">
                  Working-Hours Overlap
                </h4>
                <p className="text-xs sm:text-[0.825rem] text-white/80 leading-relaxed font-normal">
                  Working-hours overlap and communication cadence with your team are agreed at the start of each engagement.
                </p>
              </div>

              {/* Standard 3 */}
              <div className="flex flex-col">
                <div className="w-10 h-10 rounded-full bg-primary/15 border-[0.5px] border-primary/40 text-primary flex items-center justify-center shrink-0 mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h4 className="text-base font-semibold text-white tracking-tight mb-1.5">
                  Post-Handover Defect Period
                </h4>
                <p className="text-xs sm:text-[0.825rem] text-white/80 leading-relaxed font-normal">
                  The duration, scope, and conditions for post-handover defect correction are defined in the applicable engagement agreement.
                </p>
              </div>

              {/* Standard 4 */}
              <div className="flex flex-col">
                <div className="w-10 h-10 rounded-full bg-primary/15 border-[0.5px] border-primary/40 text-primary flex items-center justify-center shrink-0 mb-3">
                  <Lock className="w-4 h-4" />
                </div>
                <h4 className="text-base font-semibold text-white tracking-tight mb-1.5">
                  Security &amp; Confidentiality
                </h4>
                <p className="text-xs sm:text-[0.825rem] text-white/80 leading-relaxed font-normal">
                  Security requirements, access controls, and applicable technical safeguards are established according to the engagement&apos;s architecture, scope, and risk profile. Confidentiality arrangements are agreed before protected information is exchanged.
                </p>
              </div>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </ZincGradientContainer>
  );
}
