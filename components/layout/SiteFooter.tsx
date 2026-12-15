import { site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-small text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          Built with Next.js ·{" "}
          <a href={`${site.links.github}/lahiru-portfolio`} className="underline-offset-4 hover:text-fg hover:underline">
            source on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
