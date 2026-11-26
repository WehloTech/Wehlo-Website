export const monitoredParameters = [
    {
        name: "Rainfall",
        detail: "Tracks barangay-level rain intensity and totals to flag flash floods early.",
    },
    {
        name: "Air Temperature",
        detail: "Tracks local heat and cold spikes for health advisories, frost watch, and crop planning.",
    },
    {
        name: "Air Humidity",
        detail: "Measures moisture in the air for storm tracking, fog watch, and heat index estimates.",
    },
    {
        name: "Barometric Pressure",
        detail: "Spots drops in air pressure that signal approaching low-pressure areas and tropical cyclones.",
    },
    {
        name: "Wind Speed",
        detail: "Measures sustained winds and gusts during monsoons and typhoons for coastal and structural safety.",
    },
    {
        name: "Wind Direction",
        detail: "Tracks wind shifts across valleys, shorelines, and city corridors.",
    },
    {
        name: "Soil Moisture",
        detail: "Measures how soaked the ground is to guide farm irrigation and spot landslide-prone slopes.",
    },
    {
        name: "River Water Level",
        optional: true,
        detail: "Tracks rising rivers and streams in real time so flood-prone communities can evacuate earlier.",
    },
    {
        name: "Water Flow Velocity",
        optional: true,
        detail: "Measures how fast streams and rivers are moving to gauge flood runoff during heavy rain.",
    },
];

export const howItWorksSteps = [
    {
        title: "Measure on site",
        detail: "Field sensors track rain, wind, temperature, soil moisture, and rising rivers around the clock without manual checks.",
    },
    {
        title: "Check and store",
        detail: "An onboard unit verifies each reading and saves a local copy even when mobile signal drops.",
    },
    {
        title: "Send live on solar power",
        detail: "Solar panels and battery backup keep the station running while cellular or wireless links send updates to the WEHLO Platform.",
    },
];

export const standardCredentials = [
    {
        label: "Observation standard",
        value: "World Meteorological Organization (WMO-No. 8)",
    },
    {
        label: "Sensor partnership",
        value: "DOST-PAGASA upgraded ARMS sensor (2023 MOA)",
    },
    {
        label: "Research origin",
        value: "Mapúa University civil and environmental engineering, PHP 15M DOST-PCIEERD FASTRAC grant (May 2024)",
    },
    {
        label: "Commercial operator",
        value: "WEHLO Resilience Technology Corp.",
    },
];

export const sectorUseCases = [
    {
        title: "Local governments and disaster offices (LGUs & DRRMOs)",
        description:
            "Municipal, city, and provincial disaster teams track local rainfall and rising rivers within their own boundaries, adding barangay-level detail to regional forecasts.",
        linkHref: "/cases",
        linkLabel: "See local government case studies",
    },
    {
        title: "Agriculture and irrigation offices",
        description:
            "Provincial agriculture offices and farming groups use local rain, soil moisture, temperature, and humidity records to time planting, plan irrigation in dry spells, and cut crop losses.",
        linkHref: "/cases_details/2",
        linkLabel: "Read Nueva Ecija study",
    },
    {
        title: "Coastal and flood-prone communities",
        description:
            "Coastal towns and riverside barangays pair wind, rain, and river-level sensors with automatic SMS and dashboard alerts when conditions turn dangerous.",
        linkHref: "/cases_details/3",
        linkLabel: "Read Marikina flood study",
    },
    {
        title: "Universities and climate researchers",
        description:
            "Schools and engineering teams export continuous station records for watershed studies, local climate research, and student projects.",
        linkHref: "/platform",
        linkLabel: "Explore the data platform",
    },
];

export const deployments = [
    {
        location: "Infanta & General Nakar, Quezon",
        focus: "Localized flood and weather monitoring installed during the 2024 DOST-PCIEERD rollout.",
        href: null,
    },
    {
        location: "Pantabangan (Nueva Ecija) & Angat (Bulacan)",
        focus: "Watershed and reservoir weather tracking from the early field rollout.",
        href: null,
    },
    {
        location: "Guiuan, Eastern Samar",
        focus: "Shoreline wind, humidity, and heavy rainfall tracking with the Guiuan disaster office (DRRMO).",
        href: "/cases_details/1",
        linkLabel: "Read Guiuan coastal case study",
    },
    {
        location: "Nueva Ecija",
        focus: "Provincial rainfall mapping with the Nueva Ecija Provincial Agriculture Office.",
        href: "/cases_details/2",
        linkLabel: "Read Nueva Ecija rainfall case study",
    },
    {
        location: "Barangay San Roque, Marikina City",
        focus: "Real-time river water level and rainfall alerts tied to community SMS warnings.",
        href: "/cases_details/3",
        linkLabel: "Read Marikina flood case study",
    },
    {
        location: "Baguio City, Benguet",
        focus: "Upland weather stations with fog and humidity sensors for local mountain advisories.",
        href: "/cases_details/4",
        linkLabel: "Read Baguio upland weather case study",
    },
];

