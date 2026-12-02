import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Navigation, Phone, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal, SectionLabel } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { BISTRO, CURRY_HOUSE, GARDENS_BRANCHES, directionsUrl, embedUrl } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Nawab — Asian Bistro, Gardens & Curry House" },
      {
        name: "description",
        content:
          "Contact Nawab Asian Bistro (Acacia Mall), Nawab Gardens (Bugolobi, Kyanja, Munyonyo), and Curry House (Acacia Mall Food Court). Directions and enquiries.",
      },
      { property: "og:title", content: "Contact Nawab" },
      { property: "og:description", content: "Locations, phone numbers, directions and contact form for all Nawab venues in Kampala." },
    ],
  }),
  component: Contact,
});

const venues = [
  {
    name: BISTRO.name,
    cuisine: BISTRO.cuisine,
    address: BISTRO.address,
    primaryTel: BISTRO.tel,
    phones: [
      { label: BISTRO.phone, tel: BISTRO.tel },
      { label: BISTRO.phone2, tel: BISTRO.tel2 },
    ],
    mapsQuery: BISTRO.mapsQuery,
    img: IMG.rooftop,
  },
  ...GARDENS_BRANCHES.map((b) => ({
    name: b.name,
    cuisine: "Indian",
    address: b.address,
    primaryTel: b.mtnTel,
    phones: [
      { label: `MTN: ${b.mtn}`, tel: b.mtnTel },
      { label: `Airtel: ${b.airtel}`, tel: b.airtelTel },
    ],
    mapsQuery: b.mapsQuery,
    img: b.image,
  })),
  {
    name: CURRY_HOUSE.name,
    cuisine: CURRY_HOUSE.cuisine,
    address: CURRY_HOUSE.address,
    primaryTel: CURRY_HOUSE.mtnTel,
    phones: [
      { label: `MTN: ${CURRY_HOUSE.mtn}`, tel: CURRY_HOUSE.mtnTel },
      { label: `Airtel: ${CURRY_HOUSE.airtel}`, tel: CURRY_HOUSE.airtelTel },
    ],
    mapsQuery: CURRY_HOUSE.mapsQuery,
    img: IMG.curry,
  },
];

function Contact() {
  return (
    <>
      <PageHero
        image={IMG.bar}
        alt="The bar and terrace at Nawab Asian Bistro"
        eyebrow="Contact us"
        title={
          <>
            We'd Love to Hear <em className="text-primary-glow">From You.</em>
          </>
        }
        text="Whether you're planning a visit, making a reservation or organising a special occasion, our team would be happy to assist."
      />

      <section className="bg-background py-24">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {venues.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.06} className="group flex flex-col overflow-hidden bg-paper shadow-elegant">
              <div className="h-52 overflow-hidden">
                <img
                  src={v.img}
                  alt={v.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-8">
                <div>
                  <p className="eyebrow text-primary">{v.cuisine}</p>
                  <h2 className="mt-3 text-3xl">{v.name}</h2>
                  <p className="mt-4 flex gap-3 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {v.address}
                  </p>
                  <div className="mt-3 space-y-2">
                    {v.phones.map((p) => (
                      <a key={p.label} href={`tel:${p.tel}`} className="flex gap-3 text-sm text-muted-foreground hover:text-foreground">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {p.label}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  <Button asChild variant="brand" size="sm">
                    <a href={`tel:${v.primaryTel}`}>
                      <Phone /> Call us
                    </a>
                  </Button>
                  <Button asChild variant="ghostDark" size="sm">
                    <a href={directionsUrl(v.mapsQuery)} target="_blank" rel="noreferrer">
                      <Navigation /> Directions
                    </a>
                  </Button>
                  <Button asChild variant="ghostDark" size="sm">
                    <Link to="/reserve">
                      <CalendarCheck /> Reserve
                    </Link>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="message" className="scroll-mt-20 bg-ink py-28 text-on-ink">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionLabel>Send a message</SectionLabel>
            <h2 className="display mt-6 text-5xl">How can we help?</h2>
            <p className="mt-6 text-on-ink-muted">Questions, feedback or special requests — drop us a line and we'll respond as soon as we can.</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <EnquiryForm kind="contact" dark />
          </Reveal>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        {[
          { name: BISTRO.name, address: BISTRO.address, mapsQuery: BISTRO.mapsQuery },
          { name: GARDENS_BRANCHES[0].name, address: GARDENS_BRANCHES[0].address, mapsQuery: GARDENS_BRANCHES[0].mapsQuery },
        ].map((v) => (
          <div key={v.name} className="relative h-[420px]">
            <iframe title={`Map: ${v.name}`} src={embedUrl(v.mapsQuery)} loading="lazy" className="h-full w-full" referrerPolicy="no-referrer-when-downgrade" />
            <div className="absolute left-4 top-4 bg-paper px-4 py-3 shadow-elegant">
              <p className="font-serif text-lg">{v.name}</p>
              <p className="text-xs text-muted-foreground">{v.address}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
