import Link from "next/link";

export type Service = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  featured: boolean;
  image?: string;
};

type ServiceCardProps = {
  service: Service;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const imageSrc =
    service.image ||
    `https://placehold.co/600x360/eff6ff/1d4ed8?text=${encodeURIComponent(
      service.name
    )}`;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-44 w-full bg-blue-50">
        <img
          src={imageSrc}
          alt={service.name}
          className="h-full w-full object-cover"
        />
        {service.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-sm font-medium text-blue-600">
          {service.category}
        </p>

        <h2 className="mb-3 text-xl font-bold text-gray-900">
          {service.name}
        </h2>

        <p className="mb-5 flex-1 text-sm leading-6 text-gray-600">
          {service.description}
        </p>

        <div className="mb-5 flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-lg font-bold text-gray-900">
            PKR {service.price.toLocaleString()}
          </span>

          <span className="text-sm text-gray-500">{service.duration}</span>
        </div>

        <Link
          href={`/services/${service.slug}`}
          className="block rounded-lg bg-blue-600 px-4 py-3 text-center font-medium text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}