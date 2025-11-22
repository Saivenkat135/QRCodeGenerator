// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
    
//   )
// }

// export default App;

import React from 'react';
import Header from './components/Header';
import QRGenerator from './components/QRGenerator';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Header/>}/>
          <Route path='/qr' element={<QRGenerator/>}/>
        </Routes>
    </BrowserRouter>
    </>

  );
};

export default App;

