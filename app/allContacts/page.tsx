"use client";
import React, { useEffect, useState } from "react";

const AllContacts = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("/api/contact")
      .then((res) => res.json())
      .then((data) => setContacts(data.contacts));
  }, []);
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-center">All Contacts</h1>
      <div className="container p-5 flex flex-wrap gap-3">
        {contacts.map((contact) => (
          <div
            className="text-start border shadow w-90 p-5"
            key={contact["id"]}
          >
              <h2>
                <span className="font-bold">Name</span>: {contact["name"]}
              </h2>
              <p>
                <span className="font-bold">email</span>: {contact["email"]}
              </p>
              <p>
                <span className="font-bold">message</span>: {contact["message"]}
              </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllContacts;
