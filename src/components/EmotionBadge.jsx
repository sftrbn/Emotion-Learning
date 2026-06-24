const emotionConfig = {
  focused: { emoji: "🎯", color: "bg-green-500", label: "Focused" },
  confused: { emoji: "🤔", color: "bg-yellow-500", label: "Confused" },
  bored: { emoji: "😴", color: "bg-purple-500", label: "Bored" },
  stressed: { emoji: "😰", color: "bg-red-500", label: "Stressed" },
  happy: { emoji: "😊", color: "bg-blue-500", label: "Happy" },
};

const EmotionBadge = ({ emotion }) => {
  if (!emotion) return null;
  const key = emotion.className?.toLowerCase();
  const config = emotionConfig[key] || {
    emoji: "❓",
    color: "bg-gray-400",
    label: emotion.className,
  };

  return (
    <div
      className={`flex items-center gap-3 px-6 py-3 rounded-2xl text-white text-xl font-bold shadow-lg ${config.color}`}
    >
      <span className="text-3xl">{config.emoji}</span>
      <span>{config.label}</span>
      <span className="ml-2 text-sm font-normal opacity-80">
        {(emotion.probability * 100).toFixed(1)}%
      </span>
    </div>
  );
};

export default EmotionBadge;
