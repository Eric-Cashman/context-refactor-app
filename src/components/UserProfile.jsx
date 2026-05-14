import { useContext } from "react";
import { UserContext } from "../UserContext";

function UserProfile() {
  const { user, setUser } = useContext(UserContext);

  const toggleTheme = () => {
    setUser((prev) => ({
      ...prev,
      themePreference: prev.themePreference === "light" ? "dark" : "light",
    }));
  };

  return (
    <div className="user-profile">
      <h4>User Profile</h4>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Theme:</strong> {user.themePreference}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default UserProfile;