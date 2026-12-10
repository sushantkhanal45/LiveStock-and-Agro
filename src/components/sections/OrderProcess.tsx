import { CalendarCheck, HandCoins, MessageSquareText, Truck } from "lucide-react";

const STEPS = [
  {
    icon: MessageSquareText,
    title: "Send an inquiry",
    text: "Tell us the product, quantity and where you need it — by form, phone or WhatsApp.",
  },
  {
    icon: HandCoins,
    title: "Get today's rate",
    text: "We confirm availability and quote the current market rate for your quantity.",
  },
  {
    icon: CalendarCheck,
    title: "Confirm & schedule",
    text: "Agree the order, then choose a pickup time at the farm or arrange delivery.",
  },
  {
    icon: Truck,
    title: "Fresh from the farm",
    text: "Your order is prepared fresh and handed over. Repeat buyers can set a regular schedule.",
  },
];

export default function OrderProcess() {
  return (
    <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <span
        aria-hidden
        className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-wheat/60 to-transparent lg:block"
      />
      {STEPS.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="reveal relative rounded-3xl border border-forest/10 bg-white p-6 shadow-sm">
          <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-forest text-wheat-light shadow-lg shadow-forest/20">
            <Icon className="h-7 w-7" aria-hidden />
            <span className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-wheat text-xs font-bold text-forest-dark ring-4 ring-white">
              {i + 1}
            </span>
          </span>
          <h3 className="mt-5 font-serif text-lg font-bold text-forest">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
        </li>
      ))}
    </ol>
  );
}