// Station packages for the quotation builder. Pricing is quotation-only, so no figures are listed here.
export const stationPackages = [
    {
        id: "core",
        name: "Core Weather Station",
        summary: "For disaster offices, schools, and farms that need local weather readings.",
        includes: ["Rainfall", "Air temperature", "Air humidity", "Barometric pressure", "Wind speed and direction", "Soil moisture"],
    },
    {
        id: "hydromet",
        name: "Hydromet Station",
        summary: "For riverside barangays and watersheds that need flood warnings as well as weather.",
        includes: ["Everything in Core", "River water level", "Water flow velocity"],
    },
    {
        id: "highland",
        name: "Highland Station",
        summary: "For upland towns and mountain roads where fog and heavy rain affect travel and landslide risk.",
        includes: ["Everything in Core", "Upland fog sensor"],
    },
];

export const procurementPaths = [
    "LGU / DRRMO purchase (LDRRMF)",
    "National agency or state university",
    "Private company or farm",
    "WEHLO for EVERY JUAN sponsorship",
    "Not sure yet",
];

export const awsFaqs = [
    {
        question: "How do I get a price for a WEHLO weather station?",
        answer: "Every station is quoted per project. Choose a station package above, set how many sites you need, and click Request a Quotation. Your email app opens with the details filled in.\n\nOur team replies with a formal quotation based on your site locations, sensors, and support needs.",
    },
    {
        question: "What is included in a quotation?",
        answer: "A quotation covers the station hardware and sensors, site assessment, installation, access to the WEHLO Platform for live data and SMS alerts, and after-sales support.\n\nWe list each item separately so procurement and budget offices can review it line by line.",
    },
    {
        question: "Which station package is right for my area?",
        answer: "Most towns start with the Core Weather Station. Choose the Hydromet Station if a river or creek floods nearby, or the Highland Station for upland sites with fog and landslide risk.\n\nIf you are unsure, choose \"Not sure yet\" in the request and our engineers will recommend a setup after reviewing your site.",
    },
    {
        question: "Can local governments buy a station with their disaster fund?",
        answer: "Yes. LGUs can use their Local Disaster Risk Reduction and Management Fund (LDRRMF) for early warning and weather monitoring equipment under Republic Act No. 10121 and NDRRMC-DBM-DILG Joint Memorandum Circular No. 2013-1.\n\nPurchases follow Republic Act No. 12009 (New Government Procurement Act). We can provide the documents your Bids and Awards Committee needs.",
    },
    {
        question: "What does my site need before installation?",
        answer: "A secure, open area away from tall buildings and trees, following WMO siting guidelines, plus mobile signal coverage. Stations run on solar power, so no grid connection is required.\n\nOur team checks each proposed site before installation and advises on the best location.",
    },
    {
        question: "Who installs and maintains the station?",
        answer: "WEHLO engineers handle delivery, installation, and setup on the WEHLO Platform. After handover, we provide maintenance and calibration support so readings stay reliable.\n\nThe maintenance plan for your project is included in your quotation.",
    },
    {
        question: "How will my team see the data and receive alerts?",
        answer: "Each station sends readings to the WEHLO Platform, which you can open on desktop or mobile. Your team gets live maps, downloadable reports, and automatic SMS alerts when readings cross the limits you set.\n\nWe set up alert recipients and thresholds with your team during handover.",
    },
    {
        question: "Can a company or group sponsor a station for a community?",
        answer: "Yes. Through WEHLO for EVERY JUAN, companies, civic groups, alumni, and individuals can sponsor a station for a partner town. The host LGU looks after the site and gets access to the station's data.\n\nChoose \"WEHLO for EVERY JUAN sponsorship\" in your quotation request.",
    },
];

