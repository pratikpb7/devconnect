import { useContext } from "react";
import Approutes from "./routes/Approutes";
import Navbar from "./components/Navbar";
import DashboardCard from "./components/DashboardCard";
import AddUser from "./pages/AddUser";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={
        darkMode
          ? "bg-zinc-950 text-white min-h-screen transition-colors duration-300"
          : "bg-white text-gray-900 min-h-screen transition-colors duration-300"
      }
    >
      <Approutes />
    </div>
  );
}

export default App;
