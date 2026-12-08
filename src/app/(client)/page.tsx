import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FolderOpen,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import {
  getAllCategories,
  getAllProducts,
  getSiteSettings,
} from "@/lib/data";
import {
  SITE_NAME,
  SITE_URL,
  COMPANY_GSTIN,
  COMPANY_HOURS,
  COMPANY_LANDLINE,
  COMPANY_PARTNER,
  VERIFIED_PROFILES,
  absoluteUrl,
  buildWhatsAppLink,
} from "@/lib/site";
import HeroSearchForm from "@/components/home/HeroSearchForm";
import ProductCard from "@/components/ui/ProductCard";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const revalidate = 3600;

export const metadata: Metadata = {
  title:
    "Pneumatics, Brass & SS Fittings, Industrial Valves & Hydraulic Products in Secunderabad",
  description:
    "Alfa Industrial Products in Ranigunj, Secunderabad supplies pneumatic cylinders, F.R.L. combinations, PU connectors, brass & stainless steel fittings, industrial valves, and hydraulic couplers.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: `${SITE_NAME} | House of Pneumatics, Brass & SS Fittings`,
    description:
      "Wholesale trader, distributor, and supplier of pneumatic products, brass & SS fittings, valves, and hydraulic hardware in Ranigunj, Secunderabad.",
    url: absoluteUrl("/"),
    images: [{ url: "/hero-industrial.jpg", width: 1200, height: 630 }],
  },
};

