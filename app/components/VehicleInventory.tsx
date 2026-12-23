"use client";

import { useEffect, useState } from "react";

type Vehicle = {
  id: string;
  title: string;
  make: string | null;
  model: string | null;
  year: number | null;
  price: number | string | null;
  currency: string;
  vehicle_condition: "new" | "used";
  vehicle_type: string | null;
  mileage_km: number | null;
  transmission: string | null;
  fuel_type: string | null;
  image_urls: string[] | null;
  is_featured: boolean;
};

function displayPrice(price: number | string | null, currency: string) {
  if (price === null || price === "") return "Price on request";

  const numericPrice = Number(price);
  if (!Number.isFinite(numericPrice)) return "Price on request";

  return currency + " " + Math.round(numericPrice).toLocaleString("en-US");
}

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const photo = vehicle.image_urls?.[0] || "/dansales-hero.webp";
  const condition = vehicle.vehicle_condition === "new" ? "BRAND NEW" : "PRE-OWNED";
  const vehicleName =
    [vehicle.year, vehicle.make, vehicle.model].filter(Boolean).join(" ") || vehicle.title;
  const details = [
    vehicle.mileage_km !== null ? vehicle.mileage_km.toLocaleString("en-US") + " km" : null,
    vehicle.transmission,
    vehicle.fuel_type,
  ].filter(Boolean);

  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-[#101923] transition hover:-translate-y-1 hover:border-[#42D6C0]/50">
      <div className="relative h-52 overflow-hidden bg-[#080E15]">
        <img src={photo} alt={vehicle.title} className="h-full w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold tracking-wider text-[#42D6C0]">
          {condition}
        </span>
        {vehicle.is_featured && (
          <span className="absolute right-3 top-3 rounded-full bg-[#42D6C0] px-3 py-1 text-[10px] font-black text-black">
            FEATURED
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-bold">{vehicleName}</h3>
        <p className="mt-1 text-xs text-slate-400">{vehicle.title}</p>
        {details.length > 0 && (
          <p className="mt-3 text-xs text-slate-400">{details.join(" · ")}</p>
        )}
        <p className="mt-4 text-sm font-black text-[#42D6C0]">
          {displayPrice(vehicle.price, vehicle.currency || "RWF")}
        </p>
        <a
          href={
            "https://wa.me/250791831378?text=" +
            encodeURIComponent("Hello DANSales, I am interested in " + vehicle.title + ". Please share more details.")
          }
          className="mt-5 inline-block text-xs font-bold text-white hover:text-[#42D6C0]"
        >
          ENQUIRE ABOUT THIS VEHICLE →
        </a>
      </div>
    </article>
  );
}

export default function VehicleInventory() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInventory() {
      try {
        const response = await fetch("/api/vehicles?limit=8", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Inventory request failed");
        }

        const result = (await response.json()) as { vehicles?: Vehicle[] };
        setVehicles(Array.isArray(result.vehicles) ? result.vehicles : []);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Could not load DANSales inventory:", error);
          setFailed(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadInventory();
    return () => controller.abort();
  }, []);

  return (
    <section className="mx-auto max-w-[1400px] px-5 pt-20 lg:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#42D6C0]">
            LIVE FROM OUR INVENTORY
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">Available Vehicles</h2>
          <p className="mt-3 text-sm text-slate-400">
            Vehicles published by DANSales appear here automatically.
          </p>
        </div>
        <a
          href="https://wa.me/250791831378"
          className="text-sm font-bold text-[#42D6C0] hover:text-white"
        >
          Ask about a vehicle →
        </a>
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading vehicle inventory">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-72 animate-pulse rounded-xl border border-white/10 bg-[#101923]" />
          ))}
        </div>
      ) : failed ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#101923] px-6 py-10 text-center">
          <p className="text-lg font-bold">We could not load the vehicle listings.</p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-400">
            Please contact our team for the latest available vehicles.
          </p>
          <a
            href="https://wa.me/250791831378"
            className="mt-5 inline-flex rounded-full bg-[#42D6C0] px-6 py-3 text-sm font-bold text-black hover:bg-white"
          >
            ENQUIRE ON WHATSAPP →
          </a>
        </div>
      ) : vehicles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#101923] px-6 py-10 text-center">
          <p className="text-lg font-bold">Our next arrivals are being prepared.</p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-400">
            Contact DANSales for current availability. Newly published vehicles will appear in this section.
          </p>
          <a
            href="https://wa.me/250791831378"
            className="mt-5 inline-flex rounded-full bg-[#42D6C0] px-6 py-3 text-sm font-bold text-black hover:bg-white"
          >
            ENQUIRE ON WHATSAPP →
          </a>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      )}
    </section>
  );
}
