import React, { useState } from "react";

function LoginControl() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // user initially not logged in

  function handleLogin() {
    setIsLoggedIn(true);  // update state to logged in
  }

  function handleLogout() {
    setIsLoggedIn(false); // update state to logged out
  }

  return (
    <>
      <h2>{isLoggedIn ? "Welcome User!" : "Please Login"}</h2>

      {isLoggedIn ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </>
  );
}

export default LoginControl;
