import { Link } from "react-router-dom";
import useCartStore from "../stores/cartStore";

const Header = ({ onMenuToggle }) => {
  const cartCount = useCartStore((state) =>
    state.cartItems.reduce((count, item) => count + item.quantity, 0)
  );

  return (
    <header className="flex items-center justify-between bg-[#132322] text-white px-5 py-3 sticky top-0 z-50">
      {/* Hamburger */}
      <button
        onClick={onMenuToggle}
        className="text-2xl cursor-pointer hover:opacity-80"
      >
        ☰
      </button>

      {/* Logo */}
      <Link to="/inventory" className="text-xl font-bold tracking-wide no-underline text-white">
        Swag Labs
      </Link>

      {/* Cart */}
      <Link to="/cart" className="relative text-xl no-underline text-white">
        🛒
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
      </Link>
    </header>
  );
};

export default Header;
