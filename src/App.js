import './App.css';
import Navbar from './components/Navbar';
import TextForms from './components/TextForms';
import About from './components/About';
import React, { useState } from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [mode, setMode] = useState('light');

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      document.title = 'TextUtils - Dark Mode';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.title = 'TextUtils - Light Mode';
    }
  };

  return (
     
      <Router>
      <Navbar title="TextUtils" home="Home" about="About" mode={mode} toggleMode={toggleMode} />
      <div className="container my-3">
      <Routes>
        <Route path="/" element={<TextForms heading="Enter the text to analyze below" mode={mode} />}/>
        <Route path="/about" element={<About mode={mode} /> }/>
      </Routes>
      </div>
      </Router>
      
  );
}

export default App;
