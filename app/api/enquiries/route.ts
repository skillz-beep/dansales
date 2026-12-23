import { getSupabaseRestConfig } from "@/lib/supabase/rest";

type EnquiryBody = {
  full_name?: unknown;
  phone?: unknown;
  email?: unknown;
  vehicle_condition?: unknown;
  vehicle_type?: unknown;
  message?: unknown;
  website?: unknown;
};

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: EnquiryBody;

  try {
    body = (await request.json()) as EnquiryBody;
  } catch {
    return Response.json({ message: "Please submit a valid enquiry." }, { status: 400 });
  }

  // A quiet honeypot for basic automated spam.
  if (cleanString(body.website)) {
    return Response.json({ message: "Your enquiry has been received." }, { status: 201 });
  }

  const full_name = cleanString(body.full_name);
  const phone = cleanString(body.phone);
  const email = cleanString(body.email);
  const vehicle_condition = cleanString(body.vehicle_condition).toLowerCase();
  const vehicle_type = cleanString(body.vehicle_type);
  const message = cleanString(body.message);

  if (full_name.length < 2 || full_name.length > 100) {
    return Response.json({ message: "Enter your full name." }, { status: 400 });
  }

  if (phone.length < 7 || phone.length > 30) {
    return Response.json({ message: "Enter a valid phone number." }, { status: 400 });
  }

  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return Response.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  if (vehicle_condition && !["new", "used", "either"].includes(vehicle_condition)) {
    return Response.json({ message: "Choose a valid vehicle condition." }, { status: 400 });
  }

  if (vehicle_type.length > 100 || message.length > 1500) {
    return Response.json({ message: "Some enquiry details are too long." }, { status: 400 });
  }

  const config = getSupabaseRestConfig();

  if (!config) {
    return Response.json(
      { message: "Enquiry service is not configured yet. Please contact us on WhatsApp." },
      { status: 503 },
    );
  }

  const payload = {
    full_name,
    phone,
    email: email || null,
    vehicle_condition: vehicle_condition || null,
    vehicle_type: vehicle_type || null,
    message: message || null,
  };

  try {
    const supabaseResponse = await fetch(config.url + "/rest/v1/enquiries", {
      method: "POST",
      cache: "no-store",
      headers: {
        apikey: config.publishableKey,
        Authorization: "Bearer " + config.publishableKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    });

    if (!supabaseResponse.ok) {
      console.error("Supabase enquiry insert failed:", supabaseResponse.status);
      return Response.json(
        { message: "We could not save your enquiry. Please try WhatsApp instead." },
        { status: 502 },
      );
    }

    return Response.json(
      { message: "Thank you. Your enquiry has been sent to DANSales." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Enquiry service unavailable:", error);
    return Response.json(
      { message: "The enquiry service is temporarily unavailable. Please try WhatsApp." },
      { status: 503 },
    );
  }
}
