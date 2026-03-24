import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const authError = useAuthStore((state) => state.authError);
  const setAuthError = useAuthStore((state) => state.setAuthError);

  // If already logged in, redirect to inventory
  if (accessToken && user) {
    return <Navigate to="/inventory" replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError(null);

    if (!email.trim() || !password.trim()) {
      setAuthError("Email and password are required");
      return;
    }

    try {
      setIsLoading(true);
      await login(email, password);
      navigate("/inventory");
    } catch {
      // Error is already set in the store
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail("john@mail.com");
    setPassword("changeme");
    setAuthError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#132322]">Swag Labs</h1>
      </div>

      {/* Login Form */}
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              placeholder="e.g. john@mail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setAuthError(null);
              }}
              disabled={isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#132322] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setAuthError(null);
              }}
              disabled={isLoading}
              className="w-full px-4 py-3 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#132322] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {authError && (
            <div className="bg-red-50 border border-red-200 rounded p-3">
              <p className="text-red-600 text-sm text-center">{authError}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#132322] text-white py-3 rounded font-semibold text-sm hover:bg-[#1a3332] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* Demo credentials helper */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs font-semibold text-gray-600 mb-2">
            Demo Credentials:
          </p>
          <div className="text-xs text-gray-500 space-y-1">
            <p>
              <span className="font-medium">Email:</span> john@mail.com
            </p>
            <p>
              <span className="font-medium">Password:</span> changeme
            </p>
          </div>
          <button
            type="button"
            onClick={fillDemoCredentials}
            disabled={isLoading}
            className="mt-3 text-xs text-[#132322] font-semibold hover:text-red-500 transition-colors cursor-pointer underline disabled:opacity-50"
          >
            Auto-fill demo credentials
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
