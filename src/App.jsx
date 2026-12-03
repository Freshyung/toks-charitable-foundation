import React, { useState } from 'react';
import {
  Phone,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Menu,
  X,
  HeartHandshake,
  PackageCheck,
} from 'lucide-react';

const ACCEPTED_ITEMS = [
  {
    number: '01',
    name: 'New / Used as New Babies & Kids Clothes',
    tag: 'Newborn – All Youth Sizes',
    detail:
      'Clean, new or gently worn everyday outfits, outerwear, and essentials for infants through teens.',
  },
  {
    number: '02',
    name: 'Shoes',
    tag: 'All Youth Sizes',
    detail: 'Sturdy, wearable children’s and youth footwear in good, clean condition.',
  },
  {
    number: '03',
    name: 'Diapers',
    tag: 'Unopened Packs',
    detail: 'Sealed packs across newborn, infant, and toddler sizes for young families.',
  },
  {
    number: '04',
    name: 'Hygiene Items',
    tag: 'Daily Care',
    detail: 'New soaps, lotions, baby wipes, toothbrushes, toothpaste, and basic toiletries.',
  },
  {
    number: '05',
    name: 'Toys',
    tag: 'Clean & Safe',
    detail: 'Age-appropriate, intact toys and learning items that bring joy to children.',
  },
  {
    number: '06',
    name: 'Monetary Donations',
    tag: 'Via Zelle',
    detail:
      'Direct financial support to fund shipping, logistics, and community outreach across Africa.',
  },
];

const MISSION_PILLARS = [
  {
    number: 'I',
    title: 'Meet Physical Needs',
    description:
      'Providing essential clothing, footwear, diapers, and hygiene supplies directly to children and families.',
  },
  {
    number: 'II',
    title: 'Encourage Spiritual Growth',
    description:
      'Sharing the love, hope, and compassion of Christ in every community we serve.',
  },
  {
    number: 'III',
    title: 'Empower Lasting Dignity',
    description:
      'Creating meaningful support and opportunity so individuals can live with purpose and hope.',
  },
];

