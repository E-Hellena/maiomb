"use client"

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { EASE, Stagger, StaggerItem } from "@/components/site/motion";
import bag from "@/assets/product-bag.jpg";
import blazer from "@/assets/product-blazer.jpg";
import tshirt from "@/assets/product-tshirt.jpg";

const products = [
    {
        name: "Fujileo",
        desc: "Durable bamboo bag",
        price: "$45.00",
        img: bag,
        featured: false,
    },
    {
        name: "Remi Blazer",
        desc: "Logo print cotton blazer",
        price: "$50.00",
        img: blazer,
        featured: true,
    },
    {
        name: "T-shirt",
        desc: "Long sleeve ashby shirt",
        price: "$35.00",
        img: tshirt,
        featured: false,
    },
];

export function NewArrivals() {
    return (
        <section className="px-4 py-12 md:px-8">
            <div className="mx-auto max-w-6xl">
                <motion.h2
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="display-tight text-center text-[clamp(2rem,4.5vw,3.25rem)]"
                >
                    New Arrivals
                </motion.h2>

                <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
                    {products.map((product) => (
                        <StaggerItem key={product.name}>
                            <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-4 transition-shadow hover:shadow-lg">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-display text-lg font-bold">{product.name}</h3>
                                        <p className="mt-0.5 text-xs text-muted-foreground">{product.desc}</p>
                                    </div>
                                    <motion.span
                                        className="rounded-full bg-lime px-3 py-1 text-sm font-bold"
                                        whileHover={{ scale: 1.1, rotate: -3 }}
                                    >
                                        {product.price}
                                    </motion.span>
                                </div>

                                <motion.img
                                    src={product.img.src}
                                    alt={product.name}
                                    loading="lazy"
                                    width={1024}
                                    height={1024}
                                    className="mx-auto my-4 h-56 w-full rounded-2xl object-cover"
                                    whileHover={{ scale: 1.04 }}
                                    transition={{ duration: 0.35, ease: EASE }}
                                />

                                <button
                                    className={`mt-auto flex items-center justify-between rounded-full px-5 py-3 text-sm font-semibold transition-colors ${product.featured
                                        ? "bg-primary text-primary-foreground hover:opacity-85"
                                        : "border border-border bg-background hover:bg-secondary"
                                        }`}
                                >
                                    Checkout Now
                                    <ArrowRight className="size-4" />
                                </button>
                            </article>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
}
