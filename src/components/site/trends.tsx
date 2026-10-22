import { Plus } from "lucide-react";

import trendModel from "@/assets/trend-model.jpg";

const tags = [
    { label: "Accessories", rotate: "-rotate-6", offset: "top-2 left-0" },
    { label: "Trend Collection", rotate: "rotate-3", offset: "top-10 right-0" },
    { label: "Women's Fashion", rotate: "-rotate-2", offset: "bottom-2 left-6" },
    { label: "Clothing", rotate: "rotate-6", offset: "bottom-10 right-6" },
];

export function Trends() {
    return (
        <section className="px-4 py-10 md:px-8">
            <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
                <div className="relative">
                    <img
                        src={trendModel.src}
                        alt="Model wearing an orange hat and patterned shirt"
                        loading="lazy"
                        width={1024}
                        height={1024}
                        className="w-full max-w-md rounded-3xl object-cover"
                    />
                    <span className="absolute bottom-5 left-5 rounded-full bg-lime px-4 py-2 text-sm font-bold">
                        It's all About Sharing
                    </span>
                </div>

                <div className="relative">
                    <h2 className="display-tight text-[clamp(2rem,4.5vw,3.25rem)]">
                        Get the latest{" "}
                        <span className="font-accent font-normal italic">trends</span> at our
                        affordable prices
                    </h2>

                    <div className="relative mt-10 h-40 md:h-48">
                        <button
                            aria-label="Explore more"
                            className="absolute left-1/2 top-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lilac transition-transform hover:scale-105"
                        >
                            <Plus className="size-6" />
                        </button>
                        {tags.map((tag) => (
                            <span
                                key={tag.label}
                                className={`absolute ${tag.offset} ${tag.rotate} rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-sm`}
                            >
                                {tag.label}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
