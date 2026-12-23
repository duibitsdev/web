export interface LegalDocument {
  title: string;
  updatedAt: string;
  sections: Array<{
    heading: string;
    body: string[];
  }>;
}

export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  updatedAt: "December 2026",
  sections: [
    {
      heading: "1. Information We Collect",
      body: [
        "When you submit an inquiry through the Duibits contact form, we collect only the details you voluntarily provide: your name, email address, selected project type, approximate budget range, and project brief.",
        "We do not sell, rent, or trade your personal information to third parties, and we avoid invasive tracking scripts.",
      ],
    },
    {
      heading: "2. How We Use Your Information",
      body: [
        "Your inquiry information is used solely by the two co-founders of Duibits to evaluate your request, reply within 24 hours, prepare project scopes or proposals, and communicate about potential or active engagements.",
      ],
    },
    {
      heading: "3. Third-Party Services & Hosting",
      body: [
        "This website is hosted on Vercel. Form submissions may be processed securely via the configured form provider (such as Formspree, Web3Forms, or our Supabase endpoint) strictly to deliver your message to our studio inbox.",
        "External links—including our co-founder portfolios and live client project demos—have their own independent privacy policies.",
      ],
    },
    {
      heading: "4. Data Retention & Removal",
      body: [
        "We retain inquiry messages only as long as necessary to follow up or maintain project records. You may request access to, correction of, or deletion of your submitted contact information at any time by emailing duibits.dev@gmail.com.",
      ],
    },
  ],
};

export const TERMS_OF_SERVICE: LegalDocument = {
  title: "Terms of Service",
  updatedAt: "December 2026",
  sections: [
    {
      heading: "1. Scope of Information",
      body: [
        "Content presented on the Duibits website—including starting price tiers, process timelines, and case-study summaries—is provided for informational purposes and does not constitute a binding contract until a written project proposal or statement of work is signed by both parties.",
      ],
    },
    {
      heading: "2. Project Engagements & Payments",
      body: [
        "Every client engagement is defined through a mutual written agreement detailing deliverables, milestones, revision cycles, payment schedule, timeline, and intellectual property transfer upon final payment.",
      ],
    },
    {
      heading: "3. Intellectual Property",
      body: [
        "Unless otherwise noted, all brand assets, custom WebGL shaders, UI copy, layout architecture, and original visuals displayed on this site belong to Duibits. Third-party trademarks and client project names belong to their respective owners.",
      ],
    },
    {
      heading: "4. Contact & Updates",
      body: [
        "We may update these terms periodically to reflect evolving studio practices. Questions regarding these terms can be directed to duibits.dev@gmail.com.",
      ],
    },
  ],
};
