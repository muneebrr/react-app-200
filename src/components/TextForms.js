import React, { useState } from 'react';

export default function TextForms(props) {
  const [text, setText] = useState('');

  const handleUpClick = () => setText(text.toUpperCase());
  const handleLoClick = () => setText(text.toLowerCase());
  const handleClearClick = () => setText('');
  const handleCopy = () => navigator.clipboard.writeText(text);
  const handleExtraSpaces = () => setText(text.split(/\s+/).join(' '));
  const handleOnChange = (event) => setText(event.target.value);

  return (
    <>
      <div className="container" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            style={{
              backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
              color: props.mode === 'dark' ? 'white' : '#042743'
            }}
            rows="8"
          ></textarea>
        </div>
        <button className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Uppercase</button>
        <button className="btn btn-primary mx-1 my-1" onClick={handleLoClick}>Lowercase</button>
        <button className="btn btn-primary mx-1 my-1" onClick={handleClearClick}>Clear</button>
        <button className="btn btn-primary mx-1 my-1" onClick={handleCopy}>Copy</button>
        <button className="btn btn-primary mx-1 my-1" onClick={handleExtraSpaces}>Remove Spaces</button>
      </div>
      <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
        <h2>Your text summary</h2>
        <p>{text.split(/\s+/).filter((t)=>t.length!==0).length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").filter((t)=>t.length!==0).length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter text to preview here"}</p>
      </div>
    </>
  );
}
