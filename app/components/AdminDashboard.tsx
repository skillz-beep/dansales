"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";

type VehicleStatus = "available" | "reserved" | "sold";
type VehicleCondition = "new" | "used";

type Vehicle = {
  id: string;
  title: string;
  make: string | null;
  model: string | null;
  year: number | null;
  vehicle_condition: VehicleCondition;
  vehicle_type: string | null;
  price: number | string | null;
  currency: string;
  mileage_km: number | null;
  transmission: string | null;
  fuel_type: string | null;
  description: string | null;
  image_urls: string[] | null;
  status: VehicleStatus;
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
};

type Enquiry = {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  vehicle_condition: string | null;
  vehicle_type: string | null;
  message: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
};

type VehicleForm = {
  title: string;
  make: string;
  model: string;
  year: string;
  vehicle_condition: VehicleCondition;
  vehicle_type: string;
  price: string;
  currency: string;
  mileage_km: string;
  transmission: string;
  fuel_type: string;
  description: string;
  status: VehicleStatus;
  is_published: boolean;
  is_featured: boolean;
};

const APPROVED_ADMIN_EMAIL = "danmuneza3@gmail.com";

const emptyForm: VehicleForm = {
  title: "",
  make: "",
  model: "",
  year: "",
  vehicle_condition: "used",
  vehicle_type: "SUV / 4x4",
  price: "",
  currency: "RWF",
  mileage_km: "",
  transmission: "Automatic",
  fuel_type: "Petrol",
  description: "",
  status: "available",
  is_published: true,
  is_featured: false,
};

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#080E15] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#42D6C0]";
const labelClass = "mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400";
const buttonClass =
  "inline-flex items-center justify-center rounded-full bg-[#42D6C0] px-5 py-3 text-xs font-black text-[#061015] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50";

function createSupabaseClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase website settings are missing. Please contact the site administrator.");
  }
  return createClient(url, key, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  });
}

function formatPrice(price: number | string | null, currency: string) {
  if (price === null || price === "") return "Price on request";
  const parsed = Number(price);
  return Number.isFinite(parsed) ? currency + " " + Math.round(parsed).toLocaleString("en-US") : "Price on request";
}

function toForm(vehicle: Vehicle): VehicleForm {
  return {
    title: vehicle.title || "",
    make: vehicle.make || "",
    model: vehicle.model || "",
    year: vehicle.year ? String(vehicle.year) : "",
    vehicle_condition: vehicle.vehicle_condition,
    vehicle_type: vehicle.vehicle_type || "",
    price: vehicle.price === null ? "" : String(vehicle.price),
    currency: vehicle.currency || "RWF",
    mileage_km: vehicle.mileage_km === null ? "" : String(vehicle.mileage_km),
    transmission: vehicle.transmission || "",
    fuel_type: vehicle.fuel_type || "",
    description: vehicle.description || "",
    status: vehicle.status,
    is_published: vehicle.is_published,
    is_featured: vehicle.is_featured,
  };
}

