import React from 'react';
import { motion } from 'framer-motion';

export default function ProcessStep({ number, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-6"
    >
      <div className="flex-shrink-0">
        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
          <span className="text-3xl font-bold text-primary" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {number}
          </span>
        </div>
      </div>
      
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-2 text-balance">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}