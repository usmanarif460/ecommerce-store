"use client";

import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/20/solid";
import {
  CurrencyDollarIcon,
  GlobeAmericasIcon,
} from "@heroicons/react/24/outline";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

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

export default function ProductOverviewModal({ product, open, onClose }) {
  if (!product) return null; // Don’t render if no product selected

  return (
    <Dialog open={open} onClose={onClose} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-stretch justify-center text-center md:items-center md:px-2 lg:px-4">
          <span
            aria-hidden="true"
            className="hidden md:inline-block md:h-screen md:align-middle"
          >
            &#8203;
          </span>

          <DialogPanel
            transition
            className="flex w-full transform text-left text-base transition data-closed:translate-y-4 data-closed:opacity-0 md:my-8 md:max-w-2xl lg:max-w-4xl"
          >
            <div className="relative flex w-full items-center overflow-hidden bg-white px-4 pt-14 pb-8 shadow-2xl sm:px-6 sm:pt-8 md:p-6 lg:p-8">
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 sm:top-8 sm:right-6"
              >
                <span className="sr-only">Close</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>

              {/* Content */}
              <div className="mx-auto mt-8 max-w-2xl lg:grid lg:grid-cols-12 lg:gap-x-8">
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
                  <h1 className="text-2xl font-bold text-gray-900">
                    {product.title}
                  </h1>
                  <p className="mt-3 text-xl font-semibold text-gray-900">
                    ${product.price}
                  </p>

                  {/* Rating */}
                  <div className="mt-3 flex items-center">
                    <p className="text-sm text-gray-700">
                      {product.rating?.rate} out of 5
                    </p>
                    <div className="ml-2 flex items-center">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <StarIcon
                          key={i}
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

                  {/* Add to cart */}
                  <button
                    type="button"
                    className="mt-4 w-full rounded-md bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700"
                  >
                    Add to cart
                  </button>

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
                    <h2 className="text-sm font-medium text-gray-900">
                      Category
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                      {product.category}
                    </p>
                  </div>

                  {/* Policies */}
                  <section className="mt-10">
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
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
