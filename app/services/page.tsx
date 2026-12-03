
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ServiceCard, { type Service } from "@/app/components/ServiceCard";

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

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
  }, [search, retryCount]);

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

        {search.trim() && !loading && !error && (
          <div className="relative mx-auto -mt-8 mb-8 max-w-xl overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
            {services.length > 0 ? (
              services.slice(0, 5).map((service) => (
                <Link
                  key={service._id}
                  href={`/services/${service.slug}`}
                  className="block border-b border-gray-100 px-5 py-3 text-gray-800 transition hover:bg-blue-50 hover:text-blue-600 last:border-b-0"
                >
                  {service.name}
                </Link>
              ))
            ) : (
              <p className="px-5 py-3 text-sm text-gray-500">
                No suggestions found.
              </p>
            )}
          </div>
        )}


        {loading && (
          <div className="flex flex-col items-center py-10">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
            <p className="mt-3 text-gray-600">
              Loading services...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="py-10 text-center">
            <p className="mb-4 text-red-600">{error}</p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && services.length === 0 && (
          <p className="py-10 text-center text-gray-600">
            No services found.
          </p>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
              />
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
