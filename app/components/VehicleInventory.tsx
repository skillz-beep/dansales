import { getSupabaseRestConfig } from "@/lib/supabase/rest";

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

async function getVehicles(): Promise<Vehicle[]> {
  const config = getSupabaseRestConfig();

  if (!config) {
    return [];
  }

  const query = new URLSearchParams({
    select:
      "id,title,make,model,year,price,currency,vehicle_condition,vehicle_type,mileage_km,transmission,fuel_type,image_urls,is_featured",
    is_published: "eq.true",
    status: "eq.available",
    order: "is_featured.desc,created_at.desc",
    limit: "8",
  });

  try {
    const response = await fetch(config.url + "/rest/v1/vehicles?" + query.toString(), {
      headers: {
        apikey: config.publishableKey,
        Authorization: "Bearer " + config.publishableKey,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Could not load DANSales vehicle inventory:", response.status);
      return [];
    }

    const data = (await response.json()) as Vehicle[];
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("DANSales inventory request failed:", error);
    return [];
  }
}

function displayPrice(price: number | string | null, currency: string) {
  if (price === null || price === "") {
    return "Price on request";
  }

  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return "Price on request";
  }

  return currency + " " + Math.round(numericPrice).toLocaleString("en-US");
}

export default async function VehicleInventory() {
  const vehicles = await getVehicles();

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

      {vehicles.length === 0 ? (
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
          {vehicles.map((vehicle) => {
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
              <article
                key={vehicle.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#101923] transition hover:-translate-y-1 hover:border-[#42D6C0]/50"
              >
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
          })}
        </div>
      )}
    </section>
  );
}
