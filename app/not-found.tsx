import Portrait from "@/components/character/Portrait";
import { ButtonLink } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center sm:px-8">
      <Portrait alt="" className="w-full max-w-[14rem]" />
      <p className="mt-6 font-mono text-label uppercase text-brand-text">Error 404</p>
      <h1 className="mt-3 text-h2">This page didn&apos;t make it to production.</h1>
      <p className="mt-4 text-lead text-fg-muted">The link may be old, or the page has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/work" variant="secondary">
          See my work
        </ButtonLink>
      </div>
    </div>
  );
}
