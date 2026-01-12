import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <h1>About Speech to Text Converter App</h1>
      
      <p>
        This app converts your spoken words into written text in real-time using the Web Speech API. 
        It’s designed to be simple, interactive, and easy to use.
      </p>
      
      <h2>Key Features</h2>
      
      <ul>
        <li>
          <strong>Start Listening:</strong> Begin converting your speech to text instantly. The app continuously listens and transcribes your words.
        </li>
        <li>
          <strong>Pause & Resume:</strong> Pause the speech recognition when you need to stop temporarily and resume listening without losing your progress.
        </li>
        <li>
          <strong>Stop Listening:</strong> Completely stop the speech recognition process.
        </li>
        <li>
          <strong>Clear Transcript:</strong> Reset the transcript to start fresh anytime you want.
        </li>
        <li>
          <strong>Download Transcript:</strong> Save your transcribed text as a plain text file for offline use or sharing.
        </li>
        <li>
          <strong>Word Count:</strong> Keep track of how many words you have spoken so far.
        </li>
        <li>
          <strong>Visual Feedback:</strong> The app shows if it is currently listening or not using colored status indicators.
        </li>
        <li>
          <strong>Browser Compatibility:</strong> Works on browsers that support speech recognition (like Chrome).
        </li>
      </ul>

      <p>
        The app uses English (India) as the default language for recognition but can be customized as needed.
      </p>
    </div>
  );
}
