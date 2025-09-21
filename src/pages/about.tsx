export default function AboutPage() {
  return (
    <section className="bg-emerald-50 min-h-screen flex items-center justify-center px-6 sm:px-12 lg:px-24">
      <div className="bg-white rounded-3xl shadow-lg p-10 max-w-3xl text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-emerald-950 mb-6">
          About Us
        </h1>

        {/* Paragraphs */}
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          At{" "}
          <span className="font-semibold text-emerald-700">Quickecom</span>, we
          believe launching your online store should be fast, simple, and
          powerful. Our platform is built for entrepreneurs, small businesses,
          and creators who want to sell online without the hassle.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          With Quickecom, you get a sleek, responsive storefront, secure
          payments, and powerful tools to grow your business—all in one place.
          Whether you’re selling products, services, or digital goods, we make
          e-commerce effortless.
        </p>

        <p className="text-lg text-gray-700 leading-relaxed">
          Our mission is to empower you to focus on what matters most: your
          customers and your growth.
        </p>
      </div>
    </section>
  );
}
