'use client';

import React, { useState } from 'react';
import ScrollFadeIn from './ScrollFadeIn';
import {
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Handshake,
  Users,
  Globe,
  ChevronRight,
  Plus,
  Cpu,
  Building2,
  UserCheck,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { typography } from '@/lib/typography';
import ArrowBadge from './ArrowBadge';
import GlassBadge from './GlassBadge';
import SectionHeading from './SectionHeading';
import GradientContainer from './GradientContainer';
import InfoCard from './InfoCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { submitPartnerForm } from '@/app/actions';
import { trackConversion } from '@/lib/analytics';
import { getCaseStudyBySlug, type CaseStudy } from '@/lib/case-studies-data';
import { optimizeCloudinaryUrl } from '@/lib/seo';

interface BenefitItem {
  title: string;
  description: string;
}

const partnerBenefits: BenefitItem[] = [
  {
    title: 'Broader Engineering Capabilities',
    description:
      'Extend your offering with custom software, AI-enabled applications, workflow automation and digital product engineering.',
  },
  {
    title: 'Senior Expertise When It Counts',
    description:
      'For qualified opportunities, involve our engineering leads in technical discovery, solution scoping and effort assessment, helping you develop a more informed proposal.',
  },
  {
    title: 'Flexible Ways to Work Together',
    description:
      'Refer an opportunity, deliver jointly, exchange work as reciprocal partners, or engage us for white-label engineering.',
  },
  {
    title: 'Clarity Before Work Begins',
    description:
      'Client responsibilities, delivery scope, confidentiality and commercial terms are agreed upfront, so both sides can focus on the client.',
  },
];

interface PartnerProfile {
  icon: typeof Handshake;
  title: string;
  description: string;
}

const partnerProfiles: PartnerProfile[] = [
  {
    icon: Cpu,
    title: 'Technology Companies',
    description: 'Complementary specializations and shared opportunities.',
  },
  {
    icon: Building2,
    title: 'Agencies & Consultancies',
    description: 'Add engineering and AI delivery to your client offering.',
  },
  {
    icon: UserCheck,
    title: 'Independent Advisors',
    description: 'Recommend a trusted engineering partner when your clients need technical delivery.',
  },
  {
    icon: Handshake,
    title: 'Business-Development Partners',
    description:
      'Introduce qualified opportunities through established relationships with decision-makers.',
  },
  {
    icon: Globe,
    title: 'Market & Channel Partners',
    description: 'Develop a long-term Cauders presence in a defined region or sector.',
  },
];

interface PartnershipModel {
  number: string;
  icon: typeof Handshake;
  title: string;
  subhead: string;
  intro: string;
  points: string[];
  accountability: string;
}

const models: PartnershipModel[] = [
  {
    number: '01',
    icon: Handshake,
    title: 'Referral & Introduction Partnerships',
    subhead: 'Introduce the opportunity. We take it from there.',
    intro:
      'Know a business that needs software, AI or automation? Make the introduction and be recognised for the opportunity you create.',
    points: [
      'Cauders manages discovery, proposals and technical delivery',
      'Referral compensation for accepted opportunities',
      'Non-exclusive referral arrangements by default',
    ],
    accountability: 'Client-facing lead: Cauders · Contracting party: Cauders contracts directly with the client',
  },
  {
    number: '02',
    icon: Users,
    title: 'Co-Delivery & Reciprocal Partnerships',
    subhead: 'Combine strengths and win larger engagements.',
    intro:
      "For technology companies whose services complement ours. We exchange opportunities, propose jointly and support each other's delivery.",
    points: [
      'Each company retains its existing client relationships',
      'Responsibilities for jointly developed opportunities agreed per engagement',
      'Two-way referrals and joint proposals',
    ],
    accountability: 'Client-facing lead and contracting party: agreed per engagement',
  },
  {
    number: '03',
    icon: Briefcase,
    title: 'White-Label Engineering Partnerships',
    subhead: 'Your brand. Your client. Our engineering.',
    intro:
      'Offer custom software, AI and automation under your own brand. You lead the client relationship, and Cauders delivers the agreed engineering work within your delivery process and agreed quality requirements.',
    points: [
      'Delivery aligned with agreed processes and tools',
      'Structured technical handover',
      'Confidentiality and client-facing arrangements agreed before work begins',
    ],
    accountability: 'Client-facing lead: you · Contracting party: you contract with your client, and Cauders contracts with you',
  },
  {
    number: '04',
    icon: Globe,
    title: 'Market & Channel Partnerships',
    subhead: 'Build a lasting presence in your market.',
    intro:
      "For established partners who want to bring Cauders' capabilities to a defined region, industry or customer segment over the long term, under a formal partnership.",
    points: [
      'Ongoing market development',
      'Defined territory and focus',
      'Any representation or resale authority agreed in writing',
    ],
    accountability: 'Client-facing lead and contracting party: defined in the agreement',
  },
];

interface PartnerProcessStep {
  number: string;
  icon: string;
  title: string;
  description: string;
  meansForYou: string;
}

const processSteps: PartnerProcessStep[] = [
  {
    number: '01',
    icon: 'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_64/v1792728804/Target_Streamline_Core_zi3exq.png',
    title: 'Tell Us About Your Business',
    description:
      'Share your business model, markets, client relationships and the capabilities you would bring.',
    meansForYou: 'We aim to review partnership enquiries and respond within two business days.',
  },
  {
    number: '02',
    icon: 'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_64/v1792728810/Graph-Document-Infected-Report_Streamline_Covid_hf4rd5.png',
    title: 'Explore the Fit',
    description: 'We discuss the opportunities you see and the partnership model that suits them.',
    meansForYou: 'A clear view of how we could work together.',
  },
  {
    number: '03',
    icon: 'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_64/v1792728803/Desktop-Code_Streamline_Core_sps9gq.png',
    title: 'Agree the Terms',
    description: 'Roles, commercial terms and confidentiality are documented in writing.',
    meansForYou: 'Both sides know what to expect before client work begins.',
  },
  {
    number: '04',
    icon: 'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_64/v1792728812/Shield-Check_Streamline_Core_daxhoa.png',
    title: 'Start Working Together',
    description: 'Begin through an accepted opportunity or agreed delivery engagement.',
    meansForYou: 'Each engagement has its own scope, roles and delivery plan.',
  },
];

const whiteLabelEntries: { slug: string; summary: string }[] = [
  {
    slug: 'smart-building-proptech-platform',
    summary: 'SaaS platform modernization supporting 36,000+ connected devices.',
  },
  {
    slug: 'on-demand-delivery-marketplace',
    summary: 'Unified ordering, vendor management and live dispatch platform.',
  },
  {
    slug: 'telecom-core-infrastructure-portal',
    summary: 'Post-merger customer platform with secure legacy core integration.',
  },
  {
    slug: 'global-language-exchange-platform',
    summary:
      'Real-time messaging and translation engineering for a mobile platform with 1M+ Google Play downloads.',
  },
];

const broaderExperienceSlugs = [
  'api-marketplace-developer-gateway',
  'nordic-ecommerce-storefront',
];

const partnerFaqs = [
  {
    question: 'Who leads the client relationship and holds the contract?',
    answer:
      'It depends on the model, as shown on each partnership card, and is confirmed in writing before work begins.',
  },
  {
    question: 'Can software companies partner with Cauders?',
    answer:
      'Yes. Our Co-Delivery & Reciprocal model is designed for technology companies with complementary specializations, including two-way referrals.',
  },
  {
    question: 'How does referral compensation work?',
    answer:
      'Compensation applies to accepted opportunities. Opportunity registration, how compensation is calculated and when it is paid are agreed in writing during qualification.',
  },
  {
    question: 'Who owns the software and source code?',
    answer:
      "Intellectual property ownership, permitted use and source-code handover are defined in each engagement's agreement, including the treatment of pre-existing and third-party components.",
  },
  {
    question: 'Is confidentiality in place when I submit an enquiry?',
    answer:
      'Submitting this form does not create a confidentiality agreement. Protected information is covered by an NDA or the partnership agreement before it is shared.',
  },
  {
    question: 'Do partnerships require exclusivity?',
    answer:
      'No. Partnerships are non-exclusive by default. Exclusive arrangements may be negotiated in specific cases under a formal written agreement.',
  },
  {
    question: 'What about maintenance, ongoing support and defect correction?',
    answer:
      'Maintenance, ongoing support and post-handover defect correction are defined for each engagement and, depending on the model, provided directly by Cauders or through the partner.',
  },
];

function CaseStudyEvidenceCard({
  study,
  summary,
  badge,
}: {
  study: CaseStudy;
  summary?: string;
  badge?: string;
}) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group rounded-3xl bg-white text-foreground shadow-[0_10px_35px_rgba(0,0,0,0.05)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.1)] border border-border/50 hover:border-darkTeal/40 overflow-hidden flex flex-col justify-between transition-all duration-300 h-full hover:-translate-y-1"
    >
      <div>
        <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-zinc-100">
          <Image
            src={optimizeCloudinaryUrl(study.heroImage, 800)}
            alt={study.publicLabel}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-center grayscale contrast-[1.05] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute top-3.5 left-3.5 z-10">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 backdrop-blur-md text-foreground shadow-sm">
              {badge ?? study.deliveryContext.badge}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <h4 className="text-base sm:text-lg font-semibold font-headline text-foreground tracking-tight mb-2 group-hover:text-darkTeal transition-colors leading-snug">
            {study.publicLabel}
          </h4>
          <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-normal">
            {summary ?? study.deliveryContext.description}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-border/40 flex items-center justify-end">
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-darkTeal">
          <span>Read Case Study</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

