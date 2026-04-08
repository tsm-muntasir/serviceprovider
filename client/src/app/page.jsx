import Link from 'next/link';
import { ArrowRight, Star, Shield, Clock, MapPin } from 'lucide-react';

const categories = [
  { icon: '🔧', name: 'Plumber',      slug: 'plumber',      desc: 'Pipe fixing & water pump' },
  { icon: '⚡', name: 'Electrician',  slug: 'electrician',  desc: 'Wiring & circuit repair' },
  { icon: '🚗', name: 'Car Mechanic', slug: 'car-mechanic', desc: 'Engine & oil service' },
  { icon: '❄️', name: 'AC Repair',    slug: 'ac-repair',    desc: 'Service & gas refill' },
  { icon: '🧹', name: 'Cleaning',     slug: 'cleaning',     desc: 'Home & office cleaning' },
  { icon: '📚', name: 'Tutor',        slug: 'tutor',        desc: 'All subjects & grades' },
  { icon: '📷', name: 'Photographer', slug: 'photographer', desc: 'Events & weddings' },
  { icon: '🏠', name: 'Home Repair',  slug: 'home-repair',  desc: 'Painting & furniture' },
];

const steps = [
  { step: '01', title: 'Search a service', desc: 'Type what you need — plumber, AC repair, tutor — and your location.' },
  { step: '02', title: 'Compare providers', desc: 'See ratings, prices, photos and reviews. Pick the best fit.' },
  { step: '03', title: 'Book instantly',    desc: 'Choose date and time. Provider gets notified immediately.' },
  { step: '04', title: 'Rate & review',     desc: 'After the job, leave a review to help the community.' },
];

const trustPoints = [
  { icon: Shield, title: 'Verified providers',   desc: 'Every provider is ID-verified and reviewed by our admin team before listing.' },
  { icon: Star,   title: 'Rated by real users',  desc: 'Honest ratings from customers who actually booked the service.' },
  { icon: Clock,  title: 'Fast response',        desc: 'Most providers respond and confirm within 30 minutes.' },
  { icon: MapPin, title: 'Near you',             desc: 'Find services in your exact neighborhood — not just city-wide.' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-brand-600 via-brand-500 to-brand-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              🇧🇩 Serving Dhaka &amp; across Bangladesh
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Find trusted local<br />
              <span className="text-brand-100">services near you</span>
            </h1>
            <p className="text-lg text-brand-100 mb-10 max-w-xl leading-relaxed">
              Book verified plumbers, electricians, AC technicians, tutors and more.
              Fast, transparent, and reliable — all in one place.
            </p>

            {/* Search bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
              <input
                type="text"
                placeholder='Try "Plumber near Uttara" or "AC Repair Dhaka"'
                className="flex-1 px-5 py-3.5 rounded-xl text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-md"
              />
              <Link
                href="/providers-list"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl font-medium text-sm transition-colors shadow-md whitespace-nowrap"
              >
                Search <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <p className="mt-4 text-sm text-brand-100">
              10+ service categories · 100% verified providers · Book in 2 minutes
            </p>
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-slate-900 mb-3">Browse by category</h2>
            <p className="text-slate-500 text-base">Whatever you need, we have a verified professional for it.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/providers-list?category=${cat.slug}`}
                className="group flex flex-col items-center gap-3 p-5 bg-slate-50 hover:bg-brand-50 rounded-2xl border border-slate-200 hover:border-brand-200 transition-all duration-200 hover:shadow-card-hover"
              >
                <span className="text-3xl">{cat.icon}</span>
                <div className="text-center">
                  <p className="font-semibold text-slate-900 text-sm group-hover:text-brand-700">{cat.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/providers-list"
              className="inline-flex items-center gap-2 text-brand-600 font-medium text-sm hover:text-brand-700 transition-colors"
            >
              View all providers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-slate-900 mb-3">How it works</h2>
            <p className="text-slate-500">Book a service in four simple steps.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="relative bg-white rounded-2xl border border-slate-200 shadow-card p-6">
                <div className="text-4xl font-bold text-brand-100 mb-3">{s.step}</div>
                <h4 className="text-slate-900 mb-2">{s.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                {/* Connector arrow (hide on last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-slate-300 text-xl z-10">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust section ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-slate-900 mb-3">Why ServiceFinder?</h2>
            <p className="text-slate-500">We vet every provider so you don't have to worry.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPoints.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6">
                <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <h4 className="text-slate-900 mb-2">{title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-brand-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-white mb-4">Are you a service provider?</h2>
          <p className="text-brand-100 mb-8 text-base leading-relaxed">
            Join thousands of professionals already earning on ServiceFinder.
            Create your profile, get verified, and start receiving bookings today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register?role=provider"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-brand-700 px-6 py-3 rounded-xl font-semibold text-sm transition-colors shadow"
            >
              Register as Provider <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-medium text-sm transition-colors"
            >
              Sign up as Customer
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center text-white text-xs">🔧</div>
              <span className="font-semibold text-white">ServiceFinder</span>
            </div>
            <p className="text-sm">© {new Date().getFullYear()} ServiceFinder. Built with MERN + Next.js</p>
            <div className="flex gap-5 text-sm">
              <Link href="/providers-list" className="hover:text-white transition-colors">Browse</Link>
              <Link href="/login"          className="hover:text-white transition-colors">Login</Link>
              <Link href="/register"       className="hover:text-white transition-colors">Register</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
