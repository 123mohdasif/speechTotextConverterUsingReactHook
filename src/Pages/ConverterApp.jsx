import "../App.css";
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { useState } from 'react';

const ConverterApp = () => {
  const { transcript, browserSupportsSpeechRecognition, resetTranscript } = useSpeechRecognition();
  const [listening, setListening] = useState(false);

  const startListening = () => {
    SpeechRecognition.startListening({ continuous: true, language: "en-IN" });
    setListening(true);
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
    setListening(false);
  };

  const pauseListening = () => {
    SpeechRecognition.stopListening();
    setListening(false);
  };

  const resumeListening = () => {
    SpeechRecognition.startListening({ continuous: true, language: "en-IN" });
    setListening(true);
  };

  // Download transcript as text file
  const downloadTranscript = () => {
    if (!transcript) {
      alert("Nothing to save!");
      return;
    }

    const element = document.createElement("a");
    const file = new Blob([transcript], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "transcript.txt";
    document.body.appendChild(element); // Required for Firefox
    element.click();
    document.body.removeChild(element);
  };

  if (!browserSupportsSpeechRecognition) {
    return <p>Your browser doesn't support speech recognition.</p>;
  }

  const wordCount = transcript.trim() === "" ? 0 : transcript.trim().split(/\s+/).length;

  return (
    <div className="container">
      <h2>Speech to Text Converter</h2>

      <div className="main-content">
        {/* Listening Status */}
        <p style={{ fontWeight: "bold", color: listening ? "green" : "red", marginBottom: "10px" }}>
          {listening ? "🟢 Listening..." : "🔴 Not Listening"}
        </p>

        <div
          className="transcript-text"
          style={{
            height: "300px",
            width: "100%",
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "5px",
            overflowY: "auto",
            whiteSpace: "pre-wrap",
            backgroundColor: "#f9f9f9",
            color: "#222",
            fontSize: "16px",
          }}
        >
          {transcript || "Start speaking to see the transcript here..."}
        </div>

        <p style={{ marginTop: "8px", fontWeight: "bold" }}>
          Word Count: {wordCount}
        </p>

        <div className="btn-style">
          {!listening ? (
            <button onClick={startListening}>Start Listening</button>
          ) : (
            <>
              <button onClick={pauseListening}>Pause Listening</button>
              <button onClick={stopListening}>Stop Listening</button>
            </>
          )}
          <button onClick={resumeListening}>Resume Listening</button>
          <button onClick={resetTranscript}>Clear Transcript</button>
          <button onClick={downloadTranscript}>Download Transcript</button>
        </div>
      </div>
    </div>
  );
};

export default ConverterApp;