export const references = [
    {
        publisher: "World Meteorological Organization (WMO)",
        title: "Guide to Instruments and Methods of Observation (WMO-No. 8), Vol. III: Observing Systems",
        date: "2024 edition (Vol. III: Observing Systems; provisional 2026 update pending INFCOM-4)",
        url: "https://library.wmo.int/records/item/68661-guide-to-instruments-and-methods-of-observation",
    },
    {
        publisher: "DOST-PAGASA",
        title: "Tropical Cyclone Information Overview",
        date: "Accessed November 2026",
        url: "https://www.pagasa.dost.gov.ph/climate/tropical-cyclone-information",
    },
    {
        publisher: "DOST-PAGASA",
        title: "Climate of the Philippines",
        date: "Accessed November 2026",
        url: "https://www.pagasa.dost.gov.ph/information/climate-philippines",
    },
    {
        publisher: "DOST-PAGASA",
        title: "DOST-PAGASA launches PANaHON nationwide met-hydro observing network (Press Release No. 160)",
        date: "June 19, 2024",
        url: "https://www.pagasa.dost.gov.ph/press-release/160",
    },
    {
        publisher: "DOST-PAGASA",
        title: "El Niño Advisories (Advisories No. 1 to 6)",
        date: "June 9 to November 3, 2026",
        url: "https://www.pagasa.dost.gov.ph/climate/el-nino-la-nina/advisories",
    },
    {
        publisher: "DOST-PAGASA",
        title: "VERY STRONG EL NIÑO IS PRESENT IN THE TROPICAL PACIFIC (Press Release No. 233)",
        date: "November 4, 2026",
        url: "https://www.pagasa.dost.gov.ph/press-release/233",
    },
    {
        publisher: "DOST-ASTI",
        title: "About The PHIL SENSORS Network",
        date: "Accessed November 2026",
        url: "https://philsensors.asti.dost.gov.ph/site/about",
    },
    {
        publisher: "Congress of the Philippines (via Lawphil)",
        title: "Republic Act No. 10121: Philippine Disaster Risk Reduction and Management Act of 2010",
        date: "May 27, 2010",
        url: "https://www.lawphil.net/statutes/repacts/ra2010/ra_10121_2010.html",
    },
    {
        publisher: "Congress of the Philippines (via Lawphil)",
        title: "Republic Act No. 10692: The PAGASA Modernization Act of 2015",
        date: "November 3, 2015",
        url: "https://www.lawphil.net/statutes/repacts/ra2015/ra_10692_2015.html",
    },
    {
        publisher: "NDRRMC-DBM-DILG",
        title: "Joint Memorandum Circular No. 2013-1: Allocation and Utilization of the Local Disaster Risk Reduction and Management Fund (LDRRMF)",
        date: "March 25, 2013",
        url: "https://ndrrmc.gov.ph/attachments/article/1320/JMC_No_2013-1_re_Allocation_and_Utilization_of_LDRRMF.pdf",
    },
    {
        publisher: "Congress of the Philippines (via Lawphil)",
        title: "Republic Act No. 12009: New Government Procurement Act",
        date: "July 20, 2024",
        url: "https://www.lawphil.net/statutes/repacts/ra2024/ra_12009_2024.html",
    },
    {
        publisher: "Government Procurement Policy Board (GPPB)",
        title: "Implementing Rules and Regulations (IRR) of Republic Act No. 12009",
        date: "February 4, 2025 (effective February 25, 2025)",
        url: "https://www.gppb.gov.ph/ngpa-implementing-rules-and-regulations/",
    },
    {
        publisher: "DOST-PCIEERD",
        title: "DOST and Mapúa University launch Php15M weather forecasting system to combat La Niña",
        date: "May 31, 2024",
        url: "https://pcieerd.dost.gov.ph/news/dost-and-mapua-university-launch-php15m-weather-forecasting-system-to-combat-la-nina/",
    },
    {
        publisher: "Mapúa University",
        title: "FASTRAC: Validation of WEHLO as a Spin-Off from DOST-PCIEERD",
        date: "July 13, 2026",
        url: "https://www.mapua.edu.ph/research/fastrac-validation-of-wehlo-as-a-spin-off-from-dost-pcieerd/",
    },
    {
        publisher: "PTV News",
        title: "DOST and Mapúa University launch P15-M weather forecasting system to combat La Niña",
        date: "May 31, 2024",
        url: "https://ptvnews.ph/dost-and-mapua-university-launch-p15-m-weather-forecasting-system-to-combat-la-nina/",
    },
    {
        publisher: "GMA News Online",
        title: "Mapua, DOST launch 24/7 weather monitoring system ahead of La Niña",
        date: "May 31, 2024",
        url: "https://www.gmanetwork.com/news/scitech/technology/908619/mapua-dost-launch-24-7-weather-monitoring-system-ahead-of-la-nina/story/",
    },
    {
        publisher: "BusinessWorld Online",
        title: "7 Filipino AI startups head to GITEX AI Asia",
        date: "March 19, 2026",
        url: "https://bworldonline.com/technology/2026/03/19/737161/7-filipino-ai-startups-head-to-gitex-ai-asia/",
    },
    {
        publisher: "Science PH (DOST-STII)",
        title: "DOST-TAPI brings Filipino AI innovations to GITEX AI Asia 2026",
        date: "May 11, 2026",
        url: "https://www.science.ph/articles/dost-tapi-brings-filipino-ai-innovations-to-gitex-ai-asia-2026",
    },
    {
        publisher: "USHER Technologies Inc.",
        title: "USHER-WEHLO Unified Resilience Platform Recognized Among Top Innovators at 2026 Presidential Filipinnovation Awards",
        date: "September 4, 2026",
        url: "https://usher.ph/news_details/usher-wehlo-unified-resilience-platform-recognized-among-top-innovators-at-2026-presidential-filipinnovation-awards",
    },
];
