export const instant = false;

import { notFound } from "next/navigation";
import Link from "next/link";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";

type Service = {
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  featured: boolean;
};

async function getService(slug: string): Promise<Service | null> {
  await connectDB();

  const db = mongoose.connection.db;

  if (!db) {
    throw new Error("Database connection not found");
  }

  const service = await db.collection("services").findOne({ slug });

  if (!service) {
    return null;
  }

  return {
    name: service.name,
    slug: service.slug,
    category: service.category,
    description: service.description,
    price: Number(service.price),
    duration: service.duration,
    featured: Boolean(service.featured),
  };
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    return {
      title: "Service Not Found | Ezitech",
    };
  }

  return {
    title: `${service.name} | Ezitech Services`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/services"
          className="mb-8 inline-block text-blue-600 hover:underline"
        >
          ← Back to Services
        </Link>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-12">
          {service.featured && (
            <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              Featured Service
            </span>
          )}

          <p className="mb-3 font-semibold text-blue-600">
            {service.category}
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            {service.name}
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            {service.description}
          </p>

          <div className="mt-8 grid gap-4 rounded-xl bg-gray-50 p-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Service Price</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">
                PKR {service.price.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Estimated Duration</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">
                {service.duration}
              </p>
            </div>
          </div>

          <Link
            href="/services"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Explore More Services
          </Link>
        </div>
      </div>
    </main>
  );
}
