import HeroSlider from "./components/HeroSlider";

const phone = "250791831378";

const benefits = [
  {
    icon: "◇",
    title: "Quality Vehicle Choices",
    description: "Explore new and pre-owned vehicle opportunities.",
  },
  {
    icon: "▦",
    title: "Convenient Enquiries",
    description: "Connect with our team about the vehicles you want.",
  },
  {
    icon: "✧",
    title: "Customer Focus",
    description: "We aim to make your vehicle search straightforward.",
  },
  {
    icon: "⌖",
    title: "Kigali Location",
    description: "Visit us at KK 6 Ave, Kigali, Rwanda.",
  },
];

const vehicles = [
  {
    name: "Premium SUVs",
    category: "COMFORT & PERFORMANCE",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
  },
  {
    name: "Luxury Sedans",
    category: "STYLE & ELEGANCE",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900",
  },
  {
    name: "Pickup Trucks",
    category: "POWER & VERSATILITY",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
  },
  {
    name: "Modern Vehicles",
    category: "DISCOVER MORE",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070B10] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070B10]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3 lg:px-10">
          <a href="#" className="shrink-0">
            <img
              src="/dansales-logo.webp"
              alt="DANSales Logo"
              className="h-14 w-auto max-w-[190px] rounded object-contain"
            />
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
            <a href="#" className="text-[#42D6C0]">Home</a>
            <a href="#vehicles" className="transition hover:text-[#42D6C0]">Vehicles</a>
            <a href="#benefits" className="transition hover:text-[#42D6C0]">Why Us</a>
            <a href="#about" className="transition hover:text-[#42D6C0]">About</a>
            <a href="#contact" className="transition hover:text-[#42D6C0]">Contact</a>
          </div>

          <a
            href={`https://wa.me/${phone}`}
            className="hidden rounded-full bg-[#42D6C0] px-6 py-3 text-sm font-bold text-black transition hover:bg-white sm:inline-block"
          >
            Contact Us →
          </a>

          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold">
              ☰ Menu
            </summary>
            <div className="absolute right-0 top-12 flex w-56 flex-col gap-5 rounded-xl border border-white/10 bg-[#101923] p-5 text-sm shadow-2xl">
              <a href="#">Home</a>
              <a href="#vehicles">Vehicles</a>
              <a href="#benefits">Why Us</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              <a href={`https://wa.me/${phone}`} className="font-bold text-[#42D6C0]">
                Contact Us →
              </a>
            </div>
          </details>
        </nav>
      </header>

      <HeroSlider />

      <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
        <div className="rounded-2xl border border-white/10 bg-[#101923] p-6 md:p-10">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-[0.25em] text-[#42D6C0]">
              FIND YOUR NEXT VEHICLE
            </p>
            <h2 className="mt-3 text-3xl font-black">Start Your Search</h2>
            <p className="mt-2 text-sm text-slate-400">
              Tell us what you're looking for and our team will help you.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <label htmlFor="condition" className="mb-2 block text-xs font-bold text-slate-300">
                VEHICLE CONDITION
              </label>
              <select
                id="condition"
                defaultValue=""
                className="w-full rounded-lg border border-white/10 bg-[#080E15] p-4 text-sm text-white outline-none focus:border-[#42D6C0]"
              >
                <option value="" disabled>Select condition</option>
                <option>Brand New</option>
                <option>Used</option>
                <option>Either</option>
              </select>
            </div>

            <div>
              <label htmlFor="type" className="mb-2 block text-xs font-bold text-slate-300">
                VEHICLE TYPE
              </label>
              <select
                id="type"
                defaultValue=""
                className="w-full rounded-lg border border-white/10 bg-[#080E15] p-4 text-sm text-white outline-none focus:border-[#42D6C0]"
              >
                <option value="" disabled>Select vehicle type</option>
                <option>SUV / 4x4</option>
                <option>Sedan</option>
                <option>Pickup Truck</option>
                <option>Hatchback</option>
                <option>Other</option>
              </select>
            </div>

            <div className="flex items-end">
              <a
                href={`https://wa.me/${phone}?text=${encodeURIComponent(
                  "Hello DANSales, I am looking for a vehicle. Please help me."
                )}`}
                className="flex w-full items-center justify-center rounded-full bg-[#42D6C0] p-4 text-sm font-black text-black transition hover:bg-white"
              >
                SEARCH VEHICLES →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-[#101923] px-5 py-8 transition hover:bg-[#15232D] md:px-7"
            >
              <div className="mb-5 text-3xl text-[#42D6C0]">{benefit.icon}</div>
              <h3 className="text-sm font-bold md:text-base">{benefit.title}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="vehicles" className="mx-auto max-w-[1400px] px-5 py-24 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#42D6C0]">EXPLORE</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">Explore Vehicle Categories</h2>
            <p className="mt-3 text-sm text-slate-400">
              Discover different vehicle options with DANSales.
            </p>
          </div>
          <a
            href={`https://wa.me/${phone}`}
            className="text-sm font-bold text-[#42D6C0] hover:text-white"
          >
            Enquire About Vehicles →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((vehicle) => (
            <article
              key={vehicle.name}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#101720] transition duration-300 hover:-translate-y-2 hover:border-[#42D6C0]/50"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-4 left-4 text-[10px] font-bold tracking-widest text-[#42D6C0]">
                  {vehicle.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold">{vehicle.name}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-400">
                  Explore available {vehicle.name.toLowerCase()}.
                </p>
                <a
                  href={`https://wa.me/${phone}?text=${encodeURIComponent(
                    `Hello DANSales, I am interested in ${vehicle.name}. Please share available options.`
                  )}`}
                  className="mt-5 inline-block text-xs font-bold text-[#42D6C0] hover:text-white"
                >
                  ENQUIRE NOW →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-white/5 bg-[#0D141D] px-5 py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#42D6C0]">ABOUT DANSales</p>
            <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
              CONNECT.
              <span className="block text-[#42D6C0]">BUY.</span>
              <span className="block">GROW.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-8 text-slate-400">
              DANSales connects customers with new and used vehicle opportunities.
              We aim to make your vehicle search convenient by helping you explore
              available options and connect directly with our team.
            </p>
            <a
              href={`https://wa.me/${phone}`}
              className="mt-8 inline-flex rounded-full bg-[#42D6C0] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
            >
              CONNECT WITH US →
            </a>
          </div>

          <div className="relative">
            <img
              src="/dansales-hero.webp"
              alt="DANSales vehicle showroom"
              className="h-[350px] w-full rounded-2xl object-cover md:h-[420px]"
            />
            <div className="absolute -bottom-5 left-5 right-5 rounded-xl border border-white/10 bg-[#101923]/95 p-5 backdrop-blur md:left-10 md:right-10">
              <p className="text-sm font-bold text-[#42D6C0]">DANSales</p>
              <p className="mt-1 text-sm text-slate-300">Connect. Buy. Grow.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1400px] px-5 py-24 lg:px-10">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-[#42D6C0]">VISIT OR CONTACT US</p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">LET'S CONNECT</h2>
          <p className="mt-3 text-sm text-slate-400">We would love to hear from you.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#101923] p-7">
            <p className="text-3xl text-[#42D6C0]">⌖</p>
            <h3 className="mt-5 font-bold">OUR LOCATION</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              KK 6 Ave,<br />Kigali, Rwanda.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=KK+6+Ave+Kigali+Rwanda"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-xs font-bold text-[#42D6C0]"
            >
              GET DIRECTIONS →
            </a>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101923] p-7">
            <p className="text-3xl text-[#42D6C0]">◷</p>
            <h3 className="mt-5 font-bold">OPENING HOURS</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Monday – Saturday<br />8:00 AM – 6:00 PM<br />Sunday: Closed
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101923] p-7">
            <p className="text-3xl text-[#42D6C0]">☎</p>
            <h3 className="mt-5 font-bold">CONTACT OUR TEAM</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              0791 831 378<br />Kigali, Rwanda
            </p>
            <a
              href={`https://wa.me/${phone}`}
              className="mt-5 inline-block text-xs font-bold text-[#42D6C0]"
            >
              MESSAGE US →
            </a>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-[#42D6C0]/20 bg-gradient-to-r from-[#102C32] to-[#123E42] px-7 py-14 text-center md:px-14">
          <p className="text-xs font-bold tracking-[0.3em] text-[#42D6C0]">CONNECT. BUY. GROW.</p>
          <h2 className="mt-4 text-3xl font-black md:text-5xl">YOUR NEXT DRIVE STARTS HERE.</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300">
            Looking for a new or used vehicle? Get in touch with DANSales today.
          </p>
          <a
            href={`https://wa.me/${phone}`}
            className="mt-8 inline-block rounded-full bg-[#42D6C0] px-9 py-4 text-sm font-black text-black transition hover:bg-white"
          >
            CONTACT DANSales →
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#05080C] px-5 pb-8 pt-14 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-3">
          <div>
            <img src="/dansales-logo.webp" alt="DANSales" className="w-56 rounded bg-white p-2" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Connecting customers with vehicle opportunities. Connect. Buy. Grow.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">QUICK LINKS</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <a href="#">Home</a>
              <a href="#vehicles">Vehicles</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">VISIT DANSales</h3>
            <div className="mt-5 space-y-3 text-sm leading-6 text-slate-400">
              <p>KK 6 Ave, Kigali, Rwanda</p>
              <p>Monday – Saturday: 8 AM – 6 PM</p>
              <p>Phone: 0791 831 378</p>
              <a href={`https://wa.me/${phone}`} className="block font-bold text-[#42D6C0]">
                WhatsApp Us →
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-[1400px] border-t border-white/10 pt-7 text-center text-xs text-slate-500">
          © 2026 DANSales. Connect. Buy. Grow. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
