
import React from 'react';
import { LeadModalButton } from '@/components/LeadModal';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTASection({ 
  headline = "Ready to build a premium platform that converts serious buyers?", 
  description = "Tell us what you want to improve, and we will map the right website, SEO content, ERP, commerce, or custom software approach.", 
  buttonText = "Request Consultation",
  serviceInterest = "Odoo Consultation"
}) {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-foreground text-background shadow-xl rounded-lg p-10 md:p-14 relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-balance">
              {headline}
            </h2>
            <p className="text-lg md:text-xl text-background/75 mb-10 max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
            <LeadModalButton
              size="lg"
              className="h-14 px-10 text-base rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-200"
              title="Discuss Your Premium Growth Platform"
              serviceInterest={serviceInterest}
              submitText={buttonText}
            >
              {buttonText}
              <ArrowRight className="w-5 h-5 ml-2" />
            </LeadModalButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
