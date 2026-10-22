"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { EASE, Stagger, StaggerItem } from "@/components/site/motion";

const faqs = [
    {
        q: "How do I get the most from it?",
        a: "Fesotive is a fully-functional fashion marketplace. You get a 14-day free trial, no credit card required, and you can start selling items as soon as you sign up — it has never been easier to share fashion you love.",
    },
    {
        q: "Can I cancel at any time?",
        a: "Yes. You can cancel your membership whenever you want from your account settings. Your plan stays active until the end of the current billing period, with no hidden fees.",
    },
    {
        q: "Will I get a refund once I cancel?",
        a: "If you cancel within the first 30 days of a paid period, we refund the unused portion automatically. Refunds land back on your original payment method within 5–10 business days.",
    },
    {
        q: "Do I need a credit card to access the free trial?",
        a: "No. The 14-day free trial is completely card-free. We only ask for payment details if you decide to keep your plan after the trial ends.",
    },
];

export function Faq() {
    const [open, setOpen] = useState(0);

    return (
        <section className="px-4 py-12 md:px-8">
            <div className="mx-auto max-w-3xl">
                <motion.h2
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="display-tight text-center text-[clamp(1.75rem,4vw,2.75rem)]"
                >
                    Frequently <span className="font-accent font-normal italic">asked</span> questions
                </motion.h2>

                <Stagger className="mt-10 space-y-3">
                    {faqs.map((faq, i) => {
                        const isOpen = open === i;
                        return (
                            <StaggerItem key={faq.q}>
                                <div
                                    className={`rounded-2xl border transition-colors ${isOpen ? "border-transparent bg-lime" : "border-border bg-card"
                                        }`}
                                >
                                    <button
                                        onClick={() => setOpen(isOpen ? -1 : i)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold md:text-base"
                                    >
                                        {faq.q}
                                        <motion.span
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.3, ease: EASE }}
                                            className="shrink-0"
                                        >
                                            <ChevronDown className="size-5" />
                                        </motion.span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                key="content"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: EASE }}
                                                className="overflow-hidden"
                                            >
                                                <p className="px-5 pb-5 text-sm leading-relaxed text-foreground/80">
                                                    {faq.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </StaggerItem>
                        );
                    })}
                </Stagger>
            </div>
        </section>
    );
}
