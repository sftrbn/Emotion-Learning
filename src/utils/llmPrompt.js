const emotionContext = {
  focused: "Pengguna sedang fokus dan siap belajar.",
  confused: "Pengguna terlihat bingung dan butuh penjelasan lebih sederhana.",
  bored:
    "Pengguna terlihat bosan, butuh pendekatan yang lebih menarik atau analogi seru.",
  stressed:
    "Pengguna terlihat stres atau tertekan, butuh dukungan dan pendekatan yang tenang.",
  happy:
    "Pengguna terlihat senang dan bersemangat, bisa diberikan materi yang lebih menantang.",
};

export const buildPrompt = (emotion, topic) => {
  const ctx =
    emotionContext[emotion?.toLowerCase()] ||
    "Kondisi emosi pengguna tidak diketahui.";
  return `Kamu adalah tutor AI yang adaptif dan suportif.
  
Kondisi emosi pengguna saat ini: ${ctx}
Topik yang sedang dipelajari: "${topic}"

Berikan respons pembelajaran yang:
1. Sesuai dengan kondisi emosi pengguna
2. Relevan dengan topik yang dipelajari
3. Singkat dan mudah dipahami (maksimal 4 kalimat)
4. Gunakan bahasa Indonesia yang friendly

Langsung berikan responnya tanpa pembuka seperti "Tentu!" atau "Baik!".`;
};

export const askGemini = async (emotion, topic) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const prompt = buildPrompt(emotion, topic);

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    },
  );

  const data = await response.json();
  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Maaf, tidak ada respons."
  );
};
