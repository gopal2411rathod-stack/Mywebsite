import React, { createContext, useContext, useMemo, useState } from 'react';
import { CheckCircle2, Clock, Lock, ShieldCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import pb from '@/lib/pocketbaseClient';
import { cn } from '@/lib/utils';

const LeadModalContext = createContext(null);

const countries = [
  { code: 'IN', flag: 'IN', name: 'India', dial: '+91', pattern: /^\d{10}$/ },
  { code: 'US', flag: 'US', name: 'United States', dial: '+1', pattern: /^\d{10}$/ },
  { code: 'GB', flag: 'GB', name: 'United Kingdom', dial: '+44', pattern: /^\d{9,10}$/ },
  { code: 'AE', flag: 'AE', name: 'United Arab Emirates', dial: '+971', pattern: /^\d{8,9}$/ },
  { code: 'CA', flag: 'CA', name: 'Canada', dial: '+1', pattern: /^\d{10}$/ },
  { code: 'AU', flag: 'AU', name: 'Australia', dial: '+61', pattern: /^\d{9}$/ },
  { code: 'SG', flag: 'SG', name: 'Singapore', dial: '+65', pattern: /^\d{8}$/ },
  { code: 'DE', flag: 'DE', name: 'Germany', dial: '+49', pattern: /^\d{7,12}$/ },
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  country: 'IN',
  company: '',
  message: '',
  consent: false,
  honeypot: '',
};

function getCountry(code) {
  return countries.find((country) => country.code === code) || countries[0];
}

function validate(form) {
  const errors = {};
  const country = getCountry(form.country);
  const phoneDigits = form.phone.replace(/\D/g, '');

  if (!form.name.trim()) errors.name = 'Full name is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Use a valid business email.';
  if (!phoneDigits || !country.pattern.test(phoneDigits)) errors.phone = `Enter a valid ${country.name} mobile number.`;
  if (!form.company.trim()) errors.company = 'Company name is required.';
  if (!form.consent) errors.consent = 'Please confirm permission to contact you.';

  return errors;
}

export function LeadModalProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [context, setContext] = useState({
    title: 'Discuss Your Premium Growth Platform',
    subtitle: 'Tell us what you want to improve. We will review your website, content, ERP, commerce, or software needs and suggest the clearest next step.',
    serviceInterest: 'Odoo Consultation',
    submitText: 'Request Strategy Call',
  });
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedCountry = getCountry(form.country);

  const value = useMemo(() => ({
    openLeadModal: (options = {}) => {
      setContext((prev) => ({ ...prev, ...options }));
      setOpen(true);
      setIsSuccess(false);
      setErrors({});
    },
    closeLeadModal: () => setOpen(false),
  }), []);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || form.honeypot) return;

    setIsSubmitting(true);
    const phone = `${selectedCountry.dial} ${form.phone.replace(/\D/g, '')}`;
    const crmPayload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone,
      company_name: form.company.trim(),
      service_interest: context.serviceInterest,
      message: form.message.trim(),
      source: 'global_cta_modal',
      country: selectedCountry.code,
      submitted_at: new Date().toISOString(),
    };

    try {
      await pb.collection('contact_inquiries').create({
        name: crmPayload.name,
        email: crmPayload.email,
        phone: crmPayload.phone,
        service_interest: crmPayload.service_interest,
        message: `Company: ${crmPayload.company_name}\nCountry: ${crmPayload.country}\nSource: ${crmPayload.source}\n\nRequirements:\n${crmPayload.message || 'Not provided'}`,
      }, { $autoCancel: false });
      setIsSuccess(true);
      setForm(initialForm);
    } catch (error) {
      console.error('Lead modal submission error:', error, crmPayload);
      setErrors({ form: 'We could not submit the form. Please try again or email hello@hegrix.com.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LeadModalContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92dvh] overflow-y-auto border-white/20 bg-background/95 p-0 shadow-2xl backdrop-blur-xl sm:max-w-3xl">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="sticky top-4 ml-auto mr-4 mt-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg transition hover:bg-muted"
            aria-label="Close lead form"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-foreground text-background p-8 md:p-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-background/80">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Secure Odoo consultation
              </div>
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold font-heading leading-tight text-background">
                  {context.title}
                </DialogTitle>
                <DialogDescription className="text-base leading-relaxed text-background/70">
                  {context.subtitle}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-8 space-y-4">
                {[
                  ['Typically responds within 30 minutes', Clock],
                  ['100% secure and confidential', Lock],
                  ['Trusted by growing businesses worldwide', CheckCircle2],
                ].map(([text, Icon]) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-background/80">
                    <Icon className="h-4 w-4 text-primary" />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:p-8">
              {isSuccess ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading mb-3">Your request has been received.</h3>
                  <p className="text-muted-foreground max-w-md mb-8">
                    Our Odoo team will review your requirements and contact you shortly with the best next step.
                  </p>
                  <Button onClick={() => setOpen(false)} className="rounded-full px-7">Close</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <input
                    type="text"
                    tabIndex="-1"
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(event) => updateField('honeypot', event.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <FloatingField label="Full Name" error={errors.name} required>
                    <Input value={form.name} onChange={(event) => updateField('name', event.target.value)} autoComplete="name" className="h-12 bg-background" />
                  </FloatingField>

                  <FloatingField label="Business Email" error={errors.email} required>
                    <Input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} autoComplete="email" className="h-12 bg-background" />
                  </FloatingField>

                  <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-3">
                    <div className="space-y-2">
                      <Label>Country</Label>
                      <Select value={form.country} onValueChange={(value) => updateField('country', value)}>
                        <SelectTrigger className="h-12 bg-background">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.flag} {country.dial}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <FloatingField label={`Mobile Number (${selectedCountry.dial})`} error={errors.phone} required>
                      <Input inputMode="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} autoComplete="tel-national" className="h-12 bg-background" />
                    </FloatingField>
                  </div>

                  <FloatingField label="Company Name" error={errors.company} required>
                    <Input value={form.company} onChange={(event) => updateField('company', event.target.value)} autoComplete="organization" className="h-12 bg-background" />
                  </FloatingField>

                  <FloatingField label="Project Description / Requirements">
                    <Textarea value={form.message} onChange={(event) => updateField('message', event.target.value)} rows={4} className="resize-none bg-background" />
                  </FloatingField>

                  <div className="flex items-start gap-3 rounded-lg border border-border/70 bg-muted/30 p-4">
                    <Checkbox id="lead-consent" checked={form.consent} onCheckedChange={(checked) => updateField('consent', Boolean(checked))} />
                    <div>
                      <Label htmlFor="lead-consent" className="text-sm leading-relaxed">
                        I agree that Hegrix may contact me about this request. My information will be handled securely.
                      </Label>
                      {errors.consent && <p className="mt-1 text-sm text-destructive">{errors.consent}</p>}
                    </div>
                  </div>

                  {errors.form && <p className="text-sm text-destructive">{errors.form}</p>}

                  <Button type="submit" disabled={isSubmitting} size="lg" className="h-12 w-full rounded-full text-base shadow-lg shadow-primary/20">
                    {isSubmitting ? 'Submitting...' : context.submitText}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    Typically responds within 30 minutes. 100% secure and confidential.
                  </p>
                </form>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </LeadModalContext.Provider>
  );
}

function FloatingField({ label, error, required = false, children }) {
  return (
    <div className="space-y-2">
      <Label className={cn('text-sm font-medium', error && 'text-destructive')}>
        {label}{required && <span className="text-destructive"> *</span>}
      </Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function useLeadModal() {
  const context = useContext(LeadModalContext);
  if (!context) {
    throw new Error('useLeadModal must be used within LeadModalProvider');
  }
  return context;
}

export function LeadModalButton({
  children,
  className,
  variant = 'default',
  size = 'default',
  title,
  subtitle,
  serviceInterest,
  submitText,
  ...props
}) {
  const { openLeadModal } = useLeadModal();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => openLeadModal({ title, subtitle, serviceInterest, submitText })}
      {...props}
    >
      {children}
    </Button>
  );
}
