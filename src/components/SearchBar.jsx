import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setTerm(value);
    onSearch(value); // update filtered recipes in Home
  };

  return (
    <div className="flex justify-center my-4">
      <input
        type="text"
        placeholder="🔍 Search recipes..."
        value={term}
        onChange={handleChange}
        className="w-full md:w-2/3 px-4 py-2 rounded-lg bg-white/30 backdrop-blur-md border border-indigo-300 shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
    </div>
  );
}
