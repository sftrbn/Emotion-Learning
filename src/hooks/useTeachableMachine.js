import { useEffect, useRef, useState } from "react";

const useTeachableMachine = (modelURL) => {
  const [predictions, setPredictions] = useState([]);
  const [topEmotion, setTopEmotion] = useState(null);
  const [error, setError] = useState(null);
  const modelRef = useRef(null); // ← pakai ref bukan state
  const webcamRef = useRef(null);
  const animFrameRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!modelURL) return;
    const loadModel = async () => {
      try {
        const tm = window.tmImage;
        if (!tm) {
          setError("Library Teachable Machine belum loaded, refresh dulu.");
          return;
        }
        const loadedModel = await tm.load(
          modelURL + "model.json",
          modelURL + "metadata.json",
        );
        modelRef.current = loadedModel; // ← simpan ke ref
      } catch (err) {
        setError("Gagal load model: " + err.message);
      }
    };
    loadModel();
  }, [modelURL]);

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach((t) => t.stop());

      const tm = window.tmImage;
      const webcam = new tm.Webcam(300, 300, true);
      await webcam.setup();
      await webcam.play();
      webcamRef.current = webcam;

      if (containerRef.current) {
        containerRef.current.innerHTML = "";
        containerRef.current.appendChild(webcam.canvas);
      }

      setError(null);
      tick(webcam);
    } catch (err) {
      setError("Kamera tidak bisa diakses: " + err.message);
    }
  };

  const tick = (webcam) => {
    const run = async () => {
      webcam.update();
      if (modelRef.current) {
        // ← pakai ref
        const preds = await modelRef.current.predict(webcam.canvas);
        setPredictions(preds);
        const top = preds.reduce((a, b) =>
          a.probability > b.probability ? a : b,
        );
        setTopEmotion(top);
      }
      animFrameRef.current = requestAnimationFrame(run);
    };
    animFrameRef.current = requestAnimationFrame(run);
  };

  const stopWebcam = () => {
    cancelAnimationFrame(animFrameRef.current);
    if (webcamRef.current) webcamRef.current.stop();
  };

  return {
    containerRef,
    topEmotion,
    predictions,
    startWebcam,
    stopWebcam,
    error,
  };
};

export default useTeachableMachine;
