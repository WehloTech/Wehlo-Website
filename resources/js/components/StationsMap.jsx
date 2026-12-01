import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { RotateCcw } from "lucide-react";
import "maplibre-gl/dist/maplibre-gl.css";

const OPENFREEMAP_STYLE = "https://tiles.openfreemap.org/styles/positron";

const MARKER_LOGO_SRC = "/images/Homepage/logo%20header.webp";
// MapLibre positions the marker element with an inline transform, so the
// button stays unstyled and all scaling/shadow effects live on the logo image.
const MARKER_BUTTON_CLASS =
    "group block h-[46px] w-[42px] cursor-pointer rounded-md bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]";
const MARKER_IMG_BASE_CLASS =
    "pointer-events-none block size-full origin-bottom object-contain transition-[transform,filter] duration-200 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const MARKER_IMG_ACTIVE_CLASS =
    "scale-[1.3] drop-shadow-[0_6px_10px_rgba(29,78,216,0.45)]";
const MARKER_IMG_INACTIVE_CLASS =
    "drop-shadow-[0_3px_5px_rgba(15,23,42,0.35)] group-hover:scale-110";

/**
 * Interactive OpenFreeMap (MapLibre GL) view of WEHLO deployment regions across the Philippines.
 */
export default function StationsMap({
    sites,
    selectedId,
    onSelect,
    onReset,
    overview,
    reduceMotion = false,
    className = "",
}) {
    const containerRef = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef([]);
    const onSelectRef = useRef(onSelect);
    const [mapReady, setMapReady] = useState(false);
    const [mapError, setMapError] = useState(false);
    const [inView, setInView] = useState(false);

    onSelectRef.current = onSelect;

    const selectedSite = sites.find((site) => site.id === selectedId) ?? null;

    // Defer loading MapLibre and map tiles until the map is about to scroll into view.
    useEffect(() => {
        const node = containerRef.current;
        if (!node || inView) return;
        if (typeof IntersectionObserver === "undefined") {
            setInView(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "300px 0px" }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [inView]);

    useEffect(() => {
        if (!inView) return;
        let cancelled = false;
        let mapInstance = null;

        async function initMap() {
            if (!containerRef.current) return;
            try {
                const [{ default: workerUrl }, mod] = await Promise.all([
                    import("maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"),
                    import("maplibre-gl"),
                ]);
                if (cancelled || !containerRef.current) return;

                const maplibregl = mod.Map ? mod : mod.default;
                if (typeof maplibregl?.setWorkerUrl === "function" && workerUrl) {
                    maplibregl.setWorkerUrl(workerUrl);
                }

                mapInstance = new maplibregl.Map({
                    container: containerRef.current,
                    style: OPENFREEMAP_STYLE,
                    center: overview.center,
                    zoom: overview.zoom,
                    attributionControl: true,
                    scrollZoom: false,
                    // Page scroll stays with one finger on touch screens; two fingers pan the map.
                    cooperativeGestures: window.matchMedia("(pointer: coarse)").matches,
                });

                mapInstance.addControl(
                    new maplibregl.NavigationControl({ showCompass: false }),
                    "top-right"
                );

                mapInstance.on("load", () => {
                    if (!cancelled) {
                        setMapReady(true);
                    }
                });

                const createdMarkers = sites.map((site) => {
                    const button = document.createElement("button");
                    button.type = "button";
                    button.setAttribute("aria-label", `Focus ${site.location}`);
                    button.className = MARKER_BUTTON_CLASS;
                    button.addEventListener("click", () => {
                        onSelectRef.current(site.id);
                    });

                    const img = document.createElement("img");
                    img.src = MARKER_LOGO_SRC;
                    img.alt = "";
                    img.setAttribute("aria-hidden", "true");
                    img.draggable = false;
                    img.className = clsx(MARKER_IMG_BASE_CLASS, MARKER_IMG_INACTIVE_CLASS);
                    button.appendChild(img);

                    // Anchor at the bottom so the shield's point sits on the station.
                    const marker = new maplibregl.Marker({
                        element: button,
                        anchor: "bottom",
                    })
                        .setLngLat(site.coordinates)
                        .addTo(mapInstance);

                    return { id: site.id, button, img, marker };
                });

                markersRef.current = createdMarkers;
                mapRef.current = mapInstance;
            } catch (err) {
                console.error("Failed to initialize StationsMap:", err);
                if (!cancelled) {
                    setMapError(true);
                }
            }
        }

        initMap();

        return () => {
            cancelled = true;
            markersRef.current.forEach(({ marker }) => marker.remove());
            markersRef.current = [];
            if (mapInstance) {
                mapInstance.remove();
            }
            mapRef.current = null;
        };
    }, [inView, sites, overview.center, overview.zoom]);

    useEffect(() => {
        markersRef.current.forEach(({ id, button, img }) => {
            const isActive = id === selectedId;
            img.className = clsx(
                MARKER_IMG_BASE_CLASS,
                isActive ? MARKER_IMG_ACTIVE_CLASS : MARKER_IMG_INACTIVE_CLASS
            );
            button.style.zIndex = isActive ? "2" : "";
            button.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        const map = mapRef.current;
        if (!map || !mapReady) return;

        const target = selectedSite
            ? { center: selectedSite.coordinates, zoom: selectedSite.zoom }
            : { center: overview.center, zoom: overview.zoom };

        if (reduceMotion) {
            map.jumpTo(target);
        } else {
            map.flyTo({
                ...target,
                duration: 1100,
                essential: true,
            });
        }
    }, [selectedId, selectedSite, mapReady, reduceMotion, overview.center, overview.zoom]);

    function handleResetView() {
        onReset();
        const map = mapRef.current;
        if (!map || !mapReady) return;

        const target = {
            center: overview.center,
            zoom: overview.zoom,
            bearing: 0,
            pitch: 0,
        };

        if (reduceMotion) {
            map.jumpTo(target);
        } else {
            map.flyTo({
                ...target,
                duration: 1100,
                essential: true,
            });
        }
    }

    return (
        <div
            className={clsx(
                "relative overflow-hidden bg-slate-100",
                className
            )}
        >
            <div ref={containerRef} className="size-full" />

            {!mapReady && (
                <div
                    className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-100 text-[13px] text-slate-500"
                    aria-hidden="true"
                >
                    {mapError ? "Unable to load map tiles right now" : "Loading Philippines map"}
                </div>
            )}

            {mapReady && selectedSite && (
                <button
                    type="button"
                    onClick={handleResetView}
                    className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/95 px-3 py-1.5 text-[13px] font-medium text-slate-700 shadow-sm transition-colors duration-150 hover:bg-white hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
                >
                    <RotateCcw className="size-3.5 text-slate-500" strokeWidth={1.5} aria-hidden="true" />
                    Show all stations
                </button>
            )}
        </div>
    );
}
