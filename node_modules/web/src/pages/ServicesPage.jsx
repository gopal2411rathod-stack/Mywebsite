import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import ServiceCard from '@/components/ServiceCard';
import { Button } from '@/components/ui/button';
import { LeadModalButton } from '@/components/LeadModal';
import { ArrowRight, BarChart3, CheckCircle2, Code, Database, Headphones, Search, Settings, ShoppingCart, Zap } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Settings,
      title: 'Odoo ERP Implementation',
      description: 'Implement Odoo with clean workflows for sales, CRM, purchasing, inventory, accounting, manufacturing, approvals, and executive reporting.',
      link: '/services/odoo/implementation-services'
    },
    {
      icon: Database,
      title: 'Odoo Migration Services',
      description: 'Move from legacy ERP, spreadsheets, or older Odoo versions with secure data mapping, migration testing, validation, and go-live support.',
      link: '/services/odoo/migration-services'
    },
    {
      icon: Code,
      title: 'Hire Odoo Developers',
      description: 'Hire experienced Odoo developers for custom modules, integrations, reports, automation, performance fixes, and ongoing ERP improvements.',
      link: '/services/odoo/hire-odoo-developers'
    },
    {
      icon: Database,
      title: 'Odoo Customization Services',
      description: 'Customize Odoo modules, workflows, reports, dashboards, portals, and integrations around your exact business process.',
      link: '/services/odoo/customization-services'
    },
    {
      icon: Headphones,
      title: 'Odoo Support & Maintenance',
      description: 'Keep Odoo stable with bug fixes, performance tuning, user support, security checks, upgrade planning, and continuous optimization.',
      link: '/services/odoo/support-maintenance-services'
    },
    {
      icon: ShoppingCart,
      title: 'Shopify Store Development',
      description: 'Create fast Shopify storefronts with premium UI, better product discovery, SEO foundations, and conversion-focused checkout flows.',
      link: '/services/shopify/store-setup'
    },
    {
      icon: Zap,
      title: 'Shopify App & Headless Commerce',
      description: 'Build custom Shopify apps, ERP integrations, and headless commerce experiences for advanced brand, B2B, and operations requirements.',
      link: '/services/shopify/app-development'
    },
    {
      icon: Code,
      title: 'Laravel Web Applications',
      description: 'Design and develop secure Laravel applications, APIs, SaaS products, dashboards, B2B portals, and customer self-service systems.',
      link: '/services/laravel/custom-apps'
    }
  ];

  const seoServices = [
    'Odoo ERP implementation company for growing businesses',
    'Odoo customization, migration, support, and dedicated developers',
    'Shopify Plus development with CRO and technical SEO foundations',
    'Laravel SaaS product development, APIs, and custom portals',
    'B2B eCommerce portal development with ERP integration',
    'Premium website content, AEO-ready pages, and conversion UX'
  ];

  const advantages = [
    { icon: Search, title: 'SEO, AEO, and GEO-ready content', text: 'Service pages are structured around high-intent searches, concise answers, clear buyer pain points, and conversion-ready calls to action.' },
    { icon: BarChart3, title: 'Business-first discovery', text: 'We map revenue goals, operations, integrations, buyer objections, and workflow bottlenecks before choosing the implementation path.' },
    { icon: CheckCircle2, title: 'Premium delivery standards', text: 'Clear scope, polished UI, stable architecture, QA, launch support, and ongoing optimization are built into the delivery rhythm.' }
  ];

  return (
    <>
      <Helmet>
        <title>Premium Odoo, Shopify, Laravel, B2B Portal & SEO Website Services | Hegrix</title>
        <meta name="description" content="Hire Hegrix for Odoo ERP implementation, Odoo customization, Shopify Plus development, Laravel SaaS platforms, B2B portals, integrations, technical SEO, AEO content, and premium UI development." />
        <link rel="canonical" href="https://hegrix.com/services" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-foreground text-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Premium development and growth systems</p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance leading-tight font-heading">
                  Build a premium website, ERP, and software platform that convinces high-value customers
                </h1>
                <p className="text-lg text-background/75 leading-relaxed max-w-2xl mb-8">
                  Hegrix combines SEO-aware content, answer-ready page structure, polished UI, Odoo ERP implementation, Shopify development, Laravel engineering, and integrations to help serious companies look credible, convert better, and operate with less friction.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <LeadModalButton
                    size="lg"
                    className="rounded-full h-12 px-7"
                    title="Get a Free Odoo Consultation"
                    serviceInterest="Odoo Consultation"
                    submitText="Get Free Consultation"
                  >
                    Book a Strategy Call
                  </LeadModalButton>
                  <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 bg-white/5 border-white/15 text-background hover:bg-white/10 hover:text-background">
                    <Link to="/portfolio">View Case Studies</Link>
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-5 rounded-lg border border-white/10 bg-white/5 p-6">
                  <h2 className="text-xl font-semibold font-heading mb-5">High-intent searches we help you win</h2>
                <div className="space-y-3">
                  {seoServices.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-background/80">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section className="py-20 border-b border-border/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {advantages.map((item) => (
                <div key={item.title} className="rounded-lg border border-border/70 bg-card p-7 shadow-sm">
                  <item.icon className="w-7 h-7 text-primary mb-5" />
                  <h2 className="text-xl font-semibold font-heading mb-3">{item.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">What we build</p>
                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-balance">
                  Services designed for search visibility, buyer trust, and measurable conversion
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  Every service is shaped to help qualified buyers understand your offer, trust your execution, compare you favorably, and take the next step with confidence.
                </p>
              </div>
              <LeadModalButton
                variant="outline"
                className="rounded-full"
                title="Request an Odoo Proposal"
                serviceInterest="Odoo Consultation"
                submitText="Request Proposal"
              >
                Get a Proposal
                <ArrowRight className="w-4 h-4 ml-2" />
              </LeadModalButton>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Premium Fit */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Best fit</p>
                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-5 text-balance">
                  Ideal for businesses that need more than a template website
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  If your website needs to win larger clients, your operations need better systems, or your sales team needs clearer proof, Hegrix can help connect content, UX, and engineering into one credible platform.
                </p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background p-7 shadow-sm">
                {[
                  'You sell high-value services, software, products, or implementation work.',
                  'Your buyers compare vendors carefully before booking a call.',
                  'You need stronger service pages, better UX, sharper proof, and clearer trust signals.',
                  'Your website, ERP, commerce, CRM, and internal systems need to work together.'
                ].map((item) => (
                  <div key={item} className="flex gap-3 border-b border-border/60 py-4 last:border-b-0">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
