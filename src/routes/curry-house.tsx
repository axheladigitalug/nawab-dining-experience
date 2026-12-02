import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { FeatureSplit, LocationSection, TextStatement } from "@/components/site/blocks";
import { Reveal, SectionLabel } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { CURRY_HOUSE, MENUS, directionsUrl } from "@/lib/site";

export const Route = createFileRoute("/curry-house")({
  head: () => ({
    meta: [
      { title: "Nawab Curry House — Food Court, Acacia Mall, Kololo" },
      {
        name: "description",
        content:
          "Visit Nawab Curry House at the Food Court in Acacia Mall, Kololo for authentic curries, biryanis, naan, and quick, flavourful meals.",
      },
      { property: "og:title", content: "Nawab Curry House — Acacia Mall Food Court" },
      { property: "og:description", content: "Authentic curries and Indian favourites at Acacia Mall Food Court, Kololo." },
    ],
  }),
  component: CurryHouse,
});

const foodMenu = MENUS[0];

function CurryHouse() {
  return (
    <>
      <PageHero
        tall
        image={IMG.curry}
        alt="Rich curries and accompaniments at Nawab Curry House"
        eyebrow="Nawab Curry House · Acacia Mall Food Court"
        title={
          <>
            Bold Curries. <em className="text-primary-glow">Served</em> Fresh.
          </>
        }
        text="Find Nawab Curry House at the Food Court in Acacia Mall, Kololo — offering rich, aromatic curries, tandoor favourites, and warm naan for quick lunches, mall visits, and takeaway."
      >
        <Button asChild variant="brand" size="xl">
          <a href={foodMenu.href} target="_blank" rel="noreferrer">
            View Food Menu <ExternalLink />
          </a>
        </Button>
        <Button asChild variant="ghostLight" size="xl">
          <a href={`tel:${CURRY_HOUSE.mtnTel}`}>
            <Phone /> MTN: {CURRY_HOUSE.mtn}
          </a>
        </Button>
      </PageHero>

      <TextStatement label="Food Court · Acacia Mall">
        All the warmth and spice of Nawab&apos;s kitchen,{" "}
        <em className="text-primary">conveniently at the heart of Acacia Mall.</em>
      </TextStatement>

      <FeatureSplit
        id="menu"
        index="01"
        label="The Kitchen"
        title="Everyday favourites, cooked with care"
        text="Whether you're stopping by between errands or grabbing a hearty meal with family and colleagues, Nawab Curry House serves freshly prepared curries, rice, and breads with the same authentic spicing we're known for."
        points={[
          "Food Court, Acacia Mall",
          "Quick dine-in & takeaway",
          "Signature curries & biryanis",
          "Freshly baked naan",
          "Vegetarian options available",
          "Customisable spice levels",
        ]}
        image={IMG.indian}
        alt="Naan, rice and curries at Nawab Curry House"
      >
        <Button asChild variant="brand" size="xl">
          <Link to="/menus">
            Browse All Menus <ArrowRight />
          </Link>
        </Button>
      </FeatureSplit>

      <section className="bg-ink py-20 text-on-ink">
        <div className="container-x grid gap-8 md:grid-cols-3">
          <Reveal className="border border-on-ink/15 p-8">
            <SectionLabel className="text-primary-glow">Location</SectionLabel>
            <p className="mt-4 flex items-start gap-3 text-lg">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary-glow" />
              {CURRY_HOUSE.address}
            </p>
            <Button asChild variant="ghostLight" size="lg" className="mt-6">
              <a href={directionsUrl(CURRY_HOUSE.mapsQuery)} target="_blank" rel="noreferrer">
                <Navigation /> Directions
              </a>
            </Button>
          </Reveal>
          <Reveal delay={0.05} className="border border-on-ink/15 p-8">
            <SectionLabel className="text-primary-glow">MTN Line</SectionLabel>
            <p className="mt-4 font-serif text-3xl">{CURRY_HOUSE.mtn}</p>
            <Button asChild variant="brand" size="lg" className="mt-6">
              <a href={`tel:${CURRY_HOUSE.mtnTel}`}>
                <Phone /> Call MTN
              </a>
            </Button>
          </Reveal>
          <Reveal delay={0.1} className="border border-on-ink/15 p-8">
            <SectionLabel className="text-primary-glow">Airtel Line</SectionLabel>
            <p className="mt-4 font-serif text-3xl">{CURRY_HOUSE.airtel}</p>
            <Button asChild variant="brand" size="lg" className="mt-6">
              <a href={`tel:${CURRY_HOUSE.airtelTel}`}>
                <Phone /> Call Airtel
              </a>
            </Button>
          </Reveal>
        </div>
      </section>

      <LocationSection
        venue={CURRY_HOUSE.name}
        address={CURRY_HOUSE.address}
        phone={`MTN: ${CURRY_HOUSE.mtn}`}
        tel={CURRY_HOUSE.mtnTel}
        phone2={`Airtel: ${CURRY_HOUSE.airtel}`}
        tel2={CURRY_HOUSE.airtelTel}
        mapsQuery={CURRY_HOUSE.mapsQuery}
      />
    </>
  );
}
