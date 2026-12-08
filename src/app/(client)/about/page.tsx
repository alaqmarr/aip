import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { getSiteSettings, getAllCategories, getAllProducts } from "@/lib/data";
import {
  SITE_NAME,
  COMPANY_GSTIN,
  COMPANY_HOURS,
  COMPANY_LANDLINE,
  COMPANY_LEGAL_STATUS,
  COMPANY_NATURE,
  COMPANY_PARTNER,
  COMPANY_REGISTERED_OFFICE,
  VERIFIED_PROFILES,
  absoluteUrl,
  buildWhatsAppLink,
} from "@/lib/site";
import PageHeader from "@/components/ui/PageHeader";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About Alfa Industrial Products in Ranigunj, Secunderabad",
  description:
    "Alfa Industrial Products (GSTIN: 36AAOFA4103E1ZV) is a partnership firm in Ranigunj, Secunderabad led by Mr. C. Y. Abbas, supplying pneumatics, brass & SS fittings, valves, and hydraulic hardware.",
  alternates: {
    canonical: absoluteUrl("/about"),
  },
  openGraph: {
    title: `About Us | ${SITE_NAME}, Ranigunj, Secunderabad`,
    description:
      "Wholesale trader, distributor, and supplier of pneumatic cylinders, F.R.L. units, PU connectors, brass & SS fittings, and industrial valves in Secunderabad, Telangana.",
    url: absoluteUrl("/about"),
    images: [{ url: "/hero-industrial.jpg", width: 1200, height: 630 }],
  },
};

const STORE_FAQS = [
  {
    q: "Where is Alfa Industrial Products located?",
    a: "Our primary store is at Central Bank Building, H. No. 4-3-140, Shyam Market, Hill Street, Near City Light Hotel, Ranigunj, Secunderabad, Telangana 500003.",
  },
  {
    q: "What are your store opening hours?",
    a: "Our Ranigunj counter is open Monday to Saturday from 10:00 AM to 6:00 PM, and closed on Sunday.",
  },
  {
    q: "Do you provide GST billing for wholesale and factory orders?",
    a: `Yes. Alfa Industrial Products is a GST-registered partnership firm (GSTIN: ${COMPANY_GSTIN}) supplying both wholesale and retail orders with proper GST invoices.`,
  },
  {
    q: "Which pneumatic brands and fitting types do you supply?",
    a: "We stock pneumatic products from Festo, Janatics, Jelpc, SMB, and Techno, along with Festo-type ADVU and SDA cylinders, MAL cylinders, AC / Shavo-type / Airtech-type F.R.L. combinations, PU connectors, brass fittings, stainless steel (SS) fittings, industrial valves, and hydraulic quick-release couplers.",
  },
  {
    q: "How can I check ready stock or share an unlisted size?",
    a: "Send the product name, thread size, cylinder bore/stroke, or a photo of your worn item directly on WhatsApp or via our Contact page quote form for a quick counter stock check.",
  },
];

