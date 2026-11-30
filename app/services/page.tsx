
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Service = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  featured: boolean;
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/services?search=${encodeURIComponent(search)}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Could not load services");
        }

        setServices(data.services);
      } catch {
        setError("Services load nahi ho sakin. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchServices, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-6 inline-block text-blue-600 hover:underline"
        >
          ← Back to Home
        </Link>

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Our Services
          </h1>

          <p className="mt-3 text-gray-600">
            Explore the services we offer for your business.
          </p>
        </div>

        <div className="mx-auto mb-10 max-w-xl">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search services..."
            className="w-full rounded-lg border border-gray-300 bg-white px-5 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {loading && (
          <p className="py-10 text-center text-gray-600">
            Loading services...
          </p>
        )}

        {error && (
          <p className="py-10 text-center text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && services.length === 0 && (
          <p className="py-10 text-center text-gray-600">
            No services found.
          </p>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service._id}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {service.featured && (
                  <span className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                    Featured
                  </span>
                )}

                <p className="mb-2 text-sm font-medium text-blue-600">
                  {service.category}
                </p>

                <h2 className="mb-3 text-xl font-bold text-gray-900">
                  {service.name}
                </h2>

                <p className="mb-5 text-sm leading-6 text-gray-600">
                  {service.description}
                </p>

                <div className="mb-5 flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">
                    PKR {service.price.toLocaleString()}
                  </span>

                  <span className="text-sm text-gray-500">
                    {service.duration}
                  </span>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="block rounded-lg bg-blue-600 px-4 py-3 text-center font-medium text-white hover:bg-blue-700"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
