import React from "react";

export default function Toast({ message }) {
  return (
    <div style={{
      position: "fixed",
      right: 20,
      bottom: 20,
      background: "black",
      color: "white",
      padding: "10px 15px",
      borderRadius: 8
    }}>
      {message}
    </div>
  );
}
