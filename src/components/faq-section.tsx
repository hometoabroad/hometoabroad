"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How much does the consultation process cost?",
    answer:
      "Your initial consultation with Home To Abroad is completely FREE. We believe everyone deserves access to expert guidance. After the consultation, we provide transparent pricing based on the specific service you need — no hidden fees, ever.",
  },
  {
    question: "How long does the visa processing take?",
    answer:
      "Processing times vary by country and visa type. Study visas typically take 4-12 weeks, while skilled migration and PR applications can take 6-18 months. Tourist visas are usually processed within 2-4 weeks. During your consultation, we provide a realistic timeline based on your specific case.",
  },
  {
    question: "Do you guarantee visa approval?",
    answer:
      "While no consultancy can guarantee visa approval (as the final decision rests with immigration authorities), our 95% success rate speaks to the quality of our preparation. We ensure your application is as strong as possible with thorough documentation and expert guidance.",
  },
  {
    question: "What countries do you serve?",
    answer:
      "We serve 10 major destinations: Australia, New Zealand, Canada, United Kingdom, United States, Italy, Austria, Czech Republic, Scotland, and Malaysia. Our experienced consultants have deep expertise in each country's immigration system, education requirements, and travel visa processes.",
  },
  {
    question: "What services do you offer?",
    answer:
      "We offer five core services: Study Abroad Programs (university selection, application support, visa processing), Skilled Migration (PR pathways, citizenship support), Work Permits (employer sponsorship, post-study work rights), Tourist Visa Support (tourist, family visit, business visas), and Hajj & Umrah (complete packages including visa, travel, and accommodation).",
  },
  {
    question: "What are the English language requirements?",
    answer:
      "Most programs require an IELTS score of 6.0-7.0 or equivalent (TOEFL, PTE). The exact requirement depends on your chosen country and program. For European countries like Italy, Austria, and Czech Republic, some programs are available in English with lower IELTS requirements.",
  },
  {
    question: "Can you help me find scholarships?",
    answer:
      "Absolutely! We have a dedicated scholarship discovery service. Our team identifies scholarships you're eligible for and guides you through the application process. Many of our clients have secured partial or full scholarships to top universities in Canada, UK, Australia, and other countries.",
  },
  {
    question: "Do you provide Hajj and Umrah services?",
    answer:
      "Yes! Home To Abroad offers complete Hajj and Umrah packages including visa processing, travel arrangements, accommodation booking in Makkah and Madinah, and experienced guides. Our packages are government-approved and available for both group and individual pilgrims.",
  },
  {
    question: "Do you provide post-arrival support?",
    answer:
      "Yes! Our support doesn't end when you receive your visa. We provide pre-departure orientation, airport pickup coordination, accommodation assistance, bank account setup guidance, and help connecting with local communities in your destination country.",
  },
  {
    question: "What documents do I need for the application?",
    answer:
      "Required documents typically include: valid passport, academic transcripts, language test scores (IELTS/TOEFL), proof of funds, statement of purpose, letters of recommendation, and a resume/CV. We provide a detailed document checklist tailored to your specific case during the consultation.",
  },
  {
    question: "How do I book a free consultation?",
    answer:
      "You can book a free consultation by filling out the contact form on this page, calling us at 01341-934398, or messaging us on WhatsApp at +880 1341-934398. You can also visit our office at House No: 32, Road No: 15, Nikunja-2, Khilkhet, Dhaka-1229. We typically schedule consultations within 24-48 hours.",
  },
  {
    question: "Do you help with work permits and employer sponsorship?",
    answer:
      "Yes, we assist with work permit applications for multiple countries, including employer-sponsored work visas. Our team helps you understand the requirements, prepares your application, and can also provide job search assistance in certain destinations.",
  },
];

export default function FAQSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" ref={ref} className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Frequently Asked{" "}
            <span className="text-[#2F6FA5]">Questions</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Find answers to common questions about our services, visa processes,
            and more.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-6 data-[state=open]:shadow-md data-[state=open]:border-[#2F6FA5]/30 transition-all"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-[#1F2937] hover:text-[#2F6FA5] hover:no-underline py-5 font-[family-name:var(--font-poppins)]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)] pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
