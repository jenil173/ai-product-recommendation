const RecommendationInput = ({ value, onChange, onSubmit }) => {
  return (
    <div className="flex gap-2">
      <input
        className="flex-1 border p-3 rounded-lg"
        placeholder="e.g. I want a phone under $500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        onClick={onSubmit}
        className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
      >
        Ask AI
      </button>
    </div>
  );
};

export default RecommendationInput;
