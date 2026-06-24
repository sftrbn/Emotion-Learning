import { useState } from "react";
import useTeachableMachine from "./hooks/useTeachableMachine";
import EmotionBadge from "./components/EmotionBadge";
import PredictionBars from "./components/PredictionBars";
import ChatResponse from "./components/ChatResponse";
import { askGemini } from "./utils/llmPrompt";

const MODEL_URL = "https://teachablemachine.withgoogle.com/models/SGrbsMfk8/";

function App() {
  const [started, setStarted] = useState(false);
  const [topic, setTopic] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    containerRef,
    topEmotion,
    predictions,
    startWebcam,
    stopWebcam,
    error,
  } = useTeachableMachine(MODEL_URL);

  const handleStart = async () => {
    setStarted(true);
    await startWebcam();
  };

  const handleStop = () => {
    stopWebcam();
    setStarted(false);
    setResponse("");
  };

  const handleAsk = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    const emotion = topEmotion?.className || "neutral";
    const result = await askGemini(emotion, topic);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center gap-6 p-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-blue-700">
          😊 Emotion Learning
        </h1>
        <p className="text-gray-400 mt-1">
          AI yang memahami perasaanmu saat belajar
        </p>
      </div>

      {error && (
        <div className="bg-red-100 text-red-600 px-4 py-3 rounded-lg text-center">
          ⚠️ {error}
        </div>
      )}

      {!started ? (
        <button
          onClick={handleStart}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg transition-all"
        >
          🎥 Mulai Deteksi
        </button>
      ) : (
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Kiri: webcam + badge + stop */}
          <div className="flex flex-col items-center gap-4">
            <div
              ref={containerRef}
              className="rounded-2xl border-4 border-blue-400 shadow-xl overflow-hidden"
              style={{ width: 300, height: 300 }}
            />
            <EmotionBadge emotion={topEmotion} />
            <button
              onClick={handleStop}
              className="bg-red-400 hover:bg-red-500 text-white px-5 py-2 rounded-xl transition-all"
            >
              ⏹ Stop
            </button>
          </div>

          {/* Kanan: bars + input topik + respons AI */}
          <div className="flex flex-col gap-4 w-full max-w-sm">
            <PredictionBars predictions={predictions} />

            {/* Input topik */}
            <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col gap-3">
              <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                📚 Topik Belajar
              </h3>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                placeholder="Contoh: integral, photosynthesis, algoritma..."
                className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button
                onClick={handleAsk}
                disabled={loading || !topic.trim()}
                className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              >
                🤖 Tanya AI
              </button>
            </div>

            <ChatResponse
              response={response}
              loading={loading}
              emotion={topEmotion}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
