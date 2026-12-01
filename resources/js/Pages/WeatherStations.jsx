import { useEffect, useRef, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import clsx from "clsx";
import {
    Activity,
    ArrowRight,
    Building2,
    Check,
    ChevronDown,
    ChevronRight,
    CloudRain,
    Compass,
    Droplets,
    ExternalLink,
    Gauge,
    GraduationCap,
    MapPin,
    Sprout,
    Thermometer,
    Waves,
    Wind,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import MainLayout from "@/Layouts/MainLayout";
import ParameterDiagram from "@/components/ParameterDiagram";
import QuoteDialog from "@/components/QuoteDialog";
import SeoHead from "@/components/SeoHead";
import StationsMap from "@/components/StationsMap";
import { useHighlightQuery } from "@/hooks/useHighlightQuery";
import "../../css/weather-stations.css";
import {
    PHILIPPINES_MAP_VIEW,
    awsFaqs,
    deployments,
    howItWorksSteps,
    monitoredParameters,
    references,
    sectorUseCases,
    standardCredentials,
    stationPackages,
} from "@/data/weatherStations";

const WRAP = "mx-auto w-[min(1248px,calc(100%-48px))]";
const H2 =
    "m-0 text-balance text-[26px] lg:text-[30px] font-bold leading-[1.3] tracking-[-0.02em] text-[#1d4ed8]";
const BODY_P = "m-0 text-pretty text-[16px] leading-[1.75] text-slate-700";
const FOCUS_BLUE =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4ed8]";
const FOCUS_WHITE =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const LINK = `text-[#1d4ed8] underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-current ${FOCUS_BLUE}`;
const TEXT_LINK = `${LINK} inline-flex min-h-[44px] w-fit items-center text-[14px] font-semibold leading-[1.6]`;
const BTN_BASE =
    "inline-flex items-center justify-center rounded-full border leading-normal transition-[transform,background-color,color] duration-150 [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-px active:translate-y-px active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:active:transform-none";
const SECTION_HEAD =
    "mb-7 md:mb-9 grid grid-cols-1 items-end gap-7 md:grid-cols-2 md:gap-8 lg:gap-12";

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

function StationImage({ image, className = "", imgClassName = "object-cover" }) {
    const [failed, setFailed] = useState(false);

    if (!image?.src || failed) {
        return (
            <div
                className={clsx(
                    "w-full min-w-0 rounded-2xl border border-dashed border-slate-300 bg-slate-100",
                    className
                )}
                aria-hidden="true"
            />
        );
    }

    return (
        <div className={clsx("w-full min-w-0 overflow-hidden", className)}>
            <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading={image.loading || "lazy"}
                fetchpriority={image.fetchPriority || "auto"}
                decoding={image.decoding || "async"}
                onError={() => setFailed(true)}
                className={clsx("block size-full", imgClassName)}
            />
        </div>
    );
}

const PARAMETER_ICONS = {
    rainfall: CloudRain,
    "air-temperature": Thermometer,
    "air-humidity": Droplets,
    "barometric-pressure": Gauge,
    "wind-speed": Wind,
    "wind-direction": Compass,
    "soil-moisture": Sprout,
    "river-water-level": Waves,
    "water-flow-velocity": Activity,
};

const SECTOR_ICONS = {
    lgu: Building2,
    agriculture: Sprout,
    coastal: Waves,
    research: GraduationCap,
};

function ScrollEntrance({ children, className = WRAP }) {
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

export default function WeatherStations() {
    useHighlightQuery();
    const { meta = {} } = usePage().props;
    const reduceMotion = useReducedMotion();
    const standardsSectionRef = useRef(null);
    const { scrollYProgress: standardsScrollProgress } = useScroll({
        target: standardsSectionRef,
        offset: ["start end", "end start"],
    });
    const standardsImageY = useTransform(
        standardsScrollProgress,
        [0, 1],
        reduceMotion ? ["0%", "0%"] : ["0%", "-40%"]
    );
    const [openFaqs, setOpenFaqs] = useState(() => new Set([0]));
    const [heroImageFailed, setHeroImageFailed] = useState(false);
    const [activeParameter, setActiveParameter] = useState(0);
    const [selectedDeploymentId, setSelectedDeploymentId] = useState(null);
    const [quoteOpen, setQuoteOpen] = useState(false);
    const [quotePackageId, setQuotePackageId] = useState(null);

    const openQuote = (packageId = null) => {
        setQuotePackageId(packageId);
        setQuoteOpen(true);
    };

    // Links to /weather-stations#aws-quote (e.g. from the Contact page) open the pop-up directly.
    useEffect(() => {
        if (window.location.hash === "#aws-quote") {
            openQuote();
        }
    }, []);
    const selectedParameter = monitoredParameters[activeParameter] ?? monitoredParameters[0];
    const coreParameters = monitoredParameters
        .map((item, index) => ({ ...item, index }))
        .filter((item) => !item.optional);
    const optionalParameters = monitoredParameters
        .map((item, index) => ({ ...item, index }))
        .filter((item) => item.optional);
    const parameterGroups = [
        { label: "Core sensors", items: coreParameters },
        { label: "Optional river module", items: optionalParameters },
    ];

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
            <SeoHead structured_data={schemaGraph} />
            <div className="ws-page bg-white text-slate-900">
                <section
                    className="relative isolate scroll-mt-24 bg-white"
                    aria-labelledby="aws-title"
                    data-enter
                >
                    <div className="relative mx-auto flex min-h-[520px] w-[calc(100%-16px)] items-end overflow-hidden rounded-b-[20px] bg-[#0c2244] md:min-h-[min(82svh,720px)] md:w-[calc(100%-24px)] md:rounded-b-[28px]">
                        {!heroImageFailed && (
                            <img
                                src={stationImages.hero.src}
                                alt={stationImages.hero.alt}
                                width={stationImages.hero.width}
                                height={stationImages.hero.height}
                                loading={stationImages.hero.loading}
                                fetchpriority={stationImages.hero.fetchPriority}
                                decoding={stationImages.hero.decoding}
                                onError={() => setHeroImageFailed(true)}
                                className="ws-hero-bg-img absolute inset-0 block size-full max-w-none origin-center object-cover [object-position:30%_25%] md:[object-position:50%_25%]"
                            />
                        )}
                        <div
                            className="absolute inset-0 bg-gradient-to-t from-[#0c2244]/90 via-[#0c2244]/35 to-[#0c2244]/10"
                            aria-hidden="true"
                        />

                        <div className="relative z-[1] mx-auto w-full max-w-[1440px] px-6 pb-10 pt-32 sm:px-10 md:pb-14 lg:px-16 lg:pb-16">
                            <div className="flex max-w-[640px] flex-col items-start gap-6 md:gap-7">
                                <h1
                                    id="aws-title"
                                    className="m-0 text-balance text-[clamp(30px,7vw,38px)] font-bold leading-[1.1] tracking-[-0.03em] text-white [text-shadow:0_1px_18px_rgba(12,34,68,0.35)] md:text-[clamp(36px,4.8vw,46px)] lg:text-[clamp(40px,3.8vw,52px)]"
                                >
                                    Automated Weather Stations (AWS){" "}
                                    <span className="mt-2.5 block text-[clamp(18px,4.2vw,21px)] font-semibold leading-[1.35] tracking-[-0.015em] text-[#dbeafe] md:mt-3 md:text-[clamp(20px,1.9vw,24px)]">
                                        for Philippine communities
                                    </span>
                                </h1>
                                <div className="ws-hero-intro flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
                                    <button
                                        type="button"
                                        onClick={() => openQuote()}
                                        className={clsx(
                                            BTN_BASE,
                                            FOCUS_WHITE,
                                            "min-h-[48px] w-full max-w-[260px] border-white bg-white px-7 py-3 text-[15px] font-semibold text-[#1d4ed8] hover:bg-[#eff6ff] hover:text-[#1e40af] sm:w-auto sm:max-w-none"
                                        )}
                                    >
                                        Request a Quotation
                                    </button>
                                    <a
                                        href="#aws-stations"
                                        className={clsx(
                                            "inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-white",
                                            FOCUS_WHITE
                                        )}
                                    >
                                        <MapPin className="size-4" aria-hidden="true" />
                                        See where our stations are
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    className="scroll-mt-24 bg-white py-12 md:py-[72px] lg:py-20"
                    aria-labelledby="aws-overview"
                >
                    <ScrollEntrance>
                        <h2
                            id="aws-overview"
                            className={clsx(H2, "mb-6 max-w-[720px] text-left md:mb-8")}
                        >
                            How an automated weather station runs
                        </h2>
                        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-8 lg:gap-12">
                            <div className="grid content-start gap-7">
                                <p className={BODY_P}>
                                    A WEHLO automatic weather station runs on solar power to log
                                    barangay-level rainfall, wind, temperature, and flood monitoring
                                    data 24/7 for local early warning.
                                </p>
                                <ol className="m-0 list-none border-t border-slate-200 p-0">
                                    {howItWorksSteps.map((step, index) => (
                                        <li
                                            key={step.title}
                                            className="grid grid-cols-[28px_minmax(0,1fr)] items-baseline gap-3 border-b border-slate-200 py-5"
                                        >
                                            <span
                                                className="text-[13px] font-bold tabular-nums text-[#1d4ed8]"
                                                aria-hidden="true"
                                            >
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <div>
                                                <h3 className="m-0 text-[16px] font-bold leading-[1.4] text-slate-900">
                                                    {step.title}
                                                </h3>
                                                <p className="m-0 mt-1.5 text-pretty text-[15px] leading-[1.65] text-slate-700">
                                                    {step.detail}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                            {/* Field installation photograph slot. */}
                            <StationImage
                                image={stationImages.overview}
                                className="flex items-start justify-center rounded-none bg-transparent"
                                imgClassName="object-contain max-h-[440px] md:max-h-[520px] lg:max-h-[559px]"
                            />
                        </div>
                    </ScrollEntrance>
                </section>

                <section
                    id="aws-stations"
                    className="scroll-mt-24 bg-slate-50 py-12 md:py-20"
                    aria-labelledby="aws-deployments"
                >
                    <ScrollEntrance>
                        <div className={SECTION_HEAD}>
                            <div>
                                <p className="m-0 mb-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#479295]">
                                    <span className="relative flex size-2" aria-hidden="true">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#479295] opacity-60 motion-reduce:animate-none" />
                                        <span className="relative inline-flex size-2 rounded-full bg-[#479295]" />
                                    </span>
                                    Station network
                                </p>
                                <h2 id="aws-deployments" className={H2}>
                                    Active stations across the Philippines
                                </h2>
                            </div>
                            <p className={BODY_P}>
                                Each station reports to the WEHLO Platform around the clock. Select a
                                site to see where it stands.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.12)] lg:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]">
                            <div className="order-2 flex flex-col border-t border-slate-200/80 lg:order-1 lg:border-r lg:border-t-0">
                                <ul className="m-0 flex-1 list-none divide-y divide-slate-100 p-0">
                                    {deployments.map((site) => {
                                        const isActive = site.id === selectedDeploymentId;
                                        return (
                                            <li key={site.id}>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedDeploymentId(isActive ? null : site.id)
                                                    }
                                                    aria-pressed={isActive}
                                                    className={clsx(
                                                        "relative grid w-full grid-cols-[32px_minmax(0,1fr)_16px] items-start gap-3.5 px-5 py-4 text-left transition-colors duration-150 before:absolute before:inset-y-3 before:left-0 before:w-[3px] before:rounded-r-full before:transition-colors before:duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1d4ed8]",
                                                        isActive
                                                            ? "bg-[#eff6ff]/70 before:bg-[#1d4ed8]"
                                                            : "hover:bg-slate-50 before:bg-transparent"
                                                    )}
                                                >
                                                    <span
                                                        className={clsx(
                                                            "flex size-8 items-center justify-center rounded-full transition-colors duration-150",
                                                            isActive
                                                                ? "bg-[#1d4ed8] text-white"
                                                                : "bg-slate-100 text-slate-500"
                                                        )}
                                                        aria-hidden="true"
                                                    >
                                                        <MapPin className="size-4" strokeWidth={1.75} />
                                                    </span>
                                                    <span className="min-w-0 pt-0.5">
                                                        <span
                                                            className={clsx(
                                                                "block text-[15px] font-semibold leading-snug",
                                                                isActive ? "text-[#1d4ed8]" : "text-slate-900"
                                                            )}
                                                        >
                                                            {site.location}
                                                        </span>
                                                        <span className="mt-0.5 block text-[13px] text-slate-500">
                                                            {site.region}
                                                        </span>
                                                        {isActive && (
                                                            <span className="mt-2 block text-pretty text-[14px] leading-[1.55] text-slate-600">
                                                                {site.focus}
                                                            </span>
                                                        )}
                                                    </span>
                                                    <ChevronRight
                                                        className={clsx(
                                                            "mt-2 size-4 transition-[transform,color] duration-150",
                                                            isActive
                                                                ? "rotate-90 text-[#1d4ed8]"
                                                                : "text-slate-300"
                                                        )}
                                                        aria-hidden="true"
                                                    />
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                                <div className="m-4 mt-2 rounded-2xl bg-gradient-to-br from-[#1d4ed8] to-[#1e3a8a] p-5 text-white">
                                    <h3 className="m-0 text-[17px] font-bold leading-snug">
                                        Bring a WEHLO station to your community
                                    </h3>
                                    <p className="m-0 mt-1.5 text-pretty text-[14px] leading-[1.6] text-[#dbeafe]">
                                        We site, install, and calibrate every station, then connect it
                                        to your team's dashboard and SMS alerts.
                                    </p>
                                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                                        <button
                                            type="button"
                                            onClick={() => openQuote()}
                                            className={clsx(
                                                BTN_BASE,
                                                FOCUS_WHITE,
                                                "min-h-[44px] border-white bg-white px-5 py-2 text-[14px] font-bold text-[#1d4ed8] hover:bg-[#eff6ff]"
                                            )}
                                        >
                                            Request a Quotation
                                        </button>
                                        <Link
                                            href="/platform"
                                            className={clsx(
                                                "inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-white",
                                                FOCUS_WHITE
                                            )}
                                        >
                                            See the Platform
                                            <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <StationsMap
                                sites={deployments}
                                selectedId={selectedDeploymentId}
                                onSelect={setSelectedDeploymentId}
                                onReset={() => setSelectedDeploymentId(null)}
                                overview={PHILIPPINES_MAP_VIEW}
                                reduceMotion={Boolean(reduceMotion)}
                                className="order-1 h-[300px] sm:h-[380px] lg:order-2 lg:h-auto lg:min-h-[460px]"
                            />
                        </div>
                    </ScrollEntrance>
                </section>

                <section
                    ref={standardsSectionRef}
                    className="relative isolate flex min-h-[480px] scroll-mt-24 items-center overflow-hidden bg-[#0c2244] py-16 text-white md:min-h-[540px] md:py-24 lg:py-28"
                    aria-labelledby="aws-standards"
                >
                    {/* Full-bleed station hardware and sensor detail photograph slot with scroll parallax. */}
                    <div
                        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                        aria-hidden="true"
                    >
                        <motion.img
                            src={stationImages.standards.src}
                            alt=""
                            width={stationImages.standards.width}
                            height={stationImages.standards.height}
                            loading={stationImages.standards.loading}
                            fetchPriority={stationImages.standards.fetchPriority}
                            decoding={stationImages.standards.decoding}
                            style={reduceMotion ? undefined : { y: standardsImageY }}
                            className="block h-[180%] w-full max-w-none object-cover [object-position:50%_10%] will-change-transform"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0c2244]/75 via-[#0c2244]/60 to-[#0c2244]/80" />
                    </div>

                    <ScrollEntrance className={clsx(WRAP, "relative z-[1]")}>
                        <div className="mx-auto max-w-[620px] text-center">
                            <h2
                                id="aws-standards"
                                className="m-0 text-balance text-[26px] font-bold leading-[1.3] tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgba(12,34,68,0.35)] lg:text-[30px]"
                            >
                                Built to international standards with DOST-PAGASA
                            </h2>
                            <p className="m-0 mt-4 text-pretty text-[16px] leading-[1.75] text-[#dbeafe]">
                                Every station follows WMO-No. 8 accuracy standards with upgraded
                                sensors co-developed and calibrated with DOST-PAGASA.
                            </p>
                        </div>

                        <dl className="m-0 mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3 md:gap-8">
                            {standardCredentials.map((item) => (
                                <div
                                    key={item.label}
                                    className="border-t border-white/25 pt-4 text-center"
                                >
                                    <dt className="text-[13px] font-semibold leading-normal text-[#dbeafe]">
                                        {item.label}
                                    </dt>
                                    <dd className="m-0 mt-1.5 text-balance text-[15px] leading-[1.6] text-white">
                                        {item.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                    </ScrollEntrance>
                </section>

                <section
                    className="scroll-mt-24 bg-white py-12 md:py-20"
                    aria-labelledby="aws-parameters"
                >
                    <ScrollEntrance>
                        <div className="mb-8 grid grid-cols-1 items-end gap-4 md:mb-10 md:grid-cols-2 md:gap-8 lg:gap-12">
                            <h2 id="aws-parameters" className={H2}>
                                Nine weather, soil, and water measurements
                            </h2>
                            <p className={BODY_P}>
                                Seven core weather and soil sensors, plus optional river and
                                highland fog modules.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
                            <div className="flex flex-col gap-6 lg:col-span-6">
                                {parameterGroups.map((group) => (
                                    <div key={group.label}>
                                        <div className="mb-2 flex items-center justify-between px-3">
                                            <span className="text-[13px] font-medium text-slate-500">
                                                {group.label}
                                            </span>
                                            <span className="text-[12px] tabular-nums text-slate-400">
                                                {group.items.length}
                                            </span>
                                        </div>
                                        <ol className="m-0 list-none border-t border-slate-200/80 p-0">
                                            {group.items.map((item) => {
                                                const isActive = activeParameter === item.index;
                                                const Icon =
                                                    PARAMETER_ICONS[item.id] ?? Activity;
                                                const accentText = item.optional
                                                    ? "text-[#479295]"
                                                    : "text-[#1d4ed8]";
                                                const accentBar = item.optional
                                                    ? "before:bg-[#479295]"
                                                    : "before:bg-[#1d4ed8]";

                                                return (
                                                    <li
                                                        key={item.name}
                                                        className="border-b border-slate-200/80"
                                                    >
                                                        <button
                                                            type="button"
                                                            className={clsx(
                                                                "relative grid min-h-[48px] w-full cursor-pointer grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 text-left transition-[background-color,color] duration-150 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:transition-colors before:duration-150 motion-reduce:transition-none",
                                                                FOCUS_BLUE,
                                                                isActive
                                                                    ? clsx(
                                                                        "bg-slate-50 text-slate-950",
                                                                        accentBar
                                                                    )
                                                                    : "bg-transparent text-slate-800 hover:bg-slate-50/70 before:bg-transparent"
                                                            )}
                                                            onMouseEnter={() =>
                                                                setActiveParameter(item.index)
                                                            }
                                                            onFocus={() =>
                                                                setActiveParameter(item.index)
                                                            }
                                                            onClick={() =>
                                                                setActiveParameter(item.index)
                                                            }
                                                            aria-pressed={isActive}
                                                            aria-controls="ws-parameter-detail"
                                                        >
                                                            <Icon
                                                                className={clsx(
                                                                    "size-[18px] transition-colors duration-150",
                                                                    isActive
                                                                        ? accentText
                                                                        : "text-slate-400"
                                                                )}
                                                                strokeWidth={1.5}
                                                                aria-hidden="true"
                                                            />
                                                            <span
                                                                className={clsx(
                                                                    "text-[15px] leading-snug",
                                                                    isActive
                                                                        ? "font-medium text-slate-950"
                                                                        : "font-normal text-slate-800"
                                                                )}
                                                            >
                                                                {item.name}
                                                            </span>
                                                            <span
                                                                className={clsx(
                                                                    "text-[13px] font-normal tabular-nums transition-colors duration-150",
                                                                    isActive
                                                                        ? accentText
                                                                        : "text-slate-500"
                                                                )}
                                                            >
                                                                {item.unit}
                                                            </span>
                                                        </button>
                                                        <div
                                                            className={clsx(
                                                                "lg:hidden",
                                                                isActive
                                                                    ? "block px-3 pb-4 pl-11 pt-1"
                                                                    : "hidden"
                                                            )}
                                                        >
                                                            {isActive && (
                                                                <div className="mb-3 overflow-hidden rounded-xl border border-slate-200/80 bg-white p-2">
                                                                    <ParameterDiagram
                                                                        id={item.id}
                                                                        accent={
                                                                            item.optional
                                                                                ? "#479295"
                                                                                : "#1d4ed8"
                                                                        }
                                                                        prefix={`mobile-${item.id}`}
                                                                    />
                                                                </div>
                                                            )}
                                                            <p className="m-0 text-pretty text-[14px] leading-[1.6] text-slate-700">
                                                                {item.detail}
                                                            </p>
                                                            <span className="mt-1.5 block text-[12px] text-slate-500">
                                                                {item.unitLabel}
                                                            </span>
                                                        </div>
                                                    </li>
                                                );
                                            })}
                                        </ol>
                                    </div>
                                ))}
                            </div>

                            <div
                                id="ws-parameter-detail"
                                className="hidden flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 bg-slate-50 p-8 lg:col-span-6 lg:flex"
                                aria-live="polite"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div className="inline-flex items-center gap-2">
                                        <span
                                            className={clsx(
                                                "size-2 shrink-0 rounded-full",
                                                selectedParameter?.optional
                                                    ? "bg-[#479295]"
                                                    : "bg-[#1d4ed8]"
                                            )}
                                            aria-hidden="true"
                                        />
                                        <span className="text-[13px] font-medium text-slate-600">
                                            {selectedParameter?.optional
                                                ? "Optional river module"
                                                : "Core station"}
                                        </span>
                                    </div>
                                    <span
                                        className={clsx(
                                            "text-[14px] font-medium tabular-nums",
                                            selectedParameter?.optional
                                                ? "text-[#479295]"
                                                : "text-[#1d4ed8]"
                                        )}
                                    >
                                        {selectedParameter?.unit}
                                    </span>
                                </div>

                                <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-white px-4 py-3">
                                    <ParameterDiagram
                                        id={selectedParameter?.id}
                                        accent={
                                            selectedParameter?.optional ? "#479295" : "#1d4ed8"
                                        }
                                        prefix="desktop"
                                    />
                                </div>

                                <div>
                                    <h3 className="m-0 text-[24px] font-semibold leading-tight tracking-[-0.015em] text-slate-900">
                                        {selectedParameter?.name}
                                    </h3>
                                    <p className="m-0 mt-1 text-[13px] font-normal text-slate-500">
                                        {selectedParameter?.unitLabel}
                                    </p>
                                    <p className="m-0 mt-3 text-pretty text-[15px] leading-[1.65] text-slate-700">
                                        {selectedParameter?.detail}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </ScrollEntrance>
                </section>

                <section
                    className="scroll-mt-24 bg-slate-50 py-12 md:py-20"
                    aria-labelledby="aws-sectors"
                >
                    <ScrollEntrance>
                        <div className="mb-8 grid grid-cols-1 items-end gap-4 md:mb-10 md:grid-cols-2 md:gap-8 lg:gap-12">
                            <h2 id="aws-sectors" className={H2}>
                                Built for local governments, farms, and researchers
                            </h2>
                            <p className={BODY_P}>
                                Every station feeds live maps, automatic SMS threshold alerts, and
                                exportable reports to the{" "}
                                <Link href="/platform" className={LINK}>
                                    WEHLO Platform
                                </Link>
                                .
                            </p>
                        </div>
                        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:gap-6">
                            {sectorUseCases.map((sector) => {
                                const Icon = SECTOR_ICONS[sector.id] ?? Activity;

                                return (
                                    <li key={sector.title} className="flex">
                                        <Link
                                            href={sector.linkHref}
                                            className={clsx(
                                                "group flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,background-color,box-shadow,transform] duration-150 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:border-slate-300 hover:shadow-[0_6px_20px_rgba(15,23,42,0.06)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:transform-none",
                                                FOCUS_BLUE
                                            )}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between gap-4">
                                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-slate-600 transition-colors duration-150 group-hover:border-[#1d4ed8]/20 group-hover:bg-[#eff6ff] group-hover:text-[#1d4ed8]">
                                                        <Icon
                                                            className="size-[18px]"
                                                            strokeWidth={1.5}
                                                            aria-hidden="true"
                                                        />
                                                    </span>
                                                    {/* <span className="inline-flex items-center gap-2 text-[13px] font-normal text-slate-500">
                                                        <span
                                                            className="size-1.5 shrink-0 rounded-full bg-[#479295]"
                                                            aria-hidden="true"
                                                        />
                                                        {sector.stream}
                                                    </span> */}
                                                </div>
                                                <h3 className="m-0 mt-5 text-[18px] font-semibold leading-[1.35] tracking-[-0.01em] text-slate-900 transition-colors duration-150 group-hover:text-[#1d4ed8]">
                                                    {sector.title}
                                                </h3>
                                                <p className="m-0 mt-2 text-pretty text-[15px] leading-[1.6] text-slate-600">
                                                    {sector.description}
                                                </p>
                                            </div>
                                            <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                                                <span className="text-[14px] font-medium text-[#1d4ed8]">
                                                    {sector.linkLabel}
                                                </span>
                                                <ArrowRight
                                                    className="size-4 shrink-0 text-[#1d4ed8] transition-transform duration-150 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                                                    strokeWidth={1.5}
                                                    aria-hidden="true"
                                                />
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </ScrollEntrance>
                </section>

                <section
                    className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50 py-12 md:py-20"
                    id="aws-quote"
                    aria-labelledby="aws-quote-title"
                >
                    <ScrollEntrance>
                        <div className={SECTION_HEAD}>
                            <h2 id="aws-quote-title" className={H2}>
                                Request a quotation
                            </h2>
                            <p className={BODY_P}>
                                Pick the stations your area needs and how many. We'll prepare a
                                formal quotation covering hardware, installation, platform access,
                                and support.
                            </p>
                        </div>
                        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
                            {stationPackages.map((pkg) => (
                                <li
                                    key={pkg.id}
                                    className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6"
                                >
                                    <div className="grid gap-2">
                                        <h3 className="m-0 text-[18px] font-bold leading-[1.4] text-slate-900">
                                            {pkg.name}
                                        </h3>
                                        <p className="m-0 text-pretty text-[15px] leading-[1.6] text-slate-700">
                                            {pkg.summary}
                                        </p>
                                        <ul className="m-0 mt-2 grid list-none gap-1.5 p-0 text-[14px] text-slate-600">
                                            {pkg.includes.map((item) => (
                                                <li key={item} className="flex items-center gap-2">
                                                    <Check
                                                        className="size-3.5 shrink-0 text-[#479295]"
                                                        aria-hidden="true"
                                                    />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => openQuote(pkg.id)}
                                        className={clsx(
                                            BTN_BASE,
                                            FOCUS_BLUE,
                                            "min-h-[44px] w-full border-[#1d4ed8] bg-white px-5 py-2.5 text-[14px] font-bold text-[#1d4ed8] hover:bg-[#eff6ff]"
                                        )}
                                    >
                                        Request a quote for this station
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 flex justify-center">
                            <button
                                type="button"
                                onClick={() => openQuote()}
                                className={clsx(
                                    BTN_BASE,
                                    FOCUS_BLUE,
                                    "min-h-[48px] border-[#1d4ed8] bg-[#1d4ed8] px-8 py-3 text-[15px] font-bold text-white hover:bg-[#1e40af]"
                                )}
                            >
                                Request a Quotation
                            </button>
                        </div>
                    </ScrollEntrance>
                </section>

                <section
                    className="scroll-mt-24 bg-white py-10 md:py-16"
                    aria-labelledby="aws-faq"
                >
                    <ScrollEntrance
                        className={clsx(
                            WRAP,
                            "grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:gap-12"
                        )}
                    >
                        <div>
                            <h2 id="aws-faq" className={H2}>
                                Buying a WEHLO weather station: FAQs
                            </h2>
                            <p className={clsx(BODY_P, "mt-4")}>
                                Pricing, procurement, installation, and support for local
                                governments, agencies, companies, and sponsors.
                            </p>
                        </div>
                        <div className="border-t border-slate-300">
                            {awsFaqs.map((faq, index) => {
                                const isOpen = openFaqs.has(index);
                                return (
                                    <div key={faq.question} className="border-b border-slate-300">
                                        <h3 className="m-0">
                                            <button
                                                type="button"
                                                id={`aws-question-${index}`}
                                                aria-expanded={isOpen}
                                                aria-controls={`aws-answer-${index}`}
                                                onClick={() => toggleFaq(index)}
                                                className={clsx(
                                                    "group flex min-h-[68px] w-full items-start justify-between gap-5 py-[18px] text-left text-[16px] font-semibold leading-[1.55] text-slate-900 transition-colors hover:text-[#1d4ed8] aria-expanded:text-[#1d4ed8]",
                                                    FOCUS_BLUE
                                                )}
                                            >
                                                <span>{faq.question}</span>
                                                <ChevronDown
                                                    className="mt-1 size-[18px] shrink-0 text-[#1d4ed8] transition-transform duration-200 group-aria-expanded:rotate-180 motion-reduce:transition-none"
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        </h3>
                                        <motion.div
                                            id={`aws-answer-${index}`}
                                            aria-labelledby={`aws-question-${index}`}
                                            aria-hidden={!isOpen}
                                            inert={isOpen ? undefined : ""}
                                            className="overflow-hidden"
                                            initial={false}
                                            animate={{
                                                height: isOpen ? "auto" : 0,
                                                opacity: isOpen ? 1 : 0,
                                            }}
                                            transition={{
                                                duration: reduceMotion ? 0 : 0.2,
                                                ease: "easeOut",
                                            }}
                                        >
                                            <div className="pb-[22px] pr-0 md:pr-9">
                                                {faq.answer.split("\n\n").map((paragraph, pIndex) => (
                                                    <p
                                                        key={pIndex}
                                                        className={clsx(BODY_P, "[&+p]:mt-3")}
                                                    >
                                                        {paragraph}
                                                    </p>
                                                ))}
                                            </div>
                                        </motion.div>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollEntrance>
                </section>

                <section
                    className="scroll-mt-24 bg-[#1d4ed8] py-12 text-white md:py-[72px]"
                    aria-labelledby="aws-contact"
                >
                    <ScrollEntrance>
                        <h2
                            id="aws-contact"
                            className="m-0 max-w-[800px] text-balance text-[26px] font-bold leading-[1.3] tracking-[-0.02em] text-white md:text-[32px]"
                        >
                            Plan your community's weather station
                        </h2>
                        <div className="mt-6 flex flex-col items-stretch justify-between gap-6 md:flex-row md:items-center md:gap-12">
                            <p className="m-0 max-w-[760px] text-pretty text-[16px] leading-[1.75] text-[#dbeafe]">
                                Talk to our Makati City team for site specifications, local
                                government procurement guides, or WEHLO for EVERY JUAN sponsorship
                                details.
                            </p>
                            <button
                                type="button"
                                onClick={() => openQuote()}
                                className={clsx(
                                    BTN_BASE,
                                    FOCUS_WHITE,
                                    "min-h-[44px] w-full flex-none border-white bg-white px-6 py-2.5 text-[14px] font-bold text-[#1d4ed8] hover:bg-[#dbeafe] md:w-auto"
                                )}
                            >
                                Request a Quotation
                            </button>
                        </div>
                    </ScrollEntrance>
                </section>

                <section
                    className="scroll-mt-24 bg-white pt-4 pb-10"
                    aria-labelledby="aws-references"
                >
                    <ScrollEntrance>
                        <details className="group">
                            <summary
                                className={clsx(
                                    "group/summary flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden",
                                    FOCUS_BLUE
                                )}
                            >
                                <h2
                                    id="aws-references"
                                    className="m-0 text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-[#1d4ed8] group-hover/summary:underline group-hover/summary:underline-offset-4"
                                >
                                    Background and official sources
                                </h2>
                                <span className="inline-flex flex-none items-center gap-3 text-[13px] font-medium text-slate-500">
                                    <span>{references.length} sources</span>
                                    <ChevronDown
                                        className="size-[18px] shrink-0 text-[#1d4ed8] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                                        aria-hidden="true"
                                    />
                                </span>
                            </summary>
                            <div className="pt-4">
                                <p className="m-0 mb-4 text-pretty text-[14px] leading-[1.75] text-slate-700">
                                    Weather context, development history, and the standards,
                                    advisories, legislation, and reports supporting this page.
                                </p>
                                <div className="mb-8 grid content-start gap-5">
                                    <h3 className="m-0 text-[18px] font-bold leading-[1.4] text-slate-900">
                                        Philippine weather context
                                    </h3>
                                    <p className={BODY_P}>
                                        In the Philippines, an average of 20 tropical cyclones enter
                                        the Philippine Area of Responsibility each year. Eight or
                                        nine cross the country, and nearly 70% develop from July
                                        through October. Alongside the Southwest Monsoon (Habagat)
                                        and El Niño and La Niña cycles (including PAGASA's 2026 El
                                        Niño Advisories No. 1 to 6 through November 3, 2026, during
                                        an active Very Strong El Niño), heavy rain can flood one
                                        watershed while a neighboring town stays dry. Local AWS
                                        units bridge the gap between regional forecasts and
                                        barangay-level conditions.
                                    </p>
                                    <p className={BODY_P}>
                                        National networks led by DOST-PAGASA (including PANaHON
                                        under RA 10692) and DOST-ASTI's PhilSensors network provide
                                        nationwide coverage. Dedicated LGU and enterprise stations
                                        add dense, localized measurements for floodplains, upland
                                        roads, ports, and farmland.
                                    </p>
                                    <h3 className="m-0 text-[18px] font-bold leading-[1.4] text-slate-900">
                                        Development and institutional background
                                    </h3>
                                    <p className={BODY_P}>
                                        WEHLO started at Mapúa University's School of Civil,
                                        Environmental, and Geological Engineering (SCEGE) under
                                        project leader Dr. Francis Aldrine A. Uy. Backed by a PHP 15
                                        million grant through DOST-PCIEERD's FASTRAC program and
                                        launched publicly on May 31, 2024, the system is now
                                        operated commercially by WEHLO Resilience Technology Corp.
                                    </p>
                                    <p className={BODY_P}>
                                        In 2026, DOST-TAPI selected WEHLO among seven Philippine AI
                                        startups for GITEX AI Asia in Singapore, and the joint
                                        USHER-WEHLO Unified Resilience Platform received a PHP
                                        250,000 innovation grant at the 2026 Presidential
                                        Filipinnovation Awards.
                                    </p>
                                    <p className={BODY_P}>
                                        Third-party reports verify the early sites in Infanta and
                                        General Nakar (Quezon), Pantabangan (Nueva Ecija), and Angat
                                        (Bulacan). Published case studies cover Guiuan (Eastern
                                        Samar), Nueva Ecija, Barangay San Roque (Marikina City), and
                                        Baguio City (Benguet).
                                    </p>
                                </div>
                                <ol className="m-0 grid list-decimal grid-cols-1 gap-x-10 pl-5 md:grid-cols-2">
                                    {references.map((ref) => (
                                        <li
                                            key={ref.url}
                                            className="py-3 pl-1 text-[14px] leading-[1.7] text-slate-600 [overflow-wrap:anywhere]"
                                        >
                                            <span className="font-semibold text-slate-900">
                                                {ref.publisher}
                                            </span>{" "}
                                            <span>({ref.date}). </span>
                                            <a
                                                href={ref.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={LINK}
                                            >
                                                {ref.title}
                                                <ExternalLink
                                                    className="ml-[5px] inline size-3"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </details>
                    </ScrollEntrance>
                </section>
            </div>
            <QuoteDialog
                open={quoteOpen}
                onOpenChange={setQuoteOpen}
                initialPackageId={quotePackageId}
            />
        </MainLayout>
    );
}
