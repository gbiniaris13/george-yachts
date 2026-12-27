import Footer from "@/components/Footer";
import ObfuscatedEmail from "@/app/components/ObfuscatedEmail";
import { pageMeta } from "@/lib/pageMeta";

import PageBreadcrumb from "@/app/components/PageBreadcrumb";
export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How George Yachts Brokerage House LLC collects, uses, and protects your personal data - GDPR, Greek law, UK GDPR, and CCPA rights.",
  path: "/privacy-policy",
});

const Section = ({ number, title, children }) => (
  <div className="mb-20 group" style={{ opacity: 1 }}>
    <div className="flex items-start gap-6">
      {number && (
        <span style={{ fontFamily: "var(--gy-font-editorial)", fontSize: "48px", fontWeight: 300, lineHeight: 1, color: "rgba(218, 161, 16,0.15)" }}>
          {String(number).padStart(2, "0")}
        </span>
      )}
      <div className="flex-1">
        <h2 style={{ fontFamily: "var(--gy-font-editorial)", fontSize: "1.5rem", fontWeight: 400, color: "#F8F5F0", letterSpacing: "0.05em", marginBottom: "24px" }}>
          {title}
        </h2>
        <div className="w-12 h-px mb-8" style={{ background: "linear-gradient(90deg, #DAA110, transparent)" }} />
        <div style={{ fontFamily: "var(--gy-font-ui)", fontSize: "14px", lineHeight: 2.2, color: "rgba(248,245,240,0.6)", letterSpacing: "0.02em" }} className="space-y-4">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <PageBreadcrumb path="/privacy-policy" />
      {/* --- HERO SECTION --- */}
      <div className="relative pt-44 pb-24 px-6 md:px-12" style={{ borderBottom: "1px solid rgba(218, 161, 16,0.1)" }}>
        <div className="container mx-auto max-w-4xl text-center">
          <div className="w-16 h-px mx-auto mb-8" style={{ background: "linear-gradient(90deg, transparent, #DAA110, transparent)" }} />
          <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: "10px", fontWeight: 600, letterSpacing: "0.4em", color: "#DAA110", marginBottom: "24px", textTransform: "uppercase" }}>
            Data Protection
          </p>
          <h1 style={{ fontFamily: "var(--gy-font-editorial)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300, color: "#F8F5F0", letterSpacing: "0.04em", lineHeight: 1.2, marginBottom: "16px" }}>
            Privacy Policy
          </h1>
          <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(248, 245, 240,0.35)", textTransform: "uppercase", marginBottom: "32px" }}>
            George Yachts Brokerage House LLC
          </p>
          <div className="w-16 h-px mx-auto" style={{ background: "linear-gradient(90deg, transparent, #DAA110, transparent)" }} />
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(218, 161, 16,0.04) 0%, transparent 70%)" }} />
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="container mx-auto max-w-3xl px-6 py-24">
        <Section number={1} title="Who we are">
          <p>
            George Yachts Brokerage House LLC ("George Yachts", "we", "us") is
            the data controller for personal data collected through
            georgeyachts.com (the "Site"). We are a limited liability company
            registered in Wyoming, USA, operating from our office at Charilaou
            Trikoupi 190A, Kifisia 145 64, Athens, Greece.
          </p>
          <p>
            George Yachts is a luxury crewed yacht charter broker and
            intermediary. We arrange charters between clients and third-party
            yacht owners and central agents; we do not own or operate the
            yachts, and we do not take payments or process bookings on this
            Site. The Site generates inquiries only. Any charter is contracted
            separately, offline, under a MYBA-standard Charter Agreement.
          </p>
          <p>
            Because we operate from an establishment in Greece, our processing
            is governed by the EU General Data Protection Regulation (GDPR),
            Greek Law 4624/2019, and Greek Law 3471/2006 (ePrivacy). Visitors in
            the United Kingdom are additionally protected by the UK GDPR.
          </p>
        </Section>

        <Section number={2} title="The personal data we collect">
          <p>We deliberately collect minimal data:</p>
          <ul className="list-disc pl-5 space-y-2 mt-4" style={{ color: "rgba(248, 245, 240,0.5)" }}>
            <li>
              <strong className="text-white">Inquiry form:</strong> your name,
              email, phone number, number of guests, dates, indicative budget,
              any yacht you have in mind, and the content of your message. We
              keep only what you send. If you press Send and the sending fails,
              what you wrote may still reach us, so that your request is not lost.
            </li>
            <li>
              <strong className="text-white">Newsletter signup:</strong> your
              email address (and which journal you subscribed to).
            </li>
            <li>
              <strong className="text-white">Consultation booking (Calendly):</strong>{" "}
              name, email, and scheduling details.
            </li>
            <li>
              <strong className="text-white">Ask George, our AI assistant:</strong>{" "}
              the messages you write. Please do not include sensitive information.
            </li>
            <li>
              <strong className="text-white">If you charter with us:</strong> the
              documents a charter agreement requires, which may include a
              passport copy, and your preferences for the week on board. We share
              them only with those who need them to prepare and carry out your
              charter.
            </li>
            <li>
              <strong className="text-white">Every visit, anonymously:</strong>{" "}
              our hosting provider processes your IP address to deliver pages and
              keep the Site secure, and we use it for a short time to tell people
              from automated traffic. We count the visit: the country, the pages,
              the website that brought you, the type of device and browser, the
              network and the time. The count carries no name and no identifier of
              yours, keeps no IP address and stores nothing on your device.
            </li>
            <li>
              <strong className="text-white">Visit memory:</strong> a random
              identifier stored on your device, the pages and yachts you view and
              the time spent, the website or campaign that brought you, your
              device, browser, language and time zone, and your approximate
              location worked out from your IP address. Visit memory is on for
              every visitor. Declining in the banner turns off analytics, not
              visit memory. You can remove it from your device by clearing this
              site's storage, and you can object to it or ask us to erase it at
              any time.
            </li>
            <li>
              <strong className="text-white">Site statistics:</strong> Google
              Analytics 4 and Microsoft Clarity, only with your consent, wherever
              you are (see our{" "}
              <a href="/cookie-policy" className="text-[#DAA110] hover:underline">Cookie Policy</a>).
            </li>
          </ul>
          <p className="mt-4">
            <strong className="text-white">When you write to us.</strong> If visit
            memory is on, the pages and yachts you viewed travel with your request,
            and your earlier and later visits from the same browser are shown
            beside it, so that George can see what interests you and recognise you
            when you return. If you
            declined, it carries only the page it was sent from and any campaign tag
            in that page's address. Your request is treated exactly the same way in
            every case. We do not fingerprint your device, we do not follow you on
            other websites, and what we learn from your visit is never shown to
            yacht owners, agents or anyone outside our house.
          </p>
          <p className="mt-4">
            <strong className="text-white">When we write to you.</strong> Emails and
            proposals we send about your charter may tell us whether they were
            opened and whether a link was followed. We use this only to time our
            replies. You can ask us to stop, or block remote images in your mail
            program.
          </p>
          <p className="mt-4">
            We do not intentionally collect special categories of data (GDPR
            Art. 9). Please do not include health, political, or other sensitive
            information in free-text fields. Where you choose to share an allergy
            or a dietary need for your charter, we use it only to keep you safe and
            comfortable on board.
          </p>
        </Section>

        <Section number={3} title="Why we process your data, and our legal bases">
          <ul className="list-disc pl-5 space-y-3 mt-2" style={{ color: "rgba(248, 245, 240,0.5)" }}>
            <li>
              <strong className="text-white">To respond to your inquiry</strong>{" "}
              and take steps at your request before a charter is arranged -
              GDPR Art. 6(1)(b) (pre-contractual steps).
            </li>
            <li>
              <strong className="text-white">To send our newsletter</strong> -
              Art. 6(1)(a) (consent); withdraw anytime via the unsubscribe link.
            </li>
            <li>
              <strong className="text-white">Analytics</strong> (Google
              Analytics 4, Microsoft Clarity) - Art. 6(1)(a) (consent), loaded
              only after you opt in.
            </li>
            <li>
              <strong className="text-white">Visit memory, and showing it beside your request</strong>{" "}
              - Art. 6(1)(f) (our legitimate interest in answering you well), which
              you may object to at any time by writing to us.
            </li>
            <li>
              <strong className="text-white">The anonymous count of visits, and email open and click information</strong>{" "}
              - Art. 6(1)(f) (legitimate interests), which you may object to at any
              time.
            </li>
            <li>
              <strong className="text-white">Site security</strong> (Google
              reCAPTCHA, Cloudflare) and prompt internal lead notification to
              our broker (Telegram) - Art. 6(1)(f) (legitimate interests),
              limited to what is necessary and never used to profile you for
              advertising.
            </li>
            <li>
              <strong className="text-white">Legal, tax, and anti-money-laundering compliance</strong>{" "}
              - Art. 6(1)(c); and to establish or defend legal claims -
              Art. 6(1)(f).
            </li>
          </ul>
          <p className="mt-4">
            Visit memory may be used to give a simple indication of interest, which
            only George reads. We make no automated decisions with legal or
            similarly significant effects, and we do not price or refuse a charter
            on that basis.
          </p>
        </Section>

        <Section number={4} title="Service providers and international transfers">
          <p>
            We share data only with vetted providers acting on our instructions
            under GDPR Art. 28 terms. Some are in, or transfer data to, the
            United States; those transfers rely on the EU-US Data Privacy
            Framework where the provider is certified, or on the European
            Commission's Standard Contractual Clauses otherwise.
          </p>
          <ul className="list-disc pl-5 space-y-2 mt-4" style={{ color: "rgba(248, 245, 240,0.5)" }}>
            <li><strong className="text-white">Vercel</strong> - website hosting</li>
            <li><strong className="text-white">Supabase</strong> - database and file storage</li>
            <li><strong className="text-white">Backblaze</strong> - a second copy of the documents kept in the George Yachts app</li>
            <li><strong className="text-white">Upstash</strong> - short-term storage and counters</li>
            <li><strong className="text-white">Sanity</strong> - content management</li>
            <li><strong className="text-white">Google Workspace</strong> - email</li>
            <li><strong className="text-white">Google (Gemini)</strong> - the AI model behind Ask George and some internal drafting</li>
            <li><strong className="text-white">IPinfo / ipapi</strong> - the network and approximate place of an IP address, also to keep automated traffic out of our counts</li>
            <li><strong className="text-white">Mapbox</strong> - maps</li>
            <li><strong className="text-white">Resend</strong> - transactional and newsletter email delivery</li>
            <li><strong className="text-white">Google Analytics 4</strong> - website analytics (consent-gated)</li>
            <li><strong className="text-white">Microsoft Clarity</strong> - heatmaps and session analytics (consent-gated)</li>
            <li><strong className="text-white">Google reCAPTCHA</strong> - spam and bot protection</li>
            <li><strong className="text-white">Calendly</strong> - consultation scheduling</li>
            <li><strong className="text-white">Cloudflare</strong> - network and security</li>
            <li><strong className="text-white">Telegram / WhatsApp</strong> - internal notification and client communication you initiate</li>
          </ul>
          <div className="mt-4 p-4 border border-[#DAA110]/20 bg-[#DAA110]/5">
            <p>
              <strong className="text-[#DAA110]">We do not sell your data.</strong>{" "}
              We do not, and will never, sell, rent, or trade your personal data,
              and we do not share it for cross-context behavioral advertising.
            </p>
          </div>
        </Section>

        <Section number={5} title="How long we keep your data">
          <ul className="list-disc pl-5 space-y-2 mt-2" style={{ color: "rgba(248, 245, 240,0.5)" }}>
            <li>Inquiries where no charter proceeds: up to <strong className="text-white">24 months</strong> from last contact.</li>
            <li>Visit memory: up to <strong className="text-white">24 months</strong>; on your device, at most 14 months. Daily totals that identify no one may be kept longer.</li>
            <li>Email open and click information: with the inquiry, up to 24 months.</li>
            <li>Where a charter is arranged: for the duration of the relationship plus the period required to meet tax and legal obligations.</li>
            <li>Newsletter email: until you unsubscribe; inactive subscribers are pruned after 24 months.</li>
            <li>Analytics (GA4): 14 months. Microsoft Clarity recordings: 30 days.</li>
            <li>Server and security logs: up to 12 months.</li>
          </ul>
        </Section>

        <Section number={6} title="Your rights">
          <p>
            Under the GDPR (Arts. 15-22) you have the right to access,
            rectification, erasure ("right to be forgotten"), restriction, data
            portability, and to object to processing based on legitimate
            interests. Where processing is based on consent, you may withdraw it
            at any time without affecting prior processing.
          </p>
          <p className="mt-4">
            To request erasure you may use our dedicated page at{" "}
            <a href="/privacy/delete" className="text-[#DAA110] hover:underline">georgeyachts.com/privacy/delete</a>{" "}
            or email{" "}
            <ObfuscatedEmail className="text-[#DAA110] hover:underline" />. We
            respond within one month. Erasure covers your visit memory as well as
            your inquiry.
          </p>
          <p className="mt-4">
            <strong className="text-white">California residents:</strong> while
            we believe we fall below the CCPA's thresholds, we honor your rights
            to know, delete, and correct your information, and to opt out of any
            sale or sharing. As stated above, we do not sell or share your
            personal information, and we do not discriminate against you for
            exercising these rights.
          </p>
        </Section>

        <Section number={7} title="Cookies">
          <p>
            We use cookies and similar technologies as described in our{" "}
            <a href="/cookie-policy" className="text-[#DAA110] hover:underline">Cookie Policy</a>.
            Analytics and session analysis are used only after you give consent.
            Visit memory follows the rule in section 2. You can change your choice
            at any time from "Cookie settings" in the footer.
          </p>
        </Section>

        <Section number={8} title="Children">
          <p>
            The Site and our services are not directed to children, and we do
            not knowingly collect data from anyone under 16. If you believe a
            child has provided data, contact us and we will delete it.
          </p>
        </Section>

        <Section number={9} title="Security">
          <p>
            We apply appropriate technical and organizational measures to the
            risk, including TLS/HTTPS encryption in transit, access controls,
            data minimization, and data-processing terms with our providers. No
            method of transmission is perfectly secure, but we work to protect
            your data and review our measures regularly.
          </p>
        </Section>

        <Section number={10} title="Complaints and contact">
          <p>
            For any privacy question or to exercise a right, contact us at{" "}
            <ObfuscatedEmail className="text-[#DAA110] hover:underline" /> or
            +30 697 038 0999.
          </p>
          <p className="mt-4">
            You have the right (GDPR Art. 77) to lodge a complaint with a
            supervisory authority, in particular the{" "}
            <strong className="text-white">Hellenic Data Protection Authority</strong>{" "}
            (1-3 Kifissias Avenue, 115 23 Athens; +30 210 6475600;
            contact@dpa.gr; www.dpa.gr/en). UK residents may alternatively
            complain to the UK Information Commissioner's Office (ico.org.uk).
          </p>
          <div className="mt-6 text-white space-y-2" style={{ background: "rgba(218, 161, 16,0.03)", border: "1px solid rgba(218, 161, 16,0.15)", padding: "32px" }}>
            <div><strong>Data controller:</strong> George Yachts Brokerage House LLC</div>
            <div><strong>Registered:</strong> Wyoming, USA</div>
            <div><strong>Operating office:</strong> Charilaou Trikoupi 190A, Kifisia 145 64, Athens, Greece</div>
            <div>
              <strong>Contact:</strong>{" "}
              <ObfuscatedEmail className="hover:text-[#DAA110] transition-colors" />
            </div>
          </div>
        </Section>

        <Section number={11} title="Changes to this Policy">
          <p>
            We may update this Policy. The "Last updated" date below will change
            and material changes will be highlighted on the Site.
          </p>
        </Section>

        {/* 2026-12-26 (George): the George Yachts app. The words follow the
            app's own "Privacy, in plain words" screen and its "Delete your
            account?" prompt, so the two never say different things. */}
        <Section number={12} title="The George Yachts app">
          <p>
            The George Yachts app is for phones and tablets. Anyone can use it to
            see the fleet, listen to the podcast, read the Journal, ask George a
            question or send us a charter brief. The private side of the app
            opens only with a personal invitation from us, for our charter
            clients and the guests they invite. This Policy applies to the app
            as it does to the Site. This section adds what is particular to the
            app.
          </p>
          <p className="mt-4">
            <strong className="text-white">When you brief George from the app.</strong>{" "}
            We receive your answers with your name, email and phone, so that
            George can reply to you personally. Once you have given your email,
            what you have written reaches George even if you stop before the
            end. Your email is also added to our newsletter list. Every issue
            has an unsubscribe link.
          </p>
          <p className="mt-4">
            <strong className="text-white">When you send George a question for the podcast.</strong>{" "}
            We receive the question and, if you give it, your email. George may
            answer it in an episode, without your name.
          </p>
          <p className="mt-4">
            <strong className="text-white">What the app receives from a client.</strong>{" "}
            Your passport, your proof of address, your signature and initials on
            the charter agreement, the questions and notes you send to George,
            and the name and email of each guest you invite. With your signature
            we keep a record of when you signed, and from which device and
            network address. All of it is used only to prepare and complete your
            charter.
          </p>
          <p className="mt-4">
            <strong className="text-white">The Cabin.</strong>{" "}
            Before you sail, the app asks about your week: your arrival, your
            group, and what you like to eat and drink. For each person aboard it
            asks for the details the port authorities require: date of birth,
            nationality, passport or ID number, and a mobile number. You may
            also tell us about allergies, diet or health needs. That part is
            optional. Your answers are for George and for the captain and crew
            of your yacht, who prepare your week. Private notes on health are
            passed to the crew only if you agree in the app. Each guest fills in
            their own details, and the main charterer does not see them.
          </p>
          <p className="mt-4">
            <strong className="text-white">Signing in, and the lock.</strong>{" "}
            The private side of the app opens with a code we send to your email.
            If you lock it with your face, your fingerprint or your device's
            passcode, the check is made by your device. We receive no biometric
            data. To stop codes being guessed, we keep a record of sign-in
            attempts and of the network address they came from.
          </p>
          <p className="mt-4">
            <strong className="text-white">Notifications.</strong>{" "}
            If you allow them, we keep a token for your device, so that we can
            tell you when something is ready for you. You can turn them off in
            your device settings at any time.
          </p>
          <p className="mt-4">
            <strong className="text-white">Who receives your documents.</strong>{" "}
            George, and the owner of your yacht or the owner's agent, as the
            charter agreement requires. Nothing is sold, and nothing is used for
            advertising. The app carries no advertising and no tracking tools.
          </p>
          <p className="mt-4">
            <strong className="text-white">Where they are kept.</strong>{" "}
            In the European Union: with Supabase in Frankfurt, and a second copy
            with Backblaze in its EU region.
          </p>
          <p className="mt-4">
            <strong className="text-white">How long.</strong>{" "}
            For as long as you charter with us, and after that for as long as we
            are required to keep them.
          </p>
          <p className="mt-4">
            <strong className="text-white">Deleting your account.</strong>{" "}
            In the app: Settings, then "Delete my account". This closes your
            access and removes everything from the app: your documents, your
            agreement and your messages. We keep your charter records for as
            long as we are required to. Your rights in section 6 apply to the
            app as well.
          </p>
        </Section>

        <div className="mt-32 pt-16 text-center" style={{ borderTop: "1px solid rgba(218, 161, 16,0.1)" }}>
          <div className="w-8 h-px mx-auto mb-8" style={{ background: "linear-gradient(90deg, transparent, #DAA110, transparent)" }} />
          <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: "10px", letterSpacing: "0.3em", color: "rgba(248, 245, 240,0.2)", textTransform: "uppercase" }}>
            {/* 2026-12-26 (George): section 11 promises that a material change
                is pointed out. Two lines, because in spaced capitals one run
                of text breaks mid-phrase on a computer, on a tablet and on the
                narrowest phone. */}
            <span className="block">Last Updated: December 2026.</span>{" "}
            <span className="block mt-2">Section 12, on the George Yachts app, was added on 26 December 2026.</span>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
