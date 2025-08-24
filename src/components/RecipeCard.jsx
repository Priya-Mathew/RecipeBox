import React from "react";
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden w-48 h-60 flex flex-col">
      <img
        className="w-full h-32 object-cover"
        src={recipe.image || "/default-image.jpg"}
        alt={recipe.name}
      />
      <div className="p-3 flex flex-col justify-between flex-grow text-center">
        <h2 className="text-sm font-semibold truncate">{recipe.name}</h2>
        <Link
          to={`/recipe/${recipe.id}`}
          className="mt-2 inline-block bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-indigo-700 transition hover:underline underline-offset-4 decoration-2"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
