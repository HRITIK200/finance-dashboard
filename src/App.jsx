import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
        <Navbar dark={dark} setDark={setDark} />
          <Dashboard />
      </div>
    </div>
  );
}

export default App;