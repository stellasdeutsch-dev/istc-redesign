import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="font-display text-[44px] font-semibold text-brand">404</p>
      <h1 className="mt-2 text-[24px] font-semibold">We could not find that page</h1>
      <p className="mt-3 max-w-[52ch] text-[15px] text-muted">
        The link may be out of date, or the page may have moved during the redesign. Search covers
        every project, tender, article and vacancy on the site.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/search">Search the site</ButtonLink>
        <ButtonLink href="/" variant="outline">
          Back to home
        </ButtonLink>
      </div>
    </Container>
  );
}
