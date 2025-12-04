import { useState } from "react";

function CharacterCount() {
  const [charLength, setCharLength] = useState(0);
  const [error, setError] = useState("");
  const [isClosed, setIsClosed] = useState("");
  const [textArea, setTextArea] = useState("");

  function diff(num1: number, num2: number) {
    if (num1 > num2) {
      return num1 - num2;
    } else {
      return num2 - num1;
    }
  }

  const handleCharLengthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCharLength(Number(e.target.value));
  };

  const handleChangeTextArea = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextArea(e.target.value);
    console.log(textArea.length);
    if (charLength - textArea.length < 2) {
      setIsClosed("CLOSE");
      setError("You are Close to Limit");
    } else if (textArea.length > charLength) {
      setIsClosed("EXCEED");
      setError(
        `Limit exceeded by ${diff(charLength, textArea.length)} character`
      );
    }
  };

  return (
    <div className="characterCount">
      <h1>Character Count</h1>
      <p>Track your input length with live character warnings.</p>

      <div className="container">
        <div className="inputs">
          <label>
            Max length:
            <input
              type="number"
              min="0"
              max="1000"
              value={charLength}
              data-testid="maxlength"
              onChange={handleCharLengthChange}
            />
          </label>
        </div>
        <textarea
          className="text"
          placeholder="Start Typing"
          data-testid="textarea"
          value={textArea}
          onChange={handleChangeTextArea}
        ></textarea>

        <div className="char-info">
          {/*For Example 5/50 */}
          {textArea ? `${textArea.length} / ${charLength}` : `0/${charLength}`}
        </div>

        <div className="warnings">
          {/* Show Warning if it reaches to 90 */}
          <p className="warning-text" data-testid="warning-text">
            {isClosed === "CLOSE" && error}
          </p>

          {/* Show  Overlimit message if limit is exceeded*/}
          <p className="error-message" data-testid="error-text">
            {isClosed === "EXCEED" && error}
          </p>
        </div>
      </div>
    </div>
  );
}
export default CharacterCount;