function BrandEmblem({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <path
        d="M8 28C8 14.745 18.745 4 32 4C45.255 4 56 14.745 56 28V54C56 57.314 53.314 60 50 60H14C10.686 60 8 57.314 8 54V28Z"
        fill="#1E3446"
      />
      <path
        d="M12 28C12 16.954 20.954 8 32 8C43.046 8 52 16.954 52 28V52C52 54.209 50.209 56 48 56H16C13.791 56 12 54.209 12 52V28Z"
        stroke="#D8C3A5"
        strokeWidth="1.5"
      />
      <path d="M20 22H44V26.5H34.5V45H29.5V26.5H20V22Z" fill="#FAF7F2" />
      <circle cx="32" cy="15.5" r="2" fill="#C97A7E" />
    </svg>
  );
}
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedZelle, setCopiedZelle] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donationType, setDonationType] = useState('Physical Item Pickup');
  const [notes, setNotes] = useState('');

  const zelleEmail = 'tokscharitablefoundation@gmail.com';
  const contactEmail = 'info@tokscharitablefoundation.org';
  const phoneDisplay = '312 709 8381';
  const phoneHref = 'tel:+13127098381';

  const handleCopy = (text, setter) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2500);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${donationType} — Toks Charitable Foundation`);
    const body = encodeURIComponent(
      `Hello Toks Charitable Foundation,\n\n` +
        `Name: ${donorName || 'Not provided'}\n` +
        `Phone: ${donorPhone || 'Not provided'}\n` +
        `Support Type: ${donationType}\n\n` +
        `Details:\n${notes || 'I would like to coordinate a donation.'}\n`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#182635] antialiased selection:bg-[#1E3446] selection:text-[#FAF7F2]">
      {/* Top Scripture Bar */}
      <div className="bg-[#1E3446] px-4 py-2.5 text-center text-xs sm:text-sm text-[#E5E0D8] tracking-wide">
        “Carry each other’s burdens, and in this way you will fulfill the law of Christ.” —{' '}
        <span className="font-semibold text-white">Galatians 6:2</span>
      </div>

      {/* Balanced Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#E3DDD3] bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3.5 group">
            <BrandEmblem className="w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-300 group-hover:scale-[1.03]" />
            <div className="flex flex-col">
              <span className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.04em] leading-none text-[#182635]">
                TOKS
              </span>
              <span className="font-serif-editorial text-sm sm:text-base font-semibold tracking-tight text-[#3B5368] mt-1 leading-none">
                Charitable Foundation
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-9 text-sm font-medium text-[#475569]">
            <a href="#mission" className="hover:text-[#182635] transition-colors">
              Our Mission
            </a>
            <a href="#accepted-items" className="hover:text-[#182635] transition-colors">
              What We Accept
            </a>
            <a href="#donate" className="hover:text-[#182635] transition-colors">
              How to Give
            </a>
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#donate"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium px-5 py-2.5 rounded-full bg-[#1E3446] text-[#FAF7F2] hover:bg-[#2A475E] transition-colors"
            >
              Partner With Us
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg border border-[#DCD5C9] text-[#182635] hover:bg-[#F1ECE3] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E3DDD3] bg-[#FAF7F2] px-5 py-5 space-y-4">
            <nav className="flex flex-col space-y-3 text-base font-medium text-[#334155]">
              <a
                href="#mission"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#182635]"
              >
                Our Mission
              </a>
              <a
                href="#accepted-items"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#182635]"
              >
                What We Accept
              </a>
              <a
                href="#donate"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#182635]"
              >
                How to Give
              </a>
            </nav>
            <div className="pt-3 border-t border-[#E3DDD3] flex flex-col gap-2.5">
              <a
                href="#donate"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-full bg-[#1E3446] text-[#FAF7F2] text-sm font-medium"
              >
                Give via Zelle
              </a>
              <a
                href={phoneHref}
                className="w-full text-center py-2.5 rounded-full border border-[#CBD5E1] bg-white text-[#182635] text-sm font-medium"
              >
                Call {phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Editorial Hero */}
        <section className="border-b border-[#E3DDD3] bg-[#FAF7F2]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F3ECE4] border border-[#DFD4C7] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#7D4449]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9D5C63]" />
                  501(c)(3) Non-Profit Christian Ministry
                </div>

                <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight text-[#182635] leading-[1.06]">
                  A Ministry. A Mission.{' '}
                  <span className="italic font-normal text-[#9D5C63] block sm:inline">
                    A Difference.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                  Toks Charitable Foundation is a non-profit, Christian organization and ministry
                  dedicated to serving individuals and communities all over Africa. Through faith,
                  compassion, and action, we strive to bring hope, support, and opportunity to those
                  in need.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    href="#donate"
                    className="px-7 py-3.5 rounded-full bg-[#1E3446] text-[#FAF7F2] text-sm font-medium hover:bg-[#2A475E] transition-colors text-center"
                  >
                    Give via Zelle
                  </a>
                  <a
                    href={phoneHref}
                    className="px-7 py-3.5 rounded-full border border-[#CFC7BA] bg-white text-[#182635] text-sm font-medium hover:border-[#1E3446] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#9D5C63]" />
                    Call for Pickup: {phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Right Column: Archival Giving Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white border border-[#E3DDD3] p-6 sm:p-8 space-y-6">
                  <div className="flex items-start justify-between border-b border-[#EFECE6] pb-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#4A6B82] font-semibold">
                        Direct Support
                      </p>
                      <h2 className="font-serif-editorial text-2xl font-semibold text-[#182635] mt-1">
                        Two Ways to Partner
                      </h2>
                    </div>
                    <HeartHandshake className="w-6 h-6 text-[#9D5C63] mt-1" />
                  </div>

                  {/* Zelle Strip */}
                  <div className="p-4 rounded-xl bg-[#F4F7F9] border border-[#D8E2EA] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B485E]">
                        01 · Financial Gift (Zelle)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(zelleEmail, setCopiedZelle)}
                        className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-white border border-[#CBD5E1] text-[#182635] hover:border-[#1E3446] transition-colors cursor-pointer"
                      >
                        {copiedZelle ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-sm font-medium text-[#182635] break-all">{zelleEmail}</p>
                  </div>

                  {/* Pickup Strip */}
                  <div className="p-4 rounded-xl bg-[#FAF2F2] border border-[#EED7DA] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E4A50]">
                        02 · Item Donation Pickup
                      </span>
                      <a
                        href={phoneHref}
                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-[#9D5C63] text-white hover:bg-[#874B52] transition-colors"
                      >
                        Call Now
                      </a>
                    </div>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      Call <span className="font-semibold text-[#182635]">{phoneDisplay}</span> to
                      arrange pickup for clothes, shoes, diapers, hygiene items, or toys.
                    </p>
                  </div>

                  <p className="text-xs text-center text-[#64748B] italic pt-1 leading-relaxed">
                    “Every donation makes a difference. Thank you for partnering with us to bring
                    hope and change lives!”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section A: Our Purpose (Editorial Ledger Style) */}
        <section id="mission" className="border-b border-[#E3DDD3] py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs uppercase tracking-[0.22em] text-[#4A6B82] font-semibold">
                  A / Our Purpose
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#182635] leading-[1.12]">
                  Serving Communities Across Africa Through Christ
                </h2>
                <p className="text-base text-[#475569] leading-relaxed">
                  Our mission is to make a meaningful difference in the lives of individuals and
                  communities all over Africa through the love of Christ.
                </p>
                <p className="text-base text-[#475569] leading-relaxed">
                  We aim to meet physical needs, encourage spiritual growth, and empower others to
                  live with dignity, hope, and purpose.
                </p>

                {/* Scripture Pull-Quote */}
                <blockquote className="pt-4 border-t border-[#E3DDD3]">
                  <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#182635] leading-snug">
                    “Carry each other’s burdens, and in this way you will fulfill the law of
                    Christ.”
                  </p>
                  <footer className="mt-2.5 text-xs uppercase tracking-[0.2em] text-[#9D5C63] font-semibold">
                    Galatians 6:2
                  </footer>
                </blockquote>
              </div>

              {/* Clean Architectural Rows Instead of Repetitive Boxes */}
              <div className="lg:col-span-7 border-t border-[#D8D0C5]">
                {MISSION_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="py-7 sm:py-8 border-b border-[#D8D0C5] flex items-start gap-6 sm:gap-8"
                  >
                    <span className="font-serif-editorial italic text-2xl sm:text-3xl text-[#9D5C63] w-8 shrink-0 pt-0.5">
                      {pillar.number}.
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-serif-editorial text-2xl font-semibold text-[#182635]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#526071] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section B: What We Accept (Editorial Two-Column Directory) */}
        <section
          id="accepted-items"
          className="border-b border-[#E3DDD3] bg-[#F3EFE8] py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8D0C5]">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#4A6B82] font-semibold">
                  B / Contributions
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#182635] mt-2">
                  What We Accept
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#475569]">
                  The items and support we currently receive are listed below:
                </p>
              </div>

              <div className="max-w-md space-y-1.5">
                <p className="text-sm sm:text-base font-medium text-[#182635] leading-relaxed">
                  All physical donations are picked up directly by our team after a quick phone call.
                </p>
                <p className="text-sm text-[#475569] italic leading-relaxed">
                  &ldquo;Your generosity means a lot to us and helps us to continue our mission.&rdquo;
                </p>
              </div>
            </div>

            {/* Clean Typographic Index Grid */}
            <div className="grid md:grid-cols-2 gap-x-12">
              {ACCEPTED_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="py-7 border-b border-[#D8D0C5] flex items-start gap-5"
                >
                  <span className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#94A3B8] pt-0.5 shrink-0">
                    {item.number}
                  </span>
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif-editorial text-2xl font-semibold text-[#182635]">
                        {item.name}
                      </h3>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white border border-[#DCD5C9] text-[#2B485E]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-sm text-[#526071] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section C: Partner With Us */}
        <section id="donate" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#9D5C63] font-semibold">
                    C / Partner With Us
                  </p>
                  <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#182635] mt-2">
                    To Donate or Support
                  </h2>
                  <p className="mt-3 text-base text-[#475569] leading-relaxed">
                    Every donation makes a difference. Give financially via Zelle or call us to
                    schedule a pickup for physical items.
                  </p>
                </div>

                {/* High-Contrast Slate Zelle Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-[#1E3446] text-[#FAF7F2] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C3A5]">
                      Monetary Donations (Zelle)
                    </span>
                    <Mail className="w-4 h-4 text-[#D8C3A5]" />
                  </div>
                  <p className="text-sm text-[#D7E0E8] leading-relaxed">
                    Open your banking app’s Zelle transfer tool and send your gift directly to our
                    official foundation email:
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#152533] p-3.5 rounded-xl border border-[#2F4B63]">
                    <span className="text-sm font-medium text-white break-all">{zelleEmail}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(zelleEmail, setCopiedZelle)}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full bg-[#FAF7F2] text-[#182635] hover:bg-[#E7E0D5] transition-colors cursor-pointer"
                    >
                      {copiedZelle ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          Copied Email
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Zelle Email
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Physical Pickup Card + 3-Step Timeline */}
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E3DDD3] space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9D5C63]">
                      Physical Item Pickups
                    </span>
                    <PackageCheck className="w-4 h-4 text-[#9D5C63]" />
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Ready to donate clothes, shoes, diapers, hygiene items, or toys? Give us a call
                    and we will coordinate a pickup with you.
                  </p>

                  <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#FAF7F2] border border-[#ECE6DC]">
                      <span className="font-semibold text-[#9D5C63] block">Step 1</span>
                      <span className="text-[#334155]">Gather clean items</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#FAF7F2] border border-[#ECE6DC]">
                      <span className="font-semibold text-[#9D5C63] block">Step 2</span>
                      <span className="text-[#334155]">Call our team</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#FAF7F2] border border-[#ECE6DC]">
                      <span className="font-semibold text-[#9D5C63] block">Step 3</span>
                      <span className="text-[#334155]">Direct door pickup</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF7F2] p-3.5 rounded-xl border border-[#E3DDD3]">
                    <a
                      href={phoneHref}
                      className="text-lg font-semibold text-[#182635] hover:text-[#9D5C63] transition-colors"
                    >
                      {phoneDisplay}
                    </a>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(phoneDisplay, setCopiedPhone)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-full bg-white border border-[#D8D0C5] hover:border-[#182635] text-[#182635] transition-colors cursor-pointer"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                      <a
                        href={phoneHref}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full bg-[#9D5C63] text-white hover:bg-[#874B52] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Call to Schedule
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Pickup & Support Coordinator Form */}
              <div className="lg:col-span-6 bg-white p-6 sm:p-9 rounded-2xl border border-[#E3DDD3]">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A6B82]">
                  Pickup & Support Coordinator
                </p>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#182635] mt-1.5">
                  Send a Note or Request a Pickup
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  Prefer to message us first? Fill out your details below to open a pre-addressed
                  email directly to <span className="text-[#182635] font-medium">{contactEmail}</span>.
                </p>

                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#334155] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4CEC4] bg-[#FAF7F2]/60 focus:bg-white focus:outline-none focus:border-[#1E3446]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#334155] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={donorPhone}
                        onChange={(e) => setDonorPhone(e.target.value)}
                        placeholder="e.g. (312) 555-0192"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4CEC4] bg-[#FAF7F2]/60 focus:bg-white focus:outline-none focus:border-[#1E3446]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#334155] mb-1.5">
                      How would you like to help?
                    </label>
                    <select
                      value={donationType}
                      onChange={(e) => setDonationType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4CEC4] bg-[#FAF7F2]/60 focus:bg-white focus:outline-none focus:border-[#1E3446]"
                    >
                      <option value="Physical Item Pickup">Physical Item Pickup</option>
                      <option value="Monetary Donation (Zelle)">Monetary Donation (Zelle)</option>
                      <option value="General Inquiry / Partnership">
                        General Inquiry / Partnership
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#334155] mb-1.5">
                      Items or Message
                    </label>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="List the items you have ready for pickup, your general area, or any questions..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4CEC4] bg-[#FAF7F2]/60 focus:bg-white focus:outline-none focus:border-[#1E3446]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-full bg-[#1E3446] text-[#FAF7F2] text-sm font-medium hover:bg-[#2A475E] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Open Pre-Filled Email
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#DCD5C9] bg-[#EFEAE1] py-12 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <BrandEmblem className="w-10 h-10 mt-0.5" />
            <div>
              <p className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#182635]">
                Toks Charitable Foundation
              </p>
              <p className="text-xs sm:text-sm text-[#526071] mt-1">
                A Ministry. A Mission. A Difference. — Dedicated to serving individuals and
                communities all over Africa.
              </p>
              <p className="text-xs text-[#64748B] mt-1.5">
                Toks Charitable Foundation is a registered 501(c)(3) non-profit organization.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5 text-sm">
            <a
              href={phoneHref}
              className="font-semibold text-[#182635] hover:text-[#9D5C63] transition-colors"
            >
              {phoneDisplay}
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="text-[#475569] hover:text-[#182635] transition-colors"
            >
              {contactEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}