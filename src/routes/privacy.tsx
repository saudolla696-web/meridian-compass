import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/site/Reveal";
import { SITE_URL, buildBreadcrumbJsonLd } from "../lib/site-content";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy" },
]);

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Meridian Digital" },
      {
        name: "description",
        content:
          "How Meridian Digital collects, uses and protects the personal information you send us.",
      },
      { property: "og:title", content: "Privacy Policy | Meridian Digital" },
      { property: "og:url", content: `${SITE_URL}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) }],
  }),
  component: PrivacyPage,
});

const link = "text-gold hover:text-gold-soft underline underline-offset-2";

function PrivacyPage() {
  return (
    <section className="px-6 pb-24 pt-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="label-eyebrow mb-5">Privacy</div>
          <h1 className="font-serif text-4xl leading-tight text-ivory md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-muted">Last updated 14 December 2026</p>
          <div className="mt-10 space-y-8 font-light leading-relaxed text-ivory/75">
            <div>
              <h2 className="font-serif text-2xl text-ivory">Who is responsible</h2>
              <p className="mt-2">
                Meridian Digital is operated by Saud Zeyn Olla, a sole proprietor in Durban,
                KwaZulu-Natal, South Africa. Saud is the responsible party for the purposes of the
                Protection of Personal Information Act (POPIA). For privacy requests, email{" "}
                <a href="mailto:saud@meridiandigital.co.za" className={link}>
                  saud@meridiandigital.co.za
                </a>
                .
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-ivory">What we collect</h2>
              <p className="mt-2">
                When you use our contact form we collect your name, business name, an optional
                website address, your phone number or email address, and your message. If you call
                or message us on WhatsApp, we receive the details you share with us there.
              </p>
              <p className="mt-2">
                The form uses a hidden field and a timing check to reduce spam. Hosting and font
                providers may receive technical details such as your IP address when the page loads.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-ivory">Why we use it</h2>
              <p className="mt-2">
                We use your details to reply to your enquiry, to prepare a Visibility Audit or
                quote, and to deliver services you ask us to provide. We do not sell your
                information.
              </p>
              <p className="mt-2">
                Providing these details is voluntary. We need your contact details to reply.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-ivory">Who handles it for us</h2>
              <p className="mt-2">
                We use service providers to host this website, store form submissions and send
                email. They process information on our behalf and may store it on servers outside
                South Africa.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-ivory">How long we keep it</h2>
              <p className="mt-2">
                We keep your information only as long as we need it for the purposes above, or as
                the law requires.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl text-ivory">Your rights</h2>
              <p className="mt-2">
                You may ask to see the information we hold about you, ask us to correct or delete
                it, or object to how we use it. Email{" "}
                <a href="mailto:saud@meridiandigital.co.za" className={link}>
                  saud@meridiandigital.co.za
                </a>{" "}
                and we will respond. If you are not satisfied, you may complain to the Information
                Regulator at{" "}
                <a
                  href="https://inforegulator.org.za"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  inforegulator.org.za
                </a>
                .
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
