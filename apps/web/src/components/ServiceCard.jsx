import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function ServiceCard({ icon: Icon, title, description, link, className, index = 0 }) {
  const cta = (
    <>
      Explore service
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "group flex flex-col justify-between bg-card rounded-lg p-8 border border-border/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30",
        className
      )}
    >
      <div>
        <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-md bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl md:text-2xl font-semibold mb-3 text-balance font-heading">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-8">{description}</p>
      </div>
      
      <div className="mt-auto">
        {link ? (
          <Link to={link} className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
            {cta}
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
            {cta}
          </span>
        )}
      </div>
    </motion.div>
  );
}
