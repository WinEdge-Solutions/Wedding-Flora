"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { geoMercator, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection } from "geojson";
import worldAtlas from "world-atlas/countries-110m.json";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import type { DestinationCity } from "@/lib/content/destinations";
import {
  ArrowRight,
  Compass,
  Globe2,
  Minimize2,
  Plus,
  Minus,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";

const VIEW_W = 860;
const VIEW_H = 540;

interface CityGeoMeta {
  lng: number;
  lat: number;
  coordLabel: string;
  labelSide: "left" | "right" | "top" | "bottom";
}

const CITY_COORDS: Record<string, CityGeoMeta> = {
  jaipur: { lng: 75.7873, lat: 26.9124, coordLabel: "26.91° N, 75.79° E", labelSide: "right" },
  udaipur: { lng: 73.7125, lat: 24.5854, coordLabel: "24.59° N, 73.71° E", labelSide: "bottom" },
  jodhpur: { lng: 73.0243, lat: 26.2389, coordLabel: "26.24° N, 73.02° E", labelSide: "left" },
  bikaner: { lng: 73.3119, lat: 28.0229, coordLabel: "28.02° N, 73.31° E", labelSide: "top" },
  pushkar: { lng: 74.5511, lat: 26.4899, coordLabel: "26.49° N, 74.55° E", labelSide: "bottom" },
  ranthambore: { lng: 76.5026, lat: 26.0173, coordLabel: "26.02° N, 76.50° E", labelSide: "right" },
  jaisalmer: { lng: 70.9083, lat: 26.9157, coordLabel: "26.92° N, 70.91° E", labelSide: "left" },
  jhunjhunu: { lng: 75.3987, lat: 28.1289, coordLabel: "28.13° N, 75.40° E", labelSide: "right" },
};

const WORLD_CORRIDORS: { name: string; lng: number; lat: number }[] = [
  { name: "Mumbai Atelier", lng: 72.8777, lat: 19.076 },
  { name: "Tuscany", lng: 11.2558, lat: 43.7696 },
  { name: "Lake Como", lng: 9.2572, lat: 45.987 },
  { name: "Dubai", lng: 55.2708, lat: 25.2048 },
];

type CameraState = { lng: number; lat: number; scale: number };

const CAMERA_RAJASTHAN: CameraState = { lng: 73.9, lat: 26.4, scale: 3400 };
const CAMERA_WORLD: CameraState = { lng: 42.0, lat: 28.0, scale: 260 };

type CountryProperties = { name?: string };

const worldTopology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection<CountryProperties>;
}>;
const countriesGeo = feature(
  worldTopology,
  worldTopology.objects.countries
) as FeatureCollection;
const graticuleGeo = geoGraticule10();

export const DestinationAtlas: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const destinations = cms.collections.destinations;
  const gallery = cms.collections.gallery;
  const c = section?.content;

  const bgVariant = section?.bgVariant ?? "charcoal";
  const isCharcoal = bgVariant === "charcoal";

  const [selectedId, setSelectedId] = useState<string>(destinations[1]?.id || destinations[0]?.id || "udaipur");
  const [viewMode, setViewMode] = useState<"rajasthan" | "world">("rajasthan");
  const [camera, setCamera] = useState<CameraState>(CAMERA_RAJASTHAN);
  const [isMuted, setIsMuted] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const animRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; cam: CameraState } | null>(null);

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

  const animateCamera = useCallback((target: CameraState) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const startCam = camera;
    const startTime = performance.now();
    const duration = 680;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - elapsed, 3);
      setCamera({
        lng: startCam.lng + (target.lng - startCam.lng) * ease,
        lat: startCam.lat + (target.lat - startCam.lat) * ease,
        scale: startCam.scale + (target.scale - startCam.scale) * ease,
      });
      if (elapsed < 1) {
        animRef.current = requestAnimationFrame(tick);
      }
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
    const coords = CITY_COORDS[cityId];
    if (coords) {
      setViewMode("rajasthan");
      animateCamera({
        lng: coords.lng,
        lat: coords.lat,
        scale: Math.max(camera.scale, 3600),
      });
    }
  };

  const handleSwitchMode = (mode: "rajasthan" | "world") => {
    setViewMode(mode);
    animateCamera(mode === "world" ? CAMERA_WORLD : CAMERA_RAJASTHAN);
  };

  const handleZoom = (factor: number) => {
    const nextScale = Math.min(8000, Math.max(200, camera.scale * factor));
    animateCamera({ ...camera, scale: nextScale });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest("[data-pin]")) return;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, cam: camera };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = VIEW_W / Math.max(1, rect.width);
    const dx = (e.clientX - dragStartRef.current.x) * scaleX;
    const dy = (e.clientY - dragStartRef.current.y) * scaleX;
    const degPerPx = 57.2958 / dragStartRef.current.cam.scale;
    setCamera({
      lng: Math.max(-170, Math.min(170, dragStartRef.current.cam.lng - dx * degPerPx)),
      lat: Math.max(-60, Math.min(72, dragStartRef.current.cam.lat + dy * degPerPx)),
      scale: dragStartRef.current.cam.scale,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const { projection, pathGen, graticulePath, indiaPaths, otherPaths } = useMemo(() => {
    const proj = geoMercator()
      .center([camera.lng, camera.lat])
      .scale(camera.scale)
      .translate([VIEW_W / 2, VIEW_H / 2]);
    const gen = geoPath(proj);
    const grat = gen(graticuleGeo) || "";
    const india: string[] = [];
    const others: string[] = [];
    for (const f of countriesGeo.features) {
      const d = gen(f);
      if (!d) continue;
      if (String(f.id) === "356") {
        india.push(d);
      } else {
        others.push(d);
      }
    }
    return {
      projection: proj,
      pathGen: gen,
      graticulePath: grat,
      indiaPaths: india,
      otherPaths: others,
    };
  }, [camera]);

  // Global corridor flight arc from Udaipur/India when zoomed out
  const corridorArcs = useMemo(() => {
    if (camera.scale > 1100) return [];
    const hub: [number, number] = [74.2, 26.0];
    return WORLD_CORRIDORS.map((corridor) => {
      const d =
        pathGen({
          type: "LineString",
          coordinates: [hub, [corridor.lng, corridor.lat]],
        }) || "";
      const pt = projection([corridor.lng, corridor.lat]);
      return { name: corridor.name, d, pt };
    });
  }, [camera.scale, pathGen, projection]);

  if (!selectedCity) return null;
  const activeCoord = CITY_COORDS[selectedCity.id] || {
    lng: 74.2,
    lat: 26.5,
    coordLabel: "Rajasthan · India",
    labelSide: "right" as const,
  };

  return (
    <Section variant={bgVariant} className="overflow-hidden">
      <Container>
        <div className="space-y-8 sm:space-y-12">
          {/* Header Row */}
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-6 ${
              isCharcoal ? "border-[#F5F0E8]/15" : "border-[#9B8B6E]/25"
            }`}
          >
            <div className="space-y-2 max-w-2xl">
              <p
                className={`font-sans text-[10.5px] uppercase tracking-[0.28em] font-medium flex items-center gap-2 ${
                  isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                }`}
              >
                <Compass size={13} />
                <span>{c?.eyebrow || "Interactive Destination Atlas"}</span>
              </p>
              <h2
                className={`font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-[0.015em] ${
                  isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                }`}
              >
                {c?.title || "Sanctuaries Across the Map"}
              </h2>
              <p
                className={`font-sans text-sm sm:text-base ${
                  isCharcoal ? "text-[#F5F0E8]/70" : "text-[#686157]"
                }`}
              >
                {c?.subtitle ||
                  "Select a coordinate pin to fly across Rajasthan's heritage estates and preview real moments filmed on location."}
              </p>
            </div>

            {/* Camera Perspective Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleSwitchMode("rajasthan")}
                className={`px-3.5 py-2 rounded-[2px] text-[10.5px] uppercase tracking-[0.2em] font-medium border transition-colors inline-flex items-center gap-1.5 ${
                  viewMode === "rajasthan"
                    ? isCharcoal
                      ? "bg-[#F5F0E8] text-[#1C1C1E] border-[#F5F0E8]"
                      : "bg-[#1C1C1E] text-[#F5F0E8] border-[#1C1C1E]"
                    : isCharcoal
                      ? "border-[#F5F0E8]/25 text-[#F5F0E8]/75 hover:border-[#B5A48B]"
                      : "border-[#9B8B6E]/35 text-[#686157] hover:text-[#1C1C1E]"
                }`}
              >
                <Minimize2 size={12} />
                <span>Rajasthan Corridor</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode("world")}
                className={`px-3.5 py-2 rounded-[2px] text-[10.5px] uppercase tracking-[0.2em] font-medium border transition-colors inline-flex items-center gap-1.5 ${
                  viewMode === "world"
                    ? isCharcoal
                      ? "bg-[#F5F0E8] text-[#1C1C1E] border-[#F5F0E8]"
                      : "bg-[#1C1C1E] text-[#F5F0E8] border-[#1C1C1E]"
                    : isCharcoal
                      ? "border-[#F5F0E8]/25 text-[#F5F0E8]/75 hover:border-[#B5A48B]"
                      : "border-[#9B8B6E]/35 text-[#686157] hover:text-[#1C1C1E]"
                }`}
              >
                <Globe2 size={12} />
                <span>Global View</span>
              </button>
            </div>
          </div>

          {/* 12-Column Split: 7-col Vector Atlas + 5-col Screening Preview Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Interactive Vector Cartography */}
            <div className="lg:col-span-7 relative rounded-[2px] overflow-hidden border border-[#9B8B6E]/25 bg-[#171816] min-h-[340px] sm:min-h-[440px]">
              {/* Top Coordinate Readout Overlay */}
              <div className="absolute top-3.5 left-4 z-10 pointer-events-none flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#B5A48B]/90 font-sans">
                <span>{activeCoord.coordLabel}</span>
                <span className="text-[#F5F0E8]/30">|</span>
                <span className="hidden sm:inline text-[#F5F0E8]/60">Drag to pan · Select pin</span>
              </div>

              {/* Zoom & Reset Controls */}
              <div className="absolute bottom-3.5 right-3.5 z-10 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => handleZoom(1.45)}
                  aria-label="Zoom in map"
                  className="w-8 h-8 rounded-[2px] bg-[#1C1C1E]/85 border border-[#9B8B6E]/35 text-[#F5F0E8] hover:border-[#B5A48B] flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <Plus size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(0.7)}
                  aria-label="Zoom out map"
                  className="w-8 h-8 rounded-[2px] bg-[#1C1C1E]/85 border border-[#9B8B6E]/35 text-[#F5F0E8] hover:border-[#B5A48B] flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <Minus size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode("rajasthan")}
                  aria-label="Reset camera view"
                  className="w-8 h-8 rounded-[2px] bg-[#1C1C1E]/85 border border-[#9B8B6E]/35 text-[#F5F0E8] hover:border-[#B5A48B] flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <RotateCcw size={13} />
                </button>
              </div>

              <svg
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                className={`w-full h-full min-h-[340px] sm:min-h-[440px] select-none touch-none ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                role="img"
                aria-label="Interactive Wedding Destinations Atlas"
              >
                {/* Graticule Lat/Lng Hairlines */}
                <path
                  d={graticulePath}
                  fill="none"
                  stroke="rgba(155, 139, 110, 0.12)"
                  strokeWidth={0.6}
                />

                {/* Global Continents */}
                {otherPaths.map((d, idx) => (
                  <path
                    key={`w-${idx}`}
                    d={d}
                    fill="#232421"
                    stroke="rgba(155, 139, 110, 0.22)"
                    strokeWidth={0.65}
                  />
                ))}

                {/* Highlighted India Sanctuary Region */}
                {indiaPaths.map((d, idx) => (
                  <path
                    key={`in-${idx}`}
                    d={d}
                    fill="#2C2A24"
                    stroke="rgba(181, 164, 139, 0.55)"
                    strokeWidth={1.1}
                  />
                ))}

                {/* Global Route Corridors when in World View */}
                {corridorArcs.map((arc) => (
                  <g key={arc.name}>
                    <path
                      d={arc.d}
                      fill="none"
                      stroke="rgba(181, 164, 139, 0.35)"
                      strokeWidth={1}
                      strokeDasharray="3 4"
                    />
                    {arc.pt && (
                      <g transform={`translate(${arc.pt[0]}, ${arc.pt[1]})`}>
                        <circle r={2.5} fill="#6B7C5E" />
                        <text
                          x={6}
                          y={3}
                          fill="rgba(245, 240, 232, 0.6)"
                          fontSize={9}
                          letterSpacing="0.14em"
                          className="uppercase font-sans"
                        >
                          {arc.name}
                        </text>
                      </g>
                    )}
                  </g>
                ))}

                {/* Destination Sanctuary Pins */}
                {destinations.map((city) => {
                  const meta = CITY_COORDS[city.id];
                  if (!meta) return null;
                  const projected = projection([meta.lng, meta.lat]);
                  if (!projected) return null;
                  const [px, py] = projected;
                  if (px < -30 || px > VIEW_W + 30 || py < -30 || py > VIEW_H + 30) {
                    return null;
                  }
                  const isActive = city.id === selectedCity.id;
                  const labelOffset =
                    meta.labelSide === "left"
                      ? { x: -12, y: 3, anchor: "end" as const }
                      : meta.labelSide === "top"
                        ? { x: 0, y: -12, anchor: "middle" as const }
                        : meta.labelSide === "bottom"
                          ? { x: 0, y: 18, anchor: "middle" as const }
                          : { x: 12, y: 3, anchor: "start" as const };

                  return (
                    <g
                      key={city.id}
                      data-pin="true"
                      transform={`translate(${px}, ${py})`}
                      onClick={() => handleSelectCity(city.id)}
                      className="cursor-pointer group/pin"
                    >
                      {/* Accessible Hit Area */}
                      <circle r={18} fill="transparent" />

                      {/* Subtle Active Ring */}
                      {isActive && (
                        <circle
                          r={12}
                          fill="rgba(181, 164, 139, 0.14)"
                          stroke="rgba(181, 164, 139, 0.7)"
                          strokeWidth={1}
                        />
                      )}

                      {/* Core Sanctuary Dot */}
                      <circle
                        r={isActive ? 4.5 : 3.2}
                        fill={isActive ? "#F5F0E8" : "#B5A48B"}
                        stroke="#1C1C1E"
                        strokeWidth={1.2}
                      />

                      {/* Label */}
                      <text
                        x={labelOffset.x}
                        y={labelOffset.y}
                        textAnchor={labelOffset.anchor}
                        fill={isActive ? "#F5F0E8" : "rgba(245, 240, 232, 0.68)"}
                        fontSize={isActive ? 11.5 : 9.5}
                        fontWeight={isActive ? 600 : 400}
                        letterSpacing="0.16em"
                        className="uppercase font-sans pointer-events-none transition-opacity"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right Screening Card for Selected City */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5 border border-[#9B8B6E]/25 rounded-[2px] p-5 sm:p-7 bg-[#222320] text-[#F5F0E8]">
              <div className="space-y-4">
                {/* Media Preview — Plays City Reel if Available, Else Palace Photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#141513]">
                  {matchingReel?.videoUrl ? (
                    <>
                      <video
                        key={matchingReel.videoUrl}
                        src={matchingReel.videoUrl}
                        poster={matchingReel.imageUrl}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setIsMuted((m) => !m)}
                        aria-label={isMuted ? "Unmute film audio" : "Mute film audio"}
                        className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-full bg-[#1C1C1E]/75 border border-[#F5F0E8]/25 text-[#F5F0E8] flex items-center justify-center hover:border-[#B5A48B] transition-colors"
                      >
                        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      </button>
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#1C1C1E]/75 text-[9.5px] uppercase tracking-[0.2em] text-[#E8D5CC] backdrop-blur-sm">
                        Filmed On Location
                      </span>
                    </>
                  ) : (
                    <Image
                      src={selectedCity.imageUrl}
                      alt={`${selectedCity.name} Wedding Estate`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#B5A48B]">
                    <span>{activeCoord.coordLabel}</span>
                    <span>{selectedCity.hotels.length} Heritage Estates</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-normal text-[#F5F0E8]">
                    {selectedCity.name}
                  </h3>

                  <p className="font-serif italic text-sm text-[#E8D5CC]">
                    {selectedCity.tagline}
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-[#F5F0E8]/75 leading-relaxed line-clamp-3">
                    {selectedCity.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F5F0E8]/10 text-xs text-[#F5F0E8]/65 space-y-1">
                  <p>
                    <span className="text-[#B5A48B]">Featured Venues:</span>{" "}
                    {selectedCity.venues.slice(0, 3).join(" · ")}
                  </p>
                  <p>
                    <span className="text-[#B5A48B]">Best Season:</span>{" "}
                    {selectedCity.bestSeason}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F5F0E8]/15 flex items-center justify-between gap-4">
                <Link
                  href={`/destinations/${selectedCity.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#F5F0E8] text-[#1C1C1E] hover:bg-[#E8D5CC] text-[10.5px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  <span>Explore {selectedCity.name}</span>
                  <ArrowRight size={13} />
                </Link>

                <Link
                  href={`/contact?destination=${selectedCity.id}`}
                  className="text-[11px] uppercase tracking-[0.18em] text-[#B5A48B] hover:text-[#F5F0E8] underline underline-offset-4 transition-colors"
                >
                  Enquire
                </Link>
              </div>
            </div>
          </div>

          {/* City Coordinates Quick Index */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 pt-2 border-t ${
              isCharcoal ? "border-[#F5F0E8]/15" : "border-[#9B8B6E]/20"
            }`}
          >
            {destinations.map((city, idx) => {
              const active = city.id === selectedCity.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => handleSelectCity(city.id)}
                  className={`py-2.5 px-3 text-left transition-colors rounded-[2px] border-t-2 ${
                    active
                      ? isCharcoal
                        ? "border-[#B5A48B] bg-[#F5F0E8]/[0.06] text-[#F5F0E8]"
                        : "border-[#1C1C1E] bg-[#9B8B6E]/10 text-[#1C1C1E]"
                      : isCharcoal
                        ? "border-transparent text-[#F5F0E8]/60 hover:text-[#F5F0E8]"
                        : "border-transparent text-[#686157] hover:text-[#1C1C1E]"
                  }`}
                >
                  <span className="text-[9.5px] font-serif italic block text-[#B5A48B]">
                    0{idx + 1}
                  </span>
                  <span className="text-xs uppercase tracking-[0.15em] font-medium block truncate">
                    {city.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
};
