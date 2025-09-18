import React, { useState } from 'react'


const Textform = (props) => {


    const upperchange =() =>{

        console.log("Upper change was clicked")
        let newtext = text.toUpperCase()
        settext(newtext)}

     const handlchange =(event) =>{
     console.log("on change fired!")
     settext(event.target.value) }

       const Lowerchange =() =>{

        console.log("Lower change was clicked")
        let newtext = text.toLowerCase ()
        settext(newtext)}

        

    const Eraseall =() =>{

        console.log("user want to clear everthing")
    
        let newtext = ("")
        settext(newtext)}

     const speakText = () => {
      if (text.trim() === "") {
    alert("There's no text to speak!");
    return;
    }

     const utterance = new SpeechSynthesisUtterance(text);
     speechSynthesis.speak(utterance);
};

const stopSpeaking = () => {
  speechSynthesis.cancel();
};

const Toggledark=()=>{
    console.log("Dark Mode enabled")

    

}



    

    const[text , settext] = useState("")
    
  return (

    <>
    <div>

<div className="mb-3">
  <label for="exampleFormControlTextarea1" className="form-label">{props.heading}</label>
  <textarea className="form-control" id="exampleFormControlTextarea1" rows="8" onChange={handlchange} value={text} placeholder='Enter text here..'></textarea>
</div> 
      
    </div>

    <button className="btn btn-primary mx-2" onClick={upperchange} onChange={handlchange}>Convert to UpperCase</button>
    <button className="btn btn-primary mx-2 " onClick={Lowerchange}>Convert to LowerCase</button>
    <button type="button" class="btn btn-danger mx-2" onClick={Eraseall}>Remove All</button>
    <button type="button" class="btn btn-info my-2" onClick={speakText}>Speak</button>
    <button type="button" class="btn btn-danger mx-2" onClick={stopSpeaking}>Stop Speak </button>
    <button type="button" class="btn btn-dark mx-2"  onClick={Toggledark}>Dark</button>
   



     <div className="container my-3">
      
      <h1>Your text Summary</h1>
     <p>{text.trim().split(/\s+/).filter((element) => element.length !== 0).length} words and {text.length} characters</p>
     <p>{0.08*text.trim().split(/\s+/).filter((element) => element.length !== 0).length} Minutes to read</p>

     <div className="pre">
        <h2>Preview</h2>
        <p><b>{text}</b></p>
     </div>


     </div>
    </>
  )
}

export default Textform

