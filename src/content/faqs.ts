import { PHONES } from "@/content/company";

export interface Faq {
  q: string;
  a: string;
}

export const ORDER_FAQS: Faq[] = [
  {
    q: "How do I get today's rate?",
    a: `Rates for livestock, fish and crops change with the market, so we quote on request. Send an inquiry through the contact form, or call or WhatsApp ${PHONES[1].local} and we'll share the current rate for your quantity.`,
  },
  {
    q: "Do you sell in small quantities, or only wholesale?",
    a: "Both. We supply wholesale lots to traders, hotels and meat shops, and we also sell smaller quantities to households and backyard farmers, with pickup from the farm.",
  },
  {
    q: "Can you deliver?",
    a: "Farm pickup from Kabahi Jabadi is always available. Delivery can be arranged for wholesale orders depending on quantity and location, so mention your delivery point when you inquire.",
  },
  {
    q: "Can I visit the farm before buying?",
    a: "Yes. Buyers are welcome to visit and select animals, especially goats and swine. Please call ahead so we can arrange a time.",
  },
  {
    q: "Do I need to book in advance?",
    a: "For chicks, broiler batches and large wholesale orders we recommend booking ahead so we can plan the batch. For seasonal crops, you can register interest before harvest.",
  },
  {
    q: "Can I set up a regular supply?",
    a: "Yes. Hotels, traders and meat shops that need regular supply can agree a schedule with us, and we plan our batches around it.",
  },
];
