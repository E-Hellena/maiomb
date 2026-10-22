import { ChevronDown, Menu, Search, ShoppingBag } from "lucide-react";

const chips = [
    { label: "Categories", dropdown: true },
    { label: "New Products", dropdown: true },
    { label: "Swim" },
    { label: "Open" },
    { label: "Casual", active: true },
    { label: "Swimwear" },
];

export function Header() {
    return (
        <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
                <button
                    aria-label="Open menu"
                    className="grid size-10 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
                >
                    <Menu className="size-5" />
                </button>

                <a
                    href="/"
                    className="flex items-center gap-1.5 font-display text-xl font-extrabold tracking-tight md:absolute md:left-1/2 md:-translate-x-1/2"
                >
                    <span aria-hidden className="text-base">✳</span>
                    Fesotive.
                </a>

                <div className="flex items-center gap-2 md:gap-4">
                    <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
                        <a href="#about" className="transition-colors hover:text-muted-foreground">
                            About Us
                        </a>
                        <a href="#stores" className="transition-colors hover:text-muted-foreground">
                            Find Store
                        </a>
                    </nav>
                    <button
                        aria-label="Search"
                        className="grid size-10 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
                    >
                        <Search className="size-4" />
                    </button>
                    <button
                        aria-label="Shopping bag"
                        className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-85"
                    >
                        <ShoppingBag className="size-4" />
                    </button>
                </div>
            </div>

            <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:px-8 [&::-webkit-scrollbar]:hidden">
                {chips.map((chip) => (
                    <button
                        key={chip.label}
                        className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${chip.active
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-card hover:bg-secondary"
                            }`}
                    >
                        {chip.label}
                        {chip.dropdown && <ChevronDown className="size-3.5 opacity-70" />}
                    </button>
                ))}
            </div>
        </header>
    );
}
