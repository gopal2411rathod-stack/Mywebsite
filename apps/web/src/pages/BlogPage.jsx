
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import BlogPostCard from '@/components/BlogPostCard';
import pb from '@/lib/pocketbaseClient';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Odoo', 'Shopify', 'Laravel', 'eCommerce', 'SaaS', 'Enterprise'];

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        let filterStr = '';
        const filters = [];
        
        if (activeCategory !== 'All') {
          filters.push(`category = "${activeCategory}"`);
        }
        if (searchQuery) {
          filters.push(`title ~ "${searchQuery}"`);
        }
        
        if (filters.length > 0) {
          filterStr = filters.join(' && ');
        }

        const records = await pb.collection('blog_posts').getList(1, 12, {
          filter: filterStr,
          sort: '-publish_date',
          $autoCancel: false
        });
        setPosts(records.items);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce search
    const timeoutId = setTimeout(() => {
      fetchPosts();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [activeCategory, searchQuery]);

  return (
    <>
      <Helmet>
        <title>Hegrix Blog | Odoo, Shopify, Laravel & eCommerce Insights</title>
        <meta name="description" content="Read Hegrix insights on Odoo ERP, Shopify development, Laravel applications, eCommerce architecture, SaaS platforms, and digital operations." />
        <link rel="canonical" href="https://hegrix.com/blog" />
      </Helmet>

      <div className="pt-32 pb-16 bg-muted/30 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Insights & Resources</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Practical guidance for ERP, eCommerce, Laravel development, SaaS platforms, and the operational systems behind growing companies.
          </p>
          
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              type="text" 
              placeholder="Search articles..." 
              className="pl-10 h-12 rounded-full bg-background"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full"
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="text-center py-20 text-muted-foreground">Loading articles...</div>
          ) : posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all"
                >
                  <Link to={`/blog/${post.slug || post.id}`} className="block aspect-video overflow-hidden bg-muted">
                    {post.featured_image ? (
                      <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary font-heading">Hegrix Blog</div>
                    )}
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4 text-sm text-muted-foreground">
                      <span className="text-primary font-medium">{post.category}</span>
                      <span>&bull;</span>
                      <span>{new Date(post.publish_date).toLocaleDateString()}</span>
                    </div>
                    <h2 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      <Link to={`/blog/${post.slug || post.id}`}>{post.title}</Link>
                    </h2>
                    <p className="text-muted-foreground line-clamp-3 mb-4">{post.excerpt}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-heading mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
