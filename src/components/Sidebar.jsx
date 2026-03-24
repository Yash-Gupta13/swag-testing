import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    onClose();
    navigate("/");
  };

  const menuItems = [
    { label: "All Items", path: "/inventory" },
    { label: "Cart", path: "/cart" },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[199]"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`fixed top-0 left-0 w-72 h-full bg-white shadow-xl z-[200] transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex justify-end p-4">
          <button
            onClick={onClose}
            className="text-2xl text-[#132322] cursor-pointer hover:text-red-500"
          >
            ✕
          </button>
        </div>

        {/* User info */}
        {user && (
          <div className="px-6 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover bg-gray-200"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=132322&color=fff`;
                }}
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#132322] truncate">
                  {user.name}
                </p>
                <p className="text-xs text-gray-400 truncate">{user.email}</p>
              </div>
            </div>
            <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[#132322] text-white rounded">
              {user.role}
            </span>
          </div>
        )}

        {/* Navigation */}
        <ul className="px-6 list-none flex-1">
          {menuItems.map((item) => (
            <li key={item.label} className="border-b border-gray-200">
              <Link
                to={item.path}
                onClick={onClose}
                className="block py-4 text-[#132322] text-lg no-underline hover:text-red-500 transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Logout button at bottom */}
        <div className="px-6 py-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full py-3 text-sm font-semibold text-red-500 border-2 border-red-500 rounded cursor-pointer hover:bg-red-500 hover:text-white transition-all bg-transparent"
          >
            Logout
          </button>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
