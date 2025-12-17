const ProductList = ({ products }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border p-4 rounded-lg shadow-sm"
        >
          <h3 className="font-semibold text-lg">{product.name}</h3>
          <p className="text-gray-600">${product.price}</p>
          <p className="text-sm text-gray-400">{product.category}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
