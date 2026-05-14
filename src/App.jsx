import { useContext } from "react";
import { UserContext, UserProvider } from "./UserContext";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import "./App.css";

function AppContent() {
  const { user } = useContext(UserContext);

  return (
    <div className={`app ${user.themePreference}`}>
      <Navbar />
      <Dashboard />
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;