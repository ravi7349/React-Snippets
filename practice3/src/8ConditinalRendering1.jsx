import React,{use, useState} from "react";

function ConditinalRendering1(){
    const[isloggedin,setislogggesin]= useState[false]
    return(
        <>

        <p>Conditinal Rendering example</p>

        <p>

            {isloggedin?"Welcome Ravi":"Plase Login"}
        </p>
        <button onClick={()=>setislogggesin(!isloggedin)}>
            {isloggedin?"logout":"login "}
        </button>
        
        </>
    )
}
