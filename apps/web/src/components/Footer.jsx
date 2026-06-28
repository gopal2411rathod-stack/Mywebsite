import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, Twitter, Github, Facebook } from 'lucide-react';
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const quickLinks = [{
    name: 'About Us',
    path: '/about'
  }, {
    name: 'Careers',
    path: '/careers'
  }, {
    name: 'Blog',
    path: '/blog'
  }, {
    name: 'Contact',
    path: '/contact'
  }];
  const serviceLinks = [{
    name: 'Odoo ERP Implementation',
    path: '/services/odoo/implementation-services'
  }, {
    name: 'Shopify Development',
    path: '/services/shopify/store-setup'
  }, {
    name: 'Laravel Applications',
    path: '/services/laravel/custom-apps'
  }, {
    name: 'B2B Commerce Portals',
    path: '/solutions/ecommerce/b2b-portals'
  }];
  const socialLinks = [{
    icon: Linkedin,
    href: '#',
    label: 'LinkedIn'
  }, {
    icon: Twitter,
    href: '#',
    label: 'Twitter'
  }, {
    icon: Github,
    href: '#',
    label: 'GitHub'
  }, {
    icon: Facebook,
    href: '#',
    label: 'Facebook'
  }];
  return <footer className="bg-card border-t border-border/50 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Intro */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                <span className="font-bold text-lg font-heading">H</span>
              </div>
              <span className="text-xl font-bold font-heading tracking-tight">Hegrix</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm">
              Building Odoo ERP systems, Shopify stores, Laravel applications, marketplaces, and SaaS platforms for growing businesses.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(social => <a key={social.label} href={social.href} aria-label={social.label} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200">
                  <social.icon className="w-4 h-4" />
                </a>)}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-semibold mb-6 font-heading text-foreground">Company</h4>
            <ul className="space-y-4">
              {quickLinks.map(link => <li key={link.path}>
                  <Link to={link.path} className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm">
                    {link.name}
                  </Link>
                </li>)}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold mb-6 font-heading text-foreground">Expertise</h4>
            <ul className="space-y-4">
              {serviceLinks.map(link => <li key={link.path}>
                  <Link to={link.path} className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm">
                    {link.name}
                  </Link>
                </li>)}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold mb-6 font-heading text-foreground">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:hello@hegrix.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-200 text-sm">
                  <Mail className="w-4 h-4" />
                  hello@hegrix.com
                </a>
              </li>
              <li>
                <a href="tel:+917567504045" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-200 text-sm">
                  <Phone className="w-4 h-4" />
                  +91 7567504045
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Hegrix. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>;
}
