import { useEffect, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import clsx from "clsx";
import { ArrowRight, RotateCcw } from "lucide-react";
import "maplibre-gl/dist/maplibre-gl.css";

const OPENFREEMAP_STYLE = "https://tiles.openfreemap.org/styles/positron";

const MARKER_BASE_CLASS =
    "flex size-10 items-center justify-center rounded-full bg-white/95 p-1 shadow-[0_1px_4px_rgba(15,23,42,0.22)] ring-1 ring-slate-900/10 transition-[transform,opacity,box-shadow] duration-150 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer";
const MARKER_ACTIVE_CLASS =
    "scale-110 opacity-100 ring-2 ring-[#1d4ed8] shadow-[0_2px_8px_rgba(29,78,216,0.28)]";
const MARKER_INACTIVE_CLASS = "opacity-90 hover:scale-110 hover:opacity-100";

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
    title = "Active stations across the Philippines",
    titleId = "aws-deployments",
}) {
    const containerRef = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef([]);
    const onSelectRef = useRef(onSelect);
    const [mapReady, setMapReady] = useState(false);
    const [mapError, setMapError] = useState(false);

    onSelectRef.current = onSelect;

    const selectedSite = sites.find((site) => site.id === selectedId) ?? null;

    useEffect(() => {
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
                    button.className = clsx(MARKER_BASE_CLASS, MARKER_INACTIVE_CLASS);
                    button.addEventListener("click", () => {
                        onSelectRef.current(site.id);
                    });

                    const img = document.createElement("img");
                    img.src = "/images/weather-stations/wehlo-marker.svg";
                    img.alt = "";
                    img.setAttribute("aria-hidden", "true");
                    img.className = "pointer-events-none size-full object-contain";
                    button.appendChild(img);

                    const marker = new maplibregl.Marker({
                        element: button,
                        anchor: "center",
                    })
                        .setLngLat(site.coordinates)
                        .addTo(mapInstance);

                    return { id: site.id, button, marker };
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
    }, [sites, overview.center, overview.zoom]);

    useEffect(() => {
        markersRef.current.forEach(({ id, button }) => {
            const isActive = id === selectedId;
            button.className = clsx(
                MARKER_BASE_CLASS,
                isActive ? MARKER_ACTIVE_CLASS : MARKER_INACTIVE_CLASS
            );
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
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_24px_rgba(15,23,42,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 py-3.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                    <span
                        className="size-2 shrink-0 rounded-full bg-[#1d4ed8]"
                        aria-hidden="true"
                    />
                    <h2
                        id={titleId}
                        className="m-0 text-[15px] font-bold leading-snug tracking-[-0.015em] text-slate-900 sm:text-[16px]"
                    >
                        {title}
                    </h2>
                </div>

                {mapReady && (
                    <button
                        type="button"
                        onClick={handleResetView}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-3 py-1.5 text-[13px] font-medium text-slate-700 shadow-sm transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
                    >
                        <RotateCcw className="size-3.5 text-slate-500" strokeWidth={1.5} aria-hidden="true" />
                        Reset view
                    </button>
                )}
            </div>

            <div className="relative h-[380px] w-full bg-slate-100 sm:h-[440px] lg:h-[500px]">
                <div ref={containerRef} className="size-full" />

                {!mapReady && (
                    <div
                        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-100 text-[13px] text-slate-500"
                        aria-hidden="true"
                    >
                        {mapError
                            ? "Unable to load map tiles right now"
                            : "Loading Philippines map"}
                    </div>
                )}
            </div>

            <div
                className="border-t border-slate-200/80 bg-white px-5 py-4"
                aria-live="polite"
            >
                <ul className="sr-only" aria-label="Active station locations">
                    {sites.map((site) => (
                        <li key={site.id}>
                            {site.location}, {site.region}: {site.focus}
                        </li>
                    ))}
                </ul>
                {selectedSite ? (
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span className="text-[15px] font-semibold text-slate-900">
                                    {selectedSite.location}
                                </span>
                                <span className="text-[13px] text-slate-500">
                                    {selectedSite.region}
                                </span>
                            </div>
                            <p className="m-0 mt-1 text-pretty text-[14px] leading-[1.55] text-slate-600">
                                {selectedSite.focus}
                            </p>
                        </div>
                        {selectedSite.href && (
                            <div className="flex shrink-0 items-center sm:items-end">
                                <Link
                                    href={selectedSite.href}
                                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1d4ed8] underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
                                >
                                    {selectedSite.linkLabel}
                                    <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                                </Link>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <div>
                            <div className="text-[15px] font-semibold text-slate-900">
                                Philippines network overview
                            </div>
                            <p className="m-0 mt-0.5 text-[14px] leading-[1.55] text-slate-600">
                                Select a station marker on the map to inspect
                            </p>
                        </div>
                        {/* <span className="shrink-0 text-[12px] font-medium tabular-nums text-slate-500">
                            {sites.length} active stations
                        </span> */}
                    </div>
                )}
            </div>
        </div>
    );
}
