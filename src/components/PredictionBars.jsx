const emotionConfig = {
  focused: { emoji: "🎯", color: "bg-green-400" },
  confused: { emoji: "🤔", color: "bg-yellow-400" },
  bored: { emoji: "😴", color: "bg-purple-400" },
  stressed: { emoji: "😰", color: "bg-red-400" },
  happy: { emoji: "😊", color: "bg-blue-400" },
};

const PredictionBars = ({ predictions }) => {
  if (!predictions || predictions.length === 0) return null;

  return (
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-md p-4 flex flex-col gap-3">
      <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
        Output
      </h3>
      {predictions.map((pred) => {
        const key = pred.className?.toLowerCase();
        const config = emotionConfig[key] || {
          emoji: "❓",
          color: "bg-gray-400",
        };
        const pct = (pred.probability * 100).toFixed(1);

        return (
          <div key={pred.className} className="flex items-center gap-3">
            <span className="text-lg w-6">{config.emoji}</span>
            <span className="text-sm text-gray-600 w-20 truncate">
              {pred.className}
            </span>
            <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
              <div
                className={`h-5 rounded-full transition-all duration-300 ${config.color}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-sm font-bold text-gray-700 w-12 text-right">
              {pct}%
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default PredictionBars;
