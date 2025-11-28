import React from "react";

const data = [
  { name: "Keerthi", date: "11-28" },
  { name: "Rahul", date: "12-03" }
];

export default function BirthdayList({ onClickName }) {
  const today = new Date().toISOString().slice(5, 10);

  return data
    .filter(b => b.date === today)
    .map((b, index) => (
      <button key={index} onClick={() => onClickName(b.name)}>
        Wish {b.name} 
      </button>
    ));
}
