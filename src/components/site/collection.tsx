"use client"

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { EASE, Stagger, StaggerItem } from "@/components/site/motion";
import c1 from "@/assets/collection-1.jpg";
import c2 from "@/assets/collection-2.jpg";
import c3 from "@/assets/collection-3.jpg";
import c4 from "@/assets/collection-4.jpg";

const collections = [
    { src: c1.src, alt: "Model in black hat and dark coat", bg: "bg-lilac" },
    { src: c2.src, alt: "Model with round glasses in denim jacket", bg: "bg-blush" },
    { src: c3.src, alt: "Model with orange sunglasses under blue sky", bg: "bg-sky" },
    { src: c4.src, alt: "Model with white straw hat", bg: "bg-peach" },
];

export function Collection() {
    return (
        <section className="px-4 py-12 md:px-8">
            <div className="mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
                >
                    <h2 className="display-tight max-w-md text-[clamp(2rem,4.5vw,3.25rem)]">
                        Our creative collection
                    </h2>
                    <div className="flex items-end gap-6">
                        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                            This design features bold and modern design, using various unique typefaces,
                            imagery, color, and shapes. The website also includes sections highlighting the
                            design agency's work, brand identity creation, and web development capabilities.
                        </p>
                        <div className="flex gap-2">
                            <button
                                aria-label="Previous collection"
                                className="grid size-10 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
                            >
                                <ChevronLeft className="size-4" />
                            </button>
                            <button
                                aria-label="Next collection"
                                className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-85"
                            >
                                <ChevronRight className="size-4" />
                            </button>
                        </div>
                    </div>
                </motion.div>

                <Stagger className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {collections.map((item, i) => (
                        <StaggerItem key={item.alt}>
                            <figure
                                className={`group overflow-hidden rounded-3xl ${item.bg}`}
                            >
                                <motion.img
                                    src={item.src}
                                    alt={item.alt}
                                    loading="lazy"
                                    width={1024}
                                    height={1024}
                                    className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-80"
                                    whileHover={{ scale: 1.08 }}
                                />
                                <figcaption className="sr-only">Collection {i + 1}</figcaption>
                            </figure>
                        </StaggerItem>
                    ))}
                </Stagger>

                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
                    style={{ originX: 0 }}
                    className="mt-6 flex items-center gap-2"
                >
                    <span className="h-1.5 w-16 rounded-full bg-primary" />
                    <span className="h-1.5 flex-1 rounded-full bg-border" />
                </motion.div>
            </div>
        </section>
    );
}
