"use client";
import { useState } from "react";

export default function About() {
  const [count, setcount] = useState(0);

  const handleCount = () => {
    setcount(count + 1);
  };
  return (
    <div>
      <button onClick={handleCount} className="btn">
        This is about page
      </button>
      Count: {count}
    </div>
  );
}
