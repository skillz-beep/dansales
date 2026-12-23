import { getSupabaseRestConfig } from "@/lib/supabase/rest";

type VehicleRow = {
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

export async function GET(request: Request) {
  const config = getSupabaseRestConfig();

  if (!config) {
    return Response.json(
      { message: "Vehicle inventory is not configured.", vehicles: [] },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const requestUrl = new URL(request.url);
  const requestedLimit = Number(requestUrl.searchParams.get("limit") || "8");
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(12, Math.max(1, Math.floor(requestedLimit)))
    : 8;

  const query = new URLSearchParams({
    select:
      "id,title,make,model,year,price,currency,vehicle_condition,vehicle_type,mileage_km,transmission,fuel_type,image_urls,is_featured",
    is_published: "eq.true",
    status: "eq.available",
    order: "is_featured.desc,created_at.desc",
    limit: String(limit),
  });

  try {
    const response = await fetch(config.url + "/rest/v1/vehicles?" + query.toString(), {
      method: "GET",
      headers: {
        apikey: config.publishableKey,
        Authorization: "Bearer " + config.publishableKey,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Supabase vehicle inventory returned:", response.status);
      return Response.json(
        { message: "Could not load vehicle inventory.", vehicles: [] },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }

    const vehicles = (await response.json()) as VehicleRow[];
    return Response.json(
      { vehicles: Array.isArray(vehicles) ? vehicles : [] },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Supabase vehicle inventory request failed:", error);
    return Response.json(
      { message: "Vehicle inventory is temporarily unavailable.", vehicles: [] },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
