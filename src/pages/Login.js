import React from "react";

const Login = () => {
  return (
    <div>
      <h1>Login Page</h1>
      <form>
        <div>
          <label>Username:</label>
          <input type="text" placeholder="Masukkan username" />
        </div>
        <div>
          <label>Password:</label>
          <input type="password" placeholder="Masukkan password" />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
