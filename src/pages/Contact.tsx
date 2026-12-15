import { useState, useMemo, useEffect } from "react";
import { AXO_ORG_ID } from "@/lib/constants";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Plus, Minus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sanitizeInput } from "@/utils/validation";
import { trackEvent as trackMetaEvent } from "@/lib/metaTracking";
import { submitPublicLead, PUBLIC_LEAD_ERROR } from "@/lib/public-lead";
import LeadHoneypot, { usePublicLeadGuard } from "@/components/shared/LeadHoneypot";
import AdsConsentNotice from "@/components/shared/AdsConsentNotice";

const projectSteps = [
  {
    title: "Reach Out",
    body: "Call, text, or fill out the online form to request your free estimate. Expect a response within minutes, not a callback days later."
  },
  {
    title: "Walkthrough and Proposal",
    body: "Someone walks the property with you, asks the right questions about your floors and goals, and hands you real pricing in writing before they leave."
  },
  {
    title: "Prep and Protection",
    body: "Furniture, adjacent surfaces, and the surrounding area get properly protected, and the subfloor gets inspected and prepped before any work begins. Skipping this step is where most bad flooring jobs start."
  },
  {
    title: "Installation and Communication",
    body: "The crew works around your schedule and keeps you in the loop, so you're never guessing what stage the project is at — from install or sanding through the final finish coat."
  },
  {
    title: "Final Walkthrough",
    body: "Nothing gets marked complete until you've walked the finished floor yourself and signed off in person."
  }
];

// Retry once so a transient chunk failure does not lose the lead.
const loadSupabaseClient = () =>
  import("@/integrations/supabase/client").catch(() => import("@/integrations/supabase/client"));

const Contact = () => {
  const { toast } = useToast();
  const guard = usePublicLeadGuard();
  // Warm the client after hydration so the submit does not wait for it.
  useEffect(() => { void loadSupabaseClient().catch(() => undefined); }, []);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [openStep, setOpenStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || success) return;
    if (guard.shouldIgnore()) { setSuccess(true); return; }
    setSubmitError("");

    if (!formData.name.trim() || !formData.message.trim()) {
      toast({
        title: "Required fields missing",
        description: "Please fill in your name and your question",
        variant: "destructive"
      });
      return;
    }
    // The lead RPC rejects a lead with neither email nor phone, so ask for one before sending.
    if (!formData.email.trim() && !formData.phone.trim()) {
      toast({
        title: "How can we reach you?",
        description: "Please add your email or phone so we can reply",
        variant: "destructive"
      });
      return;
    }
    setIsSubmitting(true);
    try {
      // Loaded in the browser only: the Supabase client touches localStorage at import, which the server render cannot.
      const { supabase } = await loadSupabaseClient();
      const leadId = await submitPublicLead(supabase, {
        name: sanitizeInput(formData.name), email: sanitizeInput(formData.email),
        phone: sanitizeInput(formData.phone), message: sanitizeInput(formData.message),
        services: [], source: "contact",
      });
      // The single lead email is sent by FloorPRO when the lead is saved.
      trackMetaEvent("Lead", { content_name: "contact-form" }, {
        email: formData.email,
        phone: formData.phone,
        name: formData.name,
        leadId,
      });

      toast({
        title: "Thank you for contacting us!",
        description: "We'll get back to you as soon as we can."
      });

      setSuccess(true);
    } catch (error: any) {
      setSubmitError(PUBLIC_LEAD_ERROR);
      toast({
        title: "Error",
        description: "Please try again or call or text (732) 351-8653",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = useMemo(() => {
    const hasContact = formData.email.trim().length > 0 || formData.phone.trim().length > 0;
    return formData.name.trim().length > 0 && formData.message.trim().length > 0 && hasContact && !isSubmitting;
  }, [formData.name, formData.message, formData.email, formData.phone, isSubmitting]);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero — Ready To Get Started? */}
      <section className="navy-gradient text-white relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 sm:py-24 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-5">
            Ready To Get Started?
          </h1>
          <p className="text-white/85 max-w-2xl mx-auto text-base sm:text-lg mb-8">
            We're excited to hear about your project! Reach out using the link below, and let's discuss how AXO Floors can bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild className="gold-gradient hover:scale-105 transition-bounce text-base sm:text-lg px-8 py-5 h-auto min-h-[48px] text-black font-semibold w-full sm:w-auto">
              <a href="/get-started" className="flex items-center justify-center gap-2">
                Free Estimate Request
              </a>
            </Button>
            <Button asChild variant="outline" className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-navy text-base sm:text-lg px-8 py-5 h-auto min-h-[48px] font-semibold w-full sm:w-auto">
              <a href="tel:(732) 351-8653" className="flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                (732) 351-8653
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Simple question form */}
      <section className="py-14 sm:py-20 bg-grey-light">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mb-3">
                Have A Question?
              </h2>
              <p className="text-grey text-base sm:text-lg">
                If you have a question aside from estimate inquiries, fill out this form and we'll be in touch as soon as we can!
              </p>
            </div>

            {success ? <p role="status" className="text-center text-navy">Thank you for contacting us! We'll get back to you as soon as we can.</p> : <form onSubmit={handleSubmit} className="bg-navy rounded-2xl p-6 sm:p-8 space-y-5 shadow-elegant">
              <LeadHoneypot guard={guard} />
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">Name <span className="text-white/60">(required)</span></Label>
                <Input
                  id="name"
                  placeholder="Full name"
                  required
                  className="h-12 bg-white/95 border-0"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <p id="contact-reach-hint" className="text-sm text-white/60 sm:col-span-2 -mb-2">Email or phone (one is required)</p>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    aria-describedby="contact-reach-hint"
                    placeholder="your@email.com"
                    className="h-12 bg-white/95 border-0"
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    aria-describedby="contact-reach-hint"
                    placeholder="(732) 555-0123"
                    className="h-12 bg-white/95 border-0"
                    value={formData.phone}
                    onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-white">How can we help? <span className="text-white/60">(required)</span></Label>
                <Textarea
                  id="message"
                  required
                  placeholder="Type your question here..."
                  className="min-h-[140px] resize-none bg-white/95 border-0"
                  value={formData.message}
                  onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                />
              </div>

              {submitError && <p role="alert" className="text-destructive">{submitError}</p>}
              <AdsConsentNotice className="text-white/70" />

              <Button
                type="submit"
                disabled={!isFormValid}
                className="gold-gradient text-black font-semibold px-10 h-12 text-base rounded-full hover:scale-105 transition-bounce disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </Button>
            </form>}
          </div>
        </div>
      </section>

      {/* How AXO Floors Project Works */}
      <section className="navy-gradient text-white relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
            {/* Left: title + CTAs */}
            <div className="lg:col-span-2 lg:sticky lg:top-24">
              <p className="text-gold font-heading font-bold uppercase tracking-[0.25em] text-xs sm:text-sm mb-3">
                The AXO Process
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase leading-[1.1]">
                How{" "}
                <span className="text-gold">
                  AXO Floors
                </span>{" "}
                Project Works
              </h2>
              <div className="mt-6 h-1 w-16 gold-gradient rounded-full" aria-hidden="true" />
            </div>

            {/* Right: accordion steps */}
            <div className="lg:col-span-3 space-y-3">
              {projectSteps.map((step, index) => {
                const isOpen = openStep === index;
                return (
                  <div
                    key={step.title}
                    className={`rounded-xl overflow-hidden transition-colors ${
                      isOpen ? "bg-white/15" : "bg-white/90"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenStep(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className={`w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 text-left font-heading font-bold uppercase text-base sm:text-lg transition-colors ${
                        isOpen ? "text-white" : "text-navy"
                      }`}
                    >
                      <span className="flex items-center gap-3 sm:gap-4">
                        <span className={isOpen ? "text-white/70" : "text-gold"}>{index + 1}.</span>
                        {step.title}
                      </span>
                      <span
                        className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full ${
                          isOpen ? "text-white" : "text-gold"
                        }`}
                      >
                        {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-7 pb-5 sm:pb-6 -mt-1">
                        <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-2xl">
                          {step.body}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
