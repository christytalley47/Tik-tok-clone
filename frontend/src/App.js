import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import TikTokApp from './components/TikTokApp';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TikTokApp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;