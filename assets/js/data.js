/* =========================================================
   data.js — Editable site content
   Update phone, email, address, WhatsApp, products, etc. here.
   ========================================================= */

const SITE = {
  company: {
    name: "Moneza",
    shortName: "",
    tagline: "",
    description:
      "Trusted supplier of premium imported and locally sourced products for hotels, restaurants, resorts, villas, banquet halls, and commercial kitchens.",
  },

  contact: {
    phone: "+94 372 232 806",          // REPLACE
    // whatsapp: "94771234567",           // digits only, REPLACE
    // email: "info@moneza.com",          // REPLACE
    address: "No-93, Nissanka Mawatha, Malkaduwawa, Kurunegala, Sri Lanka, 60000", // REPLACE
    hours: "Mon – Sat: 8:00 AM – 5:00 PM",
  },

  socials: [
    { icon: "f", label: "Facebook", url: "#" },
    { icon: "in", label: "LinkedIn", url: "#" },
    { icon: "ig", label: "Instagram", url: "#" },
  ],

  nav: [
    { label: "Home", href: "index.html" },
    { label: "About Us", href: "about.html" },
    { label: "Products", href: "products.html" },
    { label: "Services", href: "services.html" },
    // { label: "Gallery", href: "gallery.html" },
    // { label: "Projects", href: "projects.html" },
    { label: "Catalogue", href: "catalogue.html" },
    { label: "FAQ", href: "faq.html" },
    { label: "Contact Us", href: "contact.html" },
  ],

  trust: [
    "Quality Guaranteed Products",
    "Competitive Prices",
    "Trusted by Hotels & Restaurants",
    "Islandwide Delivery",
    "Professional Service",
  ],

  productCategories: [
    {
      title: "Hotel Room Supplies",
      desc: "Guest room accessories, amenities, linen-related items, and room service essentials.",
      img: "assets/images/cat-room.jpg",
    },
    {
      title: "Restaurant & Buffet Equipment",
      desc: "Buffetware, serving tools, display solutions, chafing dishes, and table service items.",
      img: "assets/images/cat-buffet.jpg",
    },
    {
      title: "Commercial Kitchen Equipment",
      desc: "Commercial appliances, food preparation equipment, storage, and durable kitchen tools.",
      img: "assets/images/cat-kitchen.jpg",
    },
    {
      title: "Housekeeping Supplies",
      desc: "Cleaning equipment, housekeeping carts, bins, laundry items, and maintenance essentials.",
      img: "assets/images/cat-housekeeping.jpg",
    },
    {
      title: "Furniture & Event Supplies",
      desc: "Banquet tables, chairs, hospitality furniture, event-use items, and venue support products.",
      img: "assets/images/cat-furniture.jpg",
    },
    {
      title: "Signage & Facility Items",
      desc: "Hotel signage, display stands, queue systems, facility accessories, and front-of-house items.",
      img: "assets/images/cat-signage.jpg",
    },
  ],

  services: [
    {
      title: "Import & Distribution",
      desc: "Sourcing and distributing high-quality hospitality products from trusted international and local manufacturers.",
    },
    {
      title: "Bulk Supply for Hotels",
      desc: "Reliable, large-volume supply solutions tailored for hotel chains and resort operators.",
    },
    {
      title: "Restaurant Equipment Supply",
      desc: "End-to-end supply of kitchen, dining, and front-of-house essentials for restaurants and cafés.",
    },
    {
      title: "Project Supply for New Hotels",
      desc: "Complete supply support for new hotel, resort, and hospitality project openings.",
    },
    {
      title: "Product Consultation",
      desc: "Expert guidance to help you select the right products for your operation and budget.",
    },
    {
      title: "Islandwide Delivery",
      desc: "Prompt, careful delivery across the country to keep your operations running smoothly.",
    },
  ],

  whyUs: [
    {
      title: "Wide Range of Products",
      desc: "One-stop sourcing for every hospitality need.",
    },
    {
      title: "Competitive Wholesale Prices",
      desc: "Honest pricing for bulk and project orders.",
    },
    {
      title: "Durable & Premium Quality",
      desc: "Built for the demands of commercial use.",
    },
    {
      title: "Bulk Supply Capability",
      desc: "Capacity to fulfil large hotel and project orders.",
    },
    {
      title: "Fast Delivery",
      desc: "Reliable, on-time islandwide delivery.",
    },
    {
      title: "Friendly Customer Support",
      desc: "Responsive team you can count on.",
    },
    {
      title: "Trusted by Hospitality Businesses",
      desc: "Long-term partnerships across the industry.",
    },
  ],

  testimonials: [
    {
      name: "M. Perera",
      role: "Hotel Manager",
      quote: "Excellent service and quality products. Their team understands the needs of a busy hotel.",
    },
    {
      name: "S. Fernando",
      role: "Restaurant Owner",
      quote: "Reliable supplier for our hospitality needs. Consistent stock and great communication.",
    },
    {
      name: "R. Jayasinghe",
      role: "Resort Director",
      quote: "Good pricing and fast delivery. Highly recommended for any hospitality operation.",
    },
  ],

  faqs: [
    {
      q: "Do you supply bulk orders?",
      a: "Yes, we cater to hotels, restaurants, and commercial projects of various scales.",
    },
    {
      q: "Do you deliver islandwide?",
      a: "Yes, we provide islandwide delivery across the country.",
    },
    {
      q: "Can I request quotations?",
      a: "Yes, you can contact us anytime for a customised quotation.",
    },
    {
      q: "Do you import products?",
      a: "Yes, we source selected quality products internationally to meet your requirements.",
    },
    {
      q: "Do you support new hotel or restaurant projects?",
      a: "Yes, we provide full supply solutions for new hospitality and commercial projects.",
    },
  ],

  latestArrivals: [
    {
      name: "Premium Chafing Dish Set",
      tag: "New Arrival",
      desc: "Mirror-finish stainless steel buffet chafer for elegant service.",
      img: "assets/images/arr-1.jpg",
    },
    {
      name: "Luxury Hotel Bed Linen",
      tag: "Popular",
      desc: "300TC sateen weave linen designed for premium guest rooms.",
      img: "assets/images/arr-2.jpg",
    },
    {
      name: "Commercial Induction Range",
      tag: "Bulk Supply Available",
      desc: "High-output induction cooking solution for busy kitchens.",
      img: "assets/images/arr-3.jpg",
    },
    {
      name: "Banquet Stack Chair",
      tag: "New Arrival",
      desc: "Comfortable, stackable chair for events and banquet halls.",
      img: "assets/images/arr-4.jpg",
    },
    {
      name: "Housekeeping Service Cart",
      tag: "Popular",
      desc: "Durable multi-shelf cart for efficient room servicing.",
      img: "assets/images/arr-5.jpg",
    },
    {
      name: "Lobby Signage System",
      tag: "Bulk Supply Available",
      desc: "Polished signage suitable for hotels, resorts, and venues.",
      img: "assets/images/arr-6.jpg",
    },
  ],

  galleryImages: [
    "assets/images/gal-1.jpg",
    "assets/images/gal-2.jpg",
    "assets/images/gal-3.jpg",
    "assets/images/gal-4.jpg",
    "assets/images/gal-5.jpg",
    "assets/images/gal-6.jpg",
    "assets/images/gal-7.jpg",
    "assets/images/gal-8.jpg",
    "assets/images/gal-9.jpg",
  ],

  projects: [
    {
      name: "Seaside Resort & Spa",
      type: "Resort",
      desc: "Full housekeeping and buffetware supply for a 120-room beach resort.",
    },
    {
      name: "City Boutique Hotel",
      type: "Boutique Hotel",
      desc: "Guest room amenities and signage for a stylish urban property.",
    },
    {
      name: "Grand Banquet Hall",
      type: "Event Venue",
      desc: "Banquet furniture and serving equipment supply for large events.",
    },
    {
      name: "Hillside Villa Group",
      type: "Villas",
      desc: "Premium kitchen and housekeeping equipment for a villa portfolio.",
    },
    {
      name: "Riverside Restaurant",
      type: "Restaurant",
      desc: "Commercial kitchen build-out and front-of-house equipment supply.",
    },
    {
      name: "Cafe Chain Project",
      type: "Café",
      desc: "Multi-outlet supply program covering equipment and consumables.",
    },
  ],

  industries: [
    "Hotels",
    "Restaurants",
    "Resorts",
    "Villas",
    "Guest Houses",
    "Cafes",
    "Banquet Halls",
    "Catering",
    "Commercial Kitchens",
  ],

  footerLinks: [
    { label: "About Us", href: "about.html" },
    { label: "Products", href: "products.html" },
    { label: "Services", href: "services.html" },
    { label: "Contact Us", href: "contact.html" },
    { label: "Privacy Policy", href: "privacy-policy.html" },
    { label: "Terms & Conditions", href: "terms.html" },
  ],
};