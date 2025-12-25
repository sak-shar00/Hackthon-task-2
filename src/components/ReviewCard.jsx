const ReviewCard = ({ title, data }) => {
  // Handle case where data is undefined or null
  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  // Format key to readable label
  const formatKey = (key) => {
    return key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  return (
    <div className="border rounded-lg p-4 space-y-2 bg-white shadow-sm">
      <h3 className="font-semibold text-lg text-black">{title}</h3>

      {Object.entries(data)
        .filter(
          ([_, value]) => value !== undefined && value !== null && value !== ""
        )
        .map(([key, value]) => (
          <div
            key={key}
            className="flex justify-between text-sm border-b py-2 last:border-0"
          >
            <span className="text-zinc-600">{formatKey(key)}</span>
            <span className="font-medium text-black">
              {Array.isArray(value) ? value.join(", ") : String(value)}
            </span>
          </div>
        ))}
    </div>
  );
};

export default ReviewCard;
