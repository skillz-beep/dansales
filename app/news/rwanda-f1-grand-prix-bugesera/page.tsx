import type { Metadata } from "next";

const articleImage =
  "https://cevr.rw/_next/image?url=%2Fblogs%2Frwanda-set-to-make-history-with-formula-1-african-grand-prix-in-bugesera%2Fcover.jpg&w=3840&q=75";

export const metadata: Metadata = {
  title: "Rwanda Set to Make History with Formula 1 African Grand Prix in Bugesera | DANSales",
  description:
    "A look at the proposed Formula 1 African Grand Prix in Bugesera and what it could mean for Rwanda's automotive and mobility sector.",
};

export default function RwandaFormulaOneArticle() {
  return (
    <main className="min-h-screen bg-[#070B10] text-white">
      <header className="border-b border-white/10 bg-[#070B10]/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <a href="/" className="text-xl font-black tracking-tight">
            DAN<span className="text-[#42D6C0]">Sales</span>
          </a>
          <a href="/#news" className="text-sm font-semibold text-[#42D6C0] transition hover:text-white">
            ← Back to DANSales
          </a>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-10 sm:py-16">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
          <span className="text-[#42D6C0]">Rwanda • Motorsport</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-500">DANSales News & Insights</span>
        </div>

        <h1 className="max-w-4xl text-3xl font-black leading-tight sm:text-5xl">
          Rwanda Set to Make History with Formula 1 African Grand Prix in Bugesera
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
          A landmark moment for Rwanda, African motorsport and the country's growing international profile.
        </p>

        <div className="mt-9 overflow-hidden rounded-2xl border border-white/10 bg-[#101923]">
          <img
            src={articleImage}
            alt="Cover image for the proposed Formula 1 African Grand Prix in Bugesera"
            className="max-h-[520px] w-full object-cover"
            fetchPriority="high"
          />
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-7 text-base leading-8 text-slate-300">
          <p>
            Rwanda is preparing to enter a new chapter in global motorsport following plans to bring the Formula 1
            African Grand Prix to a purpose-built circuit in Bugesera, with the first race targeted for the early 2030s.
          </p>

          <p>
            The proposed 10-year partnership with Formula 1 is expected to bring world-class motorsport to Rwanda and
            strengthen the country's position as a destination for international sporting events, tourism and investment.
          </p>

          <p>
            The planned circuit is expected to feature 17 corners and a straight stretching more than one kilometre,
            creating a demanding challenge for drivers and an unforgettable experience for motorsport fans.
          </p>

          <p>
            Beyond the excitement of racing, this development represents an opportunity to inspire innovation, attract
            investment, create new opportunities and showcase Rwanda's ambitions to the world.
          </p>

          <h2 className="pt-3 text-2xl font-black text-white sm:text-3xl">
            DANSales Celebrates Rwanda's Progress
          </h2>

          <p>
            At DANSales, we are proud to celebrate this remarkable milestone for Rwanda. As a company operating in the
            automotive sector, we welcome initiatives that advance the country's development, strengthen its
            international reputation and inspire the next generation.
          </p>

          <p>
            As Rwanda prepares for this historic milestone, the long-term opportunity lies not only in hosting the race,
            but also in the skills, partnerships, infrastructure and business opportunities it could create for
            Rwandans and local companies.
          </p>

          <p>
            DANSales congratulates Rwanda on this ambition and looks forward to the continued development of the
            country's automotive and mobility sector. This vision reflects Rwanda's growing determination to embrace
            new opportunities and build a future driven by innovation, progress and global collaboration.
          </p>

          <p className="border-l-2 border-[#42D6C0] py-2 pl-5 text-xl font-bold leading-8 text-white">
            Rwanda is moving forward, and the future of mobility is full of possibilities.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl border-t border-white/10 pt-7">
          <a href="/#news" className="text-sm font-bold text-[#42D6C0] transition hover:text-white">
            ← Explore more from DANSales
          </a>
        </div>
      </article>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} DANSales. Connect. Buy. Grow.
      </footer>
    </main>
  );
}
