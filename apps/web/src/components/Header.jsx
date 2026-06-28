
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LeadModalButton } from '@/components/LeadModal';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  const megaMenus = {
    services: {
      title: 'Services',
      path: '/services',
      categories: [
        {
          name: 'Odoo',
          links: [
            { name: 'Odoo Implementation', path: '/services/odoo/implementation-services' },
            { name: 'Odoo Migration', path: '/services/odoo/migration-services' },
            { name: 'Hire Odoo Developers', path: '/services/odoo/hire-odoo-developers' },
            { name: 'Odoo Customization', path: '/services/odoo/customization-services' },
            { name: 'Support & Maintenance', path: '/services/odoo/support-maintenance-services' }
          ]
        },
        {
          name: 'Shopify',
          links: [
            { name: 'Store Setup', path: '/services/shopify/store-setup' },
            { name: 'Custom Theme', path: '/services/shopify/custom-theme' },
            { name: 'App Development', path: '/services/shopify/app-development' },
            { name: 'Headless Commerce', path: '/services/shopify/headless' }
          ]
        },
        {
          name: 'Laravel',
          links: [
            { name: 'Custom Web Apps', path: '/services/laravel/custom-apps' },
            { name: 'API Development', path: '/services/laravel/api-development' },
            { name: 'SaaS Platforms', path: '/services/laravel/saas' },
            { name: 'Legacy Modernization', path: '/services/laravel/modernization' }
          ]
        }
      ]
    },
    solutions: {
      title: 'Solutions',
      path: '/solutions',
      categories: [
        {
          name: 'eCommerce',
          links: [
            { name: 'Odoo eCommerce Growth', path: '/solutions/ecommerce/odoo-ecommerce' },
            { name: 'B2B Customer Portals', path: '/solutions/ecommerce/b2b-portals' },
            { name: 'Marketplace Operations', path: '/solutions/ecommerce/marketplaces' },
            { name: 'Subscription Commerce', path: '/solutions/ecommerce/subscriptions' }
          ]
        },
        {
          name: 'Enterprise & ERP',
          links: [
            { name: 'ERP Transformation', path: '/solutions/enterprise/erp-transformation' },
            { name: 'Manufacturing ERP', path: '/solutions/enterprise/manufacturing' },
            { name: 'Retail Operations', path: '/solutions/enterprise/retail' },
            { name: 'Inventory Control', path: '/solutions/enterprise/inventory' }
          ]
        }
      ]
    }
  };

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-background/95 backdrop-blur-md border-border/40 shadow-sm py-3" 
          : "bg-transparent border-transparent py-5",
        !isScrolled && isHome && "text-white"
      )}
      onMouseLeave={() => setActiveMegaMenu(null)}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group z-50">
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105",
              (!isScrolled && isHome) ? "bg-white text-primary" : "bg-primary text-primary-foreground"
            )}>
              <span className="font-bold text-lg font-heading">H</span>
            </div>
            <span className="text-xl font-bold font-heading tracking-tight">Hegrix</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className={cn("text-sm font-medium transition-colors hover:text-primary", location.pathname === '/' ? "text-primary" : (!isScrolled && isHome) ? "text-white/90" : "text-muted-foreground")}>Home</Link>
            
            {/* Mega Menu Triggers */}
            {Object.entries(megaMenus).map(([key, menu]) => (
              <div 
                key={key}
                className="relative py-4"
                onMouseEnter={() => setActiveMegaMenu(key)}
              >
                <Link 
                  to={menu.path}
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary",
                    location.pathname.startsWith(menu.path) ? "text-primary" : (!isScrolled && isHome) ? "text-white/90" : "text-muted-foreground"
                  )}
                >
                  {menu.title}
                  <ChevronDown className="w-4 h-4" />
                </Link>
              </div>
            ))}

            <Link to="/portfolio" className={cn("text-sm font-medium transition-colors hover:text-primary", location.pathname === '/portfolio' ? "text-primary" : (!isScrolled && isHome) ? "text-white/90" : "text-muted-foreground")}>Portfolio</Link>
            <Link to="/about" className={cn("text-sm font-medium transition-colors hover:text-primary", location.pathname === '/about' ? "text-primary" : (!isScrolled && isHome) ? "text-white/90" : "text-muted-foreground")}>About</Link>
            <Link to="/blog" className={cn("text-sm font-medium transition-colors hover:text-primary", location.pathname === '/blog' ? "text-primary" : (!isScrolled && isHome) ? "text-white/90" : "text-muted-foreground")}>Blog</Link>
            
            <div className="flex items-center gap-4 ml-4">
              <button className={cn("p-2 rounded-full hover:bg-muted/20 transition-colors", (!isScrolled && isHome) ? "text-white" : "text-foreground")}>
                <Search className="w-5 h-5" />
              </button>
              <LeadModalButton 
                size="sm" 
                variant={(!isScrolled && isHome) ? "secondary" : "default"}
                className="font-medium rounded-full px-6"
                title="Discuss Your Premium Growth Platform"
                serviceInterest="Odoo Consultation"
                submitText="Book Strategy Call"
              >
                Book Strategy Call
              </LeadModalButton>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4 z-50">
            <button className={cn("p-2", (!isScrolled && isHome && !isMobileMenuOpen) ? "text-white" : "text-foreground")}>
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn("p-2 rounded-lg transition-colors", (!isScrolled && isHome && !isMobileMenuOpen) ? "text-white" : "text-foreground")}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown */}
        {activeMegaMenu && (
          <div className="hidden lg:block absolute top-full left-0 w-full bg-background border-b border-border shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-4 gap-8">
                <div className="col-span-1 bg-muted/30 p-6 rounded-xl">
                  <h3 className="text-xl font-bold font-heading mb-2">{megaMenus[activeMegaMenu].title}</h3>
                  <p className="text-sm text-muted-foreground mb-6">Explore premium {megaMenus[activeMegaMenu].title.toLowerCase()} for cleaner operations, stronger lead quality, and scalable growth.</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to={megaMenus[activeMegaMenu].path}>View All {megaMenus[activeMegaMenu].title}</Link>
                  </Button>
                </div>
                <div className="col-span-3 grid grid-cols-3 gap-8">
                  {megaMenus[activeMegaMenu].categories.map((category) => (
                    <div key={category.name}>
                      <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                        {category.name}
                      </h4>
                      <ul className="space-y-3">
                        {category.links.map((link) => (
                          <li key={link.path}>
                            <Link 
                              to={link.path}
                              className="text-sm text-muted-foreground hover:text-primary transition-colors block"
                            >
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-[72px] bg-background overflow-y-auto z-40 pb-20">
            <div className="p-4 flex flex-col gap-2">
              <Link to="/" className="text-lg font-medium py-3 border-b border-border">Home</Link>
              
              {Object.entries(megaMenus).map(([key, menu]) => (
                <div key={key} className="py-3 border-b border-border">
                  <Link to={menu.path} className="text-lg font-medium block mb-4">{menu.title}</Link>
                  <div className="pl-4 space-y-6">
                    {menu.categories.map((category) => (
                      <div key={category.name}>
                        <h4 className="font-semibold text-muted-foreground mb-3">{category.name}</h4>
                        <ul className="space-y-3 pl-2">
                          {category.links.map((link) => (
                            <li key={link.path}>
                              <Link to={link.path} className="text-base text-foreground block">{link.name}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              <Link to="/portfolio" className="text-lg font-medium py-3 border-b border-border">Portfolio</Link>
              <Link to="/about" className="text-lg font-medium py-3 border-b border-border">About</Link>
              <Link to="/blog" className="text-lg font-medium py-3 border-b border-border">Blog</Link>
              
              <LeadModalButton
                className="w-full mt-6 h-12 text-base"
                title="Discuss Your Premium Growth Platform"
                serviceInterest="Odoo Consultation"
                submitText="Book Strategy Call"
              >
                Book Strategy Call
              </LeadModalButton>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
