import React from 'react';
import { BrowserRouter } from 'react-router-dom';

import Routes from './Routes';
import Navbar from './navbar/navbar';
import './App.css';


export default () => {

  return <div className="App">
      <BrowserRouter>
        <Navbar></Navbar>
        <div className="backdrop">
          <Routes></Routes>
        </div>
      </BrowserRouter>
  </div>
}