// Add new work here — drop the image in /public/portfolio and add one entry.
// category must be one of: Gaming, Finance, AI, Documentary, Business, Sports, Education
export const portfolioItems = [
  {
    id: "messi-vs-ronaldo",
    title: "Who's Best — Messi vs Ronaldo",
    category: "Sports",
    image: "/portfolio/messi-vs-ronaldo.jpg",
    note: "Before/after design breakdown for a sports debate channel.",
  },
  {
    id: "how-to-start-trading",
    title: "How To Start Trading",
    category: "Finance",
    image: "/portfolio/how-to-start-trading.jpg",
    note: "High-contrast green finance thumbnail built for CTR.",
  },
  {
    id: "zero-views-growth",
    title: "0 View? Do This",
    category: "Education",
    image: "/portfolio/zero-views-growth.jpg",
    note: "Growth-strategy thumbnail for a YouTube education channel.",
  },
  {
    id: "one-clean-shot",
    title: "One Clean Shot",
    category: "Documentary",
    image: "/portfolio/one-clean-shot.jpg",
    note: "Cinematic outdoor-documentary thumbnail with composited wildlife.",
  },
  {
    id: "trump-xi-iran-live",
    title: "Trump Claims Victory — Live",
    category: "Documentary",
    image: "/portfolio/trump-xi-iran-live.jpg",
    note: "Breaking-news style layout for a current-affairs channel.",
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(portfolioItems.map((i) => i.category))),
];

export const skills = [
  "Adobe Photoshop",
  "Canva Pro",
  "AI Image Editing",
  "Photo Manipulation",
  "Color Theory",
  "Typography",
  "YouTube SEO",
  "Thumbnail Strategy",
  "Branding",
];

export const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "2+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "∞", label: "Unlimited Creativity" },
];

export const services = [
  {
    title: "YouTube Thumbnail Design",
    desc: "Custom, high-CTR thumbnails tailored to your niche and audience.",
  },
  {
    title: "Channel Branding",
    desc: "Consistent visual identity across your channel — logo, palette, layout system.",
  },
  {
    title: "Banner Design",
    desc: "Channel art and banners that look sharp across every device.",
  },
  {
    title: "Social Media Graphics",
    desc: "Post, story, and cover graphics that match your channel's look.",
  },
  {
    title: "Photo Manipulation",
    desc: "Composite, retouch, and blend photography into bold thumbnail scenes.",
  },
];

export const whyChooseMe = [
  "High CTR Focus",
  "Fast Delivery",
  "Unlimited Revisions",
  "Professional Quality",
  "Client Satisfaction",
  "Modern Design",
];

export const testimonials = [
  {
    name: "Hamza R.",
    role: "Gaming Creator, 210K subs",
    quote:
      "Adeel redesigned my thumbnails and my click-through rate jumped noticeably within two weeks. Fast turnaround, always on brand.",
    avatar: "HR",
    rating: 5,
  },
  {
    name: "Sara M.",
    role: "Finance Channel Owner",
    quote:
      "He understands what makes people stop scrolling. Every thumbnail feels premium but still gets the click.",
    avatar: "SM",
    rating: 5,
  },
  {
    name: "Bilal K.",
    role: "Documentary Producer",
    quote:
      "Clean communication, unlimited revisions, and he actually delivers on time. Easily my go-to designer now.",
    avatar: "BK",
    rating: 5,
  },
];

export const contact = {
  email: "adeelkamil151@gmail.com",
  whatsapp: "+923103464838",
  whatsappDisplay: "+92 310 3464838",
  location: "Pakistan",
  availability: "Freelance • Remote Work",
};
