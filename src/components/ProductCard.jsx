import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product_data, onQuickView }) => {
  //   const navigate = useNavigate();
  //   const handleClick = (id) => {
  //     navigate(`/products/${id}`); // 👈 sends user to product detail page
  //   };
  return (
    <div
      key={product_data.id}
      className="group relative"
      //   onClick={() => handleClick(product_data.id)}
    >
      <img
        src={product_data.image}
        alt={product_data.title}
        loading="lazy"
        width={200}
        height={200}
        className="aspect-square bg-cover w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
      />
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-700">
            <a href="#">
              <span aria-hidden="true" className="absolute inset-0" />
              {product_data.title}
            </a>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product_data.category}</p>
        </div>
        <p className="text-sm font-medium text-gray-900">
          ${product_data.price}
        </p>
      </div>
      <button
        className="absolute z-50 inset-x-0 cursor-pointer bottom-24 mx-auto w-32 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={() => onQuickView(product_data)} // Call the onQuickView prop function
      >
        Quick View
      </button>
    </div>
  );
};

export default ProductCard;
