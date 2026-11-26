export const monitoredParameters = [
    {
        id: "rainfall",
        name: "Rainfall",
        unit: "mm/hr",
        unitLabel: "Millimeters per hour",
        detail: "Tracks barangay-level rain intensity and totals to flag flash floods early.",
    },
    {
        id: "air-temperature",
        name: "Air Temperature",
        unit: "°C",
        unitLabel: "Degrees Celsius",
        detail: "Tracks local heat and cold spikes for health advisories, frost watch, and crop planning.",
    },
    {
        id: "air-humidity",
        name: "Air Humidity",
        unit: "% RH",
        unitLabel: "Relative humidity",
        detail: "Measures moisture in the air for storm tracking, fog watch, and heat index estimates.",
    },
    {
        id: "barometric-pressure",
        name: "Barometric Pressure",
        unit: "hPa",
        unitLabel: "Hectopascals",
        detail: "Spots drops in air pressure that signal approaching low-pressure areas and tropical cyclones.",
    },
    {
        id: "wind-speed",
        name: "Wind Speed",
        unit: "m/s",
        unitLabel: "Meters per second",
        detail: "Measures sustained winds and gusts during monsoons and typhoons for coastal and structural safety.",
    },
    {
        id: "wind-direction",
        name: "Wind Direction",
        unit: "0°–360°",
        unitLabel: "Compass azimuth",
        detail: "Tracks wind shifts across valleys, shorelines, and city corridors.",
    },
    {
        id: "soil-moisture",
        name: "Soil Moisture",
        unit: "% VWC",
        unitLabel: "Volumetric water content",
        detail: "Measures how soaked the ground is to guide farm irrigation and spot landslide-prone slopes.",
    },
    {
        id: "river-water-level",
        name: "River Water Level",
        unit: "m",
        unitLabel: "Stage height in meters",
        optional: true,
        detail: "Tracks rising rivers and streams in real time so flood-prone communities can evacuate earlier.",
    },
    {
        id: "water-flow-velocity",
        name: "Water Flow Velocity",
        unit: "m/s",
        unitLabel: "Stream velocity",
        optional: true,
        detail: "Measures how fast streams and rivers are moving to gauge flood runoff during heavy rain.",
    },
];

export const howItWorksSteps = [
    {
        title: "Measure on site",
        detail: "Sensors log rain, wind, temperature, soil moisture, and river levels around the clock.",
    },
    {
        title: "Verify and store locally",
        detail: "An onboard logger checks each reading and saves a copy if signal drops.",
    },
    {
        title: "Transmit on solar power",
        detail: "Solar panels and backup batteries power live updates to the WEHLO Platform.",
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
        value: "Mapúa University, PHP 15M DOST-PCIEERD grant",
    },
];

export const sectorUseCases = [
    {
        id: "lgu",
        title: "LGUs & DRRMOs",
        stream: "Rainfall & river stage",
        description:
            "Track barangay-level rainfall and rising rivers within municipal boundaries.",
        linkHref: "/cases",
        linkLabel: "LGU case studies",
    },
    {
        id: "agriculture",
        title: "Agriculture & irrigation",
        stream: "Rain, soil & heat logs",
        description:
            "Use local rain, soil moisture, and heat logs to time planting and irrigation.",
        linkHref: "/cases_details/2",
        linkLabel: "Nueva Ecija study",
    },
    {
        id: "coastal",
        title: "Coastal & flood-prone communities",
        stream: "Wind, rain & SMS alerts",
        description:
            "Pair wind, rain, and river sensors with automated SMS flood warnings.",
        linkHref: "/cases_details/3",
        linkLabel: "Marikina flood study",
    },
    {
        id: "research",
        title: "Universities & researchers",
        stream: "Continuous log export",
        description:
            "Export continuous station logs for watershed and local climate studies.",
        linkHref: "/platform",
        linkLabel: "WEHLO Platform",
    },
];

export const deployments = [
    {
        location: "Infanta & General Nakar, Quezon",
        focus: "Localized flood and weather monitoring (2024 DOST rollout).",
        href: null,
    },
    {
        location: "Pantabangan & Angat",
        focus: "Watershed and reservoir tracking in Nueva Ecija and Bulacan.",
        href: null,
    },
    {
        location: "Guiuan, Eastern Samar",
        focus: "Shoreline wind, humidity, and heavy rain with Guiuan DRRMO.",
        href: "/cases_details/1",
        linkLabel: "Case study",
    },
    {
        location: "Nueva Ecija",
        focus: "Provincial rainfall mapping with the Agriculture Office.",
        href: "/cases_details/2",
        linkLabel: "Case study",
    },
    {
        location: "Brgy. San Roque, Marikina City",
        focus: "Real-time river water level and community SMS flood alerts.",
        href: "/cases_details/3",
        linkLabel: "Case study",
    },
    {
        location: "Baguio City, Benguet",
        focus: "Upland stations with highland fog and humidity sensors.",
        href: "/cases_details/4",
        linkLabel: "Case study",
    },
];

export const awsFaqs = [
    {
        question: "What makes a weather station automated?",
        answer: "Sensors connect to an onboard logger that records scheduled readings and transmits over cellular or radio links, keeping logs running through typhoons when manual site visits are unsafe.",
    },
    {
        question: "Why install local stations if regional forecasts already exist?",
        answer: "Regional forecasts cover broad systems, while hills and valleys shift rainfall sharply between neighboring barangays. Local stations give disaster offices and farmers ground-level readings inside their own boundary.",
    },
    {
        question: "Can one station monitor both weather and river flood levels?",
        answer: "Yes. Alongside rainfall, temperature, humidity, pressure, wind, and soil moisture, a single mast can add river water level, flow speed, or highland fog sensors to track weather and flood risk together.",
    },
    {
        question: "What standards govern AWS placement and reading accuracy?",
        answer: "The World Meteorological Organization's WMO-No. 8 guide sets rules for mounting heights, site clearance, radiation shielding, calibration, and automated data validation so local readings match national networks.",
    },
    {
        question: "How can Philippine local governments fund and procure an AWS?",
        answer: "LGUs can allocate Local Disaster Risk Reduction and Management Funds (LDRRMF) under RA 10121 and JMC 2013-1, procuring hardware and monitoring services under RA 12009 and its IRR.",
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
