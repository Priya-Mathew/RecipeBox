import { useState, useEffect } from "react";
import axios from "axios";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/recipes")
      .then((res) => {
        setRecipes(res.data);
        setFilteredRecipes(res.data); // initially show all
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSearch = (query) => {
    const filtered = recipes.filter((r) =>
      r.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRecipes(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-orange-500 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-red-600">RecipeBox</h1>
          <div className="w-1/2">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        {loading ? (
          <p className="text-center text-gray-600 mt-6">Loading recipes...</p>
        ) : (
          <RecipeList recipes={filteredRecipes} />
        )}
      </main>
    </div>
  );
}
