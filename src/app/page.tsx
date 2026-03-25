"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="grid"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About Us",
          id: "about",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="AquaFlow Plumbing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboardSplit
      background={{
        variant: "cell-wave",
      }}
      logoText="AquaFlow Plumbing"
      description="Your Trusted Local Plumbers for Reliable and Efficient Service. We handle all your plumbing needs with expertise and care."
      buttons={[
        {
          text: "Schedule Service",
          href: "#contact",
        },
        {
          text: "Emergency Repair",
          href: "#contact",
        },
      ]}
      layoutOrder="default"
      imageSrc="http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990729.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "About Our Expert Plumbing Services",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "leak-repair",
          title: "Leak Repair",
          author: "Expert Technicians",
          description: "Swift and efficient detection and repair of all types of leaks, preventing further damage to your home.",
          tags: [
            "Emergency",
            "Residential",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/female-plumber-working-fix-problems-client-s-house_23-2150990725.jpg",
        },
        {
          id: "drain-cleaning",
          title: "Drain Cleaning",
          author: "Certified Professionals",
          description: "Thorough cleaning services to clear blockages and restore optimal flow in your sinks, tubs, and sewer lines.",
          tags: [
            "Preventative",
            "Commercial",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-karting-with-car_1157-24724.jpg",
        },
        {
          id: "water-heater",
          title: "Water Heater Services",
          author: "Specialized Team",
          description: "Installation, repair, and maintenance for all water heater types, ensuring you always have hot water.",
          tags: [
            "Installation",
            "Maintenance",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-working-as-plumber_23-2150746297.jpg",
        },
        {
          id: "emergency-service",
          title: "24/7 Emergency Service",
          author: "Rapid Response",
          description: "Immediate assistance for urgent plumbing issues, available around the clock to minimize disruption.",
          tags: [
            "Urgent",
            "Reliable",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990735.jpg",
        },
      ]}
      title="Comprehensive Plumbing Solutions"
      description="From leaky faucets to major installations, our certified plumbers are equipped to handle any challenge."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="AquaFlow Plumbing saved the day! Quick, professional, and excellent service. They arrived on time and fixed my burst pipe efficiently. Highly recommend!"
      rating={5}
      author="Sarah J., Homeowner"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-vector/male-female-avatars-flat-design_23-2147528437.jpg",
          alt: "Sarah J.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-optimistic-businessman-formalwear_1262-3600.jpg",
          alt: "Michael C.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-woman-with-digital-tablet_329181-20140.jpg",
          alt: "Emily R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/expressive-woman-posing-outdoor_344912-3081.jpg",
          alt: "David K.",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="opacity"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you offer emergency plumbing services?",
          content: "Yes, we provide 24/7 emergency plumbing services for urgent issues like burst pipes, major leaks, and clogged drains. Call us anytime for immediate assistance.",
        },
        {
          id: "2",
          title: "What are your service areas?",
          content: "We proudly serve the greater [Your City/Region] area and surrounding communities. Please contact us to confirm if your location is within our service radius.",
        },
        {
          id: "3",
          title: "How do I schedule an appointment?",
          content: "You can schedule an appointment by calling us directly at [Your Phone Number] or by filling out our online contact form on this page. We'll get back to you promptly.",
        },
        {
          id: "4",
          title: "What payment methods do you accept?",
          content: "We accept various payment methods including major credit cards, debit cards, and bank transfers. Payment plans may be available for larger projects; please inquire.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about our plumbing services, pricing, and scheduling."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get a Free Estimate Today"
      description="Reach out to us for reliable plumbing services. We're here to help you with any plumbing needs."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number (Optional)",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your plumbing needs...",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/solution-top-view-man-plumber-overalls-fixing-breakdown-sink_259150-58267.jpg"
      mediaAnimation="slide-up"
      mediaPosition="right"
      buttonText="Send Request"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "About Us",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="AquaFlow Plumbing"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
