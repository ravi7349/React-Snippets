import React,{useState} from "react";

function Counter(){
    const[count,setcount]= useState(0);

    function handleclick(){
        setcount[count+1];
    }
    return(
        <>

        <h2>Button was Cliclked</h2>
        <p>cunt :{count}</p>
        <button onClick={handleclick}>Increase</button>
        
        </>
    )
}