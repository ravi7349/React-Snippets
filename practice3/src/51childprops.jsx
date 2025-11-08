import React from "react";

function Greeting(props){
   return(
      <>

         <h1> Hello My name is{props.name}</h1>
         <h2> place is is{props.age}</h2>
         <h1>and my place is {props.place}</h1>
      
      </>
   )
}