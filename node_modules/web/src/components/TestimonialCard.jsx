import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TestimonialCard({ quote, author, company, featured, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "relative rounded-2xl flex flex-col justify-between",
        featured ? "bg-primary text-primary-foreground p-10 md:p-12 shadow-xl shadow-primary/20" : "bg-card border border-border/50 p-8"
      )}
    >
      <Quote className={cn(
        "w-12 h-12 mb-6 opacity-20",
        featured ? "text-primary-foreground" : "text-primary"
      )} />
      
      <blockquote className={cn(
        "mb-8 leading-relaxed text-balance",
        featured ? "text-xl md:text-2xl font-medium" : "text-lg text-foreground"
      )}>
        "{quote}"
      </blockquote>
      
      <div className="mt-auto flex items-center gap-4">
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg",
          featured ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
        )}>
          {author.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <p className="font-semibold font-heading">{author}</p>
          <p className={cn(
            "text-sm",
            featured ? "text-primary-foreground/80" : "text-muted-foreground"
          )}>{company}</p>
        </div>
      </div>
    </motion.div>
  );
}