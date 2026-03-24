import React, { useState } from "react";

const UserForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);
  const [isSubscribed, setIsSubscribed] = useState(false);

  return (
    <div>
      <div
        style={{
          padding: "20px",
          backgroundColor: "black",
          borderRadius: "10px",
          width: "500px",
        }}
      >
        <h2
          id="heading"
          style={{
            backgroundColor: "darkslategray",
            borderRadius: "3px",
            color: "greenyellow",
          }}
        >
          USER FORM
        </h2>
        <form>
          <div>
            <label>UserName:</label>
            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value.replace(/[0-9]/g, "").toUpperCase())
              }
              style={{
                width: "95%",
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid yellow",
                backgroundColor: "darkgray",
                color: "white",
              }}
            />
          </div>

          <div>
            <label>EMAIL ID:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "95%",
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid yellow",
                backgroundColor: "darkgray",
                color: "white",
              }}
            />
          </div>

          <div>
            <label>Age:</label>
            <input
              type="number"
              min={0}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              style={{
                width: "95%",
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid yellow",
                backgroundColor: "darkslateblue",
                color: "white",
              }}
            />
          </div>
          <div>
            <input
              type="checkbox"
              value={isSubscribed}
              onChange={(e) => setIsSubscribed(e.target.checked)}
            />
            <label>Check here to Subscribe</label>
          </div>
        </form>
      </div>

      <div
        className="output-card"
        style={{
          backgroundColor: "ThreeDDarkShadow",
          borderRadius: "10px",
          width: "500px",
          padding: "20px",
          color: "black",
        }}
      >
        <h3 style={{ backgroundColor: "navajowhite", borderRadius: "3px" }}>
          USER INFO
        </h3>
        <div style={{ color: "darksalmon" }}>
          <p>Your Name:{name}</p>
          <p>Your Email: {email}</p>
          <p>Your Age:{age}</p>
          <p>Subscribed: {isSubscribed ? "YES" : "NO"} </p>
        </div>
      </div>
    </div>
  );
};

export default UserForm;
