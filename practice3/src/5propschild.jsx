import React from "react";

function Greeting(props){
    return(
        <>

        <h1>This is props plan</h1>
        <p> My name is {props.name}</p>
        <p> and my fav sub is {props.place}</p>
        
        </>
    );
}
export default Greeting;