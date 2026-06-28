import React from 'react';
import { motion } from 'framer-motion';

export default function PlatformCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-start gap-5 p-6 rounded-2xl bg-muted/50 transition-all hover:bg-muted"
    >
      <div className="flex-shrink-0 w-14 h-14 bg-background rounded-xl flex items-center justify-center shadow-sm text-secondary">
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <h4 className="text-lg font-semibold mb-2 font-heading">{title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}