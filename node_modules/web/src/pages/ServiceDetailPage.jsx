import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  Clock,
  Code2,
  Factory,
  Headphones,
  Layers3,
  RefreshCw,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Workflow,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LeadModalButton } from '@/components/LeadModal';
import BreadcrumbNav from '@/components/BreadcrumbNav';
import FAQItem from '@/components/FAQItem';
import ContactForm from '@/components/ContactForm';

const odooPages = {
  'migration-services': {
    seoTitle: 'Odoo Migration Services | Secure ERP Data Migration Experts | Hegrix',
    metaDescription: 'Move from legacy ERP, spreadsheets, or older Odoo versions with secure Odoo migration services covering data, modules, integrations, testing, and go-live support.',
    slug: '/services/odoo/migration-services',
    h1: 'Odoo Migration Services for a cleaner, safer ERP move',
    eyebrow: 'Odoo Migration Services',
    hero: 'Upgrade to Odoo without losing business context, historical data, or operational momentum. Hegrix plans and executes Odoo migrations with careful data mapping, validation, integration review, and launch support.',
    overview: 'Odoo migration is not just a database transfer. It is a structured move from old processes to a cleaner ERP foundation. Our team helps companies migrate from legacy ERP systems, spreadsheets, disconnected tools, or older Odoo versions to a modern Odoo environment that is easier to manage, report from, and scale.',
    heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    icon: RefreshCw,
    stats: [
      ['Zero guesswork', 'documented data mapping before migration'],
      ['Lower downtime', 'staged testing before go-live'],
      ['Cleaner records', 'deduplication and validation support'],
    ],
    benefits: [
      ['Reduce migration risk', 'Protect customers, vendors, products, inventory, accounting references, and operational records with planned validation checkpoints.'],
      ['Improve data quality', 'Clean duplicates, normalize fields, and remove outdated records before they enter your new Odoo ERP system.'],
      ['Modernize workflows', 'Use migration as the moment to simplify approvals, reporting, inventory handling, and sales operations.'],
      ['Launch with confidence', 'Test migrated data, user roles, integrations, and critical workflows before your team relies on the new system.'],
    ],
    process: [
      ['Migration audit', 'Review current ERP, database structure, custom modules, spreadsheets, reports, and business-critical workflows.'],
      ['Data mapping', 'Define how records move into Odoo fields, modules, relationships, journals, warehouses, and master data structures.'],
      ['Trial migration', 'Run a test migration, check exceptions, validate sample records, and refine transformation rules.'],
      ['User acceptance testing', 'Give key users time to confirm inventory, sales, accounting, purchasing, and operational flows.'],
      ['Go-live and support', 'Execute the final migration, monitor issues, and support your team through the transition window.'],
    ],
    industries: ['Manufacturing', 'Wholesale distribution', 'Retail chains', 'eCommerce operations', 'Professional services', 'Import/export businesses'],
    whyChoose: [
      'Senior Odoo consultants who understand both data structure and day-to-day operations.',
      'Clear migration planning that reduces downtime and prevents rushed go-live decisions.',
      'Experience with legacy ERP, spreadsheets, custom databases, and older Odoo versions.',
      'Post-migration support for users, workflows, reports, and integrations.',
    ],
    expertise: ['Odoo.sh', 'Odoo Online', 'Odoo Enterprise', 'PostgreSQL', 'CSV/XLSX imports', 'API integrations', 'Accounting migration', 'Inventory migration'],
    faqs: [
      ['How long does an Odoo migration take?', 'Most Odoo migration projects take 4 to 12 weeks, depending on data quality, modules, customizations, integrations, and testing requirements. A detailed audit gives the most accurate timeline.'],
      ['Can you migrate from an older Odoo version?', 'Yes. We can migrate from older Odoo versions to a newer Odoo environment while reviewing custom modules, database changes, third-party apps, and business-critical workflows.'],
      ['Will my business have downtime during migration?', 'The goal is to minimize downtime through trial migrations, planned cutover windows, validation, and launch support. Exact downtime depends on system size and data complexity.'],
      ['Do you clean data before migration?', 'Yes. We help identify duplicates, missing fields, outdated records, and inconsistent data so your new Odoo system starts with cleaner information.'],
    ],
    cta: 'Plan a safer Odoo migration',
    keywordTargets: ['Odoo migration services', 'Odoo data migration company', 'migrate to Odoo ERP', 'Odoo version upgrade services', 'legacy ERP to Odoo migration'],
    imageIdeas: ['Data migration dashboard', 'ERP implementation team validating records', 'Before and after ERP workflow diagram'],
    schemaTypes: ['Service', 'FAQPage', 'BreadcrumbList'],
  },
  'implementation-services': {
    seoTitle: 'Odoo Implementation Services | ERP Implementation Company | Hegrix',
    metaDescription: 'Hire Hegrix for Odoo implementation services covering discovery, configuration, customization, integrations, training, testing, and ERP go-live support.',
    slug: '/services/odoo/implementation-services',
    h1: 'Odoo Implementation Services for scalable business operations',
    eyebrow: 'Odoo Implementation Services',
    hero: 'Implement Odoo with a clear roadmap, clean module setup, reliable integrations, and practical workflows your team can actually use.',
    overview: 'A successful Odoo implementation connects people, processes, and data. Hegrix helps SMBs, manufacturers, retailers, eCommerce businesses, and service companies configure Odoo around real operational needs instead of forcing teams into generic ERP settings.',
    heroImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    icon: Settings,
    stats: [
      ['End-to-end', 'discovery, setup, testing, training, and launch'],
      ['Modular ERP', 'sales, CRM, inventory, purchase, accounting, manufacturing'],
      ['Built to scale', 'future-ready workflows and integrations'],
    ],
    benefits: [
      ['Centralize operations', 'Bring sales, CRM, inventory, purchase, invoicing, accounting, manufacturing, and reporting into one connected ERP.'],
      ['Improve visibility', 'Give leadership cleaner dashboards and more accurate data for stock, revenue, orders, purchasing, and performance.'],
      ['Reduce manual work', 'Replace repetitive spreadsheets, duplicate entries, and disconnected approval flows with automated workflows.'],
      ['Support growth', 'Create an ERP foundation that can add modules, locations, sales channels, and users as the company grows.'],
    ],
    process: [
      ['ERP discovery', 'Interview stakeholders, document current workflows, identify bottlenecks, and define implementation priorities.'],
      ['Solution blueprint', 'Map Odoo modules, roles, approvals, reporting needs, integrations, data migration, and rollout phases.'],
      ['Configuration and customization', 'Set up Odoo modules and customize where business value requires it.'],
      ['Testing and training', 'Validate workflows with key users and train teams before launch.'],
      ['Go-live support', 'Support the cutover, monitor adoption, resolve issues, and plan the optimization backlog.'],
    ],
    industries: ['Manufacturing', 'Retail', 'Wholesale distribution', 'eCommerce', 'Professional services', 'Startups scaling operations'],
    whyChoose: [
      'Consultative implementation approach focused on business outcomes, not only software setup.',
      'Strong experience across Odoo sales, CRM, inventory, purchase, accounting, manufacturing, and eCommerce flows.',
      'Clean documentation and training so your team can adopt Odoo with confidence.',
      'Support for phased rollout when a full ERP launch would be too risky or disruptive.',
    ],
    expertise: ['Odoo Sales', 'Odoo CRM', 'Inventory', 'Purchase', 'Accounting', 'Manufacturing', 'Website/eCommerce', 'Dashboards', 'Third-party integrations'],
    faqs: [
      ['What is included in Odoo implementation services?', 'Odoo implementation usually includes discovery, module selection, configuration, customization, data migration, integrations, testing, training, go-live support, and post-launch optimization.'],
      ['Is Odoo good for manufacturing and retail businesses?', 'Yes. Odoo is flexible for manufacturing, retail, wholesale, and eCommerce when it is implemented around accurate workflows, inventory rules, reporting, and integrations.'],
      ['Can implementation be done in phases?', 'Yes. Many companies start with core modules such as CRM, sales, inventory, purchase, and invoicing, then add manufacturing, accounting, eCommerce, or automation later.'],
      ['Do you train our team after implementation?', 'Yes. User training and handover are part of a healthy implementation so teams understand workflows, responsibilities, reports, and day-to-day ERP usage.'],
    ],
    cta: 'Start your Odoo implementation plan',
    keywordTargets: ['Odoo implementation services', 'Odoo ERP implementation company', 'Odoo implementation partner', 'Odoo ERP setup', 'Odoo consultant for SMB'],
    imageIdeas: ['ERP implementation workshop', 'Odoo dashboard on laptop', 'Operations team planning workflow'],
    schemaTypes: ['Service', 'FAQPage', 'BreadcrumbList'],
  },
  'hire-odoo-developers': {
    seoTitle: 'Hire Odoo Developers | Dedicated Odoo Experts & Consultants | Hegrix',
    metaDescription: 'Hire Odoo developers for custom modules, integrations, automation, reporting, migration support, performance fixes, and dedicated Odoo development work.',
    slug: '/services/odoo/hire-odoo-developers',
    h1: 'Hire Odoo Developers who understand business workflows',
    eyebrow: 'Hire Odoo Developers',
    hero: 'Work with experienced Odoo developers for custom modules, API integrations, automation, reports, migration support, and ongoing ERP improvements.',
    overview: 'Hiring Odoo developers is most valuable when the team understands both code and operations. Hegrix provides Odoo development support for companies that need reliable technical execution across custom modules, integrations, reports, automation, and long-term ERP enhancement.',
    heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
    icon: Code2,
    stats: [
      ['Flexible teams', 'project-based or dedicated developer support'],
      ['Full-stack Odoo', 'backend, frontend, reports, integrations'],
      ['Business aware', 'developers guided by workflow context'],
    ],
    benefits: [
      ['Move faster', 'Add Odoo development capacity without spending months hiring, screening, and onboarding internally.'],
      ['Build better modules', 'Create custom Odoo modules that match real workflows and stay maintainable.'],
      ['Connect your systems', 'Integrate Odoo with eCommerce, CRM, accounting, payment, shipping, analytics, and internal tools.'],
      ['Support your roadmap', 'Use dedicated developers for feature backlog, bug fixes, reports, automation, and continuous improvement.'],
    ],
    process: [
      ['Requirement review', 'Clarify modules, technical scope, business goals, timelines, and collaboration model.'],
      ['Developer matching', 'Assign Odoo developers with the right mix of backend, frontend, integration, or reporting experience.'],
      ['Sprint planning', 'Break work into clear tasks with priorities, acceptance criteria, and delivery checkpoints.'],
      ['Development and review', 'Build, test, review, and document changes before deployment.'],
      ['Ongoing support', 'Continue with maintenance, enhancements, and optimization as your Odoo roadmap evolves.'],
    ],
    industries: ['ERP consultants needing delivery support', 'Manufacturers', 'eCommerce teams', 'Retail operations', 'SaaS companies', 'Agencies with Odoo projects'],
    whyChoose: [
      'Odoo developers supported by business analysts and senior technical leads.',
      'Flexible engagement for one-time projects, ongoing support, or dedicated capacity.',
      'Experience with custom modules, integrations, reports, performance, and Odoo migrations.',
      'Clear communication for founders, operations teams, agencies, and technical stakeholders.',
    ],
    expertise: ['Python', 'Odoo ORM', 'QWeb', 'XML views', 'JavaScript', 'PostgreSQL', 'REST APIs', 'Odoo.sh', 'Git workflows'],
    faqs: [
      ['Can I hire Odoo developers on a dedicated basis?', 'Yes. Hegrix can support dedicated Odoo development for ongoing feature work, integrations, reports, maintenance, and optimization.'],
      ['What can Odoo developers build?', 'Odoo developers can build custom modules, dashboards, reports, workflows, API integrations, website features, automation, and migration utilities.'],
      ['Do your developers work with our existing team?', 'Yes. We can collaborate with internal teams, agencies, ERP consultants, or product managers using your preferred workflow and communication process.'],
      ['Can you review existing Odoo code?', 'Yes. We can audit custom modules, performance issues, technical debt, integration problems, and upgrade readiness before making changes.'],
    ],
    cta: 'Hire Odoo developers',
    keywordTargets: ['hire Odoo developers', 'dedicated Odoo developers', 'Odoo developer for hire', 'Odoo Python developer', 'Odoo development company'],
    imageIdeas: ['Developer working on ERP dashboard', 'Code review with ERP screens', 'Remote dedicated development team'],
    schemaTypes: ['Service', 'FAQPage', 'BreadcrumbList'],
  },
  'customization-services': {
    seoTitle: 'Odoo Customization Services | Custom Modules, Workflows & Reports | Hegrix',
    metaDescription: 'Customize Odoo for your business with custom modules, workflows, reports, dashboards, integrations, automation, and role-based ERP improvements.',
    slug: '/services/odoo/customization-services',
    h1: 'Odoo Customization Services for workflows that fit your business',
    eyebrow: 'Odoo Customization Services',
    hero: 'Adapt Odoo to the way your company sells, buys, manufactures, fulfills, reports, and supports customers without making the system harder to maintain.',
    overview: 'Odoo is powerful because it is flexible, but customization must be handled carefully. Hegrix helps companies customize Odoo modules, workflows, reports, approvals, dashboards, portals, and integrations so the ERP supports real business needs without becoming fragile.',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40',
    icon: Workflow,
    stats: [
      ['Workflow fit', 'custom logic for real operations'],
      ['Cleaner reporting', 'dashboards and reports leaders can use'],
      ['Maintainable code', 'customizations planned for upgrades'],
    ],
    benefits: [
      ['Match unique workflows', 'Customize sales, purchase, inventory, manufacturing, accounting, CRM, and service flows around actual business rules.'],
      ['Improve team adoption', 'Make screens, forms, approvals, and dashboards easier for users to understand and follow.'],
      ['Automate repetitive work', 'Reduce manual updates, notifications, handoffs, and duplicate data entry.'],
      ['Protect long-term stability', 'Build customizations with maintainability, documentation, and future upgrades in mind.'],
    ],
    process: [
      ['Workflow audit', 'Understand current Odoo usage, gaps, manual workarounds, reports, and user pain points.'],
      ['Customization blueprint', 'Define what should be configured, customized, automated, integrated, or left standard.'],
      ['Module development', 'Build custom modules, fields, views, reports, dashboards, and workflow logic.'],
      ['Testing and user review', 'Validate behavior with real scenarios before production release.'],
      ['Release and documentation', 'Deploy cleanly, document changes, and train users on the updated flow.'],
    ],
    industries: ['Manufacturing', 'Retail', 'Wholesale', 'eCommerce', 'Field service', 'Professional services'],
    whyChoose: [
      'Balanced approach that avoids unnecessary customization when standard Odoo can solve the need.',
      'Strong understanding of module relationships, reporting, permissions, and upgrade impact.',
      'User-focused improvements that make Odoo easier for teams to adopt.',
      'Custom development backed by testing, documentation, and support.',
    ],
    expertise: ['Custom Odoo modules', 'Automated actions', 'Server actions', 'QWeb reports', 'Portal customization', 'Approval workflows', 'Dashboards', 'API integrations'],
    faqs: [
      ['Can Odoo be customized for our exact workflow?', 'Yes. Odoo can be customized with fields, views, modules, reports, automation, approvals, portals, and integrations to support specific business workflows.'],
      ['Will customization make Odoo difficult to upgrade?', 'Poor customization can make upgrades harder. We plan customizations carefully, document changes, and avoid unnecessary code when configuration is enough.'],
      ['Can you customize Odoo reports and dashboards?', 'Yes. We can create custom PDF reports, QWeb templates, dashboards, KPIs, list views, filters, and management reporting flows.'],
      ['Do you customize existing Odoo installations?', 'Yes. We can audit your current Odoo setup, identify workflow gaps, and improve an existing implementation without rebuilding everything.'],
    ],
    cta: 'Customize your Odoo workflow',
    keywordTargets: ['Odoo customization services', 'custom Odoo module development', 'Odoo workflow customization', 'Odoo report customization', 'Odoo ERP customization company'],
    imageIdeas: ['Custom ERP dashboard UI', 'Workflow automation diagram', 'Operations team reviewing Odoo reports'],
    schemaTypes: ['Service', 'FAQPage', 'BreadcrumbList'],
  },
  'support-maintenance-services': {
    seoTitle: 'Odoo Support & Maintenance Services | ERP Helpdesk & Optimization | Hegrix',
    metaDescription: 'Keep Odoo stable with support and maintenance services for bug fixes, performance, upgrades, user help, integrations, security, and ongoing ERP improvements.',
    slug: '/services/odoo/support-maintenance-services',
    h1: 'Odoo Support & Maintenance Services that keep ERP running smoothly',
    eyebrow: 'Odoo Support & Maintenance',
    hero: 'Get reliable Odoo support for bug fixes, user questions, performance issues, integrations, upgrades, reports, and ongoing ERP optimization.',
    overview: 'Odoo needs ongoing care after launch. Hegrix provides Odoo support and maintenance for companies that want faster issue resolution, cleaner workflows, better reporting, stable integrations, and continuous ERP improvement without overloading internal teams.',
    heroImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72',
    icon: Headphones,
    stats: [
      ['24h response', 'for qualified business inquiries'],
      ['Continuous care', 'fixes, updates, training, and optimization'],
      ['Less disruption', 'planned maintenance and release discipline'],
    ],
    benefits: [
      ['Resolve issues faster', 'Get help with errors, broken workflows, report problems, access issues, and user questions.'],
      ['Protect system stability', 'Maintain custom modules, integrations, automations, and data flows with careful change management.'],
      ['Improve performance', 'Identify slow screens, heavy reports, database issues, and inefficient workflows that affect productivity.'],
      ['Keep improving Odoo', 'Turn user feedback into small enhancements that make the ERP more valuable over time.'],
    ],
    process: [
      ['Support audit', 'Review your Odoo version, hosting, modules, custom code, integrations, and recurring issues.'],
      ['Support plan setup', 'Define response expectations, ticket categories, communication channels, and priority rules.'],
      ['Issue resolution', 'Fix bugs, answer user questions, adjust workflows, update reports, and stabilize integrations.'],
      ['Maintenance releases', 'Plan updates, test changes, and deploy improvements with minimal disruption.'],
      ['Optimization roadmap', 'Recommend enhancements that improve adoption, reporting, automation, and long-term ERP value.'],
    ],
    industries: ['Manufacturing', 'Retail', 'eCommerce', 'Wholesale', 'Services', 'Companies with existing Odoo installations'],
    whyChoose: [
      'Support team that understands custom development, functional workflows, and business urgency.',
      'Structured ticket handling for bugs, enhancements, integrations, reports, and user support.',
      'Maintenance approach focused on stability, documentation, and continuous improvement.',
      'Ability to support both standard Odoo and customized Odoo environments.',
    ],
    expertise: ['Bug fixes', 'Performance tuning', 'Version upgrades', 'User support', 'Report fixes', 'Integration monitoring', 'Security updates', 'Odoo.sh support'],
    faqs: [
      ['What is included in Odoo support and maintenance?', 'Odoo support can include bug fixes, user help, custom module maintenance, performance improvements, report updates, integration support, upgrades, and ongoing workflow optimization.'],
      ['Can you support an Odoo system built by another vendor?', 'Yes. We can audit an existing Odoo system, understand the configuration and custom code, then provide maintenance and improvement support.'],
      ['Do you offer monthly Odoo support plans?', 'Yes. Support can be structured as monthly maintenance, dedicated hours, or project-based support depending on the amount and urgency of work.'],
      ['Can you help with Odoo performance issues?', 'Yes. We review slow reports, heavy workflows, database usage, custom code, integrations, and hosting setup to identify performance improvements.'],
    ],
    cta: 'Get reliable Odoo support',
    keywordTargets: ['Odoo support services', 'Odoo maintenance services', 'Odoo ERP support company', 'Odoo bug fixing services', 'monthly Odoo support'],
    imageIdeas: ['ERP support dashboard', 'Customer success team monitoring tickets', 'Odoo maintenance checklist'],
    schemaTypes: ['Service', 'FAQPage', 'BreadcrumbList'],
  },
};

const legacySlugMap = {
  'erp-implementation': 'implementation-services',
  implementation: 'implementation-services',
  migration: 'migration-services',
  customization: 'customization-services',
  support: 'support-maintenance-services',
};

const serviceLinks = [
  ['Odoo Migration Services', '/services/odoo/migration-services'],
  ['Odoo Implementation Services', '/services/odoo/implementation-services'],
  ['Hire Odoo Developers', '/services/odoo/hire-odoo-developers'],
  ['Odoo Customization Services', '/services/odoo/customization-services'],
  ['Odoo Support & Maintenance Services', '/services/odoo/support-maintenance-services'],
];

function buildJsonLd(page) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.eyebrow,
        description: page.metaDescription,
        url: `https://hegrix.com${page.slug}`,
        provider: {
          '@type': 'Organization',
          name: 'Hegrix',
          url: 'https://hegrix.com',
        },
        areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Global'],
        serviceType: page.eyebrow,
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'SMBs, enterprises, startups, manufacturers, retailers, and eCommerce businesses',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hegrix.com/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://hegrix.com/services' },
          { '@type': 'ListItem', position: 3, name: page.eyebrow, item: `https://hegrix.com${page.slug}` },
        ],
      },
    ],
  };

}

function OdooServicePage({ page }) {
  const Icon = page.icon;
  const faqItems = page.faqs.map(([question, answer]) => ({ question, answer }));

  return (
    <>
      <Helmet>
        <title>{page.seoTitle}</title>
        <meta name="description" content={page.metaDescription} />
        <link rel="canonical" href={`https://hegrix.com${page.slug}`} />
        <script type="application/ld+json">{JSON.stringify(buildJsonLd(page))}</script>
      </Helmet>

      <div className="fixed bottom-5 right-5 z-40 hidden md:block">
        <LeadModalButton
          className="rounded-full shadow-xl"
          title={page.h1}
          serviceInterest={page.eyebrow}
          submitText="Book Odoo Consultation"
        >
          Book Odoo Consultation
        </LeadModalButton>
      </div>

      <section className="pt-28 pb-20 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={[{ label: 'Services', path: '/services' }, { label: page.eyebrow, path: page.slug }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-background/85 mb-6">
                <Icon className="w-4 h-4 text-primary" />
                {page.eyebrow}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight text-balance mb-6">
                {page.h1}
              </h1>
              <p className="text-lg md:text-xl text-background/75 leading-relaxed max-w-3xl mb-8">
                {page.hero}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <LeadModalButton
                  size="lg"
                  className="rounded-full h-12 px-7"
                  title={page.h1}
                  serviceInterest={page.eyebrow}
                  submitText={page.cta}
                >
                  {page.cta}
                </LeadModalButton>
                <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 bg-white/5 border-white/15 text-background hover:bg-white/10 hover:text-background">
                  <Link to="/services">Explore Odoo Services</Link>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-lg border border-white/10 bg-white/5 p-5 shadow-2xl">
                <img src={page.heroImage} alt={`${page.eyebrow} planning and execution`} className="aspect-[4/3] w-full rounded-md object-cover mb-5" />
                <div className="grid grid-cols-1 gap-3">
                  {page.stats.map(([value, label]) => (
                    <div key={value} className="rounded-md bg-white/5 border border-white/10 p-4">
                      <div className="font-heading text-xl font-bold text-background">{value}</div>
                      <p className="text-sm text-background/65">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Service overview</p>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-5 text-balance">Enterprise-grade Odoo services built around your operation</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{page.overview}</p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
              {page.benefits.map(([title, text]) => (
                <div key={title} className="rounded-lg border border-border/70 bg-card p-6 shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-primary mb-4" />
                  <h3 className="text-xl font-semibold font-heading mb-2">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Process and workflow</p>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">A clear Odoo delivery process from discovery to launch</h2>
            <p className="text-muted-foreground text-lg">Every engagement is structured for speed, visibility, testing, and adoption.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {page.process.map(([title, text], index) => (
              <div key={title} className="rounded-lg bg-background border border-border/70 p-5 shadow-sm">
                <div className="text-sm font-bold text-primary mb-4">0{index + 1}</div>
                <h3 className="font-heading font-semibold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="rounded-lg border border-border/70 p-7 shadow-sm">
              <Factory className="w-7 h-7 text-primary mb-5" />
              <h2 className="text-2xl font-bold font-heading mb-4">Industries served</h2>
              <div className="flex flex-wrap gap-2">
                {page.industries.map((industry) => (
                  <span key={industry} className="rounded-full border border-border bg-muted/40 px-3 py-1 text-sm text-muted-foreground">{industry}</span>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border/70 p-7 shadow-sm">
              <Layers3 className="w-7 h-7 text-primary mb-5" />
              <h2 className="text-2xl font-bold font-heading mb-4">Technologies and expertise</h2>
              <div className="flex flex-wrap gap-2">
                {page.expertise.map((item) => (
                  <span key={item} className="rounded-full border border-border bg-muted/40 px-3 py-1 text-sm text-muted-foreground">{item}</span>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border/70 p-7 shadow-sm">
              <ShieldCheck className="w-7 h-7 text-primary mb-5" />
              <h2 className="text-2xl font-bold font-heading mb-4">Trust signals</h2>
              <div className="space-y-3">
                {['Senior delivery team', 'Clear documentation', 'SEO-ready page structure', 'Post-launch support'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-muted-foreground">
                    <BadgeCheck className="w-4 h-4 text-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Why choose Hegrix</p>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-5 text-balance">Consultative Odoo expertise for teams that need dependable ERP outcomes</h2>
              <p className="text-background/70 text-lg leading-relaxed">We combine Odoo functional knowledge, technical development, SEO-aware page planning, and practical launch support so your ERP investment supports real business growth.</p>
            </div>
            <div className="space-y-4">
              {page.whyChoose.map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border border-white/10 bg-white/5 p-4">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-background/80">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">FAQ</p>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-5">Questions buyers ask before choosing an Odoo partner</h2>
              <p className="text-muted-foreground text-lg">Short answers written for featured snippets, sales clarity, and real buyer intent.</p>
            </div>
            <div className="lg:col-span-7">
              <FAQItem faqs={faqItems} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="rounded-lg bg-foreground text-background p-8 md:p-10">
              <Clock className="w-8 h-8 text-primary mb-6" />
              <h2 className="text-3xl font-bold font-heading mb-4">{page.cta}</h2>
              <p className="text-background/75 text-lg leading-relaxed mb-8">Tell us about your Odoo goals, current systems, timeline, and operational bottlenecks. We will respond with a practical next step.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {['Free discovery call', 'Clear scope review', 'Commercial intent SEO page structure', 'Ongoing support options'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-background/80">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                {['Book Odoo Consultation', 'Request Odoo Audit', 'Get Implementation Estimate'].map((text) => (
                  <LeadModalButton
                    key={text}
                    variant={text === 'Book Odoo Consultation' ? 'default' : 'outline'}
                    className="rounded-full bg-white/5 border-white/15 text-background hover:bg-white/10 hover:text-background"
                    title={page.h1}
                    serviceInterest={page.eyebrow}
                    submitText={text}
                  >
                    {text}
                  </LeadModalButton>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border/70 bg-card p-8 md:p-10 shadow-xl">
              <h2 className="text-2xl font-bold font-heading mb-6">Request an Odoo consultation</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background border-t border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div>
              <h2 className="text-2xl font-bold font-heading mb-4">Internal link suggestions</h2>
              <div className="space-y-3">
                {serviceLinks.filter(([, href]) => href !== page.slug).map(([label, href]) => (
                  <Link key={href} to={href} className="flex items-center justify-between rounded-lg border border-border/70 px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary">
                    {label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading mb-4">SEO keyword targets</h2>
              <div className="flex flex-wrap gap-2">
                {page.keywordTargets.map((keyword) => (
                  <span key={keyword} className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">{keyword}</span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading mb-4">Schema and image ideas</h2>
              <p className="text-sm text-muted-foreground mb-3">Suggested schema: {page.schemaTypes.join(', ')}</p>
              <div className="space-y-2">
                {page.imageIdeas.map((idea) => (
                  <div key={idea} className="text-sm text-muted-foreground flex gap-2">
                    <BarChart3 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    {idea}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function GenericServicePage({ category, slug }) {
  const serviceName = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
  const faqs = [
    { question: `How long does a typical ${serviceName} project take?`, answer: 'Depending on complexity, projects typically range from 4 to 12 weeks. We provide a detailed timeline during discovery.' },
    { question: `Do you provide post-launch support for ${categoryName}?`, answer: 'Yes, we offer support packages including monitoring, updates, and priority fixes.' },
    { question: 'Can you integrate with our existing systems?', answer: 'Yes. We build custom APIs and middleware to connect modern platforms with existing infrastructure.' },
  ];

  return (
    <>
      <Helmet>
        <title>{`${serviceName} Services | Hegrix ${categoryName} Experts`}</title>
        <meta name="description" content={`Hire Hegrix for ${serviceName.toLowerCase()} services, including strategy, implementation, integrations, testing, launch support, and maintenance.`} />
        <link rel="canonical" href={`https://hegrix.com/services/${category}/${slug}`} />
      </Helmet>
      <section className="pt-28 pb-20 bg-muted/30 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav />
          <div className="max-w-3xl mt-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">{categoryName} Services</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 text-balance">{serviceName}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">Build a reliable {serviceName.toLowerCase()} solution with clear architecture, smooth integrations, and ongoing support from a senior delivery team.</p>
            <LeadModalButton
              size="lg"
              className="rounded-full px-8"
              title={`Let’s Discuss Your ${serviceName} Project`}
              serviceInterest={`${categoryName} ${serviceName}`}
              submitText="Book Strategy Call"
            >
              Book Strategy Call
            </LeadModalButton>
          </div>
        </div>
      </section>
      <section className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-heading mb-10 text-center">Frequently Asked Questions</h2>
          <FAQItem faqs={faqs} />
        </div>
      </section>
    </>
  );
}

export default function ServiceDetailPage() {
  const { category, slug } = useParams();
  const normalizedSlug = legacySlugMap[slug] || slug;
  const odooPage = category === 'odoo' ? odooPages[normalizedSlug] : null;

  if (odooPage) {
    return <OdooServicePage page={odooPage} />;
  }

  return <GenericServicePage category={category} slug={slug} />;
}
