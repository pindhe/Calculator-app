import { useState, useRef } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value;
    setResult(result + Number(inputVal));
  }

  function minus(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value;
    setResult(result - Number(inputVal));
  }

  function times(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value;
    setResult(result * Number(inputVal));
  }

  function divide(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value;

    if (Number(inputVal) === 0) {
      alert("Cannot divide by zero!");
      return;
    }

    setResult(result / Number(inputVal));
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = "";
    inputRef.current.focus();
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
  }

  return (
    <div className="calculator-page">
      <div className="calculator-card">
        <header className="calculator-header">
          <div className="calculator-icon">⌗</div>
          <h1>Calculator</h1>
          <p>Simple React Calculator</p>
        </header>

        <form className="calculator-form">
          <div className="result-box">
            <span className="result-label">Current Result</span>
            <div className="result-value" ref={resultRef}>
              {result}
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="calculator-input">Enter a number</label>
            <input
              id="calculator-input"
              type="number"
              ref={inputRef}
              placeholder="0"
            />
          </div>

          <div className="operations-grid">
            <button className="operation-btn add" onClick={plus}>
              <span>+</span>
              <small>Add</small>
            </button>

            <button className="operation-btn subtract" onClick={minus}>
              <span>−</span>
              <small>Subtract</small>
            </button>

            <button className="operation-btn multiply" onClick={times}>
              <span>×</span>
              <small>Multiply</small>
            </button>

            <button className="operation-btn divide" onClick={divide}>
              <span>÷</span>
              <small>Divide</small>
            </button>
          </div>

          <div className="reset-section">
            <button className="reset-input-btn" onClick={resetInput}>
              Reset Input
            </button>

            <button className="reset-result-btn" onClick={resetResult}>
              Reset Result
            </button>
          </div>
        </form>

        <footer className="calculator-footer">
          <p>Built with React &amp; JavaScript</p>
        </footer>
      </div>
    </div>
  );
}

export default App;