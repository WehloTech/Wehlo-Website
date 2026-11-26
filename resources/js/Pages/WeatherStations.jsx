import { useState } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import { Check, ChevronDown, ExternalLink, Mail, Minus, Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import MainLayout from "@/Layouts/MainLayout";
import SeoHead from "@/components/SeoHead";
import { useHighlightQuery } from "@/hooks/useHighlightQuery";
import "../../css/weather-stations.css";
import {
    awsFaqs,
    deployments,
    howItWorksSteps,
    monitoredParameters,
    procurementPaths,
    references,
    sectorUseCases,
    standardCredentials,
    stationPackages,
} from "@/data/weatherStations";
import { INQUIRY_CC, INQUIRY_EMAIL, buildMailto } from "@/data/contact";

const stationImages = {
    hero: {
        src: "/images/weather-stations/aws-hero-mast.jpg",
        alt: "WEHLO automated weather station sensor mast mounted under a clear Philippine sky",
        width: 1024,
        height: 555,
        loading: "eager",
        fetchPriority: "high",
        decoding: "sync",
    },
    overview: {
        src: "/images/weather-stations/aws-unit-overview.webp",
        alt: "Complete solar-powered WEHLO automated weather station unit showing wind sensors, data logger enclosure, solar panel, and mounting frame",
        width: 447,
        height: 559,
        loading: "lazy",
        fetchPriority: "auto",
        decoding: "async",
    },
    standards: {
        src: "/images/weather-stations/aws-standards-mast.jpg",
        alt: "Elevated WEHLO automated weather station mast and top sensor crossbar installed for WMO-compliant meteorological monitoring under overcast skies",
        width: 576,
        height: 1024,
        loading: "lazy",
        fetchPriority: "auto",
        decoding: "async",
    },
};

export { awsFaqs, stationImages };

function StationImage({ image, className = "" }) {
    const [failed, setFailed] = useState(false);

    if (!image?.src || failed) {
        return <div className={`ws-placeholder ${className}`} aria-hidden="true" />;
    }

    return (
        <div className={`ws-media ${className}`}>
            <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading={image.loading || "lazy"}
                fetchpriority={image.fetchPriority || "auto"}
                decoding={image.decoding || "async"}
                onError={() => setFailed(true)}
                className="ws-media-img"
            />
        </div>
    );
}

function ScrollEntrance({ children, className = "ws-wrap" }) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

const MAX_QTY = 99;

function QuoteBuilder() {
    const [quantities, setQuantities] = useState({ core: 1 });
    const [procurement, setProcurement] = useState(procurementPaths[0]);
    const [location, setLocation] = useState("");

    const selected = stationPackages.filter((pkg) => (quantities[pkg.id] || 0) > 0);
    const totalUnits = selected.reduce((sum, pkg) => sum + quantities[pkg.id], 0);

    const setQty = (id, qty) =>
        setQuantities((current) => ({ ...current, [id]: Math.max(0, Math.min(MAX_QTY, qty)) }));

    const mailto = buildMailto({
        subject: `Request for Quotation: WEHLO Automated Weather Stations (${totalUnits} unit${totalUnits === 1 ? "" : "s"})`,
        body: [
            "Hello WEHLO team,",
            "",
            "I would like to request a quotation for automated weather stations.",
            "",
            "Requested stations:",
            ...selected.map((pkg) => `- ${pkg.name} x ${quantities[pkg.id]}`),
            "",
            `Procurement / funding: ${procurement}`,
            `Project location: ${location.trim() || ""}`,
            "",
            "Name:",
            "Position:",
            "Organization:",
            "Contact number:",
            "",
            "Additional details (site notes, timeline, budget year):",
            "",
        ].join("\n"),
    });

    return (
        <div className="ws-quote-grid">
            <fieldset className="ws-quote-packages">
                <legend className="ws-quote-legend">1. Choose stations and quantity</legend>
                {stationPackages.map((pkg) => {
                    const qty = quantities[pkg.id] || 0;
                    return (
                        <div key={pkg.id} className={`ws-package${qty > 0 ? " is-selected" : ""}`}>
                            <div className="ws-package-info">
                                <h3>{pkg.name}</h3>
                                <p>{pkg.summary}</p>
                                <ul className="ws-package-includes">
                                    {pkg.includes.map((item) => (
                                        <li key={item}><Check aria-hidden="true" />{item}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="ws-stepper" role="group" aria-label={`${pkg.name} quantity`}>
                                <button type="button" onClick={() => setQty(pkg.id, qty - 1)} disabled={qty === 0} aria-label={`Remove one ${pkg.name}`}>
                                    <Minus aria-hidden="true" />
                                </button>
                                <output aria-live="polite">{qty}</output>
                                <button type="button" onClick={() => setQty(pkg.id, qty + 1)} disabled={qty === MAX_QTY} aria-label={`Add one ${pkg.name}`}>
                                    <Plus aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </fieldset>

            <aside className="ws-quote-summary" aria-labelledby="aws-quote-summary">
                <h3 id="aws-quote-summary">2. Your quotation request</h3>
                {selected.length > 0 ? (
                    <ul className="ws-quote-lines">
                        {selected.map((pkg) => (
                            <li key={pkg.id}><span>{pkg.name}</span><span>&times; {quantities[pkg.id]}</span></li>
                        ))}
                    </ul>
                ) : (
                    <p className="ws-quote-empty">Add at least one station to request a quotation.</p>
                )}
                <label className="ws-field">
                    <span>Procurement or funding</span>
                    <select value={procurement} onChange={(e) => setProcurement(e.target.value)}>
                        {procurementPaths.map((path) => <option key={path}>{path}</option>)}
                    </select>
                </label>
                <label className="ws-field">
                    <span>Project location <small>(optional)</small></span>
                    <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Guiuan, Eastern Samar" maxLength={120} />
                </label>
                {totalUnits > 0 ? (
                    <a href={mailto} className="ws-button ws-quote-button"><Mail aria-hidden="true" />Request a Quotation</a>
                ) : (
                    <span className="ws-button ws-quote-button is-disabled" aria-disabled="true"><Mail aria-hidden="true" />Request a Quotation</span>
                )}
                <p className="ws-quote-note">
                    Opens your email app with a pre-filled request to <a href={buildMailto()} className="ws-link">{INQUIRY_EMAIL}</a> (cc {INQUIRY_CC.join(", ")}). No payment is taken online. Our team replies with a formal quotation.
                </p>
            </aside>
        </div>
    );
}

export default function WeatherStations() {
    useHighlightQuery();
    const { meta = {} } = usePage().props;
    const reduceMotion = useReducedMotion();
    const [openFaqs, setOpenFaqs] = useState(() => new Set([0]));

    const canonicalUrl = meta.canonical || "https://wehlo.net/weather-stations";
    const pageTitle = meta.title || "Automated Weather Stations (AWS) Philippines | WEHLO";
    const pageDescription =
        meta.description ||
        "Deploy WMO-compliant automated weather stations (AWS) in the Philippines. WEHLO delivers 24/7 rainfall, wind, and river monitoring for LGUs and DRRMOs.";

    const schemaGraph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": "https://wehlo.net/#organization",
                name: "WEHLO Resilience Technology Corp.",
                alternateName: "WEHLO",
                url: "https://wehlo.net",
                logo: "https://wehlo.net/images/metas/android-chrome-512x512.png",
                email: "inquiries@wehlo.net",
                telephone: ["+63-2-8716-7089", "+63-2-8734-9206"],
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Unit A, 6th Floor Salamin Building, 197 Salcedo St., Legaspi Village",
                    addressLocality: "Makati City",
                    addressRegion: "Metro Manila",
                    postalCode: "1229",
                    addressCountry: "PH",
                },
                sameAs: ["https://www.facebook.com/wehlotech"],
            },
            {
                "@type": "WebSite",
                "@id": "https://wehlo.net/#website",
                url: "https://wehlo.net",
                name: "WEHLO",
                publisher: { "@id": "https://wehlo.net/#organization" },
            },
            {
                "@type": "WebPage",
                "@id": `${canonicalUrl}#webpage`,
                url: canonicalUrl,
                name: pageTitle,
                description: pageDescription,
                inLanguage: "en-PH",
                isPartOf: { "@id": "https://wehlo.net/#website" },
                breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
                mainEntity: { "@id": `${canonicalUrl}#service` },
            },
            {
                "@type": "Service",
                "@id": `${canonicalUrl}#service`,
                name: "WEHLO Automated Weather Stations (AWS)",
                serviceType: "Automated Weather Station Deployment and Hydrometeorological Monitoring",
                description: pageDescription,
                provider: { "@id": "https://wehlo.net/#organization" },
                areaServed: {
                    "@type": "Country",
                    name: "Philippines",
                },
                audience: [
                    { "@type": "Audience", audienceType: "Local government units (LGUs) and DRRMOs" },
                    { "@type": "Audience", audienceType: "Agriculture and irrigation offices" },
                    { "@type": "Audience", audienceType: "Coastal and flood-prone communities" },
                    { "@type": "Audience", audienceType: "Universities and climate researchers" },
                    { "@type": "Audience", audienceType: "WEHLO for EVERY JUAN sponsors" },
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "WEHLO Automated Weather Station Deployment Options",
                    itemListElement: [
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "Direct LGU and Institutional Procurement",
                                description:
                                    "Direct automated weather station deployment aligned with RA 10121 LDRRMF guidelines and RA 12009 procurement rules.",
                            },
                        },
                        {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: "WEHLO for EVERY JUAN Subsidized Sponsorship",
                                description:
                                    "Subsidized automated weather station sponsorship for vulnerable Philippine municipalities, with host LGU site maintenance and web portal access.",
                            },
                        },
                    ],
                },
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${canonicalUrl}#breadcrumb`,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://wehlo.net/",
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Automated Weather Stations",
                        item: canonicalUrl,
                    },
                ],
            },
        ],
    };

    const toggleFaq = (index) => {
        setOpenFaqs((current) => {
            const next = new Set(current);
            if (next.has(index)) {
                next.delete(index);
            } else {
                next.add(index);
            }
            return next;
        });
    };

    return (
        <MainLayout>
            <SeoHead />
            <Head>
                <script
                    head-key="ld-json-weather-stations"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
                    }}
                />
            </Head>
            <div className="ws-page">
                <section className="ws-hero" aria-labelledby="aws-title" data-enter>
                    <div className="ws-wrap">
                        <div className="ws-hero-head">
                            <h1 id="aws-title">Automated weather stations (AWS) <span>for Philippine communities</span></h1>
                            <div className="ws-hero-intro">
                                <p>WEHLO builds solar-powered weather stations across the Philippines. Their hyper localized 24/7 rainfall, temperature, wind, and river readings help local governments, farms, and researchers act early.</p>
                                <a href="#aws-quote" className="ws-button">Request a Quotation</a>
                            </div>
                            <StationImage image={stationImages.hero} className="ws-hero-media" />
                        </div>
                    </div>
                </section>

                <section className="ws-section ws-overview" aria-labelledby="aws-overview">
                    <ScrollEntrance className="ws-wrap">
                        <h2 id="aws-overview">How an automated weather station works</h2>
                        <div className="ws-overview-grid">
                            <div className="ws-prose">
                                <p>Rain can flood one barangay while a neighboring town stays dry. Each WEHLO AWS runs on its own and adds barangay-level weather and water readings to regional forecasts.</p>
                                <ol className="ws-steps">
                                    {howItWorksSteps.map((step) => (
                                        <li key={step.title} className="ws-step">
                                            <div>
                                                <h3>{step.title}</h3>
                                                <p>{step.detail}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                            {/* Field installation photograph slot. */}
                            <StationImage image={stationImages.overview} className="ws-overview-media" />
                        </div>
                    </ScrollEntrance>
                </section>

                <section className="ws-section ws-standards" aria-labelledby="aws-standards">
                    <ScrollEntrance className="ws-wrap">
                        <h2 id="aws-standards">Built to international standards with DOST-PAGASA</h2>
                        <div className="ws-standards-grid">
                            <div className="ws-prose">
                                <p>Every WEHLO station follows World Meteorological Organization observation standards for sensor accuracy, placement, and automated data checks, with PAGASA and national meteorological laboratory calibrated sensors so local readings stay reliable for emergency planning.</p>
                                <p>Under a 2023 weather data-sharing agreement with DOST-PAGASA and Mapúa University, each AWS unit uses an upgraded weather sensor co-developed with PAGASA. Backed by a PHP 15 million DOST research grant and launched in May 2024, the network is now operated by WEHLO Resilience Technology Corp.</p>
                                <dl className="ws-spec-list">
                                    {standardCredentials.map((item) => (
                                        <div key={item.label} className="ws-spec-row">
                                            <dt>{item.label}</dt>
                                            <dd>{item.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <Link href="/about_us" className="ws-link ws-text-link">Meet the WEHLO engineering team and partners</Link>
                            </div>
                            {/* Station hardware and sensor detail photograph slot. */}
                            <StationImage image={stationImages.standards} className="ws-standards-media" />
                        </div>
                    </ScrollEntrance>
                </section>

                <section className="ws-section ws-parameters" aria-labelledby="aws-parameters">
                    <ScrollEntrance className="ws-wrap">
                        <div className="ws-section-head">
                            <h2 id="aws-parameters">Nine weather, soil, and water measurements</h2>
                            <p>Each AWS tracks seven core weather and soil measurements, with optional river (hydromet) readings for water level and flow velocity, plus upland fog sensors for highland sites.</p>
                        </div>
                        <ol className="ws-parameter-list">
                            {monitoredParameters.map((item) => (
                                <li key={item.name} className="ws-parameter">
                                    <h3>
                                        <span>{item.name}</span>
                                        {item.optional && <span className="ws-parameter-optional">Optional</span>}
                                    </h3>
                                    <p>{item.detail}</p>
                                </li>
                            ))}
                        </ol>
                    </ScrollEntrance>
                </section>

                <section className="ws-section ws-sectors" aria-labelledby="aws-sectors">
                    <ScrollEntrance className="ws-wrap">
                        <div className="ws-section-head">
                            <h2 id="aws-sectors">Built for local governments, farms, and researchers</h2>
                            <p>Every station feeds the <Link href="/platform" className="ws-link">WEHLO Platform</Link>. Teams get live station maps, automatic SMS alerts when readings cross set limits, and downloadable reports on desktop or mobile.</p>
                        </div>
                        <div className="ws-sector-grid">
                            {sectorUseCases.map((sector) => (
                                <article key={sector.title} className="ws-sector">
                                    <h3>{sector.title}</h3>
                                    <p>{sector.description}</p>
                                    <Link href={sector.linkHref} className="ws-link ws-text-link">{sector.linkLabel}</Link>
                                </article>
                            ))}
                        </div>
                    </ScrollEntrance>
                </section>

                <section className="ws-section ws-deployments" aria-labelledby="aws-deployments">
                    <ScrollEntrance className="ws-wrap ws-deployment-grid">
                        <div className="ws-deployment-intro">
                            <h2 id="aws-deployments">Where WEHLO stations run across the Philippines</h2>
                            <p>Starting with early sites in Quezon, Nueva Ecija, and Bulacan, WEHLO stations now serve coastal towns, farms, urban rivers, and highland communities across Luzon and the Visayas.</p>
                            <div className="ws-deploy-paths">
                                <div className="ws-deploy-path">
                                    <h3>Direct local government purchase</h3>
                                    <p>Cities, municipalities, and agencies can purchase stations using their local disaster fund (RA 10121 / LDRRMF) under public procurement rules (RA 12009).</p>
                                </div>
                                <div className="ws-deploy-path">
                                    <h3>Community sponsorship</h3>
                                    <p>Through <Link href="/blogs_details/introducing-wehlo-for-every-juan" className="ws-link">WEHLO for EVERY JUAN</Link>, private companies, civic groups, alumni, or individuals sponsor a subsidized station for a partner town.</p>
                                </div>
                            </div>
                            {/* Future interactive Philippines deployment map slot. */}
                        </div>
                        <ul className="ws-deployment-list">
                            {deployments.map((site) => (
                                <li key={site.location} className="ws-deployment">
                                    <h3>{site.location}</h3>
                                    <p>{site.focus}</p>
                                    {site.href && <Link href={site.href} className="ws-link ws-text-link">{site.linkLabel}</Link>}
                                </li>
                            ))}
                        </ul>
                    </ScrollEntrance>
                </section>

                <section className="ws-section ws-quote" id="aws-quote" aria-labelledby="aws-quote-title">
                    <ScrollEntrance className="ws-wrap">
                        <div className="ws-section-head">
                            <h2 id="aws-quote-title">Request a quotation</h2>
                            <p>Pick the stations your area needs and how many. We'll prepare a formal quotation covering hardware, installation, platform access, and support.</p>
                        </div>
                        <QuoteBuilder />
                    </ScrollEntrance>
                </section>

                <section className="ws-section ws-faq" aria-labelledby="aws-faq">
                    <ScrollEntrance className="ws-wrap ws-faq-grid">
                        <div className="ws-faq-intro">
                            <h2 id="aws-faq">Buying a WEHLO weather station: FAQs</h2>
                            <p>Pricing, procurement, installation, and support for local governments, agencies, companies, and sponsors.</p>
                        </div>
                        <div className="ws-faq-list">
                            {awsFaqs.map((faq, index) => {
                                const isOpen = openFaqs.has(index);
                                return (
                                    <div key={faq.question} className="ws-faq-item">
                                        <h3>
                                            <button type="button" id={`aws-question-${index}`} aria-expanded={isOpen} aria-controls={`aws-answer-${index}`} onClick={() => toggleFaq(index)} className="ws-faq-question">
                                                <span>{faq.question}</span><ChevronDown aria-hidden="true" />
                                            </button>
                                        </h3>
                                        <motion.div
                                            id={`aws-answer-${index}`}
                                            aria-labelledby={`aws-question-${index}`}
                                            aria-hidden={!isOpen}
                                            inert={isOpen ? undefined : ""}
                                            className="ws-faq-panel"
                                            initial={false}
                                            animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                                            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                                        >
                                            <div className="ws-faq-answer">
                                                {faq.answer.split("\n\n").map((paragraph, pIndex) => (
                                                    <p key={pIndex}>{paragraph}</p>
                                                ))}
                                            </div>
                                        </motion.div>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollEntrance>
                </section>

                <section className="ws-close" aria-labelledby="aws-contact">
                    <ScrollEntrance className="ws-wrap">
                        <h2 id="aws-contact">Plan your community's weather station</h2>
                        <div className="ws-close-bottom">
                            <p>Talk to our Makati City team for site specifications, local government procurement guides, or WEHLO for EVERY JUAN sponsorship details.</p>
                            <a href="#aws-quote" className="ws-button">Request a Quotation</a>
                        </div>
                    </ScrollEntrance>
                </section>

                <section className="ws-references" aria-labelledby="aws-references">
                    <ScrollEntrance className="ws-wrap">
                        <details className="ws-reference-disclosure">
                            <summary className="ws-reference-toggle">
                                <h2 id="aws-references">Background and official sources</h2>
                                <span className="ws-reference-meta">
                                    <span>{references.length} sources</span>
                                    <ChevronDown aria-hidden="true" />
                                </span>
                            </summary>
                            <div className="ws-reference-content">
                                <p>Weather context, development history, and the standards, advisories, legislation, and reports supporting this page.</p>
                                <div className="ws-prose mb-8">
                                    <h3>Philippine weather context</h3>
                                    <p>In the Philippines, an average of 20 tropical cyclones enter the Philippine Area of Responsibility each year. Eight or nine cross the country, and nearly 70% develop from July through October. Alongside the Southwest Monsoon (Habagat) and El Niño and La Niña cycles (including PAGASA's 2026 El Niño Advisories No. 1 to 6 through November 3, 2026, during an active Very Strong El Niño), heavy rain can flood one watershed while a neighboring town stays dry. Local AWS units bridge the gap between regional forecasts and barangay-level conditions.</p>
                                    <p>National networks led by DOST-PAGASA (including PANaHON under RA 10692) and DOST-ASTI's PhilSensors network provide nationwide coverage. Dedicated LGU and enterprise stations add dense, localized measurements for floodplains, upland roads, ports, and farmland.</p>
                                    <h3>Development and institutional background</h3>
                                    <p>WEHLO started at Mapúa University's School of Civil, Environmental, and Geological Engineering (SCEGE) under project leader Dr. Francis Aldrine A. Uy. Backed by a PHP 15 million grant through DOST-PCIEERD's FASTRAC program and launched publicly on May 31, 2024, the system is now operated commercially by WEHLO Resilience Technology Corp.</p>
                                    <p>In 2026, DOST-TAPI selected WEHLO among seven Philippine AI startups for GITEX AI Asia in Singapore, and the joint USHER-WEHLO Unified Resilience Platform received a PHP 250,000 innovation grant at the 2026 Presidential Filipinnovation Awards.</p>
                                    <p>Third-party reports verify the early sites in Infanta and General Nakar (Quezon), Pantabangan (Nueva Ecija), and Angat (Bulacan). Published case studies cover Guiuan (Eastern Samar), Nueva Ecija, Barangay San Roque (Marikina City), and Baguio City (Benguet).</p>
                                </div>
                                <ol className="ws-reference-list">
                                    {references.map((ref) => (
                                        <li key={ref.url}>
                                            <span className="ws-reference-publisher">{ref.publisher}</span>{" "}
                                            <span>({ref.date}). </span>
                                            <a href={ref.url} target="_blank" rel="noopener noreferrer" className="ws-link">{ref.title}<ExternalLink aria-hidden="true" /></a>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </details>
                    </ScrollEntrance>
                </section>
            </div>
        </MainLayout>
    );
}
