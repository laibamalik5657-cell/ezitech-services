export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold text-blue-700">
            Ezitech
          </h1>

          <nav className="flex gap-6">
            <a href="/" className="text-blue-700">
              Home
            </a>

            <a href="/services">
              Services
            </a>

            <a href="#about">
              About
            </a>

            <a href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <section className="flex min-h-[450px] items-center justify-center bg-blue-50 px-6">
        <div className="max-w-3xl text-center">
          <p className="mb-4 font-semibold text-blue-700">
            Technology Solutions
          </p>

          <h2 className="text-5xl font-bold">
            Our Services
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            Discover innovative technology services
            designed to help businesses grow.
          </p>

          <a
            href="/services"
            className="mt-8 inline-block rounded-lg bg-blue-700 px-8 py-3 text-white"
          >
            Explore Services
          </a>
        </div>
      </section>

      <section id="about" className="px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">
          Technology for Your Business
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          Ezitech provides technology solutions
          to help businesses manage their operations.
        </p>
      </section>

      <footer
        id="contact"
        className="border-t py-6 text-center text-gray-500"
      >
        © 2026 Ezitech Services Showcase
      </footer>
    </main>
  );
}