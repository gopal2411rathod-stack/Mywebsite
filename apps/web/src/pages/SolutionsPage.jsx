import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LeadModalButton } from '@/components/LeadModal';
import OdooSolutionsSection from '@/components/OdooSolutionsSection';

export default function SolutionsPage() {
  return (
    <>
      <Helmet>
        <title>Premium Odoo Business Solutions | eCommerce, ERP, Retail & Inventory | Hegrix</title>
        <meta name="description" content="Explore premium Odoo business solutions for eCommerce, B2B portals, marketplaces, subscriptions, manufacturing ERP, retail operations, inventory control, and integrated business reporting." />
        <link rel="canonical" href="https://hegrix.com/solutions" />
      </Helmet>

      <section className="pt-32 pb-20 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">Odoo solution architecture for growing businesses</p>
            <h1 className="text-4xl md:text-6xl font-bold font-heading leading-tight text-balance mb-6">
              Premium Odoo solutions that connect sales, operations, inventory, finance, and customer experience
            </h1>
            <p className="text-lg md:text-xl text-background/75 leading-relaxed max-w-3xl mb-8">
              Hegrix helps growing companies plan and implement Odoo systems that reduce manual work, improve decision visibility, connect eCommerce and B2B workflows, and give leadership a more accurate view of the business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <LeadModalButton
                size="lg"
                className="rounded-full h-12 px-7"
                title="Plan Your Odoo Growth System"
                serviceInterest="Odoo Solutions"
                submitText="Book Odoo Strategy Call"
              >
                Book Odoo Strategy Call
              </LeadModalButton>
              <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 bg-white/5 border-white/15 text-background hover:bg-white/10 hover:text-background">
                <Link to="/services/odoo/implementation-services">View Odoo Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <OdooSolutionsSection />
    </>
  );
}
