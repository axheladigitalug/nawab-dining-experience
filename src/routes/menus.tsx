import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { ReserveBand } from "@/components/site/blocks";
import { Reveal, SectionLabel } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { MENUS } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menus")({
  head: () => ({
    meta: [
      { title: "All Menus — Nawab Restaurants, Gardens, Bar & Express" },
      {
        name: "description",
        content:
          "Browse and download all Nawab menus: Food Menu, Nawab Gardens Bugolobi 2026 Menu, Gardens Drinks Menu, Nawab Bar Menu, and Nawab Express 2025 Menu.",
      },
      { property: "og:title", content: "All Menus — Nawabs Group" },
      { property: "og:description", content: "Food, drinks, bar, and delivery menus across Nawab venues." },
    ],
  }),
  component: MenusPage,
});

function MenusPage() {
  const [activeId, setActiveId] = useState<string>(MENUS[0].id);
  const activeMenu = MENUS.find((m) => m.id === activeId) ?? MENUS[0];

  return (
    <>
      <PageHero
        image={IMG.heroFood}
        alt="A spread of dishes at Nawab"
        eyebrow="Resources · All Menus"
        title={
          <>
            Our <em className="text-primary-glow">Menus.</em>
          </>
        }
        text="Explore our food, drinks, bar, and online delivery menus across Nawab Asian Bistro, Nawab Gardens, Curry House, and Nawab Express."
      />

      <section className="bg-background py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionLabel>Browse &amp; Download</SectionLabel>
            <h2 className="display mt-4 text-4xl md:text-6xl">Select a Menu</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MENUS.map((menu, i) => {
              const selected = menu.id === activeMenu.id;
              return (
                <Reveal
                  key={menu.id}
                  delay={i * 0.05}
                  className={cn(
                    "flex flex-col justify-between border p-8 transition-colors",
                    selected ? "border-primary bg-paper shadow-elegant" : "border-border bg-paper/70 hover:border-primary/50",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="eyebrow text-[0.65rem] text-primary">{menu.venue}</span>
                      <span className="border border-primary/30 px-2.5 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-primary">
                        {menu.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl">{menu.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{menu.description}</p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button
                      type="button"
                      variant={selected ? "brand" : "ghostDark"}
                      size="sm"
                      onClick={() => setActiveId(menu.id)}
                    >
                      <FileText /> {selected ? "Previewing" : "Preview"}
                    </Button>
                    <Button asChild variant="ghostDark" size="sm">
                      <a href={menu.href} target="_blank" rel="noreferrer">
                        <ExternalLink /> Open PDF
                      </a>
                    </Button>
                    <Button asChild variant="ghostDark" size="sm">
                      <a href={menu.href} download>
                        <Download /> Download
                      </a>
                    </Button>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 border border-border bg-paper p-4 shadow-elegant md:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="eyebrow text-[0.65rem] text-primary">{activeMenu.venue}</p>
                <h3 className="mt-1 font-serif text-2xl">{activeMenu.title}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="brand" size="sm">
                  <a href={activeMenu.href} target="_blank" rel="noreferrer">
                    <ExternalLink /> Open in New Tab
                  </a>
                </Button>
                <Button asChild variant="ghostDark" size="sm">
                  <a href={activeMenu.href} download>
                    <Download /> Download PDF
                  </a>
                </Button>
              </div>
            </div>
            <iframe
              key={activeMenu.href}
              title={activeMenu.title}
              src={activeMenu.href}
              className="h-[75vh] min-h-[540px] w-full border border-border"
            />
          </div>
        </div>
      </section>

      <ReserveBand />
    </>
  );
}