export default function AdminDashboard() {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState("danmuneza3@gmail.com");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [loginBusy, setLoginBusy] = useState(false);
  const [activeTab, setActiveTab] = useState<"vehicles" | "enquiries">("vehicles");
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [dataBusy, setDataBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [form, setForm] = useState<VehicleForm>(emptyForm);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [notice, setNotice] = useState<{ text: string; success: boolean } | null>(null);

  useEffect(() => {
    let mounted = true;
    let subscription: { unsubscribe: () => void } | null = null;

    try {
      const client = createSupabaseClient();
      if (mounted) setSupabase(client);

      client.auth.getUser().then(({ data, error }) => {
        if (!mounted) return;
        if (!error) setUser(data.user);
        setCheckingSession(false);
      }).catch(() => {
        if (mounted) setCheckingSession(false);
      });

      const listener = client.auth.onAuthStateChange((_event, session) => {
        if (mounted) setUser(session?.user ?? null);
      });
      subscription = listener.data.subscription;
    } catch (error) {
      setNotice({
        text: error instanceof Error ? error.message : "Could not initialize the admin portal.",
        success: false,
      });
      setCheckingSession(false);
    }

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  const isAdmin = user?.app_metadata?.role === "admin";

  async function loadDashboard() {
    if (!supabase || !isAdmin) return;
    setDataBusy(true);
    setNotice(null);

    const [vehicleResult, enquiryResult] = await Promise.all([
      supabase.from("vehicles").select("*").order("created_at", { ascending: false }),
      supabase.from("enquiries").select("*").order("created_at", { ascending: false }).limit(100),
    ]);

    if (vehicleResult.error) {
      setNotice({ text: "Could not load vehicles: " + vehicleResult.error.message, success: false });
    } else {
      setVehicles((vehicleResult.data || []) as Vehicle[]);
    }

    if (enquiryResult.error) {
      setNotice((current) => current || {
        text: "Could not load enquiries: " + enquiryResult.error.message,
        success: false,
      });
    } else {
      setEnquiries((enquiryResult.data || []) as Enquiry[]);
    }

    setDataBusy(false);
  }

  useEffect(() => {
    if (isAdmin) void loadDashboard();
    // Data is loaded after a user with the server-assigned admin role is verified.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, supabase]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setLoginBusy(true);
    setNotice(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setNotice({ text: error.message, success: false });
    } else if (data.user?.app_metadata?.role !== "admin") {
      setNotice({
        text: "This account is not an administrator. Ask the DANSales owner to grant the admin role in Supabase.",
        success: false,
      });
    } else {
      setUser(data.user);
      setPassword("");
      setNotice({ text: "Welcome to the DANSales admin dashboard.", success: true });
    }

    setLoginBusy(false);
  }

  async function handleSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    if (email.trim().toLowerCase() !== APPROVED_ADMIN_EMAIL) {
      setNotice({
        text: "Admin registration is restricted to " + APPROVED_ADMIN_EMAIL + ".",
        success: false,
      });
      return;
    }

    if (password.length < 12) {
      setNotice({
        text: "Use a password with at least 12 characters.",
        success: false,
      });
      return;
    }

    setLoginBusy(true);
    setNotice(null);

    const { data, error } = await supabase.auth.signUp({
      email: APPROVED_ADMIN_EMAIL,
      password,
      options: {
        emailRedirectTo: window.location.origin + "/admin",
      },
    });

    if (error) {
      setNotice({ text: error.message, success: false });
    } else {
      setPassword("");
      setAuthMode("signin");

      if (data.session && data.user?.app_metadata?.role === "admin") {
        setUser(data.user);
        setNotice({
          text: "Administrator account created. You are now signed in.",
          success: true,
        });
      } else {
        setNotice({
          text: "Account created. Check " + APPROVED_ADMIN_EMAIL + " for the confirmation email, confirm the address, then sign in here. Supabase assigns administrator access automatically to this approved email.",
          success: true,
        });
      }
    }

    setLoginBusy(false);
  }

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setVehicles([]);
    setEnquiries([]);
    setNotice({ text: "You have been signed out.", success: true });
  }

  function openNewVehicle() {
    setEditing(null);
    setForm(emptyForm);
    setNewImages([]);
    setFormOpen(true);
    setNotice(null);
  }

  function openEditVehicle(vehicle: Vehicle) {
    setEditing(vehicle);
    setForm(toForm(vehicle));
    setNewImages([]);
    setFormOpen(true);
    setNotice(null);
  }

  async function uploadImages(files: File[], vehicleId: string): Promise<string[]> {
    if (!supabase) throw new Error("Admin session is not available.");
    const publicUrls: string[] = [];

    for (const file of files) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        throw new Error("Use JPG, PNG or WEBP images only.");
      }
      if (file.size > 10 * 1024 * 1024) {
        throw new Error("Each vehicle photo must be 10 MB or smaller.");
      }

      const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = vehicleId + "/" + crypto.randomUUID() + "." + extension;
      const { error } = await supabase.storage.from("vehicle-images").upload(path, file, {
        cacheControl: "3600",
        contentType: file.type,
        upsert: false,
      });

      if (error) throw new Error("Photo upload failed: " + error.message);

      const { data } = supabase.storage.from("vehicle-images").getPublicUrl(path);
      publicUrls.push(data.publicUrl);
    }

    return publicUrls;
  }

  async function handleSaveVehicle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    if (!form.title.trim()) {
      setNotice({ text: "Enter a vehicle title before saving.", success: false });
      return;
    }

    if (form.price && (!Number.isFinite(Number(form.price)) || Number(form.price) < 0)) {
      setNotice({ text: "Enter a valid vehicle price.", success: false });
      return;
    }

    setSaving(true);
    setNotice(null);

    try {
      const vehicleId = editing?.id ?? crypto.randomUUID();
      const newUrls = await uploadImages(newImages, vehicleId);
      const imageUrls = [...(editing?.image_urls || []), ...newUrls];

      const payload = {
        title: form.title.trim(),
        make: form.make.trim() || null,
        model: form.model.trim() || null,
        year: form.year ? Number(form.year) : null,
        vehicle_condition: form.vehicle_condition,
        vehicle_type: form.vehicle_type.trim() || null,
        price: form.price ? Number(form.price) : null,
        currency: form.currency.trim().toUpperCase() || "RWF",
        mileage_km: form.mileage_km ? Number(form.mileage_km) : null,
        transmission: form.transmission.trim() || null,
        fuel_type: form.fuel_type.trim() || null,
        description: form.description.trim() || null,
        image_urls: imageUrls,
        status: form.status,
        is_published: form.is_published,
        is_featured: form.is_featured,
        updated_at: new Date().toISOString(),
      };

      const result = editing
        ? await supabase.from("vehicles").update(payload).eq("id", editing.id)
        : await supabase.from("vehicles").insert({ id: vehicleId, ...payload });

      if (result.error) throw new Error(result.error.message);

      setNotice({
        text: editing ? "Vehicle details updated successfully." : "Vehicle added successfully.",
        success: true,
      });
      setFormOpen(false);
      setEditing(null);
      setForm(emptyForm);
      setNewImages([]);
      await loadDashboard();
    } catch (error) {
      setNotice({
        text: error instanceof Error ? error.message : "Could not save this vehicle.",
        success: false,
      });
    } finally {
      setSaving(false);
    }
  }

  async function changeVehicleStatus(vehicle: Vehicle, status: VehicleStatus) {
    if (!supabase) return;
    const { error } = await supabase.from("vehicles").update({ status }).eq("id", vehicle.id);
    if (error) {
      setNotice({ text: "Could not update availability: " + error.message, success: false });
      return;
    }
    setNotice({ text: vehicle.title + " is now marked " + status + ".", success: true });
    await loadDashboard();
  }

  async function togglePublished(vehicle: Vehicle) {
    if (!supabase) return;
    const { error } = await supabase.from("vehicles")
      .update({ is_published: !vehicle.is_published })
      .eq("id", vehicle.id);
    if (error) {
      setNotice({ text: "Could not change listing visibility: " + error.message, success: false });
      return;
    }
    await loadDashboard();
  }

  async function deleteVehicle(vehicle: Vehicle) {
    if (!supabase) return;
    const confirmed = window.confirm("Delete " + vehicle.title + "? This cannot be undone.");
    if (!confirmed) return;

    const { error } = await supabase.from("vehicles").delete().eq("id", vehicle.id);
    if (error) {
      setNotice({ text: "Could not delete vehicle: " + error.message, success: false });
      return;
    }
    setNotice({ text: vehicle.title + " has been deleted.", success: true });
    await loadDashboard();
  }

  async function updateEnquiryStatus(enquiry: Enquiry, status: Enquiry["status"]) {
    if (!supabase) return;
    const { error } = await supabase.from("enquiries").update({ status }).eq("id", enquiry.id);
    if (error) {
      setNotice({ text: "Could not update enquiry: " + error.message, success: false });
      return;
    }
    await loadDashboard();
  }

  const availableCount = useMemo(
    () => vehicles.filter((vehicle) => vehicle.status === "available" && vehicle.is_published).length,
    [vehicles],
  );
  const newEnquiryCount = useMemo(
    () => enquiries.filter((enquiry) => enquiry.status === "new").length,
    [enquiries],
  );

  return (
    <main className="min-h-screen bg-[#070B10] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white p-1">
              <img src="/dansales-brandmark.png" alt="" className="h-full w-full object-contain" />
            </span>
            <span>
              <span className="block text-sm font-black tracking-wide">DANSales</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#42D6C0]">Admin Portal</span>
            </span>
          </a>
          <a href="/" className="text-xs font-bold text-slate-400 transition hover:text-[#42D6C0]">← View website</a>
        </div>

        {notice && (
          <div className={
            "mb-6 rounded-xl border px-4 py-3 text-sm " +
            (notice.success
              ? "border-[#42D6C0]/30 bg-[#42D6C0]/10 text-[#77E5D4]"
              : "border-orange-400/30 bg-orange-400/10 text-orange-200")
          }>
            {notice.text}
          </div>
        )}

        {checkingSession ? (
          <div className="rounded-2xl border border-white/10 bg-[#101923] p-10 text-center text-slate-400">
            Checking administrator session…
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-[#101923] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#42D6C0]">SECURE ACCESS</p>
            <h1 className="mt-3 text-3xl font-black">{authMode === "signin" ? "Admin sign in" : "Create admin account"}</h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              {authMode === "signin"
                ? "Sign in with the DANSales administrator account."
                : "The first admin account is restricted to " + APPROVED_ADMIN_EMAIL + ". Verify that email address to activate access."}
            </p>
            <form onSubmit={authMode === "signin" ? handleLogin : handleSignUp} className="mt-8 space-y-5">
              <div>
                <label className={labelClass} htmlFor="admin-email">Email address</label>
                <input
                  id="admin-email"
                  className={inputClass}
                  type="email"
                  autoComplete="username"
                  required
                  readOnly={authMode === "signup"}
                  value={authMode === "signup" ? APPROVED_ADMIN_EMAIL : email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@example.com"
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  className={inputClass}
                  type="password"
                  autoComplete="current-password"
                  required
                  minLength={authMode === "signup" ? 12 : 1}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={authMode === "signup" ? "Create a password (12+ characters)" : "Your password"}
                />
              </div>
              <button className={buttonClass + " w-full"} type="submit" disabled={loginBusy || !supabase}>
                {loginBusy
                  ? authMode === "signin" ? "SIGNING IN…" : "CREATING ACCOUNT…"
                  : authMode === "signin" ? "SIGN IN →" : "CREATE ADMIN ACCOUNT →"}
              </button>
            </form>
            <button
              type="button"
              onClick={() => {
                setAuthMode(authMode === "signin" ? "signup" : "signin");
                setPassword("");
                setNotice(null);
              }}
              className="mt-5 w-full text-center text-xs font-bold text-[#42D6C0] transition hover:text-white"
            >
              {authMode === "signin" ? "Create the first admin account" : "Already registered? Sign in"}
            </button>
            <p className="mt-6 text-xs leading-6 text-slate-500">
              Only {APPROVED_ADMIN_EMAIL} is allowed to register as the first administrator. Vehicle-management access is enforced by Supabase Auth and Row Level Security.
            </p>
          </div>
        ) : !isAdmin ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-orange-400/20 bg-[#101923] p-8 text-center">
            <h1 className="text-2xl font-black">Administrator access required</h1>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              This account is signed in, but it does not have the DANSales administrator role.
            </p>
            <button onClick={handleLogout} className={buttonClass + " mt-6"}>SIGN OUT</button>
          </div>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#42D6C0]">MANAGE YOUR SHOWROOM</p>
                <h1 className="mt-2 text-3xl font-black sm:text-4xl">Dashboard</h1>
                <p className="mt-2 text-sm text-slate-400">Signed in as {user.email}</p>
              </div>
              <button onClick={handleLogout} className="rounded-full border border-white/15 px-5 py-3 text-xs font-bold text-slate-300 transition hover:border-white hover:text-white">
                SIGN OUT
              </button>
            </div>

            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#101923] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Total listings</p>
                <p className="mt-2 text-3xl font-black">{vehicles.length}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#101923] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Published & available</p>
                <p className="mt-2 text-3xl font-black text-[#42D6C0]">{availableCount}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#101923] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">New enquiries</p>
                <p className="mt-2 text-3xl font-black">{newEnquiryCount}</p>
              </div>
            </div>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-2 rounded-full border border-white/10 bg-[#101923] p-1">
                <button
                  onClick={() => setActiveTab("vehicles")}
                  className={"rounded-full px-5 py-2.5 text-xs font-bold " + (activeTab === "vehicles" ? "bg-[#42D6C0] text-black" : "text-slate-400 hover:text-white")}
                >
                  VEHICLES ({vehicles.length})
                </button>
                <button
                  onClick={() => setActiveTab("enquiries")}
                  className={"rounded-full px-5 py-2.5 text-xs font-bold " + (activeTab === "enquiries" ? "bg-[#42D6C0] text-black" : "text-slate-400 hover:text-white")}
                >
                  ENQUIRIES ({enquiries.length})
                </button>
              </div>
              {activeTab === "vehicles" && (
                <button onClick={openNewVehicle} className={buttonClass}>+ ADD VEHICLE</button>
              )}
              {activeTab === "enquiries" && (
                <button onClick={() => void loadDashboard()} className="rounded-full border border-white/15 px-5 py-3 text-xs font-bold text-white hover:border-[#42D6C0]">
                  REFRESH
                </button>
              )}
            </div>

            {formOpen && activeTab === "vehicles" && (
              <form onSubmit={handleSaveVehicle} className="mb-8 rounded-2xl border border-[#42D6C0]/25 bg-[#101923] p-5 sm:p-8">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#42D6C0]">{editing ? "UPDATE LISTING" : "NEW LISTING"}</p>
                    <h2 className="mt-2 text-2xl font-black">{editing ? "Edit vehicle" : "Add a vehicle"}</h2>
                  </div>
                  <button type="button" onClick={() => setFormOpen(false)} className="text-xs font-bold text-slate-400 hover:text-white">CANCEL ✕</button>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className={labelClass} htmlFor="vehicle-title">Listing title *</label>
                    <input id="vehicle-title" className={inputClass} required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Toyota Land Cruiser V8" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-make">Make</label>
                    <input id="vehicle-make" className={inputClass} value={form.make} onChange={(e) => setForm({ ...form, make: e.target.value })} placeholder="Toyota" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-model">Model</label>
                    <input id="vehicle-model" className={inputClass} value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} placeholder="Land Cruiser V8" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-year">Year</label>
                    <input id="vehicle-year" className={inputClass} type="number" min="1950" max="2100" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="2022" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-condition">Condition</label>
                    <select id="vehicle-condition" className={inputClass} value={form.vehicle_condition} onChange={(e) => setForm({ ...form, vehicle_condition: e.target.value as VehicleCondition })}>
                      <option value="new">Brand new</option>
                      <option value="used">Pre-owned / used</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-type">Vehicle type</label>
                    <select id="vehicle-type" className={inputClass} value={form.vehicle_type} onChange={(e) => setForm({ ...form, vehicle_type: e.target.value })}>
                      <option>SUV / 4x4</option><option>Sedan</option><option>Pickup Truck</option><option>Hatchback</option><option>Coupe</option><option>Van / Minibus</option><option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-price">Price</label>
                    <input id="vehicle-price" className={inputClass} type="number" min="0" step="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="45000000" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-currency">Currency</label>
                    <select id="vehicle-currency" className={inputClass} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
                      <option>RWF</option><option>USD</option><option>EUR</option><option>KES</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-mileage">Mileage (km)</label>
                    <input id="vehicle-mileage" className={inputClass} type="number" min="0" value={form.mileage_km} onChange={(e) => setForm({ ...form, mileage_km: e.target.value })} placeholder="45000" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-transmission">Transmission</label>
                    <select id="vehicle-transmission" className={inputClass} value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })}>
                      <option>Automatic</option><option>Manual</option><option>CVT</option><option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-fuel">Fuel type</label>
                    <select id="vehicle-fuel" className={inputClass} value={form.fuel_type} onChange={(e) => setForm({ ...form, fuel_type: e.target.value })}>
                      <option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option><option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="vehicle-status">Availability</label>
                    <select id="vehicle-status" className={inputClass} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as VehicleStatus })}>
                      <option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className={labelClass} htmlFor="vehicle-description">Description / extra details</label>
                    <textarea id="vehicle-description" className={inputClass + " min-h-28 resize-y"} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the vehicle, its features, service history, and other important details." />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className={labelClass} htmlFor="vehicle-images">Vehicle photos (JPG, PNG or WEBP; up to 10 MB each)</label>
                    <input id="vehicle-images" className={inputClass + " file:mr-4 file:rounded-full file:border-0 file:bg-[#42D6C0] file:px-4 file:py-2 file:text-xs file:font-bold file:text-black"} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => setNewImages(Array.from(e.target.files || []))} />
                    {newImages.length > 0 && <p className="mt-2 text-xs text-[#42D6C0]">{newImages.length} photo(s) selected.</p>}
                    {(editing?.image_urls || []).length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-3">
                        {editing?.image_urls?.map((url) => <img key={url} src={url} alt="Current vehicle" className="h-20 w-28 rounded-lg border border-white/10 object-cover" />)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-6">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="accent-[#42D6C0]" />
                    Publish on public website
                  </label>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="accent-[#42D6C0]" />
                    Mark as featured
                  </label>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="submit" disabled={saving} className={buttonClass}>{saving ? "SAVING VEHICLE…" : editing ? "SAVE CHANGES →" : "ADD VEHICLE →"}</button>
                  <button type="button" onClick={() => setFormOpen(false)} className="rounded-full border border-white/15 px-6 py-3 text-xs font-bold text-slate-300 hover:text-white">CANCEL</button>
                </div>
              </form>
            )}

            {dataBusy ? (
              <div className="rounded-2xl border border-white/10 bg-[#101923] p-10 text-center text-slate-400">Loading dashboard data…</div>
            ) : activeTab === "vehicles" ? (
              vehicles.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#101923] px-6 py-14 text-center">
                  <h2 className="text-xl font-black">No vehicles yet</h2>
                  <p className="mt-2 text-sm text-slate-400">Add your first vehicle and publish it to the website.</p>
                  <button onClick={openNewVehicle} className={buttonClass + " mt-6"}>+ ADD FIRST VEHICLE</button>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {vehicles.map((vehicle) => (
                    <article key={vehicle.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#101923]">
                      <div className="relative h-48 bg-[#080E15]">
                        <img src={vehicle.image_urls?.[0] || "/dansales-hero.webp"} alt={vehicle.title} className="h-full w-full object-cover" />
                        <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold uppercase text-[#42D6C0]">{vehicle.status}</span>
                        <span className={"absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold " + (vehicle.is_published ? "bg-[#42D6C0] text-black" : "bg-slate-700 text-white")}>{vehicle.is_published ? "PUBLISHED" : "DRAFT"}</span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold">{vehicle.title}</h3>
                        <p className="mt-1 text-xs text-slate-400">{[vehicle.year, vehicle.make, vehicle.model].filter(Boolean).join(" ")}</p>
                        <p className="mt-3 text-sm font-black text-[#42D6C0]">{formatPrice(vehicle.price, vehicle.currency || "RWF")}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          <button onClick={() => openEditVehicle(vehicle)} className="rounded-full border border-white/15 px-4 py-2 text-[10px] font-bold hover:border-[#42D6C0]">EDIT</button>
                          <button onClick={() => void togglePublished(vehicle)} className="rounded-full border border-white/15 px-4 py-2 text-[10px] font-bold hover:border-[#42D6C0]">{vehicle.is_published ? "UNPUBLISH" : "PUBLISH"}</button>
                          <select aria-label={"Availability for " + vehicle.title} value={vehicle.status} onChange={(e) => void changeVehicleStatus(vehicle, e.target.value as VehicleStatus)} className="rounded-full border border-white/15 bg-[#080E15] px-3 py-2 text-[10px] font-bold text-white">
                            <option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option>
                          </select>
                          <button onClick={() => void deleteVehicle(vehicle)} className="rounded-full border border-red-400/30 px-4 py-2 text-[10px] font-bold text-red-300 hover:bg-red-400/10">DELETE</button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )
            ) : (
              enquiries.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#101923] px-6 py-14 text-center">
                  <h2 className="text-xl font-black">No enquiries yet</h2>
                  <p className="mt-2 text-sm text-slate-400">Customer enquiries sent from the website will appear here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((enquiry) => (
                    <article key={enquiry.id} className="rounded-2xl border border-white/10 bg-[#101923] p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold">{enquiry.full_name}</h3>
                          <p className="mt-1 text-xs text-slate-400">{enquiry.phone} {enquiry.email ? " · " + enquiry.email : ""}</p>
                          <p className="mt-2 text-xs text-slate-500">{[enquiry.vehicle_condition, enquiry.vehicle_type].filter(Boolean).join(" · ")}</p>
                        </div>
                        <select aria-label={"Enquiry status for " + enquiry.full_name} value={enquiry.status} onChange={(e) => void updateEnquiryStatus(enquiry, e.target.value as Enquiry["status"])} className="rounded-full border border-white/15 bg-[#080E15] px-4 py-2 text-xs font-bold text-white">
                          <option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option>
                        </select>
                      </div>
                      {enquiry.message && <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-slate-300">{enquiry.message}</p>}
                      <p className="mt-3 text-[10px] text-slate-500">{new Date(enquiry.created_at).toLocaleString()}</p>
                    </article>
                  ))}
                </div>
              )
            )}
          </>
        )}
      </div>
    </main>
  );
}
