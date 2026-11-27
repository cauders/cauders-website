'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import ScrollFadeIn from '@/components/cauders/ScrollFadeIn';
import { ArrowRight, Briefcase, Puzzle, TrendingUp, Send, FileText, UserCheck, Handshake, MapPin, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import GlassBadge from '@/components/cauders/GlassBadge';
import GradientContainer from '@/components/cauders/GradientContainer';
import SectionHeading from '@/components/cauders/SectionHeading';
import ArrowBadge from '@/components/cauders/ArrowBadge';
import BlurCircle from '@/components/cauders/BlurCircle';
import SplitButton from '@/components/cauders/SplitButton';
import { jobOpenings } from '@/lib/data';
import InfoCard from '@/components/cauders/InfoCard';
import ImageCard from '@/components/cauders/ImageCard';
import placeholderImages from '@/lib/placeholder-images.json';
import { typography } from '@/lib/typography';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Production Impact',
    subheading: 'Real Systems at Scale',
    description: 'Ship mission-critical platforms, APIs, and AI workflows used by enterprise clients globally.',
    imageUrl: placeholderImages.expertise.imageUrl,
  },
  {
    icon: Briefcase,
    title: 'Continuous Growth',
    subheading: 'Sharpen Your Craft',
    description: 'Advance faster through architecture reviews, mentorship, and sponsored certifications.',
    imageUrl: placeholderImages.innovation.imageUrl,
  },
  {
    icon: Puzzle,
    title: 'Sustainable Pace',
    subheading: 'Balanced Culture',
    description: 'Focus on deep engineering work with flexible hours, clear scope, and respect for your time.',
    imageUrl: placeholderImages.vision.imageUrl,
  },
];

const cultureHighlights = [
  {
    title: 'Direct Ownership',
    description: 'Architect and ship production systems end to end without layers of bureaucracy.',
  },
  {
    title: 'Senior Mentorship',
    description: 'Collaborate daily with staff engineers and technical architects on complex systems.',
  },
  {
    title: 'High-Trust Autonomy',
    description: 'Focused deep-work culture with flexible hours and clear accountability over outcomes.',
  },
  {
    title: 'Global Enterprise Impact',
    description: 'Build mission-critical AI, cloud, and software platforms for enterprise clients worldwide.',
  },
];

const hiringSteps = [
  {
    icon: Send,
    number: '01',
    title: 'Apply',
    description: 'Submit your resume and portfolio or GitHub. An engineering lead reviews every application directly.',
  },
  {
    icon: FileText,
    number: '02',
    title: 'Intro Call',
    description: 'A brief 20-minute conversation to align on your background, role expectations, and team fit.',
  },
  {
    icon: UserCheck,
    number: '03',
    title: 'Technical Review',
    description: 'A practical architecture and code discussion focused on real problems, with no trick whiteboard puzzles.',
  },
  {
    icon: Handshake,
    number: '04',
    title: 'Offer & Onboarding',
    description: 'Clear offer terms followed by structured onboarding so you ship meaningful work in your first week.',
  },
];

