import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Textform from './Components/Textform'; 
import About from './Components/About'
import React from "react";




function App() {
  return (
<>   
<Navbar About="About-textutils"/>
<div className="container">
<Textform heading =" Enter your text to Analyze !"/>
{/* <About/> */}



</div>
  </> 


      

    
  );



}

export default App;
