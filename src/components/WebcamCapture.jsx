import { useEffect, useRef } from "react";

const WebcamCapture = ({ webcamRef }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (webcamRef.current?.canvas && containerRef.current) {
        const container = containerRef.current;
        // append canvas TM langsung ke container
        if (!container.contains(webcamRef.current.canvas)) {
          container.innerHTML = "";
          container.appendChild(webcamRef.current.canvas);
        }
      }
    }, 100);
    return () => clearInterval(interval);
  }, [webcamRef]);

  return (
    <div
      ref={containerRef}
      className="rounded-xl border-4 border-blue-400 shadow-lg overflow-hidden"
      style={{ width: 300, height: 300 }}
    />
  );
};

export default WebcamCapture;