export default async function AboutPage() {
  const [settings, categories, products] = await Promise.all([
    getSiteSettings(),
    getAllCategories(),
    getAllProducts(),
  ]);

  const whatsappUrl = buildWhatsAppLink(
    settings.whatsapp,
    "Hello Alfa Industrial Products, I would like to inquire about wholesale or regular industrial product supply."
  );

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: `About ${SITE_NAME}`,
        url: absoluteUrl("/about"),
        mainEntity: {
          "@type": "HardwareStore",
          name: SITE_NAME,
          taxID: COMPANY_GSTIN,
          founder: {
            "@type": "Person",
            name: COMPANY_PARTNER,
          },
          openingHours: "Mo-Sa 10:00-18:00",
          address: {
            "@type": "PostalAddress",
            streetAddress: settings.address,
            addressLocality: "Secunderabad",
            addressRegion: "Telangana",
            postalCode: "500003",
            addressCountry: "IN",
          },
          sameAs: VERIFIED_PROFILES.map((p) => p.url),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: absoluteUrl("/about"),
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: STORE_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        title="House of Pneumatics, Brass & SS Fittings in Secunderabad."
        description="Alfa Industrial Products is a registered wholesale trader, distributor, and supplier located in Ranigunj, Secunderabad, serving workshops, factories, and industrial buyers across Telangana."
        metaRight={
          <div className="rounded-xl border border-brand-line-dark bg-brand-navy-mid px-6 py-5 text-left">
            <div className="text-xs font-medium text-brand-sun">
              GST Registration
            </div>
            <div className="font-mono tabular text-lg font-bold text-white mt-1">
              {COMPANY_GSTIN}
            </div>
            <div className="text-xs text-blue-200/80 mt-1">
              Ranigunj, Secunderabad 500003
            </div>
          </div>
        }
      />

      {/* Section 1: Verified Business Profile Hairline Bar */}
      <section className="w-full bg-brand-surface bg-honeycomb-light border-b border-brand-line px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-10 sm:py-12">
        <dl className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-brand-line bg-white rounded-xl border border-brand-line">
          <div className="p-6 sm:p-7 min-w-0">
            <dt className="text-xs font-semibold text-brand-steel">
              Nature of Business
            </dt>
            <dd className="font-display text-xl sm:text-2xl font-bold text-brand-navy mt-1.5">
              Trader &amp; Distributor
            </dd>
            <dd className="text-sm text-brand-muted mt-1.5">
              {COMPANY_NATURE}
            </dd>
          </div>

          <div className="p-6 sm:p-7 min-w-0">
            <dt className="text-xs font-semibold text-brand-steel">
              Legal Status &amp; Partner
            </dt>
            <dd className="font-display text-xl sm:text-2xl font-bold text-brand-navy mt-1.5">
              {COMPANY_PARTNER}
            </dd>
            <dd className="text-sm text-brand-muted mt-1.5">
              {COMPANY_LEGAL_STATUS} (<span className="font-mono tabular">{COMPANY_GSTIN}</span>)
            </dd>
          </div>

          <div className="p-6 sm:p-7 min-w-0">
            <dt className="text-xs font-semibold text-brand-steel">
              Online Catalog
            </dt>
            <dd className="font-display text-xl sm:text-2xl font-bold text-brand-navy tabular mt-1.5">
              {categories.length} Categories
            </dd>
            <dd className="text-sm text-brand-muted mt-1.5 tabular">
              {products.length} listed products plus counter stock in Ranigunj
            </dd>
          </div>

          <div className="p-6 sm:p-7 min-w-0">
            <dt className="text-xs font-semibold text-brand-steel">
              Working Hours
            </dt>
            <dd className="font-display text-xl sm:text-2xl font-bold text-brand-navy tabular mt-1.5">
              10 AM to 6 PM
            </dd>
            <dd className="text-sm text-brand-muted mt-1.5">
              Monday to Saturday (Sunday Closed)
            </dd>
          </div>
        </dl>
      </section>

      {/* Section 2: Company Overview & Ranigunj Store Details */}
      <section className="w-full bg-white border-b border-brand-line px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-16 sm:py-20 lg:py-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy leading-tight">
              Your Ranigunj Counter for Pneumatic, Valve &amp; Fitting Supplies.
            </h2>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Located in Secunderabad&apos;s main industrial hardware hub at
              Ranigunj (Near City Light Hotel, Shyam Market, Hill Street), Alfa
              Industrial Products is a partnership firm led by{" "}
              {COMPANY_PARTNER}. We operate as a wholesale trader, distributor,
              and supplier of pneumatic automation products, industrial valves,
              pipe fittings, and hydraulic accessories.
            </p>
            <p className="text-base text-brand-muted leading-relaxed">
              Known locally as a house of pneumatics, brass, and stainless steel
              fittings, we deal in prominent industry brands including Festo,
              Janatics, Jelpc, SMB, and Techno, alongside Festo-type, Shavo-type,
              and Airtech-type compatible series.
            </p>
            <p className="text-base text-brand-muted leading-relaxed">
              Whether a maintenance technician needs a single replacement PU
              connector or a factory purchase team needs bulk quantities of
              cylinders, F.R.L. combinations, ball valves, and brass fittings
              with proper GST invoicing, our counter provides clear pricing and
              prompt service.
            </p>

            {/* Verified Public Listings */}
            <div className="pt-4">
              <div className="font-display text-xs font-semibold text-brand-steel mb-3">
                Official Business Profiles
              </div>
              <div className="flex flex-wrap gap-3">
                {VERIFIED_PROFILES.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-1.5 rounded-lg border border-brand-line bg-brand-surface hover:border-brand-navy px-4 py-2.5 text-xs font-medium text-brand-navy"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight size={13} className="text-brand-sun-dark" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-2xl overflow-hidden bg-brand-navy bg-honeycomb-navy text-white border border-brand-line-dark shadow-lg">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-brand-line-dark">
                <img
                  src="/hero-industrial.jpg"
                  alt="Pneumatic valves, gauges, and industrial fittings"
                  width={1376}
                  height={768}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-7 sm:p-8 space-y-5">
                <div>
                  <div className="text-xs font-semibold text-brand-sun mb-1.5">
                    Primary Market Store
                  </div>
                  <p className="text-sm sm:text-base text-blue-100 leading-relaxed flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="text-brand-sun shrink-0 mt-1"
                    />
                    <span className="[overflow-wrap:anywhere]">{settings.address}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-line-dark">
                  <div className="text-xs font-semibold text-brand-sun mb-1.5">
                    Registered Office (Ranigunj)
                  </div>
                  <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed">
                    {COMPANY_REGISTERED_OFFICE}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-line-dark flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-blue-200/85">
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="font-mono tabular hover:text-brand-sun inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Phone size={13} className="text-brand-sun" />
                    <span>{settings.phone}</span>
                  </a>
                  <a
                    href={`tel:${COMPANY_LANDLINE.replace(/[^0-9+]/g, "")}`}
                    className="font-mono tabular hover:text-brand-sun inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Phone size={13} className="text-brand-sun" />
                    <span>{COMPANY_LANDLINE}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={13} className="text-brand-sun" />
                    <span>{COMPANY_HOURS}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Product Lines Stocked (Clean 3-Column Hairline Ledger) */}
      <section className="w-full bg-brand-surface bg-honeycomb-light border-b border-brand-line px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-16 sm:py-20 lg:py-24">
        <div className="mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-brand-navy">
            What We Stock &amp; Supply
          </h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-brand-line border-t border-b border-brand-line">
          <div className="py-8 md:pr-8 min-w-0">
            <h3 className="text-xl font-display font-bold text-brand-navy mb-3">
              Pneumatics &amp; F.R.L. Series
            </h3>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Festo-type series valves, Festo-equivalent ADVU &amp; SDA
              cylinders, MAL cylinders, cylinder mountings, AC / Shavo-type /
              Airtech-type F.R.L. combinations, and auto drain valves.
            </p>
          </div>

          <div className="py-8 md:px-8 min-w-0">
            <h3 className="text-xl font-display font-bold text-brand-navy mb-3">
              Brass, SS &amp; Pipe Fittings
            </h3>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Pneumatic PU connectors, brass fittings, stainless steel (SS)
              fittings, carbon steel pipe fittings, and plumbing connectors in
              standard industrial thread sizes.
            </p>
          </div>

          <div className="py-8 md:pl-8 min-w-0">
            <h3 className="text-xl font-display font-bold text-brand-navy mb-3">
              Valves, Hydraulics &amp; Hardware
            </h3>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Direct-acting and pilot valves, ball valves, sight glass valves,
              hydraulic quick-release couplers, pressure gauges, rubber
              diaphragms, cable terminals, lugs, and sockets.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Frequently Asked Questions (Verified Store Facts for Buyers & AI Search) */}
      <section className="w-full bg-white border-b border-brand-line px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-16 sm:py-20 lg:py-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 min-w-0">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy mb-3">
              Common Questions
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Key store information for walk-in counter buyers and factory
              purchasing teams across Secunderabad and Hyderabad.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-brand-line border-t border-b border-brand-line min-w-0">
            {STORE_FAQS.map((faq, idx) => (
              <details key={idx} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base sm:text-lg font-semibold text-brand-navy hover:text-brand-navy-light">
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className="text-brand-sun-dark shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed pr-8">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Brands & Direct CTA */}
      <section className="w-full bg-brand-surface bg-honeycomb-light px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-16 sm:py-20 lg:py-24">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 min-w-0">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy mb-8">
              Key Brands &amp; Product Lines Handled
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {[
                "Festo & Festo-equivalent pneumatic series",
                "Janatics pneumatic valves & air preparation units",
                "Jelpc, SMB & Techno pneumatic components",
                "Shavo-type & Airtech-type F.R.L. combinations",
                "Brass, stainless steel (SS) & carbon steel fittings",
                "Hydraulic quick-release couplers & industrial valves",
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-brand-line p-5 flex items-start gap-3 text-sm text-brand-navy font-medium"
                >
                  <CheckCircle2
                    size={18}
                    className="text-brand-sun-dark shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-2xl bg-brand-navy bg-honeycomb-navy text-white p-8 sm:p-10 border border-brand-line-dark">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
                Looking for ready stock or wholesale pricing?
              </h3>
              <p className="text-sm sm:text-base text-blue-100/85 leading-relaxed mb-7">
                Browse our online products catalog or contact our Ranigunj,
                Secunderabad counter directly on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/products"
                  className="btn-press bg-brand-sun hover:bg-brand-sun-light text-brand-navy font-display text-sm font-bold px-6 py-4 rounded-xl inline-flex items-center gap-2"
                >
                  <span>Browse Products Catalog</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press bg-whatsapp hover:bg-whatsapp-dark text-white font-display text-sm font-bold px-6 py-4 rounded-xl inline-flex items-center gap-2"
                >
                  <WhatsAppIcon size={16} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
