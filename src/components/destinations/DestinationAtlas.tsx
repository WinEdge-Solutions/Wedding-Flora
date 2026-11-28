"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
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

// Mirrors TWF #1.05/39.5/14.5 perspective (shows Europe/Africa/India globe in white void)
const CAM_GLOBAL: GlobeCamera = { rotLng: -38, rotLat: -28, scale: 270 };
const CAM_INDIA: GlobeCamera = { rotLng: -74, rotLat: -26, scale: 1250 };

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
      fill="#FF3333"
      stroke="#FFFFFF"
      strokeWidth={active ? 1.5 : 0.9}
      transform={active ? "scale(1.35)" : "scale(1)"}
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
  const [showPopup, setShowPopup] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const animRef = useRef<number | null>(null);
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
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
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
    const proj = geoOrthographic()
      .rotate([camera.rotLng, camera.rotLat, 0])
      .scale(camera.scale)
      .clipAngle(90)
      .translate([drawerOpen ? VIEW_W * 0.42 : VIEW_W * 0.5, VIEW_H * 0.52]);

    const gen = geoPath(proj);
    const sp = gen({ type: "Sphere" }) || "";
    const gr = gen(graticuleGeo) || "";
    const ind: string[] = [];
    const oth: string[] = [];

    for (const f of countriesGeo.features) {
      const d = gen(f);
      if (!d) continue;
      if (String(f.id) === "356") ind.push(d);
      else oth.push(d);
    }
    return {
      projection: proj,
      spherePath: sp,
      gratPath: gr,
      indiaPaths: ind,
      otherPaths: oth,
    };
  }, [camera, drawerOpen]);

  if (!selectedCity) return null;

  return (
    <Section variant="ivory">
      <Container>
        <div className="space-y-6">
          <SectionHeading
            eyebrow={c?.eyebrow || "Click on the hearts to know where we've curated"}
            title={c?.title || "Wedding Flora Around India"}
            className="mb-4 sm:mb-6"
          />

          {/* TWF Pure White Framed Rounded-20px Interactive 3D Globe */}
          <div className="relative rounded-[20px] border border-[#E0E0E0] bg-[#FFFFFF] h-[540px] sm:h-[630px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
            {/* Corner Map Controls */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => flyToCamera({ ...camera, scale: Math.min(3400, camera.scale * 1.45) })}
                aria-label="Zoom in globe"
                className="w-8 h-8 rounded-full bg-white border border-[#E0E0E0] text-black hover:border-black flex items-center justify-center shadow-sm"
              >
                <Plus size={14} />
              </button>
              <button
                type="button"
                onClick={() => flyToCamera({ ...camera, scale: Math.max(220, camera.scale * 0.7) })}
                aria-label="Zoom out globe"
                className="w-8 h-8 rounded-full bg-white border border-[#E0E0E0] text-black hover:border-black flex items-center justify-center shadow-sm"
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                onClick={() => flyToCamera(CAM_GLOBAL)}
                aria-label="Reset globe overview"
                title="Globe Overview"
                className="px-3 h-8 rounded-full bg-white border border-[#E0E0E0] text-black hover:border-black text-[11px] inline-flex items-center gap-1.5 shadow-sm"
              >
                <RotateCcw size={12} />
                <span>World View</span>
              </button>
              <button
                type="button"
                onClick={() => flyToCamera(CAM_INDIA)}
                className="px-3 h-8 rounded-full bg-white border border-[#E0E0E0] text-black hover:border-black text-[11px] inline-flex items-center gap-1.5 shadow-sm"
              >
                <Globe2 size={12} className="text-[#FF3333]" />
                <span>Rajasthan</span>
              </button>
            </div>

            {!drawerOpen && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="absolute top-4 right-4 z-20 px-4 h-9 rounded-full bg-[#000000] text-[#FAFAFA] text-xs font-medium hover:bg-[#FF3333] transition-colors shadow-md"
              >
                Open Sanctuaries
              </button>
            )}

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
              {/* Globe Sphere Ocean */}
              <path
                d={spherePath}
                fill="#F7F8FA"
                stroke="#E0E0E0"
                strokeWidth={1.2}
              />

              {/* Subtle Graticule Lat/Lng Lines */}
              <path
                d={gratPath}
                fill="none"
                stroke="rgba(0, 0, 0, 0.04)"
                strokeWidth={0.6}
              />

              {/* Pale-Grey World Continents */}
              {otherPaths.map((d, idx) => (
                <path
                  key={`c-${idx}`}
                  d={d}
                  fill="#E4E5E8"
                  stroke="#CFD1D6"
                  strokeWidth={0.6}
                />
              ))}

              {/* Slightly Richer Neutral Grey for India */}
              {indiaPaths.map((d, idx) => (
                <path
                  key={`in-${idx}`}
                  d={d}
                  fill="#D6D8DE"
                  stroke="#B6B9C2"
                  strokeWidth={0.9}
                />
              ))}

              {/* Extra Global Heart Pins */}
              {EXTRA_GLOBAL_PINS.map((gp) => {
                const pt = genPointVisible(projection, camera.rotLng, camera.rotLat, gp.lng, gp.lat);
                if (!pt) return null;
                return (
                  <g key={gp.id} transform={`translate(${pt[0]}, ${pt[1]})`} className="opacity-75">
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
                        fill="#000000"
                        fontSize={active ? 11 : 9}
                        fontWeight={active ? 700 : 500}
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

            {/* TWF White Floating Pin Popup Card (Bottom-Left) */}
            {showPopup && (
              <div className="absolute bottom-4 left-4 z-20 w-[260px] sm:w-[290px] bg-[#FFFFFF] rounded-[16px] border border-[#E0E0E0] shadow-[0_14px_40px_rgba(0,0,0,0.12)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  aria-label="Close pin popup"
                  className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#FF3333]"
                >
                  <X size={12} />
                </button>
                <div className="relative aspect-[16/10] w-full bg-black">
                  {matchingReel?.videoUrl ? (
                    <video
                      key={matchingReel.videoUrl}
                      src={matchingReel.videoUrl}
                      poster={matchingReel.imageUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={selectedCity.imageUrl}
                      alt={selectedCity.name}
                      fill
                      sizes="290px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="p-3.5 space-y-2">
                  <div>
                    <h4 className="font-serif text-[15px] uppercase tracking-[1px] text-[#000000] leading-tight">
                      {selectedCity.name}
                    </h4>
                    <p className="font-sans text-[11px] text-[#838383]">
                      {selectedCity.hotels.length} Palaces &amp; Estates · {selectedCity.bestSeason}
                    </p>
                  </div>
                  <Link
                    href={`/destinations/${selectedCity.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#E0E0E0] hover:border-[#000000] hover:bg-[#000000] hover:text-white text-[11px] font-medium text-[#000000] transition-colors"
                  >
                    <span>View Destination</span>
                    <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            )}

            {/* TWF Floating Right Black Drawer */}
            {drawerOpen && (
              <div className="hidden md:flex flex-col absolute top-4 right-4 bottom-4 w-[285px] lg:w-[310px] rounded-[20px] bg-[#000000] text-[#FAFAFA] z-20 p-4 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="font-sans text-[15px] font-bold tracking-[0.3px] text-[#FAFAFA]">
                    Curated Sanctuaries
                  </h3>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Hide destinations drawer"
                    className="w-7 h-7 rounded-full border border-white/25 text-white hover:border-[#FF3333] hover:text-[#FF3333] flex items-center justify-center transition-colors"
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
                          <span className="font-serif text-[14px] uppercase tracking-[1px] text-[#E7E8EC] block truncate">
                            {city.name}
                          </span>
                          <span className="font-sans text-[12px] text-[#838383] block truncate">
                            {city.hotels.length} Venues · {city.bestSeason}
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