export default function CareersPageContent() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleCTASubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/careers/apply?email=${encodeURIComponent(email)}`);
  };

  return (
    <div className="text-foreground">
      {/* SECTION 1: HERO */}
      <section className="relative w-full h-[85vh] sm:h-[90vh] md:h-screen overflow-hidden rounded-b-3xl bg-[#011417]">
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_1920/v1786803238/workspace_byyhyg.png"
            alt="Cauders Careers Workspace"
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
              <GlassBadge text="Careers at Cauders" />
            </div>

            <h1 className="tracking-tight text-white mt-4 font-headline lg:leading-[1.1]">
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] md:leading-[1.1] lg:leading-[1.1]">
                Where Engineering
              </span>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] md:leading-[1.1] lg:leading-[1.1]">
                Meets Ownership,
              </span>
              <span className={`block mt-2 md:mt-4 ${typography.headingMain}`}>
                <span className="text-cyan-radial bg-clip-text text-transparent block leading-tight md:leading-tight lg:leading-tight drop-shadow-sm">
                  And Real Systems Ship.
                </span>
              </span>
            </h1>

            <p className={`mt-6 md:mt-8 ${typography.bodyLarge} text-white w-[95%] max-w-[40rem] font-light leading-relaxed`}>
              We engineer production software, cloud platforms, and applied AI systems for global enterprises. We are looking for thoughtful engineers and designers who care deeply about craft and outcomes.
            </p>

            <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-4">
              <Link
                href="#open-positions"
                className="px-8 py-3.5 rounded-full bg-zinc-gradient text-white text-sm font-medium hover:opacity-95 transition-opacity shadow-md hover:shadow-lg inline-flex items-center gap-2"
              >
                <span>Explore Openings</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#culture"
                className="px-8 py-3.5 rounded-full border border-white/20 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                Our Culture
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div id="careers-content">
        {/* SECTION 2: CULTURE INTRO */}
        <section id="culture" className="py-16 lg:py-24 relative">
          <BlurCircle className="w-96 h-96 top-0 -right-48" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <ScrollFadeIn>
                  <ArrowBadge href="#culture" text="Life at Cauders" variant="black" className="mb-4" />
                  <SectionHeading
                    lines={[
                      'Built for People <span class="text-cyan-gradient font-medium inline-block">Who Build</span>',
                    ]}
                    subheading="Engineers, architects, and designers who take pride in shipping reliable software. At Cauders, small senior-led teams own the architecture, the code quality, and the client outcome, with a direct voice in technical decisions."
                  />
                  <div className="space-y-4 mt-4">
                    <p className="text-sm md:text-base text-foreground/75 leading-relaxed font-normal">
                      Whether you are an experienced engineer tackling distributed systems or an early-career builder sharpening your craft, you will work on production client platforms alongside people who hold the bar high.
                    </p>
                  </div>

                  <div className="mt-7 pt-6 border-t border-border/40 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                    {cultureHighlights.map((item) => (
                      <div key={item.title} className="flex flex-col gap-1">
                        <div className="flex items-center gap-3">
                          <div className="w-2.5 h-2.5 rounded-full bg-darkTeal shrink-0" />
                          <h3 className="font-headline font-semibold text-sm sm:text-base text-foreground tracking-tight">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/75 pl-[22px] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </ScrollFadeIn>
              </div>

              <div className="lg:pl-8 xl:pl-16">
                <ScrollFadeIn delay={200}>
                  <div className="relative w-full aspect-video md:aspect-[4/3] lg:aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl border border-primary/20">
                    <Image
                      src="https://res.cloudinary.com/cauders/image/upload/f_auto,q_auto,w_1000/v1786803238/workspace_byyhyg.png"
                      alt="Life at Cauders"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#011417]/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                </ScrollFadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: WHY CAUDERS */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 md:mb-16">
              <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
                <ArrowBadge href="#open-positions" text="Our Values" variant="black" className="mb-4" />
                <SectionHeading
                  align="center"
                  lines={[
                    'Why Engineers <span class="text-cyan-gradient font-medium inline-block">Choose Cauders</span>',
                  ]}
                  subheading="An engineering culture built around technical ownership, continuous growth, and production impact."
                  subheadingMaxWidth="max-w-2xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {benefits.map((benefit, index) => (
                <ScrollFadeIn key={benefit.title} delay={index * 100} className="h-full">
                  <ImageCard
                    heading={benefit.title}
                    subheading={benefit.subheading}
                    description={benefit.description}
                    imageUrl={benefit.imageUrl}
                    altText={benefit.title}
                    href="#open-positions"
                    className="aspect-square md:aspect-[4/5]"
                    icon={<benefit.icon className="w-5 h-5 text-white" />}
                  />
                </ScrollFadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: HIRING PROCESS */}
        <section className="py-8">
          <GradientContainer className="py-16 md:py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
                <div className="lg:pr-8">
                  <ScrollFadeIn>
                    <div className="flex flex-col items-start gap-4">
                      <ArrowBadge href="#open-positions" text="How It Works" variant="white" />
                      <SectionHeading
                        lines={['Your Path to Cauders']}
                        headingClassName="!text-white"
                        subheadingClassName="!text-white/90"
                        subheading="A structured, transparent process built with respect for your time, with direct feedback at every stage from application to your first sprint."
                      />
                    </div>
                  </ScrollFadeIn>
                </div>

                <div>
                  <ScrollFadeIn delay={200}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      {hiringSteps.map((step, index) => (
                        <div key={index} className="h-full">
                          <InfoCard
                            icon={step.icon}
                            title={step.title}
                            description={step.description}
                            stepNumber={step.number}
                          />
                        </div>
                      ))}
                    </div>
                  </ScrollFadeIn>
                </div>
              </div>
            </div>
          </GradientContainer>
        </section>

        {/* SECTION 5: OPEN POSITIONS */}
        <section id="open-positions" className="py-16 lg:py-24 relative">
          <BlurCircle className="absolute top-0 -left-32 w-96 h-96" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-32 text-left mb-8 lg:mb-0">
                <ArrowBadge href="#open-positions" text="Current Openings" variant="black" className="mb-4" />
                <SectionHeading
                  lines={[
                    "Explore <span class=\"text-cyan-gradient font-medium inline-block\">What's Open</span>",
                  ]}
                  subheading="Explore open roles across engineering, cloud, AI, and design. Don't see an exact fit? Submit a general application with your portfolio; we always make room for strong builders."
                />
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-col gap-4">
                  {jobOpenings.map((job) => (
                    <Link
                      key={job.title}
                      href={`/careers/apply?role=${encodeURIComponent(job.title)}`}
                      className="group bg-card border-0 rounded-2xl p-6 md:p-8 transition-all duration-300 shadow-smooth-lift flex flex-col md:flex-row md:items-center justify-between gap-6 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-heading-section font-headline font-medium text-foreground group-hover:text-darkTeal transition-colors">
                            {job.title}
                          </h3>
                          <Badge variant="outline" className="bg-darkTeal/10 text-darkTeal border-darkTeal/20 dark:bg-primary/15 dark:text-primary dark:border-primary/25 font-medium tracking-wide rounded-full px-3">
                            {job.type}
                          </Badge>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed max-w-2xl">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-foreground/80">
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-foreground/60" aria-hidden="true" /> {job.location}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="w-4 h-4 text-foreground/60" aria-hidden="true" /> {job.department}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <GraduationCap className="w-4 h-4 text-foreground/60" aria-hidden="true" /> {job.level}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-300 bg-darkTeal text-white group-hover:bg-primary">
                          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-45" aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: CTA */}
        <section className="pt-0 pb-16 md:pb-20 lg:pb-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollFadeIn>
              <GradientContainer className="rounded-3xl py-16 md:py-20 px-6 md:px-12 text-center relative overflow-hidden">
                <div className="relative z-10">
                  <SectionHeading
                    align="center"
                    lines={['Ready To Build With Us?']}
                    headingClassName="!text-white text-3xl sm:text-4xl md:text-5xl"
                    subheadingClassName="!text-white/90 max-w-2xl mx-auto"
                    subheading="Enter your email to start an application, whether you're applying for an open role or introducing yourself for upcoming engineering positions."
                  />
                  <form onSubmit={handleCTASubmit} className="mt-8 md:mt-12 max-w-sm md:max-w-md mx-auto">
                    <SplitButton
                      emailValue={email}
                      onEmailChange={(e) => setEmail(e.target.value)}
                    />
                  </form>
                </div>
              </GradientContainer>
            </ScrollFadeIn>
          </div>
        </section>
      </div>
    </div>
  );
}
