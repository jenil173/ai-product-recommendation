import { useState } from "react";
import { products } from "./data/products";
import RecommendationInput from "./components/RecommendationInput";
import ProductList from "./components/ProductList";

function App() {
  const [input, setInput] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  const handleRecommendation = () => {
    const text = input.toLowerCase();

    // 1️⃣ Detect category
    let category = null;
    if (text.includes("phone")) category = "phone";
    if (text.includes("laptop")) category = "laptop";

    // 2️⃣ Extract price dynamically (any number)
    const priceMatch = text.match(/\d+/);
    const maxPrice = priceMatch ? Number(priceMatch[0]) : null;

    // 3️⃣ Apply filters
    let result = products;

    if (category) {
      result = result.filter(p => p.category === category);
    }

    if (maxPrice) {
      result = result.filter(p => p.price <= maxPrice);
    }

    setFilteredProducts(result);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">
          AI Product Recommendation System
        </h1>

        <RecommendationInput
          value={input}
          onChange={setInput}
          onSubmit={handleRecommendation}
        />

        <ProductList products={filteredProducts} />
      </div>
    </div>
  );
}

export default App;
