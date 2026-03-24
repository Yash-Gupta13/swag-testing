import { useNavigate } from "react-router-dom";
import useCartStore from "../stores/cartStore";

const CartPage = () => {
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.cartItems);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const cartTotal = useCartStore((state) =>
    state.cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  );

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        <h2 className="text-2xl font-bold text-[#132322] mb-4">
          Your Cart is Empty
        </h2>
        <p className="text-gray-500 mb-6">
          Looks like you haven't added any items yet.
        </p>
        <button
          onClick={() => navigate("/inventory")}
          className="px-6 py-3 bg-[#132322] text-white rounded font-semibold cursor-pointer hover:bg-[#1a3332] transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <h2 className="text-2xl font-bold text-[#132322] mb-6">Your Cart</h2>

      <div className="flex flex-col gap-0">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 bg-white border-b border-gray-200"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-20 h-20 object-contain rounded flex-shrink-0"
            />

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-[#132322] truncate">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                ${item.price.toFixed(2)}
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded text-lg cursor-pointer hover:bg-gray-100"
              >
                −
              </button>
              <span className="w-8 text-center font-semibold text-sm">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded text-lg cursor-pointer hover:bg-gray-100"
              >
                +
              </button>
            </div>

            {/* Subtotal */}
            <div className="w-20 text-right">
              <span className="text-sm font-bold text-[#132322]">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700 cursor-pointer text-lg font-bold"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-6 bg-white rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-[#132322]">Total:</span>
          <span className="text-2xl font-bold text-[#132322]">
            ${cartTotal.toFixed(2)}
          </span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={clearCart}
            className="flex-1 py-3 border-2 border-red-500 text-red-500 rounded font-semibold cursor-pointer hover:bg-red-500 hover:text-white transition-all"
          >
            Clear Cart
          </button>
          <button
            onClick={() => {
              alert("Checkout complete! Thank you for your purchase.");
              clearCart();
              navigate("/inventory");
            }}
            className="flex-1 py-3 bg-[#132322] text-white rounded font-semibold cursor-pointer hover:bg-[#1a3332] transition-colors"
          >
            Checkout
          </button>
        </div>
      </div>

      <button
        onClick={() => navigate("/inventory")}
        className="mt-4 text-sm text-[#132322] hover:text-red-500 cursor-pointer font-semibold transition-colors"
      >
        ← Continue Shopping
      </button>
    </div>
  );
};

export default CartPage;
