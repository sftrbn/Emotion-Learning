const ChatResponse = ({ response, loading, emotion }) => {
  if (!response && !loading) return null;

  return (
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-md p-4">
      <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide mb-3">
        💬 Respons AI
      </h3>
      {loading ? (
        <div className="flex items-center gap-2 text-gray-400">
          <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
          <span>AI sedang berpikir...</span>
        </div>
      ) : (
        <p className="text-gray-700 leading-relaxed">{response}</p>
      )}
    </div>
  );
};

export default ChatResponse;
