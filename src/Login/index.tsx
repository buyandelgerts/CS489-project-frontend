import { useState } from "react";

const LoginPage = ({
  onLogin,
  onRegister,
}: {
  onLogin: (u: string, p: string) => Promise<void>;
  onRegister: (u: string, p: string) => Promise<void>;
}) => {
  const [isRegisterView, setIsRegisterView] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      if (isRegisterView) {
        await onRegister(username, password);
      } else {
        await onLogin(username, password);
      }
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div
      className="bg-cover bg-center h-screen w-screen flex items-center justify-center font-sans"
      // style={{
      //   backgroundImage:
      //     "url('https://placehold.co/1920x1080/000000/FFF?text=Blurred+Cafe+Background')",
      // }}
    >
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl p-8 max-w-sm w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-orange-500 p-3 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 21.35A6.35 6.35 0 0 0 16.35 15H18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1" />
              <path d="M4 8h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" />
              <path d="M6 2v2" />
              <path d="M10 2v2" />
              <path d="M14 2v2" />
            </svg>
          </div>
        </div>
        <h1 className="text-xl font-bold text-orange-500">The Daily Grind</h1>
        <h2 className="text-2xl font-bold text-gray-800 mt-2 mb-6">
          {isRegisterView ? "Create Account" : "Employee Login"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4 text-left">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="username"
            >
              Username
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-orange-400"
              id="username"
              type="text"
              placeholder="Enter your username"
            />
          </div>
          <div className="mb-6 text-left relative">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-orange-400"
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 top-5 pr-3 flex items-center text-sm leading-5"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-500"
              >
                {showPassword ? (
                  <>
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                ) : (
                  <>
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                    <line x1="2" x2="22" y1="2" y2="22" />
                  </>
                )}
              </svg>
            </button>
          </div>
          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <button
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-lg w-full focus:outline-none focus:shadow-outline transition-colors duration-200 disabled:bg-orange-300"
            type="submit"
            disabled={isLoading}
          >
            {isLoading
              ? "Processing..."
              : isRegisterView
              ? "Register"
              : "Login"}
          </button>
        </form>
        <p className="text-center text-gray-600 text-sm mt-6">
          {isRegisterView
            ? "Already have an account?"
            : "Don't have an account?"}{" "}
          <button
            onClick={() => {
              setIsRegisterView(!isRegisterView);
              setError("");
            }}
            className="font-semibold text-orange-500 hover:text-orange-600"
          >
            {isRegisterView ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
