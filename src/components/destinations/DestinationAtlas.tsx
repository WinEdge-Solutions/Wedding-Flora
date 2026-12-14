"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { geoOrthographic, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection } from "geojson";
import worldAtlas from "world-atlas/countries-110m.json";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import type { DestinationCity } from "@/lib/content/destinations";
import { ArrowRight, Plus, Minus, RotateCcw, X, Globe2 } from "lucide-react";

const VIEW_W = 880;
const VIEW_H = 560;

const CITY_COORDS: Record<string, { lng: number; lat: number }> = {
  jaipur: { lng: 75.7873, lat: 26.9124 },
  udaipur: { lng: 73.7125, lat: 24.5854 },
  jodhpur: { lng: 73.0243, lat: 26.2389 },
  bikaner: { lng: 73.3119, lat: 28.0229 },
  pushkar: { lng: 74.5511, lat: 26.4899 },
  ranthambore: { lng: 76.5026, lat: 26.0173 },
  jaisalmer: { lng: 70.9083, lat: 26.9157 },
  jhunjhunu: { lng: 75.3987, lat: 28.1289 },
};

const EXTRA_GLOBAL_PINS = [
  { id: "mumbai", name: "Mumbai Studio", lng: 72.8777, lat: 19.076 },
  { id: "tuscany", name: "Tuscany", lng: 11.2558, lat: 43.7696 },
  { id: "valencia", name: "Valencia", lng: -0.3763, lat: 39.4699 },
  { id: "bali", name: "Bali", lng: 115.1889, lat: -8.4095 },
];

type GlobeCamera = { rotLng: number; rotLat: number; scale: number };

// Center Earth view squarely on India (Nagpur ~79°E, 22°N) with rich surrounding continents
const CAM_GLOBAL: GlobeCamera = { rotLng: -79, rotLat: -22, scale: 268 };
const CAM_INDIA: GlobeCamera = { rotLng: -74.5, rotLat: -26, scale: 1250 };

const WORLD_LAND_COLORS = [
  "#74C69D", // emerald sage
  "#8CC29E", // soft jade
  "#9BC9AA", // mint botanical
  "#84B8D0", // coastal azure
  "#B5CE8B", // warm olive leaf
  "#C4A9B8", // muted mauve rose
  "#D3B88C", // warm sandstone
  "#68B0AB", // seafoam teal
];

type CountryProps = { name?: string };
const worldTopology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection<CountryProps>;
}>;
const countriesGeo = feature(
  worldTopology,
  worldTopology.objects.countries
) as FeatureCollection;
const graticuleGeo = geoGraticule10();

function HeartMarker({ active }: { active: boolean }) {
  return (
    <path
      d="M0 4.5 C-0.5 3.8 -6 0 -6 -3.8 C-6 -6.2 -4 -7.5 -2.2 -7.5 C-0.9 -7.5 0 -6.6 0 -5.7 C0 -6.6 0.9 -7.5 2.2 -7.5 C4 -7.5 6 -6.2 6 -3.8 C6 0 0.5 3.8 0 4.5 Z"
      fill="#FF2E8A"
      stroke="#FFFFFF"
      strokeWidth={active ? 1.5 : 0.9}
      transform={active ? "scale(1.4)" : "scale(1)"}
      style={{ transition: "transform 0.2s ease" }}
    />
  );
}

export const DestinationAtlas: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const destinations = cms.collections.destinations;
  const gallery = cms.collections.gallery;
  const c = section?.content;

  const [selectedId, setSelectedId] = useState<string>(destinations[1]?.id || destinations[0]?.id || "udaipur");
  const [camera, setCamera] = useState<GlobeCamera>(CAM_GLOBAL);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [showZoomHint, setShowZoomHint] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const animRef = useRef<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; cam: GlobeCamera } | null>(null);

  const selectedCity: DestinationCity =
    destinations.find((d) => d.id === selectedId) || destinations[0];

  const matchingReel = useMemo(() => {
    if (!selectedCity) return null;
    const cityName = selectedCity.name.toLowerCase();
    return (
      gallery.find(
        (item) => item.videoUrl && item.location.toLowerCase().includes(cityName)
      ) || null
    );
  }, [gallery, selectedCity]);

  const flyToCamera = useCallback((target: GlobeCamera) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const start = camera;
    const t0 = performance.now();
    const duration = 700;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      setCamera({
        rotLng: start.rotLng + (target.rotLng - start.rotLng) * ease,
        rotLat: start.rotLat + (target.rotLat - start.rotLat) * ease,
        scale: start.scale + (target.scale - start.scale) * ease,
      });
      if (p < 1) animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
  }, [camera]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    };
  }, []);

  const handleSelectCity = (cityId: string) => {
    setSelectedId(cityId);
    setShowPopup(true);
    const coord = CITY_COORDS[cityId];
    if (coord) {
      flyToCamera({
        rotLng: -coord.lng,
        rotLat: -coord.lat,
        scale: Math.max(camera.scale, 1300),
      });
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 0.87;
      setCamera((prev) => ({
        ...prev,
        scale: Math.max(220, Math.min(3400, prev.scale * factor)),
      }));
      setShowZoomHint(false);
      return;
    }

    // Do not trap page scroll — show subtle Ctrl + scroll overlay hint matching TWF
    setShowZoomHint(true);
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = window.setTimeout(() => setShowZoomHint(false), 1200);
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest("[data-pin]")) return;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, cam: camera };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const sensitivity = Math.max(0.05, 85 / dragStartRef.current.cam.scale);
    setCamera({
      rotLng: dragStartRef.current.cam.rotLng + dx * sensitivity,
      rotLat: Math.max(-75, Math.min(75, dragStartRef.current.cam.rotLat - dy * sensitivity)),
      scale: dragStartRef.current.cam.scale,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const { projection, spherePath, gratPath, indiaPaths, otherPaths } = useMemo(() => {
    const centerX = isDesktop && drawerOpen ? VIEW_W * 0.37 : VIEW_W * 0.5;
    const proj = geoOrthographic()
      .rotate([camera.rotLng, camera.rotLat, 0])
      .scale(camera.scale)
      .clipAngle(90)
      .translate([centerX, VIEW_H * 0.52]);

    const gen = geoPath(proj);
    const sp = gen({ type: "Sphere" }) || "";
    const gr = gen(graticuleGeo) || "";
    const ind: string[] = [];
    const oth: { d: string; fill: string }[] = [];

    countriesGeo.features.forEach((f, idx) => {
      const d = gen(f);
      if (!d) return;
      if (String(f.id) === "356") ind.push(d);
      else oth.push({ d, fill: WORLD_LAND_COLORS[idx % WORLD_LAND_COLORS.length] });
    });
    return {
      projection: proj,
      spherePath: sp,
      gratPath: gr,
      indiaPaths: ind,
      otherPaths: oth,
    };
  }, [camera, drawerOpen, isDesktop]);

  if (!selectedCity) return null;

  return (
    <Section variant="ivory" className="!py-8 sm:!py-10">
      <Container>
        <div className="space-y-6">
          <SectionHeading
            eyebrow={c?.eyebrow || "Click on any red heart to see palace venues and guest capacity"}
            title={c?.title || "Top Destination Wedding Cities in India"}
            className="mb-4 sm:mb-6"
          />

          {/* Soft Sage Framed Rounded-20px Interactive 3D Globe */}
          <div
            onWheel={handleWheel}
            className="relative rounded-[20px] border border-[#BFCDBE] bg-[#DDE6DA] h-[540px] sm:h-[630px] overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.2)]"
          >
            {/* Corner Map Controls */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => flyToCamera({ ...camera, scale: Math.min(3400, camera.scale * 1.45) })}
                aria-label="Zoom in globe"
                className="w-8 h-8 rounded-full bg-white border border-[#BFCDBE] text-[#12302A] hover:border-[#12302A] flex items-center justify-center shadow-sm"
              >
                <Plus size={14} />
              </button>
              <button
                type="button"
                onClick={() => flyToCamera({ ...camera, scale: Math.max(220, camera.scale * 0.7) })}
                aria-label="Zoom out globe"
                className="w-8 h-8 rounded-full bg-white border border-[#BFCDBE] text-[#12302A] hover:border-[#12302A] flex items-center justify-center shadow-sm"
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                onClick={() => flyToCamera(CAM_GLOBAL)}
                aria-label="Reset globe overview"
                title="Globe Overview"
                className="px-3 h-8 rounded-full bg-white border border-[#BFCDBE] text-[#12302A] hover:border-[#12302A] font-engraved font-bold text-[10px] uppercase tracking-[0.1em] inline-flex items-center gap-1.5 shadow-sm"
              >
                <RotateCcw size={12} />
                <span>World View</span>
              </button>
              <button
                type="button"
                onClick={() => flyToCamera(CAM_INDIA)}
                className="px-3 h-8 rounded-full bg-white border border-[#BFCDBE] text-[#12302A] hover:border-[#12302A] font-engraved font-bold text-[10px] uppercase tracking-[0.1em] inline-flex items-center gap-1.5 shadow-sm"
              >
                <Globe2 size={12} className="text-[#FF2E8A]" />
                <span>Rajasthan</span>
              </button>
            </div>

            {!drawerOpen && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="absolute top-4 right-4 z-20 px-4 h-9 rounded-full bg-[#12302A] text-[#DDE6DA] font-engraved font-bold text-[10px] uppercase tracking-[0.12em] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] transition-colors shadow-md"
              >
                Open Sanctuaries
              </button>
            )}

            {/* TWF Centered "Use ctrl + scroll to zoom" Overlay Guard */}
            <AnimatePresence>
              {showZoomHint && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-30 bg-black/45 backdrop-blur-[1.5px] flex items-center justify-center pointer-events-none"
                >
                  <span className="font-sans text-lg sm:text-2xl text-white font-normal tracking-wide">
                    Use ctrl + scroll to zoom
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* SVG 3D Orthographic Spherical Globe */}
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className={`w-full h-full select-none touch-none ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              role="img"
              aria-label="Interactive Wedding Destinations 3D Globe"
            >
              <defs>
                <radialGradient id="wfGlobeGrad" cx="40%" cy="35%" r="62%">
                  <stop offset="0%" stopColor="#4BA3C7" />
                  <stop offset="52%" stopColor="#1E6B8E" />
                  <stop offset="86%" stopColor="#134660" />
                  <stop offset="100%" stopColor="#0C2D40" />
                </radialGradient>
                <linearGradient id="wfIndiaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE57F" />
                  <stop offset="55%" stopColor="#FFC247" />
                  <stop offset="100%" stopColor="#F59E2D" />
                </linearGradient>
                <filter id="wfIndiaGlow" x="-25%" y="-25%" width="150%" height="150%">
                  <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#FFD166" floodOpacity="0.85" />
                </filter>
              </defs>

              {/* Colorful oceanic globe & crisp lat/lon graticule */}
              <path
                d={spherePath}
                fill="url(#wfGlobeGrad)"
                stroke="#1B5A78"
                strokeWidth={1.4}
              />
              <path
                d={gratPath}
                fill="none"
                stroke="rgba(221, 230, 218, 0.2)"
                strokeWidth={0.5}
              />

              {/* Colorful world continents & highlighted golden India centerpiece */}
              <g>
                {otherPaths.map((country, i) => (
                  <path
                    key={i}
                    d={country.d}
                    fill={country.fill}
                    stroke="#134660"
                    strokeWidth={0.55}
                  />
                ))}
                {indiaPaths.map((d, i) => (
                  <path
                    key={`in-${i}`}
                    d={d}
                    fill="url(#wfIndiaGrad)"
                    stroke="#FF2E8A"
                    strokeWidth={1.35}
                    filter="url(#wfIndiaGlow)"
                  />
                ))}
              </g>

              {/* Extra ambient world markers */}
              {EXTRA_GLOBAL_PINS.map((pin) => {
                const pt = genPointVisible(projection, camera.rotLng, camera.rotLat, pin.lng, pin.lat);
                if (!pt) return null;
                return (
                  <g
                    key={pin.id}
                    data-pin="true"
                    transform={`translate(${pt[0]}, ${pt[1]})`}
                    onClick={() => flyToCamera({ rotLng: -pin.lng, rotLat: -pin.lat, scale: 620 })}
                    className="cursor-pointer opacity-85 hover:opacity-100"
                  >
                    <circle r={12} fill="transparent" />
                    <HeartMarker active={false} />
                  </g>
                );
              })}

              {/* Clickable Wedding Flora Red Heart Pins */}
              {destinations.map((city) => {
                const meta = CITY_COORDS[city.id];
                if (!meta) return null;
                const pt = genPointVisible(projection, camera.rotLng, camera.rotLat, meta.lng, meta.lat);
                if (!pt) return null;
                const active = city.id === selectedCity.id;

                return (
                  <g
                    key={city.id}
                    data-pin="true"
                    transform={`translate(${pt[0]}, ${pt[1]})`}
                    onClick={() => handleSelectCity(city.id)}
                    className="cursor-pointer"
                  >
                    <circle r={16} fill="transparent" />
                    <HeartMarker active={active} />
                    {(active || camera.scale > 850) && (
                      <text
                        x={10}
                        y={3}
                        fill="#12302A"
                        stroke="#FFF9EA"
                        strokeWidth={2.6}
                        strokeLinejoin="round"
                        paintOrder="stroke"
                        fontSize={active ? 11 : 9}
                        fontWeight={active ? 700 : 600}
                        letterSpacing="0.08em"
                        className="uppercase font-sans pointer-events-none"
                      >
                        {city.name}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* TWF Centered-Left Dark Framed Floating Pin Card */}
            <AnimatePresence mode="wait">
              {showPopup && (
                <motion.div
                  key={selectedCity.id}
                  initial={{ opacity: 0, scale: 0.92, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 8 }}
                  transition={{ duration: 0.22 }}
                  className="twf-gold-rim absolute bottom-5 left-5 sm:bottom-10 sm:left-10 z-20 w-[230px] sm:w-[250px] bg-[#0B1E1A] text-[#FFFFFF] rounded-[20px] p-3 shadow-2xl border border-white/10"
                >
                  <div className="relative aspect-[5/4] w-full rounded-[14px] overflow-hidden bg-neutral-900">
                    {matchingReel?.videoUrl ? (
                      <video
                        key={matchingReel.videoUrl}
                        src={matchingReel.videoUrl}
                        poster={matchingReel.imageUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controlsList="nodownload noplaybackrate"
                        disablePictureInPicture
                        onContextMenu={(e) => e.preventDefault()}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Image
                        src={selectedCity.imageUrl}
                        alt={selectedCity.name}
                        fill
                        sizes="250px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="pt-3 pb-1 px-1 text-center space-y-1.5">
                    <div>
                      <h4 className="font-editorial font-bold text-[17px] text-[#FFFFFF] leading-tight">
                        {selectedCity.name}
                      </h4>
                      <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.14em] text-[#F8E5C1] mt-0.5">
                        {selectedCity.hotels.length} Palaces &amp; Estates
                      </p>
                    </div>
                    <Link
                      href={`/destinations/${selectedCity.id}`}
                      className="wf-roll-btn w-full py-1.5 px-4 rounded-full bg-[#DDE6DA] text-[#12302A] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] font-engraved font-bold text-[10px] uppercase tracking-[0.12em] transition-colors"
                    >
                      <span className="wf-roll-inner">
                        <span>
                          View Venues <ArrowRight size={11} />
                        </span>
                        <span>
                          View Venues <ArrowRight size={11} />
                        </span>
                      </span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom-Left Map Canvas Close Pill (matches TWF black X circle) */}
            {showPopup && (
              <button
                type="button"
                onClick={() => setShowPopup(false)}
                aria-label="Dismiss destination preview"
                className="hidden sm:flex absolute bottom-4 right-[330px] z-20 w-8 h-8 rounded-full bg-[#12302A] text-white hover:bg-[#FF2E8A] items-center justify-center shadow-lg transition-colors"
              >
                <X size={14} />
              </button>
            )}

            {/* TWF Floating Right Forest Drawer */}
            {drawerOpen && (
              <div className="twf-gold-rim hidden md:flex flex-col absolute top-4 right-4 bottom-4 w-[285px] lg:w-[310px] rounded-[20px] bg-[#0B1E1A] text-[#DDE6DA] z-20 p-4 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="font-editorial font-bold text-[17px] text-[#FFFFFF]">
                    Curated Sanctuaries
                  </h3>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Hide destinations drawer"
                    className="w-7 h-7 rounded-full border border-white/25 text-white hover:border-[#FF2E8A] hover:text-[#FF2E8A] flex items-center justify-center transition-colors"
                  >
                    <X size={13} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto no-scrollbar pt-3 space-y-2">
                  {destinations.map((city) => {
                    const active = city.id === selectedCity.id;
                    return (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => handleSelectCity(city.id)}
                        className={`w-full p-2 rounded-[12px] flex items-center gap-3 text-left transition-colors ${
                          active ? "bg-white/15" : "hover:bg-white/10"
                        }`}
                      >
                        <div className="relative w-12 h-12 rounded-[10px] overflow-hidden shrink-0 bg-neutral-800">
                          <Image
                            src={city.imageUrl}
                            alt={city.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-editorial font-bold text-[15px] text-[#FFFFFF] block truncate">
                            {city.name}
                          </span>
                          <span className="font-body-lato font-bold text-[11px] text-[#F8E5C1]/85 block truncate">
                            {city.hotels.length} {city.hotels.length === 1 ? "Venue" : "Venues"} · {city.bestSeason}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
};

// Check spherical hemisphere visibility cleanly before projecting point
function genPointVisible(
  projection: ReturnType<typeof geoOrthographic>,
  rotLng: number,
  rotLat: number,
  lng: number,
  lat: number
): [number, number] | null {
  const lambda1 = (lng * Math.PI) / 180;
  const phi1 = (lat * Math.PI) / 180;
  const lambda0 = (-rotLng * Math.PI) / 180;
  const phi0 = (-rotLat * Math.PI) / 180;
  const cosAngle =
    Math.sin(phi0) * Math.sin(phi1) +
    Math.cos(phi0) * Math.cos(phi1) * Math.cos(lambda1 - lambda0);
  if (cosAngle <= 0.05) return null;
  return projection([lng, lat]) as [number, number] | null;
}
