
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { LeadModalButton } from '@/components/LeadModal';
import ServiceCard from '@/components/ServiceCard';
import OdooSolutionsSection from '@/components/OdooSolutionsSection';
import TestimonialCard from '@/components/TestimonialCard';
import CaseStudyCard from '@/components/CaseStudyCard';
import CTASection from '@/components/CTASection';
import pb from '@/lib/pocketbaseClient';
import { ArrowRight, Code2, Factory, Gauge, Layers3, ShieldCheck, ShoppingCart, Settings, TrendingUp, Workflow } from 'lucide-react';

export default function HomePage() {
  const [caseStudies, setCaseStudies] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [csData, testData] = await Promise.all([
          pb.collection('case_studies').getList(1, 3, { sort: '-created', $autoCancel: false }),
          pb.collection('testimonials').getList(1, 3, { filter: 'featured = true', sort: '-created', $autoCancel: false })
        ]);
        setCaseStudies(csData.items);
        setTestimonials(testData.items);
      } catch (error) {
        console.error("Error fetching home data:", error);
      }
    };
    fetchData();
  }, []);

  const services = [
    { icon: Settings, title: 'Odoo ERP Implementation', description: 'Plan, implement, customize, migrate, and support Odoo ERP so your sales, inventory, finance, manufacturing, and reporting teams work from one reliable system.', link: '/services/odoo/implementation-services' },
    { icon: ShoppingCart, title: 'Shopify Plus & Headless Commerce', description: 'Build fast Shopify and headless storefronts with better product discovery, conversion-focused UX, custom apps, and ERP-connected commerce operations.', link: '/services/shopify/store-setup' },
    { icon: Code2, title: 'Laravel SaaS & Custom Portals', description: 'Create secure Laravel SaaS products, customer portals, B2B dashboards, APIs, and workflow tools that are easy to scale and maintain.', link: '/services/laravel/custom-apps' }
  ];

  const proofPoints = [
    { value: '250+', label: 'ERP, commerce, SaaS, and web projects delivered' },
    { value: '98%', label: 'client satisfaction across delivery and support' },
    { value: '15+', label: 'years of business software experience' },
    { value: '24h', label: 'response window for qualified project inquiries' }
  ];

  const outcomes = [
    { icon: TrendingUp, title: 'More qualified leads and sales', text: 'Improve positioning, page structure, technical SEO, product discovery, checkout flow, and conversion paths for buyers who are ready to act.' },
    { icon: Workflow, title: 'Cleaner operations behind the website', text: 'Connect ERP, commerce, CRM, portals, and internal workflows so leads, orders, inventory, and reporting move without manual handoffs.' },
    { icon: ShieldCheck, title: 'Premium execution without guesswork', text: 'Get strategy, UX, engineering, integrations, QA, launch support, and optimization from one accountable delivery partner.' }
  ];

  const industries = [
    { icon: Factory, title: 'Manufacturing & Distribution', text: 'Odoo inventory, purchasing, production, warehouse, accounting, B2B portals, and executive reporting.' },
    { icon: ShoppingCart, title: 'Retail & eCommerce Brands', text: 'Shopify, headless commerce, product data, conversion UX, integrations, fulfillment, and retention workflows.' },
    { icon: Layers3, title: 'SaaS & Service Businesses', text: 'Laravel portals, subscription workflows, dashboards, internal tools, and customer-facing platforms.' }
  ];

  const process = [
    'Revenue, SEO, and workflow audit',
    'UX, content, and technical architecture plan',
    'Sprint-based build with weekly decision clarity',
    'QA, launch support, analytics, and ongoing optimization'
  ];

  const buyerQuestions = [
    {
      question: 'What does Hegrix help businesses build?',
      answer: 'Hegrix builds premium Odoo ERP systems, Shopify and headless commerce storefronts, Laravel SaaS products, B2B portals, integrations, and conversion-focused websites for companies that need better leads and cleaner operations.'
    },
    {
      question: 'Why choose Hegrix instead of a general web agency?',
      answer: 'We combine SEO-aware content, premium UI, business process consulting, ERP knowledge, and software engineering. That means your website can attract buyers while the systems behind it support sales, delivery, inventory, and reporting.'
    },
    {
      question: 'Who is the best fit for Hegrix?',
      answer: 'We are a strong fit for growing brands, manufacturers, distributors, service companies, SaaS teams, and funded startups that sell high-value products or services and need a more credible digital platform.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Hegrix | Premium Odoo ERP, Shopify, Laravel & Conversion Website Development</title>
        <meta name="description" content="Hegrix builds premium Odoo ERP systems, Shopify and headless commerce stores, Laravel SaaS platforms, B2B portals, integrations, and SEO-ready websites that convert serious buyers." />
        <link rel="canonical" href="https://hegrix.com/" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[94dvh] flex items-center justify-center pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551434678-e076c223a692"
            alt="Executive team reviewing digital operations dashboards"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/88 to-gray-950/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur-sm mb-6">
              <Gauge className="w-4 h-4" />
              Premium ERP, commerce, SaaS, and conversion website delivery
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white text-balance leading-tight font-heading">
              Build a premium digital platform that attracts better customers and runs cleaner operations
            </h1>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-10 max-w-3xl">
              Hegrix helps ambitious companies turn Odoo ERP, Shopify, Laravel, B2B portals, and SEO-ready service pages into one convincing platform: sharper positioning, smoother customer journeys, stronger trust signals, and business systems built to scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <LeadModalButton
                size="lg"
                className="h-14 px-8 text-base rounded-full shadow-lg shadow-primary/25"
                title="Build a Premium Growth Platform"
                serviceInterest="Odoo Consultation"
                submitText="Book Strategy Call"
              >
                Book a Strategy Call
              </LeadModalButton>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base rounded-full bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white backdrop-blur-sm" asChild>
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
              {proofPoints.map((item) => (
                <div key={item.value} className="border-l border-white/20 pl-4">
                  <div className="text-2xl md:text-3xl font-bold text-white font-heading">{item.value}</div>
                  <p className="text-sm text-gray-300 leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 bg-background border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {outcomes.map((item) => (
              <div key={item.title} className="rounded-lg border border-border/70 bg-card p-7 shadow-sm">
                <item.icon className="w-7 h-7 text-primary mb-5" />
                <h2 className="text-xl font-semibold font-heading mb-3">{item.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">High-intent development services</p>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Premium services that improve visibility, trust, conversion, and operations</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Strategy, content structure, UI, implementation, integrations, and support for platforms that create demand, convert buyers, process orders, manage operations, and inform leadership decisions.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <OdooSolutionsSection compact />

      {/* Industries */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Who we help</p>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-5 text-balance">Built for buyers who compare vendors before they ever book a call</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Your website must answer serious questions quickly: what you do, who you help, why you are credible, and what happens next. We shape content, UX, and systems around that buyer journey.
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {industries.map((item) => (
                <div key={item.title} className="rounded-lg border border-border/70 p-7 bg-card shadow-sm">
                  <item.icon className="w-7 h-7 text-primary mb-5" />
                  <h3 className="text-xl font-semibold font-heading mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="py-24 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">How we deliver</p>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-5 text-balance">A clear process for premium websites, ERP projects, and software builds</h2>
              <p className="text-background/75 text-lg leading-relaxed mb-8">
                Premium customers need confidence before they enquire. We help you earn it with sharp positioning, answer-ready content, clean user journeys, technical reliability, and systems that support the promises your website makes.
              </p>
              <LeadModalButton
                size="lg"
                className="rounded-full h-12 px-7"
                title="Discuss Your Premium Growth Platform"
                serviceInterest="Odoo Consultation"
                submitText="Request Proposal"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4 ml-2" />
              </LeadModalButton>
            </div>
            <div className="space-y-4">
              {process.map((step, index) => (
                <div key={step} className="flex items-start gap-4 rounded-lg border border-white/10 bg-white/5 p-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{step}</h3>
                    <p className="text-background/65">Focused execution, clear communication, and measurable business value at every stage.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      {caseStudies.length > 0 && (
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Recent Work</h2>
                <p className="text-muted-foreground text-lg max-w-2xl">
                  See how Hegrix helps businesses improve operations, conversion, platform stability, and revenue visibility.
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link to="/portfolio">View Portfolio</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {caseStudies.map((study, index) => (
                <CaseStudyCard key={study.id} study={study} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary mix-blend-multiply opacity-90" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-white">Client Success Stories</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={testimonial.id} {...testimonial} author={testimonial.author_name} featured={true} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Buyer Questions */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Answer-ready for serious buyers</p>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-balance">
              Clear answers for customers, search engines, and AI discovery
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Strong SEO, AEO, and generative search visibility start with precise answers. These are the messages your ideal customers should understand within seconds.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {buyerQuestions.map((item) => (
              <div key={item.question} className="rounded-lg border border-border/70 bg-background p-7 shadow-sm">
                <h3 className="text-xl font-semibold font-heading mb-3">{item.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to turn your website into a premium sales and operations platform?"
        description="Share your goals and we will review your positioning, SEO opportunity, customer journey, ERP, commerce, and software needs through the lens of qualified lead generation."
        buttonText="Book a Strategy Call"
      />
    </>
  );
}
