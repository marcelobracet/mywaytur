import type { Dictionary } from "@/i18n/types";

export function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <span className="text-white/80">{dict.brand.name}</span> · {year}
        </div>
        <div className="text-white/50">
          {"© "}
          {year}
          {" — "}
          {localeFooterHint(dict)}
        </div>
      </div>
    </footer>
  );
}

function localeFooterHint(dict: Dictionary) {
  return dict.brand.tagline;
}
