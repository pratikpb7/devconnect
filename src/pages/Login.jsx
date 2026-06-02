import { AuthContext } from "../context/AuthContext";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill all the fields");
      return;
    }
    setError("");
    setLoading(true);
    setIsAuthenticated(true);
    setLoading(false);
  };

  return (
    <div
      className="
min-h-screen
flex
items-center
justify-center
p-4
"
    >
     
      <form
        onSubmit={handleLogin}
        className="
  w-full
  max-w-md
  p-6
  bg-black
  rounded-lg
  shadow-lg
  "
      ><h1 className="
text-2xl
md:text-4xl
font-bold
text-white
p-4
text-center
">Login Page</h1>
 {error && <p className="text-red-500">{error}</p>}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
border
text-white
p-2
rounded
w-full
mb-3
"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="
border
text-white
p-2
rounded
w-full
mb-3
"
        />

        <button
          disabled={loading}
          type="submit"
           className="
    bg-blue-500
    text-white
    px-6
    py-2
    rounded-lg
    "
        >
          {loading ? "Logging in " : "Login"}
        </button>
      </form>
    </div>
  );
}
