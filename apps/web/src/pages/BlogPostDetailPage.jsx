
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BreadcrumbNav from '@/components/BreadcrumbNav';
import CTASection from '@/components/CTASection';
import pb from '@/lib/pocketbaseClient';

export default function BlogPostDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        // Try fetching by slug first, fallback to ID if needed
        const records = await pb.collection('blog_posts').getList(1, 1, {
          filter: `slug = "${slug}" || id = "${slug}"`,
          $autoCancel: false
        });
        
        if (records.items.length > 0) {
          setPost(records.items[0]);
        } else {
          navigate('/blog');
        }
      } catch (error) {
        console.error("Error fetching post:", error);
        navigate('/blog');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPost();
  }, [slug, navigate]);

  if (isLoading) return <div className="min-h-screen pt-32 text-center">Loading...</div>;
  if (!post) return null;

  return (
    <>
      <Helmet>
        <title>{`${post.title} | Hegrix Blog`}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://hegrix.com/blog/${slug}`} />
      </Helmet>

      <article className="pt-24 pb-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav items={[
            { label: 'Blog', path: '/blog' },
            { label: post.title, path: `/blog/${slug}` }
          ]} />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8"
          >
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {post.category}
              </span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4"/> {new Date(post.publish_date).toLocaleDateString()}</span>
              {post.read_time && <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> {post.read_time} min read</span>}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-8 text-balance leading-tight">
              {post.title}
            </h1>

            {post.author && (
              <div className="flex items-center gap-3 mb-10 pb-10 border-b border-border/50">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{post.author}</p>
                  <p className="text-sm text-muted-foreground">Hegrix Expert</p>
                </div>
              </div>
            )}

            {post.featured_image && (
              <div className="aspect-video rounded-2xl overflow-hidden mb-12 bg-muted">
                <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
              </div>
            )}

            <div 
              className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-heading prose-a:text-primary hover:prose-a:text-primary/80"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.div>
        </div>
      </article>

      <CTASection headline="Need expert help with your project?" />
    </>
  );
}
