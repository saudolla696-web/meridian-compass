import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL } from "../lib/site-content";

const title = "Business Details and Terms | Meridian Digital";
const description = "Meridian Digital’s business details, enquiry process and project terms.";
const link = "text-gold-soft underline underline-offset-4";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE_URL}/terms` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/terms` }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <section className="px-6 pb-24 pt-32">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl leading-tight text-ivory md:text-5xl">
          Business details and terms
        </h1>
        <div className="legal-copy mt-10 space-y-8 leading-relaxed text-ivory/80">
          <div>
            <h2 className="font-serif text-2xl text-ivory">Who provides the services</h2>
            <p className="mt-2">
              Saud Zeyn Olla trades as Meridian Digital as a sole proprietor, based in Durban,
              KwaZulu-Natal, South Africa.
            </p>
            <p className="mt-2">
              Email{" "}
              <a href="mailto:info@meridiandigital.co.za" className={link}>
                info@meridiandigital.co.za
              </a>{" "}
              or call{" "}
              <a href="tel:+27658839408" className={link}>
                065 883 9408
              </a>
              .
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ivory">Quotes and project agreements</h2>
            <p className="mt-2">
              An enquiry starts a conversation. Before work begins, confirm your scope, price,
              payment schedule, delivery dates, included revisions and any recurring or third-party
              costs in your written quote or agreement. Keep a copy for your records.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ivory">Changes, cancellation and refunds</h2>
            <p className="mt-2">
              Check your agreement for the terms that apply to your project or monthly plan. Contact
              us by email if you want to request a change, cancel, ask for a refund or raise a
              concern. Your statutory rights apply.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ivory">Privacy and access to records</h2>
            <p className="mt-2">
              Read the{" "}
              <Link to="/privacy" className={link}>
                Privacy Policy
              </Link>{" "}
              for details on personal information. For a request under the Promotion of Access to
              Information Act, email{" "}
              <a href="mailto:saud@meridiandigital.co.za" className={link}>
                Saud Zeyn Olla
              </a>{" "}
              for guidance on the request process.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
