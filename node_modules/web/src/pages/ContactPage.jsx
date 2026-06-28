
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import FAQItem from '@/components/FAQItem';

export default function ContactPage() {
  const faqs = [
    { question: 'What makes a project a good fit?', answer: 'We are best suited for growth-focused companies that need premium UI, stronger SEO and AEO content, ERP or commerce improvements, integrations, and reliable custom development.' },
    { question: 'Can you improve an existing website?', answer: 'Yes. We can refine positioning, rewrite service pages, improve UX, add answer-ready sections, optimize conversion paths, and connect the website with operational systems.' },
    { question: 'What happens after I submit the form?', answer: 'We review your goals, current website or system, buyer journey, and technical needs. Then we suggest a practical next step, such as a content refresh, platform audit, ERP plan, or development proposal.' },
    { question: 'Do you work with international clients?', answer: 'Yes, we work with clients globally and accommodate time zones for discovery, delivery reviews, launch coordination, and support.' }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Hegrix | Premium Website, Odoo, Shopify & Laravel Consultation</title>
        <meta name="description" content="Contact Hegrix to discuss premium website content, SEO and AEO improvements, Odoo ERP implementation, Shopify development, Laravel applications, integrations, migrations, or support." />
        <link rel="canonical" href="https://hegrix.com/contact" />
      </Helmet>

      <div className="pt-32 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Info Side */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Book a strategy call for a premium website, stronger content, and cleaner systems.</h1>
              <p className="text-lg text-muted-foreground mb-12">
                Tell us where your website, SEO content, ERP, eCommerce, or custom software is holding growth back. We will review the opportunity, identify the fastest trust and conversion wins, and suggest a practical path forward.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-heading text-lg mb-1">Email us</h3>
                    <a href="mailto:hello@hegrix.com" className="text-muted-foreground hover:text-primary transition-colors">hello@hegrix.com</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-heading text-lg mb-1">Call us</h3>
                    <p className="text-muted-foreground">+91 82004 93459</p>
                    <p className="text-muted-foreground">+91 7567504045</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-heading text-lg mb-1">Response time</h3>
                    <p className="text-muted-foreground">Within 24 business hours for qualified inquiries</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-border/50">
                <h3 className="font-semibold font-heading text-xl mb-6">Common Questions</h3>
                <FAQItem faqs={faqs} />
              </div>
            </motion.div>

            {/* Form Side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card border border-border/70 shadow-xl rounded-lg p-8 md:p-10"
            >
              <h2 className="text-2xl font-bold font-heading mb-8">Request a consultation</h2>
              <ContactForm />
            </motion.div>

          </div>
        </div>
      </div>
    </>
  );
}
