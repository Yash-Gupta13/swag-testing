import { Link } from "react-router-dom";
import useCartStore from "../stores/cartStore";

const ProductCard = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const inCart = useCartStore((state) =>
    state.cartItems.some((item) => item.id === product.id)
  );

  // Handle images - API returns array, sometimes with malformed data
  const imageUrl =
    product.images?.[0] && !product.images[0].includes('["')
      ? product.images[0]
      : "https://placehold.co/150x150?text=No+Image";

  return (
    <div className="flex gap-5 p-5 border-b border-gray-200 bg-white">
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <img
          src={imageUrl}
          alt={product.title}
          className="w-[150px] h-[150px] object-contain flex-shrink-0 rounded hover:opacity-80 transition-opacity"
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-col flex-1">
        <Link
          to={`/product/${product.id}`}
          className="text-lg font-bold text-[#132322] no-underline cursor-pointer hover:text-red-500 transition-colors"
        >
          {product.title}
        </Link>
        <span className="text-xs text-gray-400 mt-1">
          {product.category?.name || "Uncategorized"}
        </span>
        <p className="text-sm text-gray-500 mt-2 flex-1 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-[#132322]">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() =>
              inCart
                ? removeFromCart(product.id)
                : addToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: imageUrl,
                  })
            }
            className={`px-4 py-2 text-sm font-semibold rounded border-2 cursor-pointer transition-all duration-200 ${
              inCart
                ? "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                : "border-[#132322] text-[#132322] hover:bg-[#132322] hover:text-white"
            }`}
          >
            {inCart ? "Remove" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
