'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { Button } from '@/components/ui';
import { AnimatedCounter } from './_components/AnimatedCounter';
import { AnimatedSection } from './_components/AnimatedSection';
import { FeatureAccordion } from './_components/FeatureAccordion';
import { ProductDemo } from './_components/ProductDemo';
import { ProductScanningGallery } from './_components/ProductScanningGallery';
import RedirectResetPassword from './_components/redirect-reset-password';
import { SmoothScroll } from './_components/SmoothScroll';
import { StaggerChildren } from './_components/StaggerChildren';
import { VideoCarousel } from './_components/VideoCarousel';
import { Header } from './components/header';

export default function HomePageContent() {
  const howItWorksRef = useRef<HTMLElement>(null);
  const pricingRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen bg-background">
      <SmoothScroll />
      <RedirectResetPassword />
      <Header />
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center overflow-hidden py-20 sm:py-32">
        {/* Video Background Carousel */}
        <VideoCarousel
          videos={[
            '/videos/landing1.mp4',
            '/videos/landing2.mp4',
            '/videos/landing3.mp4',
          ]}
          autoplayDelay={5000}
        />

        {/* Additional gradient overlay for better text readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-br from-white/60 via-gray-50/50 to-white/60" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center gap-12 lg:flex-row">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="z-10 flex-1 text-center lg:text-left"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-6 text-4xl leading-tight font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
              >
                Turn Any Product Into an ISO-Compliant Sustainability Report — In Minutes.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mx-auto mb-8 max-w-2xl text-lg text-gray-700 sm:text-xl lg:mx-0"
              >
                ProductLens.ai uses AI-powered computer vision to transform product images into lifecycle carbon assessment, environmental impact analysis, supply-chain mapping, with quantifiable decarbonisation strategies aligned based on ISO standards and IPCC frameworks (patent pending).
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
              >
                <Button
                  size="lg"
                  className="rounded-full border-0 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 px-8 text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/40 active:scale-95"
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (pricingRef.current) {
                      pricingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      setTimeout(() => {
                        window.scrollBy(0, -80);
                      }, 100);
                    }
                  }}
                >
                  Analyse Your Product →
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full border-2 border-gray-300 bg-transparent px-8 text-gray-700 transition-all duration-300 hover:scale-105 hover:border-purple-500 hover:bg-purple-50 hover:text-purple-600 active:scale-95"
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (howItWorksRef.current) {
                      howItWorksRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      setTimeout(() => {
                        window.scrollBy(0, -80);
                      }, 100);
                    }
                  }}
                >
                  See How It Works
                </Button>
              </motion.div>

              {/* Trust Badge Logos */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-8 lg:justify-start"
              >
                {[
                  {
                    src: '/images/logos/iso-14044.png',
                    alt: 'ISO 14044 compliant',
                    width: 180,
                    height: 60,
                  },
                  {
                    src: '/images/logos/ipcc-ar6.png',
                    alt: 'IPCC AR6 aligned',
                    width: 180,
                    height: 60,
                  },
                  {
                    src: '/images/logos/patent-pending.png',
                    alt: 'Patent-Pending',
                    width: 180,
                    height: 60,
                  },
                ].map((logo, index) => (
                  <motion.div
                    key={logo.alt}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 + index * 0.1, type: 'spring' }}
                    className="relative h-16 w-auto sm:h-20"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={logo.width}
                      height={logo.height}
                      className="h-full w-auto object-contain brightness-0 invert"
                      priority={index === 0}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <AnimatedSection>
        <section id="features" className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Everything You Need to Measure, Report, and Reduce
              </h2>
            </motion.div>

            <FeatureAccordion
              features={[
                {
                  icon: '🤖',
                  title: 'AI Product Analysis',
                  subtitle: 'AI-Powered Computer Vision — Patent Pending',
                  description:
                    'ProductLens automatically identifies product components, raw materials, and their weight distributions from a single image. No BOM spreadsheets. No manual data entry.',
                  items: [
                    'Component breakdown with weight percentages',
                    'Material identification (metals, plastics, composites, coatings)',
                    'Carbon emission factors sourced from Ecoinvent v3.9',
                    'Risk assessment and supply-chain mapping triggers',
                  ],
                },
                {
                  icon: '🌍',
                  title: 'Lifecycle Assessment (LCA)',
                  subtitle: 'Cradle-to-Grave — ISO 14044 Compliant',
                  description:
                    'Get a full lifecycle CO₂e analysis from raw material extraction through to end-of-life disposal — covering every stage that matters.',
                  items: [
                    'Total lifecycle emissions (kg CO₂e per functional unit)',
                    'Annual emissions rate (kg CO₂e / year)',
                    'Lifecycle stage breakdown: Raw Material Extraction · Manufacturing · Distribution · Use Phase · End-of-Life',
                    'Hotspot identification to pinpoint where emissions are concentrated',
                    'Aligned with ISO 14040 / 14044 and the IPCC AR6 Synthesis Report',
                  ],
                },
                {
                  icon: '📊',
                  title: 'Environmental Indicators',
                  subtitle: 'IPCC AR6-Aligned Environmental Reporting',
                  description: 'Beyond carbon, ProductLens surfaces the full picture of a product\'s environmental footprint.',
                  items: [
                    'Global Warming Potential (GWP100): Total CO₂e across all lifecycle stages',
                    'Water Consumption Impact: Litres consumed per product unit',
                    'Land Use Impact: m² per product unit for raw material sourcing',
                    'Biodiversity Impact: Risk score based on habitat disruption potential',
                  ],
                },
                {
                  icon: '🗺️',
                  title: 'Supply-Chain Traceability',
                  subtitle: 'Global Supply-Chain Mapping & Transparency',
                  description:
                    'Understand where your materials come from and how far they travel. ProductLens visualises your full supply chain on an interactive world map — highlighting manufacturing hubs, raw material origins, and transportation routes.',
                  items: [
                    'Geographic origin mapping for all identified materials',
                    'Route waypoints and transport emission modelling',
                    'Raw material risk classification (low / medium / high)',
                    'Designed for CBAM, and modern slavery reporting requirements',
                    'Embedded logistics emissions',
                    'Geographic dependencies',
                    'Carbon hotspots across production networks',
                  ],
                },
                {
                  icon: '🎯',
                  title: 'Decarbonisation Strategy',
                  subtitle: 'Carbon Reduction Roadmap',
                  description:
                    'ProductLens doesn\'t just measure your footprint — it tells you exactly how to reduce it, ranked by impact and feasibility.',
                  items: [
                    'Total CO₂e savings potential per functional unit',
                    'Prioritised implementation roadmap with 3–5 year timelines',
                    'Recommendations include: Recycled Steel Substitution · Low-Carbon Manufacturing Shift · Closed-Loop Packaging · Process Heat Recovery',
                    'Each recommendation rated by CO₂e reduction, implementation barrier, and alignment with regional renewable targets',
                    'Carbon reduction potential',
                    'Implementation feasibility',
                    'Cost-impact balance',
                  ],
                },
                {
                  icon: '📈',
                  title: 'Product Analysis History',
                  subtitle: 'Track Performance & Progress Over Time',
                  description:
                    'Store every analysis and track how your products improve across design iterations, supplier switches, or material changes.',
                  items: [
                    'Full analysis timeline',
                    'Before/after comparison tools',
                    'Progress tracking against sustainability targets',
                    'Export reports for audits, tenders, or ESG disclosures',
                    'Compare product versions',
                    'Monitor improvement trends',
                    'Evaluate redesign impact',
                    'Export structured reports',
                  ],
                },
                {
                  icon: '📚',
                  title: 'References & Regulatory Library',
                  subtitle: 'Built on Trusted Standards',
                  description:
                    'More than 50 databases linked with ProductLens.ai firmly grounded in globally recognised databases and regulatory frameworks.',
                  items: [],
                },
              ]}
            />
          </div>
        </section>
      </AnimatedSection>

      {/* How It Works Section */}
      <AnimatedSection>
        <section ref={howItWorksRef} id="how-it-works" className="bg-secondary/10 pt-20 pb-16 sm:pt-24 sm:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Three Steps to a Complete Sustainability Report
              </h2>
            </motion.div>

            {/* Roadmap Timeline with 3D Cards */}
            <div className="relative">
              {/* Animated Connecting Timeline Line - Hidden on mobile, visible on desktop */}
              <div className="absolute top-24 left-1/2 hidden h-1 w-2/3 -translate-x-1/2 overflow-hidden rounded-full bg-gray-200/30 md:block lg:top-32">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600"
                  initial={{ width: '0%' }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, delay: 0.5, ease: 'easeInOut' }}
                />
                {/* Animated glow effect on timeline */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 opacity-50 blur-sm"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
                {[
                  {
                    number: '1',
                    title: 'Upload',
                    icon: '📤',
                    description: 'Simply drag and drop a product image (JPG, JPEG, or PNG). No technical data sheets required. Our computer vision engine does the rest.',
                    gradient: 'from-purple-600 to-purple-500',
                  },
                  {
                    number: '2',
                    title: 'Analyse',
                    icon: '🔍',
                    description: 'ProductLens identifies materials, components, and weight distribution using patent-pending AI vision analysis. It cross-references trusted open-source environmental databases globally to generate accurate carbon emission factors.',
                    gradient: 'from-purple-500 to-pink-500',
                  },
                  {
                    number: '3',
                    title: 'Report',
                    icon: '📊',
                    description: 'Receive a comprehensive, ISO & IPCC-compliant report covering lifecycle emissions, environmental impact analyses, supply-chain traceability, decarbonisation priorities, and regulatory indicators — ready to share with stakeholders, regulators, or procurement teams.',
                    gradient: 'from-pink-500 to-pink-400',
                  },
                ].map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.2,
                      type: 'spring',
                      stiffness: 100,
                    }}
                    className="relative"
                  >
                    {/* Step Number Badge with Timeline Connection */}
                    <div className="relative mb-8 flex items-center justify-center md:mb-12">
                      {/* Timeline Dot Connection - Hidden on mobile */}
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                        className="absolute top-1/2 left-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 shadow-lg shadow-purple-600/50 md:block"
                      />

                      {/* Glowing Particle Rings */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      >
                        <div className="absolute h-24 w-24 rounded-full border border-purple-600/20" />
                        <div className="absolute h-28 w-28 rounded-full border border-pink-500/20" />
                      </motion.div>

                      {/* Main Badge with Enhanced Glow */}
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-3xl font-bold text-white shadow-xl shadow-purple-600/30"
                        whileHover={{ scale: 1.15, rotate: [0, -10, 10, -10, 0] }}
                        transition={{
                          duration: 0.6,
                          type: 'tween',
                          ease: 'easeInOut',
                          delay: index * 0.1,
                        }}
                      >
                        {/* Pulsing Glow Effect */}
                        <motion.div
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 opacity-75 blur-xl"
                          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                        />
                        <motion.span
                          className="relative z-10"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                        >
                          {step.number}
                        </motion.span>
                      </motion.div>
                    </div>

                    {/* 3D Rotating Card */}
                    <motion.div
                      className="group relative h-full"
                      style={{ perspective: '1000px' }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Card Shadow Glow */}
                      <motion.div
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 3, repeat: Infinity, delay: index * 0.4 }}
                      />

                      <motion.div
                        className="relative h-full overflow-hidden rounded-2xl bg-white p-8 shadow-lg transition-all duration-500 hover:shadow-2xl"
                        style={{
                          transformStyle: 'preserve-3d',
                        }}
                        whileHover={{
                          rotateY: 8,
                          rotateX: -8,
                          z: 50,
                        }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                      >
                        {/* Animated Gradient Border Effect */}
                        <motion.div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-20`}
                          animate={{
                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                          }}
                          transition={{ duration: 5, repeat: Infinity }}
                        />

                        {/* Floating Background Particles */}
                        <div className="absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                          {Array.from({ length: 6 }).map((_, i) => {
                            // Use deterministic values based on index to avoid hydration mismatches
                            const seed = (Number.parseInt(step.number, 10) * 10) + i;
                            const initialX = ((seed * 17) % 70) + 15; // 15-85%
                            const initialY = ((seed * 23) % 70) + 15; // 15-85%
                            const animateX = ((seed * 31) % 70) + 15; // 15-85%
                            const animateY = ((seed * 37) % 70) + 15; // 15-85%
                            const duration = 3 + ((seed * 7) % 20) / 10; // 3-5 seconds
                            return (
                              <motion.div
                                key={`particle-${step.number}-${i}`}
                                className={`absolute h-2 w-2 rounded-full bg-gradient-to-br ${step.gradient} opacity-30`}
                                initial={{
                                  x: `${initialX}%`,
                                  y: `${initialY}%`,
                                }}
                                animate={{
                                  y: [null, `${animateY}%`],
                                  x: [null, `${animateX}%`],
                                  scale: [1, 1.5, 1],
                                  opacity: [0.3, 0.6, 0.3],
                                }}
                                transition={{
                                  duration,
                                  repeat: Infinity,
                                  delay: i * 0.3,
                                }}
                              />
                            );
                          })}
                        </div>

                        {/* Icon with Enhanced Animation */}
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.15 + 0.3, type: 'spring' }}
                          className="mb-6 flex justify-center"
                        >
                          <motion.div
                            className={`relative flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${step.gradient} text-3xl shadow-md`}
                            whileHover={{ scale: 1.2, rotate: [0, -10, 10, -10, 0] }}
                            transition={{ duration: 0.5, type: 'tween', ease: 'easeInOut' }}
                          >
                            {/* Icon Glow */}
                            <motion.div
                              className={`absolute inset-0 rounded-xl bg-gradient-to-br ${step.gradient} opacity-50 blur-md`}
                              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                              transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                            />
                            <span className="relative z-10">{step.icon}</span>
                          </motion.div>
                        </motion.div>

                        {/* Content */}
                        <h3 className="mb-4 text-center text-2xl font-bold text-foreground">
                          <span>
                            Step
                            {' '}
                            {step.number}
                            {' '}
                            —
                            {' '}
                            {step.title}
                          </span>
                        </h3>
                        <p className="text-center leading-relaxed text-muted-foreground">{step.description}</p>

                        {/* Enhanced Shine Effect on Hover */}
                        <motion.div
                          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          initial={{ x: '-100%', rotate: -45 }}
                          whileHover={{ x: '200%', rotate: -45 }}
                          transition={{ duration: 0.8, ease: 'easeInOut' }}
                        />

                        {/* Progress Indicator Bar */}
                        <motion.div
                          className="absolute bottom-0 left-0 h-1 rounded-b-2xl bg-gradient-to-r from-purple-600 to-pink-500"
                          initial={{ width: '0%' }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: index * 0.3 + 0.5, ease: 'easeInOut' }}
                        />
                      </motion.div>
                    </motion.div>

                    {/* Enhanced Arrow Connector - Hidden on mobile, visible on desktop */}
                    {index < 2 && (
                      <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                        className="absolute top-32 right-0 hidden items-center justify-center md:flex lg:top-40"
                        style={{ transform: 'translateX(50%)' }}
                      >
                        {/* Glowing Arrow Container */}
                        <motion.div
                          className="relative"
                          animate={{ x: [0, 8, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.3 }}
                        >
                          {/* Arrow Glow */}
                          <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 opacity-50 blur-md"
                            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                          <motion.svg
                            width="50"
                            height="50"
                            viewBox="0 0 40 40"
                            fill="none"
                            className="relative z-10 text-pink-500 drop-shadow-lg"
                          >
                            {/* Arrow Path with Gradient */}
                            <defs>
                              <linearGradient id={`arrowGradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#9333EA" />
                                <stop offset="100%" stopColor="#EC4899" />
                              </linearGradient>
                            </defs>
                            <motion.path
                              d="M15 10L25 20L15 30"
                              stroke={`url(#arrowGradient-${index})`}
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={{ pathLength: 0 }}
                              whileInView={{ pathLength: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: index * 0.3 + 0.5 }}
                            />
                            {/* Animated Dot */}
                            <motion.circle
                              cx="25"
                              cy="20"
                              r="3"
                              fill="#EC4899"
                              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                              transition={{ duration: 1, repeat: Infinity, delay: index * 0.3 }}
                            />
                          </motion.svg>
                        </motion.div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Problem Section */}
      <AnimatedSection>
        <section className="relative mt-36 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-12 pb-12 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-32">
          {/* Background Decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-24 -left-24 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-blue-500/10 to-transparent blur-3xl sm:-top-48 sm:-left-48 sm:h-[500px] sm:w-[500px]"
            />
            <motion.div
              animate={{
                x: [0, -50, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -right-24 -bottom-24 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-pink-500/10 to-transparent blur-3xl sm:-right-48 sm:-bottom-48 sm:h-[500px] sm:w-[500px]"
            />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 text-center lg:order-1 lg:text-left"
              >
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-4 text-2xl font-bold tracking-tight text-gray-900 sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl"
                >
                  LCA Compliance Used to Take Months. Now It Takes Minutes.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mb-6 text-base leading-relaxed text-gray-700 sm:mb-8 sm:text-lg"
                >
                  Traditional lifecycle assessments are expensive, slow, and require specialised consultants. Regulatory pressure is increasing — the EU, UK, and major procurement bodies now demand documented environmental disclosures. ProductLens removes the bottleneck.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6, type: 'spring' }}
                  className="mb-6 text-lg leading-relaxed font-semibold text-gray-900 sm:mb-8 sm:text-xl md:text-2xl"
                >
                  Upload a photo. Get a full, audit-ready analysis.
                </motion.p>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4 lg:justify-start"
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      type="button"
                      className="w-full rounded-full border-0 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 px-6 text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/40 sm:w-auto sm:px-8"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (pricingRef.current) {
                          pricingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          setTimeout(() => {
                            window.scrollBy(0, -80);
                          }, 100);
                        }
                      }}
                    >
                      Get Started
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full rounded-full border-2 border-gray-300 bg-transparent px-6 text-gray-700 transition-all duration-300 hover:border-purple-500 hover:bg-purple-50 hover:text-purple-600 sm:w-auto sm:px-8"
                      asChild
                    >
                      <Link href="#contact">Schedule Demo</Link>
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Right Side - Video Demo */}
              <motion.div
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="order-1 flex items-center justify-center lg:order-2"
              >
                <ProductDemo videoSrc="/videos/product-demo.mp4" />
              </motion.div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Product Scanning Examples Section */}
      <section className="relative w-full overflow-hidden bg-background py-12 sm:py-20 lg:py-32">
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-12 lg:mb-16">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-3xl lg:text-4xl xl:text-5xl">
              See Our AI in Action
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Watch how our AI-powered scanning technology instantly recognizes and analyzes various products—from cars to shoes and beyond. Each scan automatically extracts all product variables, specifications, and key information.
            </p>
          </div>

          {/* Image Gallery Carousel */}
          <div className="relative mb-12 w-full overflow-hidden sm:mb-16">
            <ProductScanningGallery
              images={[
                '/images/scanning-examples/scan-product1.jpg',
                '/images/scanning-examples/scan-product2.jpg',
                '/images/scanning-examples/scan-product3.jpg',
                '/images/scanning-examples/scan-product4.jpg',
                '/images/scanning-examples/scan-product5.jpg',
                '/images/scanning-examples/scan-product6.jpg',
                '/images/scanning-examples/scan-product7.jpg',
              ]}
            />
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 md:gap-8">
            {[
              { number: '100%', label: 'Automated Detection' },
              { number: '<5s', label: 'Average Scan Time' },
              { number: '90%+', label: 'Time Saved' },
              { number: '24/7', label: 'Available' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="mb-1 text-2xl font-bold text-purple-600 sm:mb-2 sm:text-3xl lg:text-4xl">
                  {stat.number}
                </div>
                <div className="text-xs text-muted-foreground sm:text-sm lg:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics / Social Proof Section */}
      <AnimatedSection>
        <section className="bg-gradient-to-br from-gray-50 to-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                The Numbers Behind Every Report
              </h2>
            </motion.div>

            <StaggerChildren className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  number: '24 kg CO₂e',
                  label: 'Example total lifecycle emissions calculated for a VIHALS chair (steel + polypropylene, 10-year lifespan)',
                },
                {
                  number: '62.5%',
                  label: 'of emissions traced to manufacturing — identified as hotspot in minutes',
                },
                {
                  number: '50%',
                  label: 'reduction potential identified through AI-generated decarbonisation strategy',
                },
                {
                  number: '12 kg CO₂e',
                  label: 'savings per unit achievable through priority actions',
                },
              ].map(metric => (
                <motion.div
                  key={metric.number}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.9 },
                    visible: { opacity: 1, y: 0, scale: 1 },
                  }}
                  whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.3 } }}
                  className="rounded-2xl bg-white p-6 text-center shadow-md transition-shadow duration-300 hover:shadow-xl"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
                    className="mb-3 text-3xl font-bold text-purple-600 sm:text-4xl"
                  >
                    <AnimatedCounter value={metric.number} />
                  </motion.div>
                  <p className="text-sm leading-relaxed text-gray-700">{metric.label}</p>
                </motion.div>
              ))}
            </StaggerChildren>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 text-center text-sm text-gray-600"
            >
              Results are product-specific. Upload your product to generate your analysis.
            </motion.p>
          </div>
        </section>
      </AnimatedSection>

      {/* Use Cases Section */}
      <AnimatedSection>
        <section className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Built for Teams That Take Sustainability Seriously
              </h2>
            </motion.div>

            <StaggerChildren className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Product Designers & Engineers',
                  description: 'Validate material choices during the design phase — before manufacturing begins. Identify high-emission components early and model alternatives instantly.',
                  icon: '🎨',
                  gradient: 'from-purple-600 to-purple-500',
                },
                {
                  title: 'Sustainability & ESG Teams',
                  description: 'Generate audit-ready documentation for CSRD, ISO 14044, and procurement questionnaires without weeks of consultant engagement.',
                  icon: '🌱',
                  gradient: 'from-purple-500 to-pink-500',
                },
                {
                  title: 'Manufacturers & Suppliers',
                  description: 'Demonstrate environmental credentials to customers and regulatory bodies. Stay ahead of carbon border adjustment mechanisms and extended producer responsibility legislation.',
                  icon: '🏭',
                  gradient: 'from-pink-500 to-pink-400',
                },
                {
                  title: 'Procurement & Compliance Officers',
                  description: 'Screen supplier products for environmental risk and compliance alignment. Compare products side-by-side across lifecycle stages.',
                  icon: '📋',
                  gradient: 'from-purple-600 to-pink-500',
                },
              ].map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  className="group relative"
                  style={{ perspective: '1000px' }}
                  variants={{
                    hidden: { opacity: 0, y: 50, rotateX: -15 },
                    visible: { opacity: 1, y: 0, rotateX: 0 },
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Glowing Shadow Effect */}
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${useCase.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30`}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.4 }}
                  />

                  <motion.div
                    className="relative h-full overflow-hidden rounded-2xl border border-blue-500/10 bg-white p-6 shadow-lg transition-all duration-500 group-hover:border-blue-500/30 group-hover:shadow-2xl"
                    style={{
                      transformStyle: 'preserve-3d',
                    }}
                    whileHover={{
                      rotateY: 8,
                      rotateX: -5,
                      z: 50,
                    }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    {/* Animated Gradient Background */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-5`}
                      animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                      }}
                      transition={{ duration: 5, repeat: Infinity }}
                    />

                    {/* Icon with Enhanced Animation */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1, type: 'spring' }}
                      className="mb-4 flex justify-center"
                    >
                      <motion.div
                        className={`relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${useCase.gradient} text-2xl shadow-md`}
                        whileHover={{ scale: 1.2, rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {/* Icon Glow */}
                        <motion.div
                          className={`absolute inset-0 rounded-xl bg-gradient-to-br ${useCase.gradient} opacity-50 blur-md`}
                          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        />
                        <span className="relative z-10">{useCase.icon}</span>
                      </motion.div>
                    </motion.div>

                    {/* Content */}
                    <h3 className="mb-3 text-xl font-bold text-foreground">{useCase.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{useCase.description}</p>

                    {/* Shine Effect on Hover */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      initial={{ x: '-100%', rotate: -45 }}
                      whileHover={{ x: '200%', rotate: -45 }}
                      transition={{ duration: 0.8, ease: 'easeInOut' }}
                    />

                    {/* Progress Indicator Bar */}
                    <motion.div
                      className={`absolute bottom-0 left-0 h-1 rounded-b-2xl bg-gradient-to-r ${useCase.gradient}`}
                      initial={{ width: '0%' }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: index * 0.2 + 0.3, ease: 'easeInOut' }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </StaggerChildren>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative mb-12 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600/10 via-purple-500/10 to-pink-500/10 p-8 shadow-lg"
            >
              {/* Animated Background Gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-500/20 to-purple-600/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative z-10">
                <h3 className="mb-6 text-center text-xl font-bold text-foreground sm:text-2xl">
                  Across sectors including:
                </h3>
                <StaggerChildren className="flex flex-wrap justify-center gap-4">
                  {['Consumer goods', 'Furniture', 'Electronics', 'Industrial products', 'Construction materials'].map((sector, sectorIndex) => (
                    <motion.span
                      key={sector}
                      variants={{
                        hidden: { opacity: 0, scale: 0, rotate: -180 },
                        visible: { opacity: 1, scale: 1, rotate: 0 },
                      }}
                      whileHover={{ scale: 1.15, rotate: [0, -5, 5, -5, 0], y: -5 }}
                      transition={{ duration: 0.3 }}
                      className="group/badge relative rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-foreground shadow-md transition-all duration-300 hover:shadow-xl"
                    >
                      {/* Badge Glow Effect */}
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 blur-md transition-opacity duration-300 group-hover/badge:opacity-30"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: sectorIndex * 0.2 }}
                      />
                      <span className="relative z-10">{sector}</span>
                    </motion.span>
                  ))}
                </StaggerChildren>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl border border-blue-500/10 bg-white p-8 shadow-lg transition-all duration-300 hover:border-blue-500/30 hover:shadow-2xl"
            >
              {/* Animated Background Gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-purple-500/5 to-pink-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative z-10">
                <motion.h3
                  className="mb-4 text-xl font-bold text-foreground sm:text-2xl"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  Key Business Outcomes
                </motion.h3>
                <motion.p
                  className="mb-6 text-muted-foreground"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  ProductLens helps organisations:
                </motion.p>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    'Accelerate compliance readiness',
                    'Reduce product-level carbon footprints',
                    'Improve supply chain transparency',
                    'Support ESG disclosures',
                    'Enable sustainable product design',
                  ].map((outcome, outcomeIndex) => (
                    <motion.li
                      key={outcome}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: outcomeIndex * 0.1 + 0.2 }}
                      className="group/item flex items-start gap-3"
                    >
                      <motion.span
                        className="mt-1 text-2xl text-pink-500"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: outcomeIndex * 0.3 }}
                      >
                        ✓
                      </motion.span>
                      <span className="transition-all duration-300 group-hover/item:font-medium">{outcome}</span>
                    </motion.li>
                  ))}
                </ul>
                <motion.p
                  className="mt-6 rounded-lg bg-gradient-to-r from-purple-600/10 to-pink-500/10 p-4 text-center font-bold text-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  Without requiring internal LCA teams or extensive supplier data.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* Pricing Section */}
      <section ref={pricingRef} id="pricing" className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Flexible Pricing Plans
            </h2>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                name: 'Starter',
                icon: '🚀',
                gradient: 'from-[#0066ff] to-[#0099ff]',
                features: [
                  '100 product analyses/month',
                  'Basic sustainability reports',
                  'Carbon footprint calculation',
                  'Email support',
                  'Standard data sources',
                  'Export to PDF',
                ],
                popular: false,
                link: '/signup',
              },
              {
                name: 'Professional',
                icon: '⭐',
                gradient: 'from-[#00aaff] to-[#00d4aa]',
                features: [
                  '500 product analyses/month',
                  'Advanced sustainability reports',
                  'Full supply chain mapping',
                  'Decarbonisation roadmaps',
                  'Priority support',
                  'API access',
                  'Custom branding',
                  'Team collaboration tools',
                ],
                popular: true,
                link: '/signup',
              },
              {
                name: 'Enterprise',
                icon: '🏢',
                gradient: 'from-[#00d4aa] to-[#00ff88]',
                features: [
                  'Unlimited analyses',
                  'White-label solution',
                  'Dedicated account manager',
                  'Custom integrations',
                  'On-premise deployment option',
                  'SLA guarantees',
                  'Advanced security features',
                  'Training & onboarding',
                ],
                popular: false,
                link: '/contact',
              },
            ].map((plan, planIndex) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: planIndex * 0.2 }}
                className="group relative"
                style={{ perspective: '1000px' }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Glowing Shadow Effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${plan.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: planIndex * 0.4 }}
                />

                <motion.div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border-2 ${
                    plan.popular
                      ? 'border-purple-600 bg-white shadow-2xl'
                      : 'border-border bg-white'
                  } p-8 transition-all duration-500 group-hover:border-purple-600 group-hover:shadow-2xl`}
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                  whileHover={{
                    rotateY: plan.popular ? 0 : 5,
                    rotateX: plan.popular ? 0 : -5,
                    z: 50,
                  }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  {/* Animated Gradient Background */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-5`}
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                  />

                  <div className="relative z-10">
                    {/* Plan Header with Icon */}
                    <div className="mb-6 flex items-center gap-3">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${plan.gradient} text-2xl shadow-md`}
                        whileHover={{ scale: 1.2, rotate: [0, -10, 10, -10, 0] }}
                        transition={{
                          duration: 0.5,
                          delay: planIndex * 0.2 + 0.1,
                          type: 'tween',
                          ease: 'easeInOut',
                        }}
                      >
                        {/* Icon Glow */}
                        <motion.div
                          className={`absolute inset-0 rounded-xl bg-gradient-to-br ${plan.gradient} opacity-50 blur-md`}
                          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity, delay: planIndex * 0.2 }}
                        />
                        <span className="relative z-10">{plan.icon}</span>
                      </motion.div>
                      <h3 className={`text-2xl font-bold text-foreground ${plan.popular ? 'mt-4' : ''}`}>
                        {plan.name}
                      </h3>
                    </div>

                    {/* Features List */}
                    <ul className="mb-8 space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: planIndex * 0.2 + featureIndex * 0.05 }}
                          className="group/item flex items-start gap-2"
                        >
                          <motion.span
                            className="mt-0.5 text-xl font-bold text-pink-500"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: featureIndex * 0.2 }}
                          >
                            ✓
                          </motion.span>
                          <span className="text-muted-foreground transition-all duration-300 group-hover/item:font-medium">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <motion.div
                    className="relative z-10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {plan.name === 'Enterprise'
                      ? (
                          <Button
                            variant="outline"
                            className="w-full rounded-full border-2 border-purple-600 text-purple-600 transition-all duration-300 hover:bg-purple-600 hover:text-white hover:shadow-xl"
                            asChild
                          >
                            <Link href={plan.link}>
                              <motion.span
                                className="flex items-center justify-center gap-2"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                              >
                                Contact for Pricing
                                <motion.span
                                  animate={{ x: [0, 3, 0] }}
                                  transition={{ duration: 1.5, repeat: Infinity, delay: planIndex * 0.3 }}
                                >
                                  →
                                </motion.span>
                              </motion.span>
                            </Link>
                          </Button>
                        )
                      : (
                          <Button
                            className={`w-full rounded-full bg-gradient-to-r ${plan.gradient} text-white transition-all duration-300 hover:shadow-xl`}
                            asChild
                          >
                            <Link href={plan.link}>
                              <motion.span
                                className="flex items-center justify-center gap-2"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                              >
                                Contact for Pricing
                                <motion.span
                                  animate={{ x: [0, 3, 0] }}
                                  transition={{ duration: 1.5, repeat: Infinity, delay: planIndex * 0.3 }}
                                >
                                  →
                                </motion.span>
                              </motion.span>
                            </Link>
                          </Button>
                        )}
                  </motion.div>

                  {/* Shine Effect on Hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    initial={{ x: '-100%', rotate: -45 }}
                    whileHover={{ x: '200%', rotate: -45 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                  />

                  {/* Progress Indicator Bar */}
                  <motion.div
                    className={`absolute bottom-0 left-0 h-1 rounded-b-2xl bg-gradient-to-r ${plan.gradient}`}
                    initial={{ width: '0%' }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: planIndex * 0.2 + 0.5, ease: 'easeInOut' }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Grant Note */}
          <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-gradient-to-r from-yellow-100 to-yellow-200 p-6 text-center">
            <p className="font-semibold text-[#856404]">
              🇸🇬 Singapore SMEs may be eligible for Enterprise Development Grant (EDG) funding. Contact us to learn more about grant applications and how we can support your digital transformation journey.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <FaqSection /> */}

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-br from-gray-50 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Get In Touch
            </h2>
            <p className="mx-auto max-w-xl text-gray-700">
              Have questions or want to schedule a demo? Our team is here to help you get started with Product Lens.
            </p>
          </div>

          <div className="flex flex-col flex-wrap items-center justify-center gap-12 sm:flex-row">
            <div className="flex flex-col items-center gap-2">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-2xl">
                📧
              </div>
              <strong className="text-lg">Email</strong>
              <a href="mailto:info@productlens.ai" className="text-pink-500 hover:underline">
                contact@eco-solutise.com
              </a>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-2xl">
                📞
              </div>
              <strong className="text-lg">Phone</strong>
              <a href="tel:+6512345678" className="text-pink-500 hover:underline">
                +65 9028 9450
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 text-center text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-2 text-sm font-semibold">
            ProductLens.ai — AI-powered product sustainability intelligence. From image to insight.
          </p>
          <p className="text-xs text-white/70">
            &copy; 2025 ProductLens.ai. All rights reserved. Patent pending.
          </p>
        </div>
      </footer>
    </div>
  );
}
