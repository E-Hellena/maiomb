"use client"

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { EASE, Stagger, StaggerItem } from "@/components/site/motion";
import avatar1 from "@/assets/collection-2.jpg";
import avatar2 from "@/assets/collection-4.jpg";
import avatar3 from "@/assets/collection-3.jpg";

const reviews = [
    {
        name: "Martha Ruben",
        handle: "@martharuben",
        avatar: avatar1,
        quote:
            "Fast delivery, great quality, and the customer service is a dream. I got a discount on my first order and loved everything about it.",
    },
    {
        name: "Esther Howard",
        handle: "@estherhoward",
        avatar: avatar2,
        quote:
            "Fesotive is definitely turning me into a fashion monster. The trends are always one step ahead and the prices stay friendly.",
    },
    {
        name: "Kemendra Porten",
        handle: "@kemendra",
        avatar: avatar3,
        quote:
            "I have made a lot of orders but this is the best so far. Everything arrived beautifully packed and exactly on time.",
    },
];

export function Testimonials() {
    const [start, setStart] = useState(0);
    const ordered = [0, 1, 2].map((i) => reviews[(start + i) % reviews.length]!);

    return (
        <section className="overflow-hidden px-4 py-12 md:px-8">
            <div className="mx-auto max-w-6xl">
                <motion.h2
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="display-tight mx-auto max-w-md text-center text-[clamp(2rem,4.5vw,3rem)]"
                >
                    Our Valuable Customer Say
                </motion.h2>

                <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
                    {ordered.map((review) => (
                        <StaggerItem key={review.handle}>
                            <figure className="h-full rounded-3xl border border-border bg-card p-6 text-center">
                                <div className="flex items-center justify-center gap-1 text-sm font-bold">
                                    4.9<span className="text-xs font-medium text-muted-foreground">/5.0</span>
                                </div>
                                <div className="mt-1 flex justify-center gap-0.5" aria-label="5 out of 5 stars">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <motion.span
                                            key={i}
                                            aria-hidden
                                            className="text-sm text-primary"
                                            animate={{ opacity: [0.4, 1, 0.4] }}
                                            transition={{
                                                duration: 2.2,
                                                repeat: Infinity,
                                                delay: i * 0.18,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            ★
                                        </motion.span>
                                    ))}
                                </div>
                                <img
                                    src={review.avatar.src}
                                    alt={review.name}
                                    loading="lazy"
                                    width={1024}
                                    height={1024}
                                    className="mx-auto mt-4 size-16 rounded-full object-cover"
                                />
                                <figcaption className="mt-3">
                                    <span className="block font-display text-sm font-bold">{review.name}</span>
                                    <span className="text-xs text-muted-foreground">Customer</span>
                                </figcaption>
                                <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                    “{review.quote}”
                                </blockquote>
                            </figure>
                        </StaggerItem>
                    ))}
                </Stagger>

                <div className="mt-8 flex items-center justify-center gap-3">
                    <button
                        aria-label="Previous reviews"
                        onClick={() => setStart((start + reviews.length - 1) % reviews.length)}
                        className="grid size-10 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
                    >
                        <ChevronLeft className="size-4" />
                    </button>
                    <button
                        aria-label="Next reviews"
                        onClick={() => setStart((start + 1) % reviews.length)}
                        className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-85"
                    >
                        <ChevronRight className="size-4" />
                    </button>
                </div>

                <AnimatePresence>
                    <motion.p
                        key={start}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="sr-only"
                    >
                        Showing reviews starting from {ordered[0]!.name}
                    </motion.p>
                </AnimatePresence>
            </div>
        </section>
    );
}