const initialFormState = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  website: '',
  markets: '',
  partnerType: '',
  model: '',
  contribution: '',
  expectations: '',
};

export default function PartnersPageContent() {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const whiteLabelStudies = whiteLabelEntries
    .map((entry) => {
      const study = getCaseStudyBySlug(entry.slug);
      return study ? { study, summary: entry.summary } : null;
    })
    .filter((item): item is { study: CaseStudy; summary: string } => Boolean(item));

  const broaderExperienceStudies = broaderExperienceSlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((study): study is CaseStudy => Boolean(study));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    try {
      const res = await submitPartnerForm(formData);
      if (res.success) {
        trackConversion('partner_enquiry_submitted', {
          model: formData.model,
          partnerType: formData.partnerType,
        });
        setSubmitStatus('success');
        setStatusMessage(res.message);
        setFormData(initialFormState);
      } else {
        setSubmitStatus('error');
        setStatusMessage(res.message || 'There was an issue submitting your enquiry.');
      }
    } catch {
      setSubmitStatus('error');
      setStatusMessage('An unexpected error occurred. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full flex flex-col pb-24 lg:pb-32 text-foreground">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[85vh] sm:h-[90vh] md:h-screen overflow-hidden rounded-b-3xl bg-[#011417]">
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src={optimizeCloudinaryUrl(
              'https://res.cloudinary.com/cauders/image/upload/v1797171994/Partnership_mgqxqc.jpg',
              1920
            )}
            alt="Cauders Strategic Partnerships"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 flex flex-col justify-center h-full max-w-[95rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full md:w-3/5 lg:w-[60%] text-left pt-16 md:pt-0">
            <div className="mb-6 md:mb-10">
              <GlassBadge text="Strategic Partnerships" />
            </div>

            <h1 className="tracking-tight text-white mt-4 font-headline lg:leading-[1.1]">
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] md:leading-[1.1] lg:leading-[1.1]">
                Extend Your Capabilities.
              </span>
              <span className={`block mt-2 md:mt-4 ${typography.headingMain}`}>
                <span className="text-cyan-radial bg-clip-text text-transparent block leading-tight md:leading-tight lg:leading-tight drop-shadow-sm">
                  Deliver More with Cauders.
                </span>
              </span>
            </h1>

            <p className={`mt-6 md:mt-8 ${typography.bodyLarge} text-white w-[95%] max-w-[42rem] font-light leading-relaxed`}>
              Cauders partners with technology companies, consultancies, independent advisors and business-development professionals to bring software engineering, applied AI and automation into client engagements and markets. Through referrals, co-delivery, white-label engineering and market partnerships, we combine complementary strengths and create business together.
            </p>

            <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-4">
              <Link
                href="#apply"
                className="px-8 py-3.5 rounded-full bg-zinc-gradient text-white text-sm font-medium hover:opacity-95 transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2"
              >
                <span>Become a Partner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="#models"
                className="px-8 py-3.5 rounded-full border border-white/20 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                Explore Partnership Models
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY PARTNER WITH CAUDERS */}
      <section id="overview" className="py-16 md:py-24 bg-transparent relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-6 relative z-10">
              <ScrollFadeIn>
                <div className="flex flex-col items-start mb-6">
                  <ArrowBadge href="#overview" text="Why Partner With Cauders" variant="black" className="mb-4" />
                  <SectionHeading
                    lines={[
                      'What a Partnership With',
                      'Cauders <span class="text-cyan-gradient font-medium inline-block">Makes Possible</span>',
                    ]}
                  />
                </div>
                <div className="mt-6">
                  <p className={`text-foreground/80 font-normal ${typography.bodyBase} leading-relaxed`}>
                    Cauders is a software engineering company with a multidisciplinary engineering team. Our partners use that capability to serve their clients and markets more fully.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-8 mt-8 border-t border-border">
                    {partnerBenefits.map((benefit) => (
                      <div key={benefit.title}>
                        <h3 className="text-lg font-semibold font-headline text-foreground mb-1.5">
                          {benefit.title}
                        </h3>
                        <p className="text-sm text-foreground/75 leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollFadeIn>
            </div>

            <div className="lg:col-span-6 relative">
              <ScrollFadeIn direction="left" delay={200}>
                <div className="relative aspect-square md:aspect-[4/3] w-full rounded-3xl overflow-hidden border border-primary/20 shadow-2xl">
                  <Image
                    src={optimizeCloudinaryUrl(
                      'https://res.cloudinary.com/cauders/image/upload/v1797172463/partner-with-cauders_kxvwmv.jpg',
                      1200
                    )}
                    alt="Why Partner With Cauders"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#011417]/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </ScrollFadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHO WE WORK WITH */}
      <section
        id="profiles"
        className="py-16 md:py-20 bg-transparent relative z-10 overflow-hidden"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl mx-auto mb-10 sm:mb-12">
            <ScrollFadeIn>
              <ArrowBadge href="#profiles" text="Partner Profiles" variant="black" className="mb-4" />
            </ScrollFadeIn>
            <SectionHeading
              align="center"
              lines={['Built for <span class="text-cyan-gradient font-medium">Complementary Businesses</span>']}
              headingClassName="lg:whitespace-nowrap"
              subheading="We value established relationships, market understanding, complementary expertise and the ability to identify genuine business opportunities."
              subheadingMaxWidth="max-w-3xl"
            />
          </div>
        </div>

        <div className="relative w-full overflow-hidden motion-reduce:overflow-x-auto py-6">
          <div className="flex w-max animate-marquee-scroll items-stretch">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className={
                  copyIdx === 1
                    ? 'flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 motion-reduce:hidden'
                    : 'flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5'
                }
              >
                {partnerProfiles.map((profile) => (
                  <div
                    key={`${copyIdx}-${profile.title}`}
                    className="w-[240px] sm:w-[265px] lg:w-[285px] shrink-0 flex"
                  >
                    <InfoCard
                      icon={profile.icon}
                      title={profile.title}
                      description={profile.description}
                      lineClamp="none"
                      compact
                      className="p-5 min-h-[168px] w-full"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNERSHIP MODELS */}
      <section id="models" className="py-12">
        <GradientContainer className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[95rem] mx-auto">
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-12 sm:mb-16">
              <ScrollFadeIn>
                <ArrowBadge href="#models" text="Partnership Models" variant="white" className="mb-4" />
              </ScrollFadeIn>
              <SectionHeading
                align="center"
                lines={['Four Ways to Grow Together']}
                headingClassName="!text-white"
                subheadingClassName="!text-white/90 max-w-3xl mx-auto"
                subheading="Choose the model that fits your business, or talk to us if your situation spans more than one."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-stretch">
              {models.map((model, idx) => (
                <ScrollFadeIn key={model.number} delay={idx * 100} className="h-full">
                  <div className="group relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full bg-black/[0.11] border-[0.5px] border-primary/40 hover:border-primary/90 hover:bg-black/[0.16] backdrop-blur-[20px] transform-gpu transition-all duration-300 shadow-none hover:-translate-y-1 overflow-hidden">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-zinc border border-primary/30 flex items-center justify-center shadow-md">
                          <model.icon className="w-7 h-7 text-white" strokeWidth={1.75} aria-hidden="true" />
                        </div>
                        <span className="font-headline font-medium text-4xl sm:text-5xl text-white/35 select-none tracking-tight">
                          {model.number}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-2">
                        {model.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal mb-3">
                        {model.subhead}
                      </p>

                      <p className="text-xs sm:text-[0.825rem] text-white/80 leading-relaxed font-light mb-6">
                        {model.intro}
                      </p>

                      <div className="pt-4 border-t border-white/20">
                        <p className="text-xs sm:text-[0.825rem] font-medium text-white mb-3">
                          How it works:
                        </p>
                        <ul className="space-y-2 text-xs sm:text-[0.825rem] text-white/90">
                          {model.points.map((point, pointIdx) => (
                            <li key={pointIdx} className="flex items-start gap-2">
                              <ChevronRight className="w-3.5 h-3.5 text-primary shrink-0 stroke-[2.5] mt-0.5" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 mt-5 border-t border-white/20">
                        <p className="text-xs sm:text-[0.825rem] text-white/80 leading-relaxed">
                          {model.accountability}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/20">
                      <Link
                        href="#apply"
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white hover:text-primary transition-colors group/cta"
                      >
                        <span>Discuss This Model</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </ScrollFadeIn>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="#apply"
                className="px-10 py-3.5 rounded-full bg-white text-zinc font-semibold text-sm hover:bg-white/90 transition-all shadow-md inline-block"
              >
                Start a Partnership Conversation
              </Link>
            </div>
          </div>
        </GradientContainer>
      </section>

      {/* 5. EXPERIENCE AND CREDIBILITY */}
      <section id="experience" className="py-16 md:py-20 bg-transparent relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-6xl mx-auto mb-12 sm:mb-14">
            <ScrollFadeIn>
              <ArrowBadge href="#experience" text="Delivery Evidence" variant="black" className="mb-4" />
            </ScrollFadeIn>
            <SectionHeading
              align="center"
              lines={['Engineering <span class="text-cyan-gradient font-medium">Partners Can Stand Behind</span>']}
              headingClassName="lg:whitespace-nowrap"
              subheading="Explore selected white-label engineering engagements delivered by members of the Cauders technical team, alongside broader engineering experience from internal capabilities and prior team work."
              subheadingMaxWidth="max-w-3xl"
            />
          </div>

          <div className="max-w-7xl mx-auto space-y-14">
            <div>
              <h3 className="text-lg sm:text-xl font-headline font-semibold text-foreground mb-6">
                White-Label Engagements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {whiteLabelStudies.map(({ study, summary }) => (
                  <CaseStudyEvidenceCard
                    key={study.id}
                    study={study}
                    summary={summary}
                    badge="White-Label Engagement"
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-headline font-semibold text-foreground mb-6">
                Broader Engineering Experience
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch max-w-4xl">
                {broaderExperienceStudies.map((study) => (
                  <CaseStudyEvidenceCard key={study.id} study={study} />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-darkTeal text-white text-sm font-semibold hover:opacity-95 transition-opacity shadow-md"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. HOW TO GET STARTED */}
      <section id="how-it-works" className="py-20 lg:py-24 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-start text-left">
              <ScrollFadeIn>
                <ArrowBadge href="#how-it-works" text="Getting Started" variant="black" className="mb-4" />
                <SectionHeading
                  align="left"
                  lines={[
                    'From First Conversation',
                    '<span class="text-cyan-gradient font-medium inline-block">to First Engagement</span>',
                  ]}
                  subheading="A straightforward path to working together."
                />
                <p className="mt-6 text-xs sm:text-sm text-foreground/70 leading-relaxed max-w-md">
                  Referral compensation, opportunity registration and payment arrangements are agreed for each partnership and documented in writing. White-label, co-delivery and channel engagements follow their own commercial structures.
                </p>
              </ScrollFadeIn>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-6 items-stretch">
                {processSteps.map((step, idx) => (
                  <ScrollFadeIn key={step.number} delay={idx * 100} className="h-full">
                    <div className="group relative rounded-3xl bg-white text-zinc-900 border border-zinc-200/80 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.06)] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full">
                      <div className="p-6 pb-5">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-darkTeal flex items-center justify-center shadow-md flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                            <Image
                              src={step.icon}
                              alt={step.title}
                              width={26}
                              height={26}
                              sizes="28px"
                              className="w-6 h-6 sm:w-7 sm:h-7 object-contain brightness-0 invert"
                            />
                          </div>

                          <span className="font-headline font-medium text-4xl lg:text-5xl text-zinc-300 select-none tracking-tight">
                            {step.number}
                          </span>
                        </div>

                        <h3 className="text-xl font-headline font-semibold text-black !text-black tracking-tight mb-2">
                          {step.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                          {step.description}
                        </p>
                      </div>

                      <div className="bg-[#F8FAF9] border-t border-zinc-100 px-6 py-4">
                        <span className="block text-xs font-headline font-semibold text-darkTeal mb-1 tracking-wide">
                          What this means for you:
                        </span>
                        <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
                          {step.meansForYou}
                        </p>
                      </div>
                    </div>
                  </ScrollFadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ & ENQUIRY */}
      <section id="faq" className="py-16 md:py-20 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <ScrollFadeIn>
                <ArrowBadge href="#faq" text="Partnership FAQ" variant="black" className="mb-4" />
                <SectionHeading
                  lines={['Partnership <span class="text-cyan-gradient font-medium inline-block">Questions</span>']}
                  subheading="Answers to common questions about client ownership, commercial terms, confidentiality, and how Cauders works with partners."
                  align="left"
                />
              </ScrollFadeIn>
            </div>

            <div className="lg:col-span-7">
              <ScrollFadeIn delay={150}>
                <Accordion type="single" collapsible className="w-full space-y-3.5">
                  {partnerFaqs.map((faq, index) => (
                    <AccordionItem
                      key={faq.question}
                      value={`partner-faq-${index}`}
                      className="group bg-white rounded-2xl px-5 sm:px-7 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-300 border border-border/40 overflow-hidden"
                    >
                      <AccordionTrigger
                        className="text-left text-sm sm:text-base font-headline font-medium text-foreground py-4 hover:no-underline gap-4"
                        icon={<Plus className="h-5 w-5 text-foreground/70 flex-shrink-0 transition-transform duration-300 group-hover:text-foreground" />}
                      >
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-normal pb-5 pt-1">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollFadeIn>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="py-16 md:py-20 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left side description */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <ScrollFadeIn>
                <ArrowBadge href="#apply" text="Start the Conversation" variant="black" className="mb-4" />
                <SectionHeading
                  lines={[
                    'Explore a Partnership',
                    '<span class="text-cyan-gradient font-medium inline-block">with Cauders</span>',
                  ]}
                  subheading="Tell us about your business and the opportunities you see. We aim to review partnership enquiries and respond within two business days."
                />

                <div className="mt-8 grid grid-cols-1 gap-y-7">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-darkTeal shrink-0" />
                      <h3 className="font-headline font-semibold text-base sm:text-lg text-foreground tracking-tight">
                        Direct Access to Senior Engineers
                      </h3>
                    </div>
                    <p className="text-sm text-foreground/75 pl-[22px] leading-relaxed font-normal max-w-md">
                      For approved opportunities, our engineering leads join technical discussions, solution scoping and effort assessment.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-darkTeal shrink-0" />
                      <h3 className="font-headline font-semibold text-base sm:text-lg text-foreground tracking-tight">
                        Pre-Sales Technical Support
                      </h3>
                    </div>
                    <p className="text-sm text-foreground/75 pl-[22px] leading-relaxed font-normal max-w-md">
                      Technical discovery, effort assessment and solution outlines for approved opportunities.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-darkTeal shrink-0" />
                      <h3 className="font-headline font-semibold text-base sm:text-lg text-foreground tracking-tight">
                        Clear Terms From the Start
                      </h3>
                    </div>
                    <p className="text-sm text-foreground/75 pl-[22px] leading-relaxed font-normal max-w-md">
                      Roles, commercial terms, confidentiality and IP are agreed before client work begins.
                    </p>
                  </div>
                </div>
              </ScrollFadeIn>
            </div>

            {/* Right side form */}
            <div className="lg:col-span-7">
              <ScrollFadeIn delay={200}>
                <div className="bg-gradient-container rounded-[28px] p-8 md:p-10 shadow-none relative overflow-hidden text-white">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-headline font-semibold text-white mb-2">
                      Partnership Enquiry
                    </h3>
                    <p className="text-sm text-white/80 mb-8 font-light">
                      Tell us about your business, the markets you serve, and how you see us working together. This form is for new partnership enquiries, not opportunity registration.
                    </p>

                    {submitStatus === 'success' ? (
                      <div className="p-8 text-center bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                        <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" aria-hidden="true" />
                        <p className="text-xl font-headline font-semibold text-white mb-2">Enquiry Received</p>
                        <p className="text-sm text-white/90 leading-relaxed max-w-md mx-auto">
                          {statusMessage}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitStatus('idle')}
                          className="mt-6 px-8 py-2.5 rounded-full bg-white text-zinc text-xs font-semibold hover:bg-white/90 transition-all"
                        >
                          Submit Another Enquiry
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {submitStatus === 'error' && (
                          <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/40 text-white text-sm" role="alert">
                            {statusMessage}
                          </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="firstName" className="text-xs font-medium text-white/90">
                              First Name *
                            </label>
                            <input
                              required
                              type="text"
                              id="firstName"
                              name="firstName"
                              autoComplete="given-name"
                              value={formData.firstName}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                              placeholder="Jane"
                            />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="lastName" className="text-xs font-medium text-white/90">
                              Last Name *
                            </label>
                            <input
                              required
                              type="text"
                              id="lastName"
                              name="lastName"
                              autoComplete="family-name"
                              value={formData.lastName}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                              placeholder="Doe"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="email" className="text-xs font-medium text-white/90">
                              Email Address *
                            </label>
                            <input
                              required
                              type="email"
                              id="email"
                              name="email"
                              autoComplete="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                              placeholder="jane@example.com"
                            />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="website" className="text-xs font-medium text-white/90">
                              Website or LinkedIn Profile
                            </label>
                            <input
                              type="text"
                              inputMode="url"
                              id="website"
                              name="website"
                              value={formData.website}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                              placeholder="https://example.com or linkedin.com/in/..."
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="company" className="text-xs font-medium text-white/90">
                              Company or Business Name *
                            </label>
                            <input
                              required
                              type="text"
                              id="company"
                              name="company"
                              autoComplete="organization"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                              placeholder="Your company, or your name if independent"
                            />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="markets" className="text-xs font-medium text-white/90">
                              Markets or Regions You Serve *
                            </label>
                            <input
                              required
                              type="text"
                              id="markets"
                              name="markets"
                              value={formData.markets}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                              placeholder="e.g. the countries or sectors you work in"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="partnerType" className="text-xs font-medium text-white/90">
                              Which Best Describes You? *
                            </label>
                            <Select
                              required
                              name="partnerType"
                              value={formData.partnerType}
                              onValueChange={(value) => setFormData((prev) => ({ ...prev, partnerType: value }))}
                            >
                              <SelectTrigger
                                id="partnerType"
                                className="w-full h-auto px-5 py-3 rounded-full border border-white/20 bg-black/20 hover:bg-black/30 hover:border-white/35 text-white data-[placeholder]:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 transition-all text-sm [&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-white/75 [&>svg]:opacity-100 [&>svg]:shrink-0 [&>svg]:ml-2"
                              >
                                <SelectValue placeholder="Select an option" />
                              </SelectTrigger>
                              <SelectContent className="rounded-2xl border border-white/20 bg-[#012927]/95 backdrop-blur-xl text-white shadow-2xl p-1.5">
                                <SelectItem
                                  value="Software / Technology Company"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Software / Technology Company
                                </SelectItem>
                                <SelectItem
                                  value="Agency or Consultancy"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Agency or Consultancy
                                </SelectItem>
                                <SelectItem
                                  value="Independent Advisor or Consultant"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Independent Advisor or Consultant
                                </SelectItem>
                                <SelectItem
                                  value="Business-Development Professional"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Business-Development Professional
                                </SelectItem>
                                <SelectItem
                                  value="Other"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Other
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="model" className="text-xs font-medium text-white/90">
                              Partnership Model of Interest *
                            </label>
                            <Select
                              required
                              name="model"
                              value={formData.model}
                              onValueChange={(value) => setFormData((prev) => ({ ...prev, model: value }))}
                            >
                              <SelectTrigger
                                id="model"
                                className="w-full h-auto px-5 py-3 rounded-full border border-white/20 bg-black/20 hover:bg-black/30 hover:border-white/35 text-white data-[placeholder]:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 transition-all text-sm [&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-white/75 [&>svg]:opacity-100 [&>svg]:shrink-0 [&>svg]:ml-2"
                              >
                                <SelectValue placeholder="Select a model" />
                              </SelectTrigger>
                              <SelectContent className="rounded-2xl border border-white/20 bg-[#012927]/95 backdrop-blur-xl text-white shadow-2xl p-1.5">
                                <SelectItem
                                  value="Referral & Introduction"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Referral &amp; Introduction
                                </SelectItem>
                                <SelectItem
                                  value="Co-Delivery & Reciprocal"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Co-Delivery &amp; Reciprocal
                                </SelectItem>
                                <SelectItem
                                  value="White-Label Engineering"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  White-Label Engineering
                                </SelectItem>
                                <SelectItem
                                  value="Market & Channel"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Market &amp; Channel
                                </SelectItem>
                                <SelectItem
                                  value="Not sure yet"
                                  className="rounded-xl py-2.5 pl-9 pr-4 text-sm text-white/90 cursor-pointer focus:bg-primary/20 focus:text-white data-[state=checked]:text-primary transition-colors"
                                >
                                  Not sure yet
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="contribution" className="text-xs font-medium text-white/90">
                            What Would You Bring to the Partnership? *
                          </label>
                          <textarea
                            required
                            id="contribution"
                            name="contribution"
                            value={formData.contribution}
                            onChange={handleChange}
                            rows={4}
                            className="w-full px-5 py-4 rounded-2xl border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm resize-none"
                            placeholder="e.g. client relationships in a specific sector, complementary technical services, market access, delivery capacity"
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="expectations" className="text-xs font-medium text-white/90">
                            What Are You Looking For From Cauders?
                          </label>
                          <textarea
                            id="expectations"
                            name="expectations"
                            value={formData.expectations}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-5 py-4 rounded-2xl border border-white/20 bg-black/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm resize-none"
                            placeholder="e.g. engineering delivery, two-way referrals, joint proposals"
                          />
                        </div>

                        <p className="text-[11px] text-white/75 text-center mt-2 mb-4 leading-relaxed">
                          Please don&apos;t include confidential client information. Submitting this form does not create a confidentiality agreement. We process your business contact information in accordance with our{' '}
                          <Link href="/privacy-policy" className="underline hover:text-white transition-colors">
                            Privacy Policy
                          </Link>{' '}
                          and{' '}
                          <Link href="/terms-of-service" className="underline hover:text-white transition-colors">
                            Terms
                          </Link>
                          .
                        </p>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full flex items-center justify-center gap-2 h-14 rounded-full bg-white text-zinc font-semibold text-sm hover:bg-white/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md"
                        >
                          {isSubmitting ? (
                            'Submitting Enquiry...'
                          ) : (
                            <>
                              Submit Partnership Enquiry
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </ScrollFadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
