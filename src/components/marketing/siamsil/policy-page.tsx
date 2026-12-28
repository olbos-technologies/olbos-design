import { POLICIES_UPDATED } from "@/lib/brand";

export function PolicyPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 leading-relaxed sm:px-6 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
      <h1 className="font-display text-4xl font-semibold">{title}</h1>
      <p className="text-lg text-muted-foreground">{intro}</p>
      <p className="text-sm text-muted-foreground">Last updated: {POLICIES_UPDATED}</p>
      {children}
    </article>
  );
}
