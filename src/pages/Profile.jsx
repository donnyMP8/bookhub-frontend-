import { useEffect, useState } from "react";
import * as usersAPI from "../api/users";
import "./PageStyles.css";

function Profile() {
  const [user, setUser] = useState(null);

  const userId = 1; // temporary until real auth

  useEffect(() => {
    usersAPI.getUser(userId).then(data => setUser(data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="page-container">
      <h1>Your Profile</h1>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}

export default Profile;
