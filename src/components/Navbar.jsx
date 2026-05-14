import { useContext } from "react";
import { UserContext } from "../UserContext";

function Navbar() {
  const { user } = useContext(UserContext);

  return (
    <nav className="navbar">
      <h1>MyApp</h1>
      <span>Welcome, {user.name}!</span>
    </nav>
  );
}

export default Navbar;