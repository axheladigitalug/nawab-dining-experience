import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { FeatureSplit, LocationSection, PhotoGrid } from "@/components/site/blocks";
import { ImageReveal, Reveal, SectionLabel } from "@/components/site/motion";
import { GARDENS_IMG, IMG } from "@/lib/images";
import { GARDENS, GARDENS_BRANCHES, MENUS, directionsUrl } from "@/lib/site";

export const Route = createFileRoute("/nawab-gardens")({
  head: () => ({
    meta: [
      { title: "Nawab Gardens — Bugolobi, Kyanja & Munyonyo | Indian Cuisine" },
      { name: "description", content: "Authentic Indian cuisine at Nawab Gardens across Bugolobi (Bugolobi Gardens, Plot 23–25), Kyanja (West Mall), and Munyonyo (Penta Mall)." },
      { property: "og:title", content: "Nawab Gardens — Where Nature Meets Exceptional Dining" },
      { property: "og:description", content: "Indian cuisine in peaceful settings across Bugolobi, Kyanja, and Munyonyo in Kampala." },
    ],
  }),
  component: Gardens,
});

function Gardens() {
  return (
    <div className="bg-sage">
      <PageHero
        tall
        image={IMG.garden}
        alt="Outdoor tables on the lawn in front of the thatched dining room at Nawab Gardens"
        eyebrow="Nawab Gardens · Bugolobi · Kyanja · Munyonyo"
        title={<>Where Nature Meets <em className="text-primary-glow">Exceptional</em> Dining.</>}
        text="Discover authentic Indian cuisine across our three Kampala branches — Bugolobi Gardens, West Mall Kyanja, and Penta Mall Munyonyo."
      >
        <Button asChild variant="brand" size="xl"><Link to="/reserve">Request a table <ArrowRight /></Link></Button>
        <Button asChild variant="ghostLight" size="xl"><a href="#branches">Explore our branches</a></Button>
      </PageHero>

      <section id="branches" className="scroll-mt-24 bg-paper py-24 md:py-32">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <SectionLabel>Three Kampala locations</SectionLabel>
            <h2 className="display mt-4 text-4xl md:text-6xl">Our Branches</h2>
            <p className="mt-4 text-muted-foreground">
              Visit Nawab Gardens in Bugolobi, Kyanja, or Munyonyo, or browse our latest food and drinks menus.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {MENUS.filter((m) => ["bugolobi-2026", "gardens-drinks", "food-menu", "bar-menu"].includes(m.id)).map((menu) => (
                <Button key={menu.id} asChild variant="ghostDark" size="sm">
                  <a href={menu.href} target="_blank" rel="noreferrer">
                    {menu.title} <ExternalLink />
                  </a>
                </Button>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {GARDENS_BRANCHES.map((branch, i) => (
              <Reveal key={branch.id} delay={i * 0.08}>
                <article id={branch.id} className="scroll-mt-28 flex h-full flex-col overflow-hidden border border-border bg-background shadow-elegant">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={branch.image} alt={branch.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-8">
                    <div>
                      <p className="eyebrow text-primary">Branch 0{i + 1}</p>
                      <h3 className="mt-2 font-serif text-3xl">{branch.short}</h3>
                      <p className="mt-4 flex gap-2.5 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {branch.address}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{branch.description}</p>
                      <div className="mt-5 space-y-2 text-sm">
                        <a href={`tel:${branch.mtnTel}`} className="flex items-center gap-2 hover:text-primary">
                          <Phone className="h-4 w-4 text-primary" /> MTN: {branch.mtn}
                        </a>
                        <a href={`tel:${branch.airtelTel}`} className="flex items-center gap-2 hover:text-primary">
                          <Phone className="h-4 w-4 text-primary" /> Airtel: {branch.airtel}
                        </a>
                      </div>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button asChild variant="brand" size="sm">
                        <a href={`tel:${branch.mtnTel}`}><Phone /> Call</a>
                      </Button>
                      <Button asChild variant="ghostDark" size="sm">
                        <a href={directionsUrl(branch.mapsQuery)} target="_blank" rel="noreferrer"><Navigation /> Directions</a>
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 md:py-36">
        <Reveal className="container-x max-w-4xl text-center">
          <SectionLabel className="justify-center">A garden retreat</SectionLabel>
          <p className="display mt-8 text-3xl leading-snug md:text-5xl">
            Away from the bustle of the city, long lunches stretch into the afternoon and evenings slow down under the trees.
          </p>
        </Reveal>
      </section>

      <FeatureSplit
        id="restaurant" index="01" label="The Restaurant" title="Authentic Indian cuisine"
        text="Generous, aromatic Indian cooking served with warm hospitality in a calm, relaxed dining room — made for families, friends and unhurried meals."
        points={["Indian cuisine", "Warm hospitality", "Peaceful atmosphere", "Family dining", "Long lunches", "Gatherings with friends"]}
        image={GARDENS_IMG.diningHall2} alt="The indoor dining room at Nawab Gardens"
      />

      <section id="gardens" className="scroll-mt-24 bg-ink text-on-ink">
        <div className="relative h-[100svh] min-h-[640px] overflow-hidden">
          <img src={IMG.garden} alt="The lawn and thatched roof at Nawab Gardens" loading="lazy" className="absolute inset-0 h-full w-full scale-105 object-cover" />
          <div className="bg-hero-overlay absolute inset-0" />
          <div className="container-x relative flex h-full flex-col justify-center">
            <Reveal className="max-w-3xl">
              <SectionLabel className="text-primary-glow">The Gardens · Signature</SectionLabel>
              <h2 className="display mt-6 text-6xl md:text-9xl">Dine beneath the trees.</h2>
            </Reveal>
          </div>
        </div>
        <div className="container-x grid gap-16 py-24 lg:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed text-on-ink-muted">
              The gardens are the heart of Nawab Gardens — a peaceful, green setting for outdoor dining, family gatherings and special occasions, away from the busy city centre.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {["Green surroundings", "Outdoor dining", "Relaxed atmosphere", "Family gatherings", "Special occasions", "Peaceful dining away from the city"].map((p) => (
                <li key={p} className="flex items-center gap-3 border-b border-on-ink/10 pb-4 font-serif text-xl">
                  <span className="h-1.5 w-1.5 rotate-45 bg-primary" />{p}
                </li>
              ))}
            </ul>
          </Reveal>
          <ImageReveal src={GARDENS_IMG.evening} alt="Tables set on the lawn in the evening" className="aspect-[4/5]" />
        </div>
      </section>

      <FeatureSplit
        id="bar" index="02" label="The Bar" title="A relaxed place to gather" reverse
        text="The bar at Nawab Gardens offers an easy-going spot to meet, wait for friends or wind down after a meal. Ask our team about the current selection."
        image={GARDENS_IMG.barNew} alt="The illuminated bar counter at Nawab Gardens"
      />

      <FeatureSplit
        id="conference" index="03" label="Conference / Party Room" title="Space for every gathering" dark
        text="A versatile room for meetings, private parties and celebrations, supported by the Nawab Gardens kitchen and team. Share your plans and we'll help shape the occasion."
        points={["Meetings", "Private parties", "Birthdays & anniversaries", "Family celebrations"]}
        image={GARDENS_IMG.conference1} alt="Reserved long banquet table in the private dining room at Nawab Gardens"
      >
        <Button asChild variant="brand" size="xl"><Link to="/services" hash="enquire">Enquire about events <ArrowRight /></Link></Button>
      </FeatureSplit>

      <PhotoGrid
        label="The Gardens"
        images={[
          { src: GARDENS_IMG.lawn, alt: "The thatched dining room and lawn" },
          { src: GARDENS_IMG.diningHall3, alt: "Main dining room opening onto the garden" },
          { src: GARDENS_IMG.barNew, alt: "The illuminated bar at Nawab Gardens" },
          { src: GARDENS_IMG.conference1, alt: "Reserved banquet table for private dining" },
          { src: GARDENS_IMG.conference2, alt: "Private conference and party room seating" },
          { src: GARDENS_IMG.diningHall1, alt: "Warm indoor dining hall at Nawab Gardens" },
          { src: GARDENS_IMG.diningHall2, alt: "Tables set with wine and fresh flowers" },
          { src: GARDENS_IMG.diningEvening, alt: "The dining hall in the evening" },
          { src: GARDENS_IMG.diningBooths, alt: "Booth and table seating at Nawab Gardens" },
          { src: GARDENS_IMG.tableSetting, alt: "Intimate table setting at Nawab Gardens" },
          { src: GARDENS_IMG.tableSofa, alt: "Lounge and dining seating by the terrace" },
          { src: GARDENS_IMG.teamDrinks, alt: "Nawab Gardens team welcoming guests with drinks menus" },
        ]}
      />

      <LocationSection
        venue={GARDENS.name}
        address={GARDENS.address}
        phone={GARDENS.phone}
        tel={GARDENS.tel}
        phone2={GARDENS.phone2}
        tel2={GARDENS.tel2}
        mapsQuery={GARDENS.mapsQuery}
      />
    </div>
  );
}
