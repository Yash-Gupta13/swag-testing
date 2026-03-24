import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import useCartStore from "../stores/cartStore";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);

  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const inCart = useCartStore((state) =>
    product ? state.cartItems.some((item) => item.id === product.id) : false
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#132322]"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 text-lg">
          {error || "Product not found"}
        </p>
        <button
          onClick={() => navigate("/inventory")}
          className="mt-4 px-6 py-2 bg-[#132322] text-white rounded cursor-pointer hover:bg-[#1a3332]"
        >
          Back to Products
        </button>
      </div>
    );
  }

  const imageUrl =
    product.images?.[0] && !product.images[0].includes('["')
      ? product.images[0]
      : "https://placehold.co/400x400?text=No+Image";

  return (
    <div className="max-w-5xl mx-auto px-5 py-8">
      <button
        onClick={() => navigate("/inventory")}
        className="mb-6 text-sm text-[#132322] hover:text-red-500 cursor-pointer font-semibold transition-colors"
      >
        ← Back to products
      </button>

      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-lg shadow-sm p-6">
        {/* Image */}
        <div className="md:w-1/2 flex items-center justify-center">
          <img
            src={imageUrl}
            alt={product.title}
            className="max-w-full max-h-[400px] object-contain rounded"
          />
        </div>

        {/* Details */}
        <div className="md:w-1/2 flex flex-col">
          <span className="text-xs text-gray-400 uppercase tracking-wider mb-2">
            {product.category?.name || "Uncategorized"}
          </span>
          <h1 className="text-2xl font-bold text-[#132322] mb-4">
            {product.title}
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed flex-1">
            {product.description}
          </p>
          <div className="mt-6">
            <span className="text-3xl font-bold text-[#132322]">
              ${product.price.toFixed(2)}
            </span>
          </div>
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
            className={`mt-6 px-6 py-3 text-sm font-semibold rounded border-2 cursor-pointer transition-all duration-200 ${
              inCart
                ? "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                : "border-[#132322] text-[#132322] hover:bg-[#132322] hover:text-white"
            }`}
          >
            {inCart ? "Remove from Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
