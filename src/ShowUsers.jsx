import React, { useState, useEffect } from "react";

function ShowUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Ambil data dari API JSONPlaceholder
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Gagal fetch data:", err));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Daftar Pengguna</h2>
      {users.map((u) => (
        <div key={u.id} style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "10px",
          margin: "10px auto",
          width: "300px",
          backgroundColor: "#f9f9f9"
        }}>
          <p><b>{u.name}</b></p>
          <p>{u.email}</p>
          <p>{u.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default ShowUsers;
