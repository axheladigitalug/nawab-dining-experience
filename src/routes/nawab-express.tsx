import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, ExternalLink, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { FeatureSplit, ReserveBand, TextStatement } from "@/components/site/blocks";
import { Reveal, SectionLabel } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { EXPRESS, MENUS } from "@/lib/site";

export const Route = createFileRoute("/nawab-express")({
  head: () => ({
    meta: [
      { title: "Nawab Express — Online Delivery Only | Kampala" },
      {
        name: "description",
        content:
          "Order Nawab Express for online delivery in Kampala. Freshly prepared Indian and Pan-Asian favourites delivered straight to your door.",
      },
      { property: "og:title", content: "Nawab Express — Online Delivery Only" },
      { property: "og:description", content: "Nawab flavours delivered across Kampala." },
    ],
  }),
  component: NawabExpress,
});

const expressMenu = MENUS[4];

function NawabExpress() {
  return (
    <>
      <PageHero
        tall
        image={IMG.heroFood}
        alt="Freshly prepared dishes from Nawab Express"
        eyebrow={`${EXPRESS.name} · ${EXPRESS.mode}`}
        title={
          <>
            Nawab Flavours, <em className="text-primary-glow">Delivered.</em>
          </>
        }
        text="Enjoy our signature Indian and Pan-Asian dishes from the comfort of your home or office. Nawab Express operates for online delivery only."
      >
        <Button asChild variant="brand" size="xl">
          <a href={expressMenu.href} target="_blank" rel="noreferrer">
            View Express Menu <ExternalLink />
          </a>
        </Button>
        <Button asChild variant="ghostLight" size="xl">
          <Link to="/menus">All Menus</Link>
        </Button>
      </PageHero>

      <TextStatement label="Online delivery only">
        Prepared fresh to order and dispatched straight to your door —{" "}
        <em className="text-primary">no dine-in required.</em>
      </TextStatement>

      <FeatureSplit
        id="delivery"
        index="01"
        label="How it works"
        title="Fast, generous, and ready for delivery"
        text="Nawab Express brings together our most-loved curries, biryanis, tandoor plates, naan, and rice bowls in a dedicated delivery menu with updated 2025 pricing."
        points={[
          "Online delivery only",
          "Updated 2025 Express prices",
          "Freshly cooked to order",
          "Vegetarian & spice-level options",
        ]}
        image={IMG.curry}
        alt="Curries, rice and sides prepared for delivery"
      >
        <Button asChild variant="brand" size="xl">
          <a href={expressMenu.href} download>
            Download Express Menu <Download />
          </a>
        </Button>
      </FeatureSplit>

      <section className="bg-ink py-24 text-on-ink md:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel className="text-primary-glow">Nawab Express Menu</SectionLabel>
              <h2 className="display mt-4 text-4xl md:text-6xl">2025 Delivery Menu</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="brand" size="lg">
                <a href={expressMenu.href} target="_blank" rel="noreferrer">
                  <Truck /> Open Full PDF
                </a>
              </Button>
              <Button asChild variant="ghostLight" size="lg">
                <Link to="/contact">
                  Contact Team <ArrowRight />
                </Link>
              </Button>
            </div>
          </Reveal>
          <div className="mt-10 overflow-hidden border border-on-ink/15 bg-paper">
            <iframe
              title={expressMenu.title}
              src={expressMenu.href}
              className="h-[75vh] min-h-[520px] w-full"
            />
          </div>
        </div>
      </section>

      <ReserveBand image={IMG.naan} />
    </>
  );
}
