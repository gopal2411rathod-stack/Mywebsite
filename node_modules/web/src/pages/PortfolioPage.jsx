
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import CaseStudyCard from '@/components/CaseStudyCard';
import CTASection from '@/components/CTASection';
import pb from '@/lib/pocketbaseClient';

export default function PortfolioPage() {
  const [caseStudies, setCaseStudies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        const records = await pb.collection('case_studies').getFullList({
          sort: '-created',
          $autoCancel: false
        });
        setCaseStudies(records);
      } catch (error) {
        console.error("Error fetching case studies:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCaseStudies();
  }, []);

  return (
    <>
      <Helmet>
        <title>Hegrix Portfolio | ERP, eCommerce & SaaS Case Studies</title>
        <meta name="description" content="Explore Hegrix case studies across Odoo ERP, Shopify eCommerce, Laravel SaaS, marketplaces, B2B portals, and custom software platforms." />
        <link rel="canonical" href="https://hegrix.com/portfolio" />
      </Helmet>

      <div className="pt-32 pb-16 bg-muted/30 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Our Work</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real projects and practical outcomes across ERP, eCommerce, SaaS, portals, and custom business software.
          </p>
        </div>
      </div>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="text-center py-20 text-muted-foreground">Loading case studies...</div>
          ) : caseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {caseStudies.map((study, index) => (
                <CaseStudyCard key={study.id} study={study} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-heading mb-2">No case studies found</h3>
              <p className="text-muted-foreground">Check back soon for our latest work.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection headline="Ready to write your success story?" />
    </>
  );
}
