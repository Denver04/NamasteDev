import { useState } from "react";
import "../../CSS/CopyClipboard.css";

function CopyClipboard() {
  const [text, setText] = useState<string>("");
  const [isCopy, setIsCopy] = useState<boolean | null>(null);

  function handleCopy(value: string) {
    if (!value) {
      setIsCopy(false);
      return;
    }
    navigator.clipboard.writeText(value);
    setTimeout(() => {
      setIsCopy(true);
    }, 200);
  }

  return (
    <div className="copyToClipboard">
      <h1>Copy to Clipboard</h1>
      <p>Click the button to copy the text</p>

      <div className="copyToClipboard-container">
        <div className="form">
          <label htmlFor="text">
            Enter your text:
            <input
              type="text"
              id="text"
              data-testid="input-field"
              placeholder="Type Something"
              value={text}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setText(e.target.value)
              }
            />
          </label>
          <button
            onClick={() => {
              handleCopy(text);
            }}
            className="btn"
            data-testid="copy-button"
          >
            Copy
          </button>
        </div>
      </div>
      {isCopy && (
        <p data-testid="copied-message" className="message">
          Text Copied to Clipboard!
        </p>
      )}
      {isCopy === false && !text && (
        <p data-testid="error-message" className="errorMessage">
          Please enter some text to copy.
        </p>
      )}
    </div>
  );
}

export default CopyClipboard;
