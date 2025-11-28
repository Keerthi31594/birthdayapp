import React, { useState } from "react";
import BirthdayList from "./BirthdayList";
import Toast from "./Toast";

export default function App() {
  const [msg, setMsg] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <BirthdayList onClickName={(n) => {
        setMsg(`🎉 ${n}'s Birthday Today!`);
        setTimeout(() => setMsg(""), 2500);
      }} />
      {msg && <Toast message={msg} />}
    </div>
  );
}
