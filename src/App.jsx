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
  Sparkles,
} from 'lucide-react';

const ACCEPTED_ITEMS = [
  {
    number: '01',
    name: 'New / Used as New Babies & Kids Clothes',
    tag: 'Newborn – All Youth Sizes',
    detail: 'Clean, new or gently worn everyday outfits, outerwear, and essentials for infants through teens.',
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
    detail: 'Direct financial support to fund shipping, logistics, and community outreach across Africa.',
  },
];

const MISSION_PILLARS = [
  {
    title: 'Meet Physical Needs',
    description:
      'Providing essential clothing, footwear, diapers, and hygiene supplies directly to children and families.',
  },
  {
    title: 'Encourage Spiritual Growth',
    description:
      'Sharing the love, hope, and compassion of Christ in every community we serve.',
  },
  {
    title: 'Empower Lasting Dignity',
    description:
      'Creating meaningful support and opportunity so individuals can live with purpose and hope.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedZelle, setCopiedZelle] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donationType, setDonationType] = useState('Physical Item Pickup');
  const [notes, setNotes] = useState('');

  const zelleEmail = 'tokscharitablefoundation@gmail.com';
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
    window.location.href = `mailto:${zelleEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E293B]">
      {/* Top Scripture Bar */}
      <div className="bg-[#EBF2F7] border-b border-[#D6E4F0] px-4 py-2.5 text-center text-xs sm:text-sm text-[#334155]">
        “Carry each other’s burdens, and in this way you will fulfill the law of Christ.” —{' '}
        <span className="font-semibold text-[#1E293B]">Galatians 6:2</span>
      </div>

      {/* Responsive Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7E2DA] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#EBF2F7] border border-[#CBDCEB] flex items-center justify-center text-[#3B5B75] font-serif-editorial font-bold text-2xl sm:text-3xl shrink-0">
              T
            </div>
            <div className="flex flex-col">
              <span className="font-serif-editorial text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-none text-[#1E293B]">
                TOKS
              </span>
              <span className="font-serif-editorial text-lg sm:text-xl lg:text-2xl font-bold tracking-normal text-[#1E293B] mt-0.5 leading-tight">
                Charitable Foundation
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-9 text-sm font-medium text-[#475569]">
            <a href="#mission" className="hover:text-[#1E293B] transition-colors">
              Our Mission
            </a>
            <a href="#accepted-items" className="hover:text-[#1E293B] transition-colors">
              What We Accept
            </a>
            <a href="#donate" className="hover:text-[#1E293B] transition-colors">
              How to Give
            </a>
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#donate"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium px-5 py-2.5 rounded-lg bg-[#1E293B] text-[#FAF8F5] hover:bg-[#334155] transition-colors shadow-xs"
            >
              Donate or Support
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg border border-[#E2DDD5] text-[#1E293B] hover:bg-[#F3EFEA] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E7E2DA] bg-[#FAF8F5] px-5 py-5 space-y-4">
            <nav className="flex flex-col space-y-3 text-base font-medium text-[#334155]">
              <a
                href="#mission"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#1E293B]"
              >
                Our Mission
              </a>
              <a
                href="#accepted-items"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#1E293B]"
              >
                What We Accept
              </a>
              <a
                href="#donate"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#1E293B]"
              >
                How to Give
              </a>
            </nav>
            <div className="pt-2 border-t border-[#E7E2DA] flex flex-col gap-2.5">
              <a
                href="#donate"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-lg bg-[#1E293B] text-white text-sm font-medium"
              >
                Give via Zelle
              </a>
              <a
                href={phoneHref}
                className="w-full text-center py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-[#1E293B] text-sm font-medium"
              >
                Call {phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Two-Column Desktop Hero */}
        <section className="border-b border-[#E7E2DA] bg-linear-to-b from-[#FAF8F5] via-[#FAF8F5] to-[#F4EFE8]/60">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Core Statement */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FDF6F7] border border-[#F2D5DA] text-xs font-semibold uppercase tracking-[0.14em] text-[#9D5C63]">
                  501(c)(3) Non-Profit Christian Ministry
                </div>

                <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1E293B] leading-[1.08]">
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
                    className="px-6 py-3.5 rounded-lg bg-[#1E293B] text-[#FAF8F5] text-sm font-medium hover:bg-[#334155] transition-colors text-center shadow-xs"
                  >
                    Give via Zelle
                  </a>
                  <a
                    href={phoneHref}
                    className="px-6 py-3.5 rounded-lg border border-[#CBD5E1] bg-white text-[#1E293B] text-sm font-medium hover:border-[#94A3B8] hover:bg-[#F8FAFC] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#4A6B82]" />
                    Call for Pickup: {phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Right Column: Featured Summary Card (Fills Desktop Balance) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white border border-[#E5DFD6] p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="flex items-center justify-between border-b border-[#EFECE6] pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#4A6B82] font-semibold">
                        Direct Support
                      </p>
                      <h2 className="font-serif-editorial text-2xl font-semibold text-[#1E293B] mt-0.5">
                        Two Ways to Partner
                      </h2>
                    </div>
                    <HeartHandshake className="w-6 h-6 text-[#9D5C63]" />
                  </div>

                  {/* Quick Zelle Strip */}
                  <div className="p-4 rounded-xl bg-[#EBF2F7]/75 border border-[#D6E4F0] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#3B5B75]">
                        1. Financial Gift (Zelle)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(zelleEmail, setCopiedZelle)}
                        className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-[#CBD5E1] text-[#1E293B] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                      >
                        {copiedZelle ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Email
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-sm font-medium text-[#1E293B] break-all">{zelleEmail}</p>
                  </div>

                  {/* Quick Pickup Strip */}
                  <div className="p-4 rounded-xl bg-[#FDF6F7] border border-[#F3D8DC] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#9D5C63]">
                        2. Item Donation Pickup
                      </span>
                      <a
                        href={phoneHref}
                        className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md bg-[#9D5C63] text-white hover:bg-[#874B52] transition-colors"
                      >
                        Call Now
                      </a>
                    </div>
                    <p className="text-sm text-[#334155]">
                      Call <span className="font-semibold text-[#1E293B]">{phoneDisplay}</span> to
                      arrange pickup for clothes, shoes, diapers, hygiene items, or toys.
                    </p>
                  </div>

                  <p className="text-xs text-center text-[#64748B] italic pt-1">
                    “Every donation makes a difference. Thank you for partnering with us to bring
                    hope and change lives!”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Pillars Section */}
        <section id="mission" className="border-b border-[#E7E2DA] py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#4A6B82] font-semibold">
                  A / Our Purpose
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1E293B] leading-tight">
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
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="grid sm:grid-cols-3 gap-4">
                  {MISSION_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="p-5 rounded-xl bg-white border border-[#E7E2DA] flex flex-col justify-between space-y-4"
                    >
                      <span className="text-xs font-semibold tracking-widest text-[#9D5C63]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-serif-editorial text-xl font-semibold text-[#1E293B]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Scripture Feature */}
                <blockquote className="p-6 sm:p-8 rounded-2xl bg-[#FDF6F7] border border-[#F2D5DA]">
                  <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#1E293B] leading-snug">
                    “Carry each other’s burdens, and in this way you will fulfill the law of
                    Christ.”
                  </p>
                  <footer className="mt-3 text-xs uppercase tracking-[0.2em] text-[#9D5C63] font-semibold">
                    Galatians 6:2
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Accepted Items Grid */}
        <section
          id="accepted-items"
          className="border-b border-[#E7E2DA] bg-[#F5F1EB]/60 py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#4A6B82] font-semibold">
                  B / Contributions
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1E293B] mt-2">
                  What We Accept
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#475569]">
                  The items and support we currently receive are listed below:
                </p>
              </div>

              <div className="max-w-md space-y-1.5">
                <p className="text-sm sm:text-base font-medium text-[#1E293B] leading-relaxed">
                  All physical donations are picked up directly by our team after a quick phone call.
                </p>
                <p className="text-sm text-[#475569] italic leading-relaxed">
                  &ldquo;Your generosity means a lot to us and helps us to continue our mission.&rdquo;
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACCEPTED_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="p-6 rounded-xl bg-white border border-[#E7E2DA] hover:border-[#CBD5E1] transition-colors flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-[#94A3B8]">{item.number}</span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#EBF2F7] text-[#3B5B75]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-2xl font-semibold text-[#1E293B]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Donate & Pickup Coordination Section */}
        <section id="donate" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Direct Zelle & Phone Pickup */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9D5C63] font-semibold">
                    C / Partner With Us
                  </p>
                  <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1E293B] mt-2">
                    To Donate or Support
                  </h2>
                  <p className="mt-3 text-base text-[#475569] leading-relaxed">
                    Every donation makes a difference. Give financially via Zelle or call us to
                    schedule a pickup for physical items.
                  </p>
                </div>

                {/* Zelle Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-[#EBF2F7]/80 border border-[#D6E4F0] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#3B5B75]">
                      Monetary Donations (Zelle)
                    </span>
                    <Mail className="w-4 h-4 text-[#3B5B75]" />
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Open your banking app’s Zelle transfer tool and send your gift directly to our
                    official foundation email:
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-[#CBD5E1]">
                    <span className="text-sm font-medium text-[#1E293B] break-all">
                      {zelleEmail}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(zelleEmail, setCopiedZelle)}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-lg bg-[#1E293B] text-white hover:bg-[#334155] transition-colors cursor-pointer"
                    >
                      {copiedZelle ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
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

                {/* Phone Pickup Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-[#FDF6F7] border border-[#F3D8DC] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#9D5C63]">
                      Physical Item Pickups
                    </span>
                    <PackageCheck className="w-4 h-4 text-[#9D5C63]" />
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Ready to donate clothes, shoes, diapers, hygiene items, or toys? Give us a call
                    and we will coordinate a pickup with you.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-[#E7D5D8]">
                    <a
                      href={phoneHref}
                      className="text-lg font-semibold text-[#1E293B] hover:text-[#9D5C63] transition-colors"
                    >
                      {phoneDisplay}
                    </a>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(phoneDisplay, setCopiedPhone)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] transition-colors cursor-pointer"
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
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg bg-[#9D5C63] text-white hover:bg-[#874B52] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Call to Schedule
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Pickup & Inquiry Email Builder */}
              <div className="lg:col-span-6 bg-white p-6 sm:p-9 rounded-2xl border border-[#E7E2DA] shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4A6B82]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Pickup & Support Coordinator
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#1E293B] mt-1.5">
                  Send a Note or Request a Pickup
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                  Prefer to message us first? Fill out your details below to open a pre-addressed
                  email directly to <span className="text-[#1E293B] font-medium">{zelleEmail}</span>.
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
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-[#FAF8F5]/50 focus:bg-white focus:outline-none focus:border-[#4A6B82]"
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
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-[#FAF8F5]/50 focus:bg-white focus:outline-none focus:border-[#4A6B82]"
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
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-[#FAF8F5]/50 focus:bg-white focus:outline-none focus:border-[#4A6B82]"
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
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-[#FAF8F5]/50 focus:bg-white focus:outline-none focus:border-[#4A6B82]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-lg bg-[#1E293B] text-[#FAF8F5] text-sm font-medium hover:bg-[#334155] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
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

      {/* Clean Footer — Zero Social Media Links */}
      <footer className="border-t border-[#E7E2DA] bg-[#F2EDE5] py-12 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-serif-editorial text-2xl font-bold text-[#1E293B]">
              Toks Charitable Foundation
            </p>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              A Ministry. A Mission. A Difference. — Dedicated to serving individuals and
              communities all over Africa.
            </p>
            <p className="text-xs text-[#64748B] mt-1.5">
              Toks Charitable Foundation is a registered 501(c)(3) non-profit organization.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5 text-sm">
            <a
              href={phoneHref}
              className="font-semibold text-[#1E293B] hover:text-[#9D5C63] transition-colors"
            >
              {phoneDisplay}
            </a>
            <a
              href={`mailto:${zelleEmail}`}
              className="text-[#475569] hover:text-[#1E293B] transition-colors"
            >
              {zelleEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}