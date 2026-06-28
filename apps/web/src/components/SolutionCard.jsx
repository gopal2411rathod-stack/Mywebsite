import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SolutionCard({ title, description, link, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-start rounded-lg border border-border/70 bg-background p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30"
    >
      <h3 className="text-2xl md:text-3xl font-bold mb-4 font-heading text-balance">
        {title}
      </h3>
      <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-prose">
        {description}
      </p>
      <Button variant="outline" className="group" asChild={Boolean(link)}>
        {link ? (
          <Link to={link}>
            Learn More
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <span>
            Learn More
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </Button>
    </motion.div>
  );
}
