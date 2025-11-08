import React,{useState} from "react";

function Counter(){
    const[count,setcount] = useState[0];

    function handleClick(){
        setcount[count+1];
        return
        <>
        <h2>Were using hooks</h2>
        <h2>count:{count}</h2>
        <button onClick={handleClick}>Increased</button>
        
        </>
    }
}