import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Boxes,
  Building2,
  CheckCircle2,
  Factory,
  Layers3,
  Repeat,
  ShoppingCart,
  Store,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LeadModalButton } from '@/components/LeadModal';

export const odooSolutions = [
  {
    icon: ShoppingCart,
    title: 'Odoo eCommerce Growth Platform',
    eyebrow: 'eCommerce',
    description: 'Launch a connected Odoo eCommerce operation where storefront, products, inventory, pricing, payments, fulfillment, and customer data work from one ERP foundation. Built for brands that need stronger conversion paths, cleaner order management, and scalable digital commerce without disconnected tools slowing growth.',
    benefits: ['Unified product and inventory data', 'Faster quote-to-order workflows', 'SEO-ready catalog architecture', 'Real-time commerce reporting'],
    cta: 'Build connected commerce',
    link: '/solutions/ecommerce/odoo-ecommerce',
    iconStyle: 'Premium cart icon with catalog, order, and ERP data layers.',
    layout: 'Large featured card with storefront visual, benefit chips, and primary CTA.',
    keywords: ['Odoo eCommerce development', 'Odoo eCommerce integration', 'ERP eCommerce solutions', 'Odoo online store development'],
    internalLinks: ['/services/odoo/implementation-services', '/services/odoo/customization-services', '/solutions/enterprise/inventory'],
    hover: 'Connect storefront, stock, orders, and reporting.',
    value: 'Turn Odoo into a revenue-focused commerce system that supports digital growth and operational visibility.',
  },
  {
    icon: Building2,
    title: 'Odoo B2B Customer Portal Solutions',
    eyebrow: 'B2B Portals',
    description: 'Give wholesale buyers, dealers, distributors, and enterprise customers a secure Odoo-powered portal for account pricing, repeat orders, quotes, invoices, approvals, and order history. Designed to reduce sales admin, shorten buying cycles, and create a premium self-service experience for high-value B2B accounts.',
    benefits: ['Account-specific pricing and catalogs', 'Quote, invoice, and reorder workflows', 'Customer self-service access', 'ERP-backed order visibility'],
    cta: 'Create a B2B portal',
    link: '/solutions/ecommerce/b2b-portals',
    iconStyle: 'Secure portal icon with user groups, approvals, and dashboard panels.',
    layout: 'Split card with buyer workflow steps and trust badge row.',
    keywords: ['Odoo B2B portal', 'B2B ecommerce portal development', 'Odoo customer portal', 'wholesale ordering portal'],
    internalLinks: ['/services/odoo/customization-services', '/services/odoo/hire-odoo-developers', '/services/odoo/support-maintenance-services'],
    hover: 'Let customers quote, reorder, and track from one portal.',
    value: 'Reduce manual sales support while giving enterprise buyers the buying experience they expect.',
  },
  {
    icon: Users,
    title: 'Odoo Multi-Vendor Marketplace System',
    eyebrow: 'Multi-vendor Marketplaces',
    description: 'Build a marketplace model on top of Odoo with seller onboarding, vendor catalogs, commission rules, order routing, payouts, product governance, and admin reporting. Ideal for businesses that need marketplace control without losing ERP visibility across inventory, revenue, customers, and operations.',
    benefits: ['Seller onboarding workflows', 'Commission and payout logic', 'Vendor catalog governance', 'Centralized marketplace reporting'],
    cta: 'Plan marketplace operations',
    link: '/solutions/ecommerce/marketplaces',
    iconStyle: 'Marketplace network icon with vendors, products, and central ERP hub.',
    layout: 'Grid card with vendor lifecycle timeline and admin-control highlights.',
    keywords: ['Odoo marketplace development', 'multi vendor marketplace ERP', 'Odoo vendor portal', 'marketplace management system'],
    internalLinks: ['/services/odoo/hire-odoo-developers', '/services/odoo/customization-services', '/solutions/ecommerce/b2b-portals'],
    hover: 'Manage vendors, products, commissions, and orders centrally.',
    value: 'Operate a scalable marketplace with stronger control over sellers, orders, and financial visibility.',
  },
  {
    icon: Repeat,
    title: 'Odoo Subscription Commerce Engine',
    eyebrow: 'Subscription Commerce',
    description: 'Create recurring revenue workflows with Odoo subscription commerce for plans, billing cycles, renewals, customer portals, invoicing, payment follow-ups, and revenue reporting. Built for SaaS, services, memberships, replenishment commerce, and companies moving from one-time sales to predictable recurring revenue.',
    benefits: ['Recurring billing workflows', 'Plan, renewal, and upgrade logic', 'Customer subscription visibility', 'Revenue and churn reporting'],
    cta: 'Design subscription flows',
    link: '/solutions/ecommerce/subscriptions',
    iconStyle: 'Recurring loop icon with billing, renewal, and customer account cues.',
    layout: 'Compact card with recurring revenue metrics and lifecycle badges.',
    keywords: ['Odoo subscription commerce', 'Odoo recurring billing', 'subscription management ERP', 'Odoo membership billing'],
    internalLinks: ['/services/odoo/implementation-services', '/services/odoo/customization-services', '/services/odoo/support-maintenance-services'],
    hover: 'Automate plans, renewals, billing, and revenue visibility.',
    value: 'Build predictable revenue operations with cleaner subscription management and finance alignment.',
  },
  {
    icon: Layers3,
    title: 'Enterprise Odoo ERP Transformation',
    eyebrow: 'Enterprise & ERP',
    description: 'Modernize complex operations with an enterprise Odoo ERP architecture covering finance, sales, CRM, inventory, purchasing, manufacturing, approvals, reporting, integrations, and governance. Designed for leadership teams that need scalable systems, better controls, and a clear ERP roadmap.',
    benefits: ['Enterprise ERP blueprinting', 'Multi-department workflow design', 'Role-based approvals and controls', 'Executive dashboards and reporting'],
    cta: 'Map ERP transformation',
    link: '/solutions/enterprise/erp-transformation',
    iconStyle: 'Enterprise architecture layers with modules, governance, and dashboards.',
    layout: 'Dark premium card with module map and executive value proposition.',
    keywords: ['Odoo ERP solutions', 'enterprise Odoo implementation', 'Odoo ERP consulting', 'business process automation ERP'],
    internalLinks: ['/services/odoo/implementation-services', '/services/odoo/migration-services', '/services/odoo/support-maintenance-services'],
    hover: 'Align departments, data, approvals, and reporting.',
    value: 'Create an ERP foundation that helps leadership control complexity and scale with confidence.',
  },
  {
    icon: Factory,
    title: 'Odoo Manufacturing ERP System',
    eyebrow: 'Manufacturing ERP',
    description: 'Run production with Odoo manufacturing ERP workflows for BOMs, work orders, routing, MRP, quality checks, procurement, inventory, costing, and production reporting. Built for manufacturers that need better planning, fewer stock surprises, and clearer shop-floor visibility.',
    benefits: ['MRP and production planning', 'BOM, routing, and work orders', 'Quality and traceability workflows', 'Inventory and procurement alignment'],
    cta: 'Optimize manufacturing ERP',
    link: '/solutions/enterprise/manufacturing',
    iconStyle: 'Factory icon with production line, stock, and quality checkpoints.',
    layout: 'Process-led card with manufacturing workflow stages.',
    keywords: ['Odoo manufacturing ERP', 'Odoo MRP implementation', 'manufacturing ERP software', 'Odoo production planning'],
    internalLinks: ['/services/odoo/implementation-services', '/services/odoo/customization-services', '/solutions/enterprise/inventory'],
    hover: 'Improve MRP, inventory, work orders, and production reporting.',
    value: 'Help production teams plan better, reduce manual tracking, and improve operational control.',
  },
  {
    icon: Store,
    title: 'Odoo Retail Operations Management',
    eyebrow: 'Retail Management',
    description: 'Connect retail stores, POS, inventory, purchasing, loyalty, customer data, pricing, and reporting with Odoo retail management solutions. Built for retailers that need consistent operations across locations, better stock accuracy, and a unified view of online and offline sales.',
    benefits: ['POS and inventory sync', 'Multi-location retail visibility', 'Pricing and loyalty workflows', 'Unified customer and sales reporting'],
    cta: 'Modernize retail operations',
    link: '/solutions/enterprise/retail',
    iconStyle: 'Retail storefront icon with POS, inventory, and customer data signals.',
    layout: 'Retail dashboard card with location, POS, and stock indicators.',
    keywords: ['Odoo retail management', 'Odoo POS implementation', 'retail ERP solutions', 'multi store inventory management'],
    internalLinks: ['/services/odoo/implementation-services', '/services/odoo/support-maintenance-services', '/solutions/ecommerce/odoo-ecommerce'],
    hover: 'Unify POS, stock, pricing, and customer data.',
    value: 'Give retail teams a connected operating system for stores, stock, and customer experience.',
  },
  {
    icon: Boxes,
    title: 'Odoo Inventory Control & Warehouse System',
    eyebrow: 'Inventory Systems',
    description: 'Improve inventory accuracy with Odoo warehouse workflows for stock moves, barcode operations, replenishment, lots, serial numbers, routes, procurement rules, and reporting. Designed for distributors, retailers, manufacturers, and eCommerce teams that need fewer stockouts and cleaner fulfillment.',
    benefits: ['Real-time stock visibility', 'Barcode and warehouse workflows', 'Reordering and replenishment rules', 'Lot, serial, and route control'],
    cta: 'Improve inventory control',
    link: '/solutions/enterprise/inventory',
    iconStyle: 'Warehouse boxes icon with barcode, route, and stock movement cues.',
    layout: 'Metrics-focused card with stock accuracy and fulfillment benefits.',
    keywords: ['Odoo inventory management', 'Odoo warehouse management', 'inventory ERP system', 'Odoo barcode inventory'],
    internalLinks: ['/services/odoo/implementation-services', '/services/odoo/customization-services', '/solutions/enterprise/manufacturing'],
    hover: 'Track stock, routes, replenishment, and fulfillment clearly.',
    value: 'Reduce stock chaos and give teams reliable inventory data for smarter planning and fulfillment.',
  },
];

export default function OdooSolutionsSection({ compact = false }) {
  return (
    <section className={compact ? 'py-24 bg-muted/30' : 'py-24 bg-background'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Odoo business solutions</p>
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-5 text-balance">
              Enterprise Odoo solutions built for revenue, control, and scale
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Replace generic service cards with clear business outcomes. These Odoo solution sections speak to manufacturers, retailers, wholesalers, distributors, eCommerce brands, and enterprise teams looking for a serious ERP partner.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <LeadModalButton
              size="lg"
              className="rounded-full h-12 px-7"
              title="Talk With Odoo Experts"
              serviceInterest="Odoo Solutions"
              submitText="Book Odoo Strategy Call"
            >
              Book Odoo Strategy Call
            </LeadModalButton>
            <p className="text-sm text-muted-foreground mt-3">Conversion-focused copy, SEO structure, and enterprise UX.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {odooSolutions.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="group rounded-xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">{service.eyebrow}</span>
              </div>

              <h3 className="text-xl font-bold font-heading mb-3 text-balance">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{service.description}</p>

              <div className="space-y-2 mb-6">
                {service.benefits.slice(0, compact ? 3 : 4).map((benefit) => (
                  <div key={benefit} className="flex gap-2 text-sm text-foreground">
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-primary mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-border/60 bg-muted/30 p-4 mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Enterprise value</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.value}</p>
              </div>

              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">SEO targets</p>
                <div className="flex flex-wrap gap-2">
                  {service.keywords.slice(0, 2).map((keyword) => (
                    <span key={keyword} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{keyword}</span>
                  ))}
                </div>
              </div>

              <Button asChild variant="outline" className="w-full justify-between rounded-full group-hover:border-primary group-hover:text-primary">
                <Link to={service.link} title={service.hover}>
                  {service.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.article>
          ))}
        </div>

        {!compact && (
          <div className="mt-12 rounded-xl bg-foreground text-background p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <h3 className="text-2xl md:text-3xl font-bold font-heading mb-3">Need an Odoo solution mapped to your exact business model?</h3>
                <p className="text-background/75 leading-relaxed">
                  We can turn these service sections into dedicated landing pages, proposal flows, and SEO clusters for Odoo implementation, migration, customization, support, marketplaces, portals, manufacturing, retail, and inventory.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <LeadModalButton
                  size="lg"
                  className="rounded-full h-12 px-7"
                  title="Request an Odoo Growth Audit"
                  serviceInterest="Odoo Growth Audit"
                  submitText="Request Proposal"
                >
                  Request Odoo Growth Audit
                </LeadModalButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
