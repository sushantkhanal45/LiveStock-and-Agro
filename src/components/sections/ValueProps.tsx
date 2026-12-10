import { VALUE_PROPS } from "@/content/operations";
import { cn } from "@/lib/cn";

export default function ValueProps({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {VALUE_PROPS.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className="reveal group rounded-3xl border border-forest/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-wheat/60 hover:shadow-xl hover:shadow-forest/10"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-wheat/15 text-forest ring-1 ring-wheat/40 transition group-hover:bg-forest group-hover:text-wheat-light">
            <Icon className="h-6 w-6" aria-hidden />
          </span>
          <h3 className="mt-5 font-serif text-lg font-bold text-forest">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
        </li>
      ))}
    </ul>
  );
}
