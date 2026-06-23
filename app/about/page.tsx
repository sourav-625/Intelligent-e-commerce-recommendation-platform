import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        {/* Hero Section */}
        <section className="bg-slate-900 text-white py-16">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">About ShopHub</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              A modern ecommerce platform built to showcase beautiful products with an elegant shopping experience.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
                <p className="text-lg text-slate-600 mb-4">
                  We believe that shopping should be simple, beautiful, and enjoyable. ShopHub was created to help makers, creators, and curated brands reach their customers with a polished, modern storefront.
                </p>
                <p className="text-lg text-slate-600">
                  Every detail matters—from responsive design to intuitive navigation—we're committed to creating an ecommerce experience that delights.
                </p>
              </div>
              <div className="rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 h-64 shadow-lg" />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Our Values</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: 'Quality First',
                  description: 'We believe in clean code, thoughtful design, and polished user experiences.',
                  icon: '✨',
                },
                {
                  title: 'Responsive Design',
                  description: 'Beautiful on every device. Mobile-first approach ensures accessibility for all.',
                  icon: '📱',
                },
                {
                  title: 'Developer Friendly',
                  description: 'Built with TypeScript, modern React, and reusable components for easy customization.',
                  icon: '⚡',
                },
              ].map((value) => (
                <div key={value.title} className="rounded-2xl bg-white p-8 shadow-sm border border-slate-200 hover:shadow-md transition">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                  <p className="text-slate-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-12">Built for Builders</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              ShopHub is open-source and ready for customization. Whether you're a solo creator or a growing brand, you have everything you need to build your perfect storefront.
            </p>
            <a href="/" className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-8 py-3 text-base font-semibold text-white transition hover:bg-emerald-400">
              Start Building Today
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
