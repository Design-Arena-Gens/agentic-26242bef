"use client";

import { useMemo, useState } from "react";
import { SolarSystemCanvas } from "./SolarSystemCanvas";
import { Planet, planets } from "./data";

const formatRotation = (hours: number) => {
  const absHours = Math.abs(hours);
  const direction = hours < 0 ? "retrograde" : "prograde";
  if (absHours >= 24) {
    const days = absHours / 24;
    return `${days.toFixed(1)} days (${direction})`;
  }
  return `${absHours.toFixed(1)} hours (${direction})`;
};

export function SolarSystemApp() {
  const [speedMultiplier, setSpeedMultiplier] = useState(120);
  const [showOrbits, setShowOrbits] = useState(true);
  const [selectedPlanet, setSelectedPlanet] = useState<Planet>(planets[2]);

  const speedLabel = useMemo(() => `${speedMultiplier.toFixed(0)} Earth days / second`, [speedMultiplier]);

  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(14,165,233,0.2),_transparent_55%)]" />
      </div>

      <header className="mx-auto w-full max-w-6xl px-6 pb-4 pt-16 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-sky-400">Interactive Explorer</p>
            <h1 className="mt-2 text-4xl font-semibold text-white md:text-5xl">Solar System Simulator</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Orbit through a miniature version of our cosmic neighborhood. Adjust time, highlight planets, and learn how they move around the
              Sun in real-time 3D.
            </p>
          </div>
          <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300 md:w-72">
            <span className="text-xs uppercase tracking-widest text-slate-500">Simulation Speed</span>
            <label className="flex flex-col gap-2">
              <input
                type="range"
                min={30}
                max={400}
                value={speedMultiplier}
                onChange={(event) => setSpeedMultiplier(Number(event.target.value))}
                className="w-full accent-sky-400"
              />
              <span className="text-base font-medium text-white">{speedLabel}</span>
            </label>
            <label className="flex items-center justify-between">
              <span>Show orbital paths</span>
              <button
                type="button"
                onClick={() => setShowOrbits((value) => !value)}
                className={`relative h-6 w-12 rounded-full transition-colors ${showOrbits ? "bg-sky-500" : "bg-slate-700"}`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${showOrbits ? "translate-x-6" : "translate-x-1"}`}
                />
              </button>
            </label>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 pb-16 md:px-10">
        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="aspect-video overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-950/70 shadow-xl">
            <SolarSystemCanvas
              planets={planets}
              speedMultiplier={speedMultiplier}
              showOrbits={showOrbits}
              selectedPlanet={selectedPlanet?.name}
              onSelectPlanet={(planetName) => {
                const planet = planets.find((item) => item.name === planetName);
                if (planet) setSelectedPlanet(planet);
              }}
            />
          </div>
          <aside className="flex flex-col gap-5 rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Planetary briefing</p>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-xl font-semibold text-white">{selectedPlanet.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{selectedPlanet.description}</p>
              <dl className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-300">
                <div>
                  <dt className="text-xs uppercase text-slate-500">Distance from Sun</dt>
                  <dd className="text-base font-medium text-white">{selectedPlanet.distance.toLocaleString()} million km</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase text-slate-500">Orbital period</dt>
                  <dd className="text-base font-medium text-white">{selectedPlanet.orbitalPeriod.toLocaleString()} Earth days</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase text-slate-500">Day length</dt>
                  <dd className="text-base font-medium text-white">{formatRotation(selectedPlanet.rotationPeriod)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase text-slate-500">Radius vs Earth</dt>
                  <dd className="text-base font-medium text-white">{selectedPlanet.radius.toFixed(2)} × Earth</dd>
                </div>
              </dl>
            </div>
            <p className="text-sm text-slate-400">
              Tap or hover on a planet to focus. Use drag to orbit, pinch or scroll to zoom. Simulation speed controls how fast planets sweep through
              their orbits relative to Earth days.
            </p>
          </aside>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Fleet overview</h2>
              <p className="text-sm text-slate-400">
                Compare orbital distances using astronomical units (AU) where 1 AU is the average Sun–Earth distance.
              </p>
            </div>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {planets.map((planet) => {
              const isActive = planet.name === selectedPlanet.name;
              const au = planet.distance / 149.6;
              return (
                <li key={planet.name}>
                  <button
                    type="button"
                    onClick={() => setSelectedPlanet(planet)}
                    className={`flex h-full w-full flex-col gap-3 rounded-2xl border bg-slate-900/70 p-4 text-left transition-all ${
                      isActive ? "border-sky-500/80 shadow-[0_0_35px_rgba(56,189,248,0.25)]" : "border-transparent hover:border-slate-700/80"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm uppercase tracking-widest text-slate-400">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: planet.color }}
                        aria-hidden
                      />
                      {planet.name}
                    </span>
                    <div className="text-lg font-semibold text-white">{au.toFixed(2)} AU</div>
                    <p className="text-sm text-slate-400">{planet.description}</p>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/60 py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-10">
          <span>Solar System data sourced from NASA fact sheets.</span>
          <span>Crafted with Next.js and Three.js.</span>
        </div>
      </footer>
    </div>
  );
}
