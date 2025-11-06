"use client";
import React, { useEffect, useState } from 'react'

const users = () => {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        fetch("/api/login")
        .then((res) => res.json())
        .then((data) => setUsers(data.users));
    }, []);
  return (
      <div>
          <h1 className="text-3xl font-bold mb-4">All Users</h1>
          <div className="container p-5 flex flex-wrap gap-3">
            {users.map((user) => (
              <div className="text-center border shadow w-90 p-5" key={user["id"]}>
                <p>{user["email"]}</p>
                <p>{user["password"]}</p>
              </div>
            ))}
          </div>
    </div>
  )
}

export default users