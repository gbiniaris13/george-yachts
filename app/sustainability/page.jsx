import Footer from "@/components/Footer";
import ContactFormSection from "@/components/ContactFormSection";
import Link from "next/link";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta({
  title: "Our Commitment to the Greek Seas",
  description:
    "What we commit to each year under the Sustainable Tourism 2030 Pledge: Greek producers first, guests briefed on marine life, less plastic on board.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  const lastUpdated = "December 2026";

  return (
    <div className="min-h-screen bg-[#0D1B2A] font-sans selection:bg-[#DAA110] selection:text-black">
      {/* Hero */}
      <section className="relative w-full px-8 md:px-20 pt-32 pb-20">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DAA110]/30 to-transparent mb-16" />
        <div className="max-w-[720px] mx-auto">
          <div className="flex items-center space-x-4 mb-8">
            <span className="block w-8 h-px bg-[#DAA110]" />
            <span
              className="text-[#DAA110] text-[9px] tracking-[0.6em] uppercase font-bold"
              style={{ fontFamily: "var(--gy-font-ui)" }}
            >
              Commitment
            </span>
          </div>
          <h1
            className="font-marcellus text-white uppercase leading-[1.08] tracking-tight text-3xl md:text-4xl lg:text-5xl"
          >
            Our commitment to the sea we work on
          </h1>
          <p
            className="text-white/40 text-sm mt-6"
            style={{ fontFamily: "var(--gy-font-ui)" }}
          >
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="relative z-10 bg-[#0D1B2A] px-6 pb-20 md:pb-32">
        <div className="max-w-[720px] mx-auto">
          <div className="flex items-center space-x-6 mb-16">
            <span className="block w-6 h-px bg-[#DAA110]/50" />
            <span
              className="text-[#DAA110]/50 text-[8px] tracking-[0.7em] uppercase"
              style={{ fontFamily: "var(--gy-font-ui)" }}
            >
              George Yachts Brokerage House LLC
            </span>
            <span className="block flex-1 h-px bg-white/5" />
          </div>

          <article className="[&_p]:mb-8 [&_p]:leading-[2] [&_p]:text-white/80 [&_p]:text-[1.05rem] [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:text-white [&_h2]:font-marcellus [&_h2]:mt-16 [&_h2]:mb-6 [&_h2]:uppercase [&_h2]:tracking-wide [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-3 [&_ul]:text-white/60 [&_ul]:text-[1.05rem] [&_ul]:mb-8 [&_ul]:leading-[2]">
            <p style={{ fontFamily: "var(--gy-font-editorial)", fontSize: "1.15rem", lineHeight: 1.85, color: "rgba(248, 245, 240,0.8)" }}>
              George Yachts Brokerage House has taken the{" "}
              <a
                href="https://www.sustainabletourism2030.com/"
                className="text-[#DAA110] hover:text-white border-b border-[#DAA110]/30 hover:border-white transition-colors duration-300"
                target="_blank"
                rel="noopener"
              >
                Sustainable Tourism 2030 Pledge
              </a>
              , to measure and improve our sustainability performance between
              now and 2030.
            </p>
            <p>
              We do not own yachts. We choose them, and we speak with the guests
              and the crew before every charter. That is where we can make a
              difference.
            </p>

            <h2>Each year we commit to</h2>
            <ul>
              <li style={{ fontFamily: "var(--gy-font-ui)", color: "rgba(248, 245, 240,0.8)" }}>
                Ask every crew to buy from Greek producers and island shops
                first, wherever quality and season allow.
              </li>
              <li style={{ fontFamily: "var(--gy-font-ui)", color: "rgba(248, 245, 240,0.8)" }}>
                Tell every guest, before boarding, how to protect the seagrass
                meadows, the monk seals and the turtles of the waters they will
                sail.
              </li>
              <li style={{ fontFamily: "var(--gy-font-ui)", color: "rgba(248, 245, 240,0.8)" }}>
                Offer every charter party refillable water on board in place of
                single-use plastic bottles, where the yacht can provide it.
              </li>
              <li style={{ fontFamily: "var(--gy-font-ui)", color: "rgba(248, 245, 240,0.8)" }}>
                Complete the pledge&apos;s GreenStep assessment within twelve
                months, and work on what it shows us.
              </li>
            </ul>
            <p>George P. Biniaris, Founder and Managing Broker</p>
          </article>

          {/* Back link */}
          <div className="mt-16 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center text-white/20 hover:text-[#DAA110] transition-colors duration-500 text-[9px] tracking-[0.55em] uppercase font-bold"
              style={{ fontFamily: "var(--gy-font-ui)" }}
            >
              Return to Home
            </Link>
          </div>
        </div>
      </section>

      <ContactFormSection />
      <Footer />
    </div>
  );
}
