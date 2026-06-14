export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
};

export const blogs: Blog[] = [
  {
    slug: "how-to-generate-real-estate-leads-in-2026",
    title: "How to Generate High-Quality Real Estate Leads in 2026",
    excerpt:
      "A practical guide to generating qualified real estate enquiries with Google Ads, Meta Ads, landing pages, lead qualification, and CRM follow up.",
    image: "/targetted-leads.png",
    date: "June 14, 2026",
  },
  {
    slug: "google-ads-for-real-estate-complete-guide",
    title: "Google Ads for Real Estate: Complete Guide for Builders and Developers",
    excerpt:
      "Learn how builders and developers can use search campaigns, location targeting, budgets, keywords, and conversion tracking to improve lead quality.",
    image: "/google-ads.png",
    date: "June 14, 2026",
  },
];