export default async function HomePage() {
  const [categories, products, settings] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
    getSiteSettings(),
  ]);

  const featuredCategories = categories.slice(0, 8);
  const featuredProducts = products.slice(0, 8);

  const whatsappGeneralUrl = buildWhatsAppLink(
    settings.whatsapp,
    "Hello Alfa Industrial Products, I would like to check availability and pricing for your industrial products."
  );

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: "Alfa Industrial Products Secunderabad",
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "HardwareStore",
        "@id": `${SITE_URL}/#store`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/logo.jpeg"),
          width: 1254,
          height: 1254,
        },
        image: absoluteUrl("/hero-industrial.jpg"),
        taxID: COMPANY_GSTIN,
        founder: {
          "@type": "Person",
          name: COMPANY_PARTNER,
        },
        telephone: settings.phone,
        email: settings.email,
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
        description:
          "Wholesale trader, distributor, and supplier of pneumatic cylinders, F.R.L. units, PU connectors, brass & SS fittings, industrial valves, and hydraulic hardware in Ranigunj, Secunderabad.",
      },
    ],
  };

  return (
    <div className="w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* 1. FULL-WIDTH HONEYCOMB HERO */}
      <section className="w-full bg-brand-navy bg-honeycomb-navy border-b border-brand-line-dark text-white">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 7 Columns: Headline, Summary, Search & CTAs */}
            <div className="lg:col-span-7 min-w-0">
              <div className="hero-enter">
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold tracking-tight text-white leading-[1.08] mb-5">
                  House of Pneumatics, Brass &amp; SS Fittings, Valves &amp; Hydraulic Products.
                </h1>

                <p className="text-base sm:text-lg text-blue-100/85 leading-relaxed max-w-2xl mb-7">
                  Wholesale trader, distributor, and supplier in Ranigunj,
                  Secunderabad for pneumatic cylinders, F.R.L. combinations, PU
                  connectors, brass and stainless steel fittings, control valves,
                  and hydraulic couplers.
                </p>
              </div>

              {/* Direct Product Search + CTAs */}
              <div className="hero-enter hero-enter-1">
                <div className="mb-6">
                  <HeroSearchForm />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/products"
                    className="btn-press h-12 sm:h-13 px-7 rounded-xl bg-brand-sun hover:bg-brand-sun-light text-brand-navy font-display font-bold text-sm inline-flex items-center gap-3"
                  >
                    <span>Browse All Products</span>
                    <span className="font-mono tabular text-xs bg-brand-navy/15 px-2.5 py-0.5 rounded-md">
                      {products.length}
                    </span>
                    <ArrowRight size={17} />
                  </Link>

                  <a
                    href={whatsappGeneralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press h-12 sm:h-13 px-7 rounded-xl bg-whatsapp hover:bg-whatsapp-dark text-white font-display font-bold text-sm inline-flex items-center gap-2.5"
                  >
                    <WhatsAppIcon size={19} />
                    <span>WhatsApp Sales</span>
                  </a>
                </div>
              </div>

              {/* Direct Phone Strip */}
              <div className="mt-8 pt-6 border-t border-brand-line-dark flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-blue-200/85">
                <span className="font-medium text-blue-100">
                  Ranigunj Store Desk:
                </span>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="font-mono tabular text-brand-sun hover:underline inline-flex items-center gap-2 font-medium"
                >
                  <Phone size={14} />
                  <span>{settings.phone}</span>
                </a>
                <a
                  href={`tel:${COMPANY_LANDLINE.replace(/[^0-9+]/g, "")}`}
                  className="font-mono tabular text-blue-100 hover:text-brand-sun transition-colors"
                >
                  {COMPANY_LANDLINE}
                </a>
                <Link
                  href="/contact"
                  className="text-white hover:text-brand-sun transition-colors underline"
                >
                  Send Product List Online
                </Link>
              </div>
            </div>

            {/* Right 5 Columns: Clean Visual & Architectural Spec Strip */}
            <div className="lg:col-span-5 min-w-0 space-y-6 hero-enter hero-enter-2">
              <div className="relative rounded-2xl overflow-hidden border border-brand-line-dark shadow-2xl aspect-[16/10] bg-brand-navy-mid">
                <img
                  src="/hero-industrial.jpg"
                  alt="Pneumatic valves, pressure gauges, and industrial pipe fittings"
                  width={1376}
                  height={768}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Single Hairline-Divided Store Specification Strip */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-brand-line-dark border-y border-brand-line-dark py-4">
                <div className="py-2 sm:py-0 sm:pr-4 min-w-0">
                  <dt className="text-xs font-medium text-brand-sun">
                    Ranigunj Counter
                  </dt>
                  <dd className="text-sm font-display font-semibold text-white mt-1">
                    Shyam Market, Hill St
                  </dd>
                  <dd className="text-xs text-blue-100/75 mt-0.5">
                    Near City Light Hotel
                  </dd>
                </div>

                <div className="py-2 sm:py-0 sm:px-4 min-w-0">
                  <dt className="text-xs font-medium text-brand-sun">
                    Registered GSTIN
                  </dt>
                  <dd className="font-mono tabular text-sm font-semibold text-white mt-1 break-all">
                    {COMPANY_GSTIN}
                  </dd>
                  <dd className="text-xs text-blue-100/75 mt-0.5">
                    Partnership Firm
                  </dd>
                </div>

                <div className="py-2 sm:py-0 sm:pl-4 min-w-0">
                  <dt className="text-xs font-medium text-brand-sun">
                    Store Hours
                  </dt>
                  <dd className="font-mono tabular text-sm font-semibold text-white mt-1">
                    10 AM to 6 PM
                  </dd>
                  <dd className="text-xs text-blue-100/75 mt-0.5">
                    Mon to Sat (Sun Closed)
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY PRODUCT CATEGORY */}
      <section className="w-full bg-brand-surface bg-honeycomb-light py-20 sm:py-24 lg:py-28 border-b border-brand-line">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="min-w-0">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy">
                Shop by Product Category
              </h2>
              <p className="text-base text-brand-muted mt-3 max-w-2xl leading-relaxed">
                Explore our stocked range of pneumatic cylinders, valves, F.R.L.
                combinations, PU connectors, brass &amp; SS fittings, and
                hydraulic accessories.
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-brand-navy hover:text-brand-sun-dark transition-colors shrink-0"
            >
              <span>
                View All <span className="tabular">{categories.length}</span>{" "}
                Categories
              </span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {featuredCategories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {featuredCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="card-interactive group min-w-0 flex flex-col justify-between rounded-xl border border-brand-line bg-white overflow-hidden shadow-[0_2px_10px_rgba(7,25,54,0.04)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-brand-surface-alt bg-honeycomb-light border-b border-brand-line overflow-hidden">
                      {cat.previewImage ? (
                        <img
                          src={cat.previewImage}
                          alt={cat.name}
                          loading="lazy"
                          decoding="async"
                          className="media-zoom w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-brand-steel/55 gap-2 p-6">
                          <FolderOpen size={38} strokeWidth={1.4} />
                          <span className="font-sans text-xs font-medium text-brand-steel">
                            {cat.name}
                          </span>
                        </div>
                      )}
                      <span className="absolute top-3 right-3 rounded-md bg-brand-navy/90 text-white font-mono tabular text-xs px-2.5 py-1">
                        {cat.productCount}{" "}
                        {cat.productCount === 1 ? "product" : "products"}
                      </span>
                    </div>

                    <div className="p-6 min-w-0">
                      <h3 className="text-xl font-display font-bold text-brand-navy group-hover:text-brand-navy-light mb-2 [overflow-wrap:anywhere]">
                        {cat.name}
                      </h3>
                      {cat.description ? (
                        <p className="text-sm text-brand-muted line-clamp-2 leading-relaxed">
                          {cat.description}
                        </p>
                      ) : cat.sampleProducts.length > 0 ? (
                        <p className="text-sm text-brand-muted line-clamp-2 leading-relaxed">
                          Includes{" "}
                          {cat.sampleProducts.map((p) => p.name).join(", ")}.
                        </p>
                      ) : (
                        <p className="text-sm text-brand-muted leading-relaxed">
                          View stocked products and specifications in this
                          category.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-brand-line/80 flex items-center justify-between text-xs font-display font-bold text-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    <span>Explore Category</span>
                    <ArrowUpRight size={15} />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-white border border-brand-line p-10 text-brand-muted">
              Product categories are being updated. Contact our Ranigunj counter
              directly with your requirement.
            </div>
          )}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS CATALOG */}
      <section className="w-full bg-white py-20 sm:py-24 lg:py-28 border-b border-brand-line">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="min-w-0">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy">
                Products Ready for Immediate Inquiry
              </h2>
              <p className="text-base text-brand-muted mt-3 max-w-2xl leading-relaxed">
                Check photos and specifications below, or click Quote on any
                product to message our Secunderabad sales counter directly on
                WhatsApp.
              </p>
            </div>
            <Link
              href="/products"
              className="btn-press inline-flex items-center gap-2 rounded-lg bg-brand-navy hover:bg-brand-navy-light text-white font-display text-xs font-bold px-6 py-3.5 shrink-0"
            >
              <span>View All Products</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  whatsappNumber={settings.whatsapp}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-brand-surface border border-brand-line p-10">
              <p className="text-brand-muted mb-5">
                Our online catalog is currently being updated with product
                photos.
              </p>
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2.5 rounded-lg bg-whatsapp hover:bg-whatsapp-dark text-white font-display font-bold text-sm px-6 py-3.5"
              >
                <WhatsAppIcon size={18} />
                <span>Ask for Current Stock on WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 4. WHAT WE STOCK & SUPPLY (HAIRLINE ARCHITECTURAL LEDGER) */}
      <section className="w-full bg-brand-navy bg-honeycomb-navy text-white py-20 sm:py-24 lg:py-28 border-b border-brand-line-dark">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Columns: Store Overview & Brands */}
            <div className="lg:col-span-5 space-y-6 min-w-0">
              <h2 className="text-3xl sm:text-4xl font-display font-bold leading-tight">
                Trusted Wholesale &amp; Retail Counter in Ranigunj, Secunderabad.
              </h2>
              <p className="text-blue-100/85 text-base leading-relaxed">
                Managed by Partner {COMPANY_PARTNER}, Alfa Industrial Products
                operates from Shyam Market on Hill Street in Ranigunj,
                Secunderabad. We supply workshops, factories, maintenance
                contractors, and equipment builders across Hyderabad and
                Telangana with ready-stock pneumatic, fitting, valve, and
                hydraulic products.
              </p>

              <div className="rounded-xl border border-brand-line-dark overflow-hidden">
                <img
                  src="/hero-bg.jpg"
                  alt="Industrial pneumatic valves and pipe fitting supplies"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-60 object-cover object-center"
                />
              </div>

              <div className="space-y-3 pt-2 text-sm">
                <h3 className="font-display text-sm font-semibold text-brand-sun">
                  Brands &amp; Series Handled
                </h3>
                <div className="flex items-center gap-3 text-blue-100/90">
                  <CheckCircle2 size={18} className="text-brand-sun shrink-0" />
                  <span>
                    Festo, Janatics, Jelpc, SMB, and Techno pneumatic products
                  </span>
                </div>
                <div className="flex items-center gap-3 text-blue-100/90">
                  <CheckCircle2 size={18} className="text-brand-sun shrink-0" />
                  <span>
                    Festo-type ADVU &amp; SDA cylinders, MAL cylinders &amp;
                    mountings
                  </span>
                </div>
                <div className="flex items-center gap-3 text-blue-100/90">
                  <CheckCircle2 size={18} className="text-brand-sun shrink-0" />
                  <span>
                    AC, Shavo-type &amp; Airtech-type F.R.L. units and auto
                    drain valves
                  </span>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Clean 2x2 Hairline Ledger */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-brand-line-dark">
              <div className="py-8 sm:pr-8 border-b sm:border-r border-brand-line-dark">
                <h3 className="text-xl font-display font-bold text-white mb-3">
                  Cylinders, Valves &amp; F.R.L. Units
                </h3>
                <p className="text-sm text-blue-100/80 leading-relaxed">
                  Stocking compact ADVU and SDA cylinders, MAL series cylinders,
                  direct-acting and pilot valves, pneumatic control valves,
                  F.R.L. combinations, and auto drain valves.
                </p>
              </div>

              <div className="py-8 sm:pl-8 border-b border-brand-line-dark">
                <h3 className="text-xl font-display font-bold text-white mb-3">
                  Brass, SS &amp; PU Connectors
                </h3>
                <p className="text-sm text-blue-100/80 leading-relaxed">
                  Complete range of pneumatic PU push-in connectors, brass
                  fittings, stainless steel (SS) fittings, carbon steel pipe
                  fittings, and industrial plumbing connectors.
                </p>
              </div>

              <div className="py-8 sm:pr-8 border-b sm:border-b-0 sm:border-r border-brand-line-dark">
                <h3 className="text-xl font-display font-bold text-white mb-3">
                  Hydraulic Couplers, Gauges &amp; Valves
                </h3>
                <p className="text-sm text-blue-100/80 leading-relaxed">
                  Supplying hydraulic quick-release couplers, pressure gauges,
                  hydraulic tubes and filters, ball valves, sight glass valves,
                  rubber diaphragms, and cable lugs.
                </p>
              </div>

              <div className="py-8 sm:pl-8">
                <h3 className="text-xl font-display font-bold text-white mb-3">
                  Walk-In Counter or Dispatch
                </h3>
                <p className="text-sm text-blue-100/80 leading-relaxed">
                  Pick up urgent replacement items directly at our Ranigunj
                  store ({COMPANY_HOURS}) or send your purchase list on WhatsApp
                  for GST billing and dispatch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW ORDERING WORKS + DIRECT CONTACT CALLOUT */}
      <section className="w-full bg-brand-surface bg-honeycomb-light py-20 sm:py-24 lg:py-28">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 space-y-16">
          <div>
            <div className="mb-10 lg:mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy">
                How Ordering Works
              </h2>
            </div>

            {/* Clean 3-Column Sequential Rail */}
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 border-t border-brand-line pt-10">
              <li className="min-w-0">
                <div className="font-display text-2xl font-bold text-brand-sun-dark tabular mb-3">
                  01
                </div>
                <h3 className="font-display font-bold text-xl text-brand-navy mb-2.5">
                  Send Your Product List or Sample Photo
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Share product names, thread sizes, cylinder bore/stroke, or a
                  photo on WhatsApp, by email, or via our online quote form.
                </p>
              </li>

              <li className="min-w-0">
                <div className="font-display text-2xl font-bold text-brand-sun-dark tabular mb-3">
                  02
                </div>
                <h3 className="font-display font-bold text-xl text-brand-navy mb-2.5">
                  Check Ready Stock &amp; GST Quote
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Our Ranigunj counter confirms stock availability across
                  branded or compatible series along with wholesale or retail
                  rates.
                </p>
              </li>

              <li className="min-w-0">
                <div className="font-display text-2xl font-bold text-brand-sun-dark tabular mb-3">
                  03
                </div>
                <h3 className="font-display font-bold text-xl text-brand-navy mb-2.5">
                  Store Pickup or Transport Dispatch
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Collect directly from Shyam Market in Ranigunj, Secunderabad,
                  or arrange local delivery and outstation transport dispatch.
                </p>
              </li>
            </ol>
          </div>

          {/* Direct Contact Card */}
          <div className="rounded-2xl bg-brand-navy bg-honeycomb-navy border border-brand-line-dark p-8 sm:p-12 lg:p-14 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
            <div className="lg:col-span-7 space-y-4 min-w-0">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold leading-tight">
                Need pricing on pneumatics, fittings, or valves?
              </h2>
              <p className="text-base text-blue-100/85 max-w-2xl leading-relaxed">
                Reach our Ranigunj, Secunderabad store directly by phone,
                WhatsApp, or email during working hours ({COMPANY_HOURS}).
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-blue-100">
                <span className="inline-flex items-center gap-2 font-mono tabular">
                  <Phone size={15} className="text-brand-sun shrink-0" />
                  {settings.phone} / {COMPANY_LANDLINE}
                </span>
                <span className="inline-flex items-center gap-2 [overflow-wrap:anywhere]">
                  <Mail size={15} className="text-brand-sun shrink-0" />
                  {settings.email}
                </span>
                <span className="inline-flex items-center gap-2 [overflow-wrap:anywhere]">
                  <MapPin size={15} className="text-brand-sun shrink-0" />
                  {settings.address}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2.5 rounded-xl bg-whatsapp hover:bg-whatsapp-dark text-white font-display font-bold text-sm px-7 py-4"
              >
                <WhatsAppIcon size={19} />
                <span>WhatsApp Quote</span>
              </a>
              <Link
                href="/contact"
                className="btn-press inline-flex items-center gap-2 rounded-xl bg-brand-sun hover:bg-brand-sun-light text-brand-navy font-display font-bold text-sm px-7 py-4"
              >
                <span>Contact Page</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
