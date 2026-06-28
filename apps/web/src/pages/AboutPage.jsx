import React from 'react';
import { Helmet } from 'react-helmet';
import FeatureCard from '@/components/FeatureCard';
import { Target, Eye, Award, Users, TrendingUp, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const expertise = [
    { icon: Award, title: 'Platform expertise', description: 'Specialists in Odoo ERP, Shopify commerce, Laravel SaaS, integrations, custom portals, and business workflow automation.' },
    { icon: Users, title: 'Senior delivery team', description: 'Product-minded consultants, designers, and engineers who understand architecture, usability, buyer psychology, and operational outcomes.' },
    { icon: TrendingUp, title: 'Growth-focused builds', description: 'Every implementation is shaped around speed, stability, search visibility, conversion, and measurable business efficiency.' },
    { icon: Shield, title: 'Long-term partner', description: 'Transparent communication, maintainable code, documentation, support, and optimization that continue after launch.' }
  ];

  const metrics = [
    { value: '250+', label: 'Projects delivered' },
    { value: '98%', label: 'Client satisfaction' },
    { value: '15+', label: 'Years in technology' },
    { value: '50+', label: 'Specialists available' }
  ];

  return (
    <>
      <Helmet>
        <title>About Hegrix | Premium ERP, eCommerce, SaaS & Conversion Website Experts</title>
        <meta name="description" content="Learn about Hegrix, a premium development partner for Odoo ERP, Shopify commerce, Laravel SaaS, integrations, SEO-ready websites, and scalable digital platforms." />
        <link rel="canonical" href="https://hegrix.com/about" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                A premium technology partner for companies that need trust, growth, and cleaner operations
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-prose mx-auto">
                Hegrix helps ambitious teams replace scattered tools, weak positioning, and disconnected workflows with premium websites, ERP, commerce, and custom software systems built around how their business actually sells and operates.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1531497684310-0f15276c39ab"
                  alt="Hegrix team planning an ERP and eCommerce implementation"
                  className="rounded-2xl shadow-xl w-full h-auto"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Built for serious digital transformation</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Hegrix was built for companies that need more than a basic website or a one-off app. They need a credible digital presence, dependable systems, clear integrations, and technology decisions that support real revenue and daily operations.
                  </p>
                  <p>
                    Our team brings together ERP consultants, eCommerce developers, Laravel engineers, UI specialists, SEO-aware content thinkers, and support professionals to deliver complete digital platforms.
                  </p>
                  <p>
                    We start by understanding your buyers, workflows, teams, data, and growth goals, then design the simplest durable solution that can be implemented, maintained, and improved over time.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-card rounded-2xl p-8"
              >
                <Target className="w-12 h-12 text-primary mb-6" />
                <h2 className="text-2xl font-bold mb-4">Our mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Build practical, premium, scalable digital platforms that improve customer trust, reduce manual work, connect business data, and give teams the confidence to move faster.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-card rounded-2xl p-8"
              >
                <Eye className="w-12 h-12 text-primary mb-6" />
                <h2 className="text-2xl font-bold mb-4">Our vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Become a trusted technology partner for growing companies that need websites, ERP, commerce, portals, and custom platforms to work together without unnecessary complexity.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Expertise */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Why choose us</h2>
              <p className="text-lg text-muted-foreground max-w-prose mx-auto">
                We combine implementation discipline with buyer clarity and business context, so the finished product is convincing on the front end, reliable behind the scenes, and easier to improve later.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {expertise.map((item, index) => (
                <FeatureCard key={index} {...item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {metric.value}
                  </div>
                  <div className="text-primary-foreground/80">{metric.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
