
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

export default function CaseStudyCard({ study, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        {study.featured_image ? (
          <img 
            src={study.featured_image} 
            alt={study.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary font-heading text-xl">
            {study.client_name}
          </div>
        )}
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm hover:bg-background">
            {study.industry}
          </Badge>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">
          <Link to={`/portfolio/${study.slug || study.id}`}>
            {study.title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground mb-4 font-medium">Client: {study.client_name}</p>
        
        <div className="mb-6 flex-grow">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-2">Challenge</h4>
          <p className="text-muted-foreground line-clamp-2 mb-4">{study.challenge}</p>
          
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-2">Results</h4>
          <p className="text-primary font-medium line-clamp-2">{study.results}</p>
        </div>
        
        <Link 
          to={`/portfolio/${study.slug || study.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors mt-auto"
        >
          View Case Study
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}
