import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

export default function BlogPostCard({ id, title, excerpt, category, publishDate, readTime, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      <div className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="secondary" className="font-medium">
            {category}
          </Badge>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            {readTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {readTime} min read
              </span>
            )}
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-3 text-balance">
          <Link to={`/blog/${id}`} className="hover:text-primary transition-colors duration-200">
            {title}
          </Link>
        </h3>
        
        <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">{excerpt}</p>
        
        <Link 
          to={`/blog/${id}`}
          className="inline-flex items-center gap-2 text-primary font-medium transition-all duration-200 hover:gap-3"
        >
          Read article
        </Link>
      </div>
    </motion.article>
  );
}