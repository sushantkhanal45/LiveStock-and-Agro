import { photoFor } from "@/content/photos";
import { cn } from "@/lib/cn";

/** Licence attribution line for a product photo (required by CC BY / BY-SA). */
export default function PhotoCredit({ slug, className }: { slug: string; className?: string }) {
  const credit = photoFor(slug)?.credit;
  if (!credit) return null;
  return (
    <p className={cn("text-xs text-ink/45", className)}>
      Illustrative photo:{" "}
      <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest">
        {credit.author}
      </a>
      , Wikimedia Commons,{" "}
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest">
        {credit.license}
      </a>{" "}
      (cropped)
    </p>
  );
}
