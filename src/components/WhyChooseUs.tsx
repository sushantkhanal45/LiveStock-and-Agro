import {
  HeartHandshake,
  PhoneCall,
  Recycle,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Healthy, biosecure stock",
    text: "Vaccinated chicks, clean sheds and regular care keep our animals and fish healthy from day one.",
  },
  {
    icon: Recycle,
    title: "Closed-loop farming",
    text: "Manure, fodder and crops are cycled on-farm, giving you naturally grown produce with less waste.",
  },
  {
    icon: Truck,
    title: "Wholesale & bulk supply",
    text: "Consistent batches for traders, hotels, meat shops and fellow farmers across Bara and nearby districts.",
  },
  {
    icon: Store,
    title: "Retail & farm pickup",
    text: "Small orders are welcome too. Visit us in Kabahi Jabadi and pick up fresh from the farm.",
  },
  {
    icon: HeartHandshake,
    title: "Fair, local partnership",
    text: "A Mahagadhimai company working with local farmers, suppliers and buyers for shared growth.",
  },
  {
    icon: PhoneCall,
    title: "Talk to us directly",
    text: "No middlemen. Call or WhatsApp the farm for availability, rates and delivery planning.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-wheat">
            Why Choose Us
          </p>
          <h2 className="mt-3 font-serif text-balance text-3xl font-bold text-forest sm:text-4xl lg:text-5xl">
            Rooted in Bara, raised with care
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
            Every fish, bird and animal we sell comes from our own integrated
            farm, so you know exactly where your order comes from.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="group rounded-3xl border border-forest/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-wheat/60 hover:shadow-xl hover:shadow-forest/10"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-wheat/15 text-forest ring-1 ring-wheat/40 transition group-hover:bg-forest group-hover:text-wheat-light">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-serif text-lg font-bold text-forest">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
