import React, { useState, useEffect } from "react";

function UserData() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Simulating API call
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then(response => response.json())
      .then(data => setUser(data));
  }, []); // runs only once when component loads

  if (user === null) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <h2>User Information</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </>
  );
}

export default UserData;
