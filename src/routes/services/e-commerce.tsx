import { createFileRoute, Link } from "@tanstack/react-router";
import { ServiceTopic, ServiceCosts } from "../../components/site/ServiceDetails";
import { SITE_URL, ORGANIZATION_ID, buildBreadcrumbJsonLd } from "../../lib/site-content";
import { ECOMMERCE_BUILDS, ECOMMERCE_CARE } from "../../lib/pricing";

const path = "/services/e-commerce";
const url = SITE_URL + path;
const title = "E-commerce Website Design in KZN | Meridian Digital";
const description =
  "Online stores for South African businesses, with mobile shopping, product catalogues, payments and delivery options.";

export const Route = createFileRoute("/services/e-commerce")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "E-commerce website design",
          provider: { "@id": ORGANIZATION_ID },
          areaServed: "South Africa",
          description,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "E-commerce", path },
          ]),
        ),
      },
    ],
  }),
  component: CommercePage,
});

function CommercePage() {
  return (
    <>
      <section className="service-detail">
        <div className="detail-layout">
          <div>
            <div className="label-eyebrow mb-4">E-commerce</div>
            <h1 className="mb-6">Make it easy to buy from you.</h1>
            <p className="text-ivory/70 leading-relaxed text-lg">
              A customer who finds the right product should be able to buy it on the spot. We bring
              product details, delivery options and payment together in a mobile store built around
              your range.
            </p>
            <Link
              className="btn-gold btn-gold-hover mt-7"
              to="/contact"
              search={{ service: "e-commerce" }}
            >
              Get a store quote
            </Link>
          </div>
          <div className="service-outline">
            <ServiceTopic title="Products and storefront" expanded>
              <p>
                We organise your products around how customers shop. Shop Starter covers up to 30
                products. Shop Growth supports up to 150, with product imports, categories and
                filters.
              </p>
            </ServiceTopic>
            <ServiceTopic title="Payments and delivery">
              <p>
                We set up your payment gateway and shipping rules, then check the checkout journey
                on a phone. Shop Growth also includes courier integration and abandoned-cart emails.
              </p>
            </ServiceTopic>
            <ServiceTopic title="Larger catalogues and integrations">
              <p>
                For more than 150 products, trade pricing or a connection to your stock or
                accounting system, we scope a custom build with you.
              </p>
            </ServiceTopic>
            <ServiceTopic title="Optional store care">
              <p>
                Monthly care covers updates, security checks, backups and time for changes.{" "}
                <Link to="/pricing" hash="store-care">
                  Compare store care plans
                </Link>
                .
              </p>
            </ServiceTopic>
            <ServiceCosts service="/services/e-commerce">
              <p>
                Shop Starter costs {ECOMMERCE_BUILDS[0].price} once-off. Shop Growth costs{" "}
                {ECOMMERCE_BUILDS[1].price}. Custom builds start at{" "}
                {ECOMMERCE_BUILDS[2].price.replace("From ", "")}. Optional store care starts at{" "}
                {ECOMMERCE_CARE[0].price} per month.
              </p>
            </ServiceCosts>
          </div>
        </div>
      </section>
    </>
  );
}
