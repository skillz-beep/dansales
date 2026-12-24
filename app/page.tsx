import HeroSlider from "./components/HeroSlider";
import VehicleEnquiryForm from "./components/VehicleEnquiryForm";
import VehicleInventory from "./components/VehicleInventory";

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
          <a
            href="#"
            aria-label="DANSales home"
            className="shrink-0 rounded-md border border-white/15 bg-white px-2 py-1 shadow-lg shadow-black/20"
          >
            <img
              src="/dansales-brandmark.png"
              alt="DANSales — Connect. Buy. Grow."
              width={460}
              height={134}
              fetchPriority="high"
              className="block h-auto w-[160px] object-contain sm:w-[190px] lg:w-[220px]"
            />
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
            <a href="#" className="text-[#42D6C0]">Home</a>
            <a href="#vehicles" className="transition hover:text-[#42D6C0]">Vehicles</a>
            <a href="#benefits" className="transition hover:text-[#42D6C0]">Why Us</a>
            <a href="#about" className="transition hover:text-[#42D6C0]">About</a>
            <a href="#news" className="transition hover:text-[#42D6C0]">News</a>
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
              <a href="#news">News</a>
              <a href="#contact">Contact</a>
              <a href="/admin">Admin portal</a>
              <a href={`https://wa.me/${phone}`} className="font-bold text-[#42D6C0]">
                Contact Us →
              </a>
            </div>
          </details>
        </nav>
      </header>

      <HeroSlider />

      <VehicleEnquiryForm />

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

      <VehicleInventory />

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


      <section id="news" className="border-y border-white/5 bg-[#0D141D] px-5 py-20 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#42D6C0]">DANSALES NEWS & INSIGHTS</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">Mobility news that moves us</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Stories and developments shaping Rwanda's automotive and mobility future.
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Featured story</span>
          </div>

          <article className="mx-auto w-full max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-white text-[#18212B] shadow-2xl shadow-black/20">
            <a
              href="/news/rwanda-f1-grand-prix-bugesera"
              className="group block aspect-[16/9] w-full overflow-hidden bg-[#DCE3E5]"
              aria-label="Read Rwanda's planned Formula 1 Grand Prix story"
            >
              <img
                src="https://cevr.rw/_next/image?url=%2Fblogs%2Frwanda-set-to-make-history-with-formula-1-african-grand-prix-in-bugesera%2Fcover.jpg&w=3840&q=75"
                alt="Aerial rendering of the proposed Formula 1 circuit in Bugesera, Rwanda"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </a>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#65717B]">
                OCTOBER 14, 2026
              </p>
              <h3 className="mt-5 text-2xl font-semibold leading-[1.35] tracking-tight sm:text-3xl">
                Rwanda Set to Make History with Formula 1 African Grand Prix in Bugesera
              </h3>
              <p className="mt-5 text-base leading-7 text-[#68737D] sm:text-lg">
                A landmark moment for Rwanda! The planned F1 circuit in Bugesera could boost tourism, attract investment,
                and showcase Rwanda globally. DANSales celebrates this milestone, driving innovation and progress in
                automotive mobility.
              </p>
              <a
                href="/news/rwanda-f1-grand-prix-bugesera"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#168D78] transition hover:gap-3 hover:text-[#075E50]"
              >
                READ THE ARTICLE <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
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
