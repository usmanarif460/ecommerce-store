import { useParams } from "react-router-dom";
import { StarIcon } from "@heroicons/react/20/solid";
import {
  CurrencyDollarIcon,
  GlobeAmericasIcon,
} from "@heroicons/react/24/outline";
import { useProductDetails } from "../hooks/useProducts";

const policies = [
  {
    name: "International delivery",
    icon: GlobeAmericasIcon,
    description: "Get your order in 2 years",
  },
  {
    name: "Loyalty rewards",
    icon: CurrencyDollarIcon,
    description: "Don't look at other tees",
  },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, isLoading, isError, error } = useProductDetails(id);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error?.message}</div>;
  if (!product) return <div>No product found</div>;

  return (
    <div className="bg-white">
      <div className="flex items-center justify-center py-4">
        <div className="mx-auto mt-8 max-w-2xl px-4 sm:px-6 lg:max-w-7xl ">
          <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
            {/* Image */}
            <div className="lg:col-span-6">
              <img
                src={product.image}
                alt={product.title}
                className="w-full rounded-lg object-contain lg:h-[400px]"
              />
            </div>

            {/* Details */}
            <div className="mt-8 lg:col-span-6 lg:mt-0">
              <div className="">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {product.title}
                  </h1>
                  <div className="flex gap-3">
                    <p className="text-xl font-semibold text-neutral-400">
                      Price:
                    </p>
                    <p className="text-xl font-semibold text-gray-900">
                      ${product.price}
                    </p>
                  </div>
                </div>

                {/* Rating */}
                <div className="mt-3 flex items-center">
                  <p className="text-sm text-gray-700">
                    {product.rating?.rate} out of 5
                  </p>
                  <div className="ml-2 flex items-center">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon
                        key={i}
                        aria-hidden="true"
                        className={classNames(
                          product.rating?.rate > i
                            ? "text-yellow-400"
                            : "text-gray-200",
                          "h-5 w-5"
                        )}
                      />
                    ))}
                  </div>
                  <span className="ml-3 text-sm text-gray-500">
                    ({product.rating?.count} reviews)
                  </span>
                </div>
              </div>
              <form>
                <button
                  type="button"
                  className="mt-4 w-full rounded-md bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700"
                >
                  Add to cart
                </button>
              </form>

              {/* Description */}
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-gray-900">
                  Description
                </h2>
                <p className="mt-4 text-sm text-gray-600">
                  {product.description}
                </p>
              </div>

              {/* Category */}
              <div className="mt-8 border-t border-gray-200 pt-6">
                <h2 className="text-sm font-medium text-gray-900">Category</h2>
                <p className="mt-2 text-sm text-gray-600">{product.category}</p>
              </div>

              {/* Policies */}
              <section aria-labelledby="policies-heading" className="mt-10">
                <h2 id="policies-heading" className="sr-only">
                  Our Policies
                </h2>
                <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {policies.map((policy) => {
                    const Icon = policy.icon;
                    return (
                      <div
                        key={policy.name}
                        className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center"
                      >
                        <dt>
                          <Icon
                            aria-hidden="true"
                            className="mx-auto h-6 w-6 text-gray-400"
                          />
                          <span className="mt-4 block text-sm font-medium text-gray-900">
                            {policy.name}
                          </span>
                        </dt>
                        <dd className="mt-1 text-sm text-gray-500">
                          {policy.description}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
