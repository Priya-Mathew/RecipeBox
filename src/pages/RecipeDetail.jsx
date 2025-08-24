import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/recipes/${id}`)
      .then((res) => setRecipe(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!recipe)
    return <p className="text-center mt-10 text-gray-500 text-lg">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Image Card */}
        <div className="md:w-1/2 flex justify-center">
          <div className="w-64 rounded-xl overflow-hidden shadow-lg transform transition duration-300 hover:scale-105">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-96 object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {recipe.name}
              </h2>
            </div>
          </div>
        </div>
<br/><br/>
        {/* Recipe Details */}
        <div className="md:w-1/2 flex flex-col justify-start">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Ingredients</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {recipe.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {ing}
                </span>
              ))}
            </div>

            <h3 className="text-2xl font-semibold text-gray-800 mb-2">Instructions</h3>
            <p className="text-gray-700 leading-relaxed mb-6">{recipe.instructions}</p>

            {/* Back to Recipes Button */}
            <button
              onClick={() => navigate(-1)}
              className="bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition"
            >
              ← Back to Recipes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
