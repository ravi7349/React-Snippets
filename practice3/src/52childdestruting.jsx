import React, { useEffect } from "react";

function Greeting(name,age,place){
    return(
        <>

        <h1>Hello there,</h1>
        <p> Hi this is ,{name}</p>
        <p>And My age is ,{age}</p>
        <p>Im from,{place} </p>
        
        
        </>
    )
}
export default Greeting;