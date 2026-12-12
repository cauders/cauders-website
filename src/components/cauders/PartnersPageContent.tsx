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
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { typography } from '@/lib/typography';
import ArrowBadge from './ArrowBadge';
import GlassBadge from './GlassBadge';
import SectionHeading from './SectionHeading';
import GradientContainer from './GradientContainer';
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

interface PartnerProfile {
  title: string;
  description: string;
}

const partnerProfiles: PartnerProfile[] = [
  {
    title: 'Software & Technology Companies',
    description:
      'Companies with complementary specializations that want to exchange qualified opportunities, collaborate on larger engagements, or provide implementation support to one another.',
  },
  {
    title: 'Agencies & Consultancies',
    description:
      'Digital, marketing, and strategy firms that want to offer their clients software, AI, or automation delivery, either under their own brand or alongside Cauders.',
  },
  {
    title: 'Independent Advisors & Consultants',
    description:
      'Professionals who advise businesses and want a dependable engineering company to recommend when their clients need technical delivery.',
  },
  {
    title: 'Business-Development Partners',
    description:
      'Individuals and firms with genuine access to decision-makers who can identify and introduce qualified opportunities in specific markets or sectors.',
  },
  {
    title: 'Implementation & Market Partners',
    description:
      "Partners who can support Cauders' presence in a defined region, industry, or customer segment under an agreed commercial structure.",
  },
];

interface PartnershipModel {
  number: string;
  icon: typeof Handshake;
  title: string;
  subhead: string;
  intro: string;
  points: string[];
  accountability: {
    lead: string;
    contracting: string;
    delivery: string;
  };
}

const models: PartnershipModel[] = [
  {
    number: '01',
    icon: Handshake,
    title: 'Referral & Introduction Partnerships',
    subhead: 'Introduce qualified opportunities. Cauders takes it from there.',
    intro:
      'You introduce a business that needs software, AI, or automation. Cauders handles discovery, technical scoping, proposals, contracting, and delivery directly with the client.',
    points: [
      'Opportunities are reviewed by Cauders before acceptance',
      'Compensation applies to accepted opportunities, on terms agreed in writing',
      'No quotas or exclusivity requirements by default',
    ],
    accountability: {
      lead: 'Cauders',
      contracting: 'Cauders and the client',
      delivery: 'Cauders',
    },
  },
  {
    number: '02',
    icon: Users,
    title: 'Co-Delivery & Reciprocal Partnerships',
    subhead: 'Two companies, complementary capabilities, shared opportunities.',
    intro:
      'For technology companies whose services complement ours. We exchange qualified opportunities, combine capabilities on larger engagements, or provide implementation support to one another, while each company retains its own clients and specializations.',
    points: [
      'Two-way referrals and joint proposals where appropriate',
      'Lead party and scope split agreed per engagement',
      'Subcontracting and client-relationship terms set in writing',
    ],
    accountability: {
      lead: 'Agreed per engagement',
      contracting: 'The designated lead party, agreed per engagement',
      delivery: 'Shared, according to the agreed scope split',
    },
  },
  {
    number: '03',
    icon: Briefcase,
    title: 'White-Label Engineering Partnerships',
    subhead: 'You lead the client engagement. Cauders delivers the engineering.',
    intro:
      'You contract with your client and manage the engagement under your own brand, and engage Cauders for agreed engineering work delivered under a white-label and confidentiality arrangement.',
    points: [
      'White-label and confidentiality terms agreed before work begins',
      'Defined technical scope, quality expectations, and handover',
      'Source-code handover and IP rights defined in each agreement, including pre-existing and third-party components',
    ],
    accountability: {
      lead: 'Partner',
      contracting: 'Partner with its client; Cauders with the partner',
      delivery: 'Cauders, accountable to the partner for its contracted engineering scope',
    },
  },
  {
    number: '04',
    icon: Globe,
    title: 'Market & Channel Partnerships',
    subhead: 'Develop opportunities in defined markets and customer segments.',
    intro:
      "For established partners who can support Cauders' market development, introduce its capabilities to defined customer segments, or participate in an authorized channel relationship. Any representation, sales authority, reseller permissions, territory, pricing, and commercial responsibilities are agreed separately in writing.",
    points: [
      'Ongoing market development, not one-off introductions',
      'Authority to represent, quote, negotiate, or resell only when explicitly approved in writing',
      'Territory, pricing, and responsibilities defined per agreement',
    ],
    accountability: {
      lead: 'Defined in the agreement',
      contracting: 'Defined in the agreement',
      delivery: 'Cauders, for its agreed technical scope',
    },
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
    title: 'Partnership Enquiry',
    description:
      'Tell us about your business model, the markets you serve, your client relationships, and the capabilities you would bring to a partnership.',
    meansForYou:
      'We aim to review partnership enquiries and respond within two business days.',
  },
  {
    number: '02',
    icon: 'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_64/v1792728810/Graph-Document-Infected-Report_Streamline_Covid_hf4rd5.png',
    title: 'Qualification Conversation',
    description:
      'We discuss fit, the most suitable partnership model, target opportunities, and how responsibilities would be divided.',
    meansForYou:
      'A clear assessment of whether a partnership makes sense, and in what form.',
  },
  {
    number: '03',
    icon: 'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_64/v1792728803/Desktop-Code_Streamline_Core_sps9gq.png',
    title: 'Written Agreement',
    description:
      'The partnership structure and commercial terms are documented before the relationship or relevant engagement begins, with confidentiality arrangements in place where protected information will be exchanged.',
    meansForYou:
      'Roles, commercial terms, and confidentiality are agreed before any client work begins. Where appropriate, we start with a defined pilot.',
  },
  {
    number: '04',
    icon: 'https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_64/v1792728812/Shield-Check_Streamline_Core_daxhoa.png',
    title: 'Opportunity Review & Engagement',
    description:
      'Potential opportunities are reviewed by Cauders before acceptance. Each accepted engagement receives its own scope, roles, and delivery plan.',
    meansForYou:
      'Every engagement identifies who leads, who contracts, and who is responsible for technical delivery.',
  },
];

const commercialPrinciples = [
  {
    title: 'Opportunity Review & Protection',
    description:
      'Potential opportunities are reviewed before acceptance. Any agreed lead protection, including its scope, duration, and applicable conditions, is confirmed in writing.',
  },
  {
    title: 'Referral Compensation',
    description:
      'Based on accepted opportunities, with eligible revenue and exclusions defined in writing. By default, referral commissions are paid from client payments actually collected by Cauders, subject to the applicable agreement.',
  },
  {
    title: 'White-Label & Channel Arrangements',
    description:
      'Subcontracting fees, invoicing, pricing, and margins are separate commercial mechanisms, agreed individually for each arrangement.',
  },
  {
    title: 'Joint Contributions',
    description:
      'When both parties contribute to winning or delivering an engagement, roles and value are agreed for that engagement.',
  },
  {
    title: 'Geography',
    description:
      'The markets and contracting arrangements we can support are confirmed during qualification.',
  },
];

const whiteLabelSlugs = [
  'smart-building-proptech-platform',
  'on-demand-delivery-marketplace',
  'telecom-core-infrastructure-portal',
  'global-language-exchange-platform',
];

const broaderExperienceSlugs = [
  'api-marketplace-developer-gateway',
  'nordic-ecommerce-storefront',
];

const partnerFaqs = [
  {
    question: 'Who is the client-facing lead and contracting party?',
    answer:
      'It depends on the model, as shown on each partnership card, and is confirmed in writing before work begins.',
  },
  {
    question: 'Can software companies partner with Cauders?',
    answer:
      'Yes. Our Co-Delivery & Reciprocal model is designed for technology companies with complementary specializations.',
  },
  {
    question: 'Can referrals go both ways?',
    answer:
      'Yes. In reciprocal partnerships, both companies can refer qualified opportunities to each other on agreed terms.',
  },
  {
    question: 'Who owns the software and source code?',
    answer:
      'Source-code handover, intellectual property ownership, and permitted use are defined in the applicable agreement, including the treatment of pre-existing and third-party components.',
  },
  {
    question: 'Is confidentiality in place when I submit an enquiry?',
    answer:
      'No. Submitting this form does not create a confidentiality agreement. Confidentiality arrangements are established before protected information is exchanged, through a mutual NDA or the applicable agreement.',
  },
  {
    question: 'Do partnerships require exclusivity?',
    answer:
      'Partnerships are non-exclusive by default. Exclusive arrangements may be negotiated in specific cases under a formal written agreement.',
  },
  {
    question: 'Is there a standard partner agreement?',
    answer:
      'The partnership structure and commercial terms are documented in a written agreement before the relationship or relevant engagement begins. The applicable documentation depends on the partnership model.',
  },
  {
    question: 'Who provides maintenance after delivery?',
    answer:
      'Post-delivery support and maintenance are agreed per engagement and, depending on the model, provided directly by Cauders or through the partner.',
  },
];

function CaseStudyEvidenceCard({ study }: { study: CaseStudy }) {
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
              {study.deliveryContext.badge}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <h4 className="text-base sm:text-lg font-semibold font-headline text-foreground tracking-tight mb-2 group-hover:text-darkTeal transition-colors leading-snug">
            {study.publicLabel}
          </h4>
          <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-normal">
            {study.deliveryContext.description}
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

  const whiteLabelStudies = whiteLabelSlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((study): study is CaseStudy => Boolean(study));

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full flex flex-col pb-24 lg:pb-32 text-foreground">
      {/* BLOCK 1: HERO & OVERVIEW */}
      <section className="relative w-full h-[85vh] sm:h-[90vh] md:h-screen overflow-hidden rounded-b-3xl bg-[#011417]">
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1920"
            alt="Cauders Strategic Partnerships"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#011417]/95 via-[#011417]/75 to-[#011417]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#011417] via-transparent to-[#011417]/50" />
        </div>

        <div className="relative z-10 flex flex-col justify-center h-full max-w-[95rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full md:w-3/5 lg:w-[60%] text-left pt-16 md:pt-0">
            <div className="mb-6 md:mb-10">
              <GlassBadge text="Strategic Partnerships" />
            </div>

            <h1 className="tracking-tight text-white mt-4 font-headline lg:leading-[1.1]">
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] md:leading-[1.1] lg:leading-[1.1]">
                Complementary Capabilities,
              </span>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] md:leading-[1.1] lg:leading-[1.1]">
                Shared Opportunities,
              </span>
              <span className={`block mt-2 md:mt-4 ${typography.headingMain}`}>
                <span className="text-cyan-radial bg-clip-text text-transparent block leading-tight md:leading-tight lg:leading-tight drop-shadow-sm">
                  Clearly Defined Partnerships.
                </span>
              </span>
            </h1>

            <p className={`mt-6 md:mt-8 ${typography.bodyLarge} text-white w-[95%] max-w-[42rem] font-light leading-relaxed`}>
              Cauders works with technology companies, consultancies, independent advisors, and business-development professionals to create opportunities across software engineering, applied AI, workflow automation, and digital products. Every partnership is built around what each side contributes and who is responsible for what.
            </p>

            <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-4">
              <Link
                href="#apply"
                className="px-8 py-3.5 rounded-full bg-zinc-gradient text-white text-sm font-medium hover:opacity-95 transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2"
              >
                <span>Start a Partnership Conversation</span>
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

      <section id="overview" className="py-16 md:py-24 bg-transparent relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-6 relative z-10">
              <ScrollFadeIn>
                <div className="flex flex-col items-start mb-6">
                  <ArrowBadge href="#overview" text="Why Partner With Cauders" variant="black" className="mb-4" />
                  <SectionHeading
                    lines={[
                      'Built Around What Each Side',
                      '<span class="text-cyan-gradient font-medium inline-block">Brings to the Table</span>',
                    ]}
                  />
                </div>
                <div className="space-y-5 mt-6">
                  <p className={`text-foreground/80 font-normal ${typography.bodyBase} leading-relaxed`}>
                    Cauders brings software engineering, applied AI, workflow automation, and digital product delivery. Our partners contribute complementary strengths, which may include established client relationships, market access, industry expertise, specialist capabilities, or additional delivery resources.
                  </p>
                  <p className={`text-foreground/80 font-normal ${typography.bodyBase} leading-relaxed`}>
                    We structure each relationship around the opportunity, the capabilities each side contributes, and the responsibilities agreed for the engagement.
                  </p>

                  <div className="grid grid-cols-2 gap-x-8 gap-y-8 pt-8 mt-8 border-t border-border">
                    <div>
                      <p className="text-2xl md:text-3xl font-bold font-headline text-foreground mb-1.5">Defined Roles</p>
                      <p className="text-sm sm:text-base text-foreground/80 font-medium">Agreed for Every Engagement</p>
                    </div>
                    <div>
                      <p className="text-2xl md:text-3xl font-bold font-headline text-foreground mb-1.5">Confidentiality</p>
                      <p className="text-sm sm:text-base text-foreground/80 font-medium">Arrangements Established Before Protected Information Is Shared</p>
                    </div>
                    <div>
                      <p className="text-2xl md:text-3xl font-bold font-headline text-foreground mb-1.5">Non-Exclusive</p>
                      <p className="text-sm sm:text-base text-foreground/80 font-medium">By Default</p>
                    </div>
                    <div>
                      <p className="text-2xl md:text-3xl font-bold font-headline text-foreground mb-1.5">Full Lifecycle</p>
                      <p className="text-sm sm:text-base text-foreground/80 font-medium">Software, AI &amp; Automation Delivery</p>
                    </div>
                  </div>
                </div>
              </ScrollFadeIn>
            </div>

            <div className="lg:col-span-6 relative">
              <ScrollFadeIn direction="left" delay={200}>
                <div className="relative aspect-square md:aspect-[4/3] w-full rounded-3xl overflow-hidden border border-primary/20 shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=1200"
                    alt="Strategic Partnerships"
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

      {/* BLOCK 2: WHO WE PARTNER WITH */}
      <section id="profiles" className="py-16 md:py-20 bg-zinc-50/70 border-y border-border/40 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <ScrollFadeIn>
              <ArrowBadge href="#profiles" text="Partner Profiles" variant="black" className="mb-4" />
            </ScrollFadeIn>
            <SectionHeading
              align="center"
              lines={['Who We <span class="text-cyan-gradient font-medium inline-block">Partner With</span>']}
              subheading="Different businesses work with Cauders in different ways. These are the partner profiles we most often collaborate with."
              subheadingMaxWidth="max-w-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {partnerProfiles.map((profile, idx) => (
              <ScrollFadeIn key={profile.title} delay={idx * 80} className="h-full">
                <div className="rounded-3xl bg-white border border-border/50 p-6 sm:p-7 h-full shadow-[0_6px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-xs font-mono font-semibold text-darkTeal mb-3">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold font-headline text-foreground tracking-tight mb-2.5">
                      {profile.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-normal">
                      {profile.description}
                    </p>
                  </div>
                </div>
              </ScrollFadeIn>
            ))}
          </div>

          <ScrollFadeIn delay={200}>
            <p className="mt-10 text-center text-sm sm:text-base text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              What matters is the value a partnership can create, whether that&apos;s qualified opportunities, complementary skills, or market access, not the size of a network. Where a relationship involves ongoing collaboration or joint delivery, we may begin with a defined pilot. Referral arrangements can begin with an individually qualified and accepted opportunity.
            </p>
          </ScrollFadeIn>
        </div>
      </section>

      {/* BLOCK 3: PARTNERSHIP MODELS */}
      <section id="models" className="py-12">
        <GradientContainer className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[95rem] mx-auto">
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mb-12 sm:mb-16">
              <ScrollFadeIn>
                <ArrowBadge href="#models" text="Partnership Models" variant="white" className="mb-4" />
              </ScrollFadeIn>
              <SectionHeading
                align="center"
                lines={['Four Ways to Work With Cauders']}
                headingClassName="!text-white"
                subheadingClassName="!text-white/90 max-w-3xl mx-auto"
                subheading="Each model defines the client-facing lead, the contracting party, and technical delivery responsibility. Choose the model that fits, or talk to us if your situation spans more than one."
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
                        <dl className="space-y-2 text-xs sm:text-[0.825rem]">
                          <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                            <dt className="text-white/65 shrink-0">Client-facing lead</dt>
                            <dd className="text-white font-medium sm:text-right">{model.accountability.lead}</dd>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                            <dt className="text-white/65 shrink-0">Contracting party</dt>
                            <dd className="text-white font-medium sm:text-right">{model.accountability.contracting}</dd>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                            <dt className="text-white/65 shrink-0">Technical delivery responsibility</dt>
                            <dd className="text-white font-medium sm:text-right">{model.accountability.delivery}</dd>
                          </div>
                        </dl>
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

            <p className="mt-10 text-center text-xs sm:text-sm text-white/85 max-w-3xl mx-auto leading-relaxed">
              Every engagement identifies the client-facing lead, contracting party, technical delivery responsibilities, and escalation process. In partner-led engagements, the partner manages its client relationship while Cauders remains responsible for its agreed technical scope.
            </p>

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

      {/* BLOCK 4: COMMERCIAL FRAMEWORK & PROCESS */}
      <section id="how-it-works" className="py-20 lg:py-24 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
            <ArrowBadge href="#how-it-works" text="Commercial Framework" variant="black" className="mb-4" />
            <SectionHeading
              align="center"
              lines={['How Partnerships <span class="text-cyan-gradient font-medium inline-block">Are Structured</span>']}
              subheading="Commercial terms are documented in writing before a relationship or engagement begins. These are the principles we follow."
              subheadingMaxWidth="max-w-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
            {processSteps.map((step, idx) => (
              <ScrollFadeIn key={step.number} delay={idx * 100} className="h-full">
                <div className="group relative rounded-3xl bg-white text-zinc-900 border border-zinc-200/80 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.06)] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full">
                  <div className="p-6 sm:p-8 pb-5 sm:pb-6">
                    <div className="flex items-center justify-between mb-4 sm:mb-5">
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

                      <span className="font-headline font-medium text-4xl sm:text-5xl lg:text-6xl text-zinc-300 select-none tracking-tight">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-headline font-semibold text-black !text-black tracking-tight mb-2 sm:mb-2.5">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>

                  <div className="bg-[#F8FAF9] border-t border-zinc-100 px-6 sm:px-8 py-4 sm:py-5">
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

          <div className="max-w-6xl mx-auto mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {commercialPrinciples.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border/60 bg-white p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
                >
                  <h4 className="text-sm sm:text-base font-headline font-semibold text-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-xs sm:text-sm text-foreground/65 max-w-2xl mx-auto">
              This page describes how Cauders approaches partnerships. It is not an offer or a partner agreement. Binding terms exist only in a signed written agreement.
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 5: ENGINEERING EXPERIENCE & PARTNERSHIP DELIVERY */}
      <section id="experience" className="py-16 md:py-20 bg-zinc-50/70 border-y border-border/40 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
            <ScrollFadeIn>
              <ArrowBadge href="#experience" text="Delivery Evidence" variant="black" className="mb-4" />
            </ScrollFadeIn>
            <SectionHeading
              align="center"
              lines={['Engineering Experience &amp; <span class="text-cyan-gradient font-medium inline-block">Partnership Delivery</span>']}
              subheading="Every partnership model relies on Cauders' engineering capability. Below is work delivered through white-labeled engagements, shown separately from our broader engineering experience."
              subheadingMaxWidth="max-w-3xl"
            />
          </div>

          <div className="max-w-7xl mx-auto space-y-14">
            <div>
              <h3 className="text-lg sm:text-xl font-headline font-semibold text-foreground mb-6">
                White-Label Engineering Delivery
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {whiteLabelStudies.map((study) => (
                  <CaseStudyEvidenceCard key={study.id} study={study} />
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

      {/* BLOCK 6: FAQ & PARTNERSHIP ENQUIRY */}
      <section id="faq" className="py-16 md:py-20 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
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
                    'Become a Cauders',
                    '<span class="text-cyan-gradient font-medium inline-block">Partner</span>',
                  ]}
                  subheading="Tell us about your business and what you would bring to a partnership. We aim to review partnership enquiries and respond within two business days."
                />

                <div className="mt-8 grid grid-cols-1 gap-y-7">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-darkTeal shrink-0" />
                      <h3 className="font-headline font-semibold text-base sm:text-lg text-foreground tracking-tight">
                        Access to Senior Engineers
                      </h3>
                    </div>
                    <p className="text-sm text-foreground/75 pl-[22px] leading-relaxed font-normal max-w-md">
                      Our engineering leads participate in scoping and technical discussions where an opportunity requires it.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-darkTeal shrink-0" />
                      <h3 className="font-headline font-semibold text-base sm:text-lg text-foreground tracking-tight">
                        Terms Agreed in Writing
                      </h3>
                    </div>
                    <p className="text-sm text-foreground/75 pl-[22px] leading-relaxed font-normal max-w-md">
                      Roles, compensation or pricing, confidentiality, and IP are documented before client work begins.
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
                      Technical scoping, effort estimates, and solution outlines for qualified opportunities, with timelines agreed per opportunity.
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
                              Work Email *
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
                              placeholder="jane@company.com"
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
                            <select
                              required
                              id="partnerType"
                              name="partnerType"
                              value={formData.partnerType}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-[#003431] text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                            >
                              <option value="" disabled className="bg-[#003431] text-white/60">
                                Select an option
                              </option>
                              <option value="Software / Technology Company" className="bg-[#003431] text-white">
                                Software / Technology Company
                              </option>
                              <option value="Agency or Consultancy" className="bg-[#003431] text-white">
                                Agency or Consultancy
                              </option>
                              <option value="Independent Advisor or Consultant" className="bg-[#003431] text-white">
                                Independent Advisor or Consultant
                              </option>
                              <option value="Business-Development Professional" className="bg-[#003431] text-white">
                                Business-Development Professional
                              </option>
                              <option value="Other" className="bg-[#003431] text-white">
                                Other
                              </option>
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="model" className="text-xs font-medium text-white/90">
                              Partnership Model of Interest *
                            </label>
                            <select
                              required
                              id="model"
                              name="model"
                              value={formData.model}
                              onChange={handleChange}
                              className="w-full px-5 py-3 rounded-full border border-white/20 bg-[#003431] text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                            >
                              <option value="" disabled className="bg-[#003431] text-white/60">
                                Select a model
                              </option>
                              <option value="Referral & Introduction" className="bg-[#003431] text-white">
                                Referral &amp; Introduction
                              </option>
                              <option value="Co-Delivery & Reciprocal" className="bg-[#003431] text-white">
                                Co-Delivery &amp; Reciprocal
                              </option>
                              <option value="White-Label Engineering" className="bg-[#003431] text-white">
                                White-Label Engineering
                              </option>
                              <option value="Market & Channel" className="bg-[#003431] text-white">
                                Market &amp; Channel
                              </option>
                              <option value="Not Sure Yet" className="bg-[#003431] text-white">
                                Not Sure Yet
                              </option>
                            </select>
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
