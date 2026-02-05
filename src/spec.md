# Specification

## Summary
**Goal:** Build a modern, premium-tech Webquix agency portfolio site with a one-page landing experience, routed case study pages, and a working contact form that stores submissions.

**Planned changes:**
- Implement a consistent dark premium-tech visual system (dark navy/black base, white secondary, electric/gradient blue accent) with strong typographic hierarchy and responsive layout.
- Create a single-page landing layout with smooth-scroll navigation and sections in order: Hero, Trust, Services, Featured Projects, Why Webquix, Testimonials, CTA, Contact, Footer.
- Build the Hero section with the exact provided headline/subheadline, two CTAs (“View Our Work”, “Get Free Consultation”), and a subtle animated/abstract tech background.
- Add Trust section with the exact provided line and a responsive row/grid of at least 5 placeholder logos.
- Add Services section with exactly 6 icon cards and short descriptions for: Website Development, SEO Optimization, Digital Marketing, Social Media Marketing, UI/UX Design, Website Maintenance & Support.
- Add Featured Projects grid (5–6 cards) showing project name, industry, and result-focused description; label demo items “Concept Project”; route each card to a case study page.
- Implement a reusable Case Study page template including: overview, problem, solution, key features, outcomes/results, and desktop & mobile mockups; support direct navigation via stable routes.
- Add Why Webquix section with five highlights: Business-first approach, Clean & fast websites, SEO-ready structure, Transparent communication, Long-term growth mindset.
- Add Testimonials section with at least 3 realistic placeholder testimonial cards.
- Add CTA section with the exact provided headline and button label (“Book a Free Strategy Call”) that scrolls/routes to the contact form.
- Implement Contact section with form fields (Name, Email, Project Type, Message), basic validation, Email + WhatsApp CTAs/links, and location text (India; remote worldwide).
- Wire contact form submission to backend canister to store submissions (name, email, project type, message, timestamp) and return success/error; add backend query method to retrieve submissions (no admin UI).
- Add Footer with brand description, quick links, services list, and social media icons.
- Ensure site-wide SEO-friendly semantic structure, subtle animations/hover/reveal states, smooth scrolling, and fast loading.
- Add and reference generated static assets under `frontend/public/assets/generated` for the hero background, trust logos, and device mockups in the relevant sections/pages.

**User-visible outcome:** Visitors can scroll a polished one-page Webquix landing site, open detailed case studies from the portfolio grid, and submit the contact form to save their message (with clear success/error feedback), with email/WhatsApp contact links available.
