import "../App.css";
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const App = () => {
  const startListening = () =>
    SpeechRecognition.startListening({ continuous: true, language: "en-IN" });

  const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition();

  if (!browserSupportsSpeechRecognition) {
    return <p>Your browser doesn't support speech recognition.</p>;
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript)
      .then(() => {
        alert("Copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  return (
    <div className="container">
      <h2>Speech to Text Converter</h2>

      <div className="main-content">
        <div className="transcript-text">{transcript}</div>

        <div className="btn-style">
          <button onClick={handleCopy}>Copy to clipboard</button>
          <button onClick={startListening}>Start Listening</button>
          <button onClick={SpeechRecognition.stopListening}>Stop Listening</button>
        </div>
      </div>
    </div>
  );
};

export default App;
