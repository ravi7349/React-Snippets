import React,{useState,useEffect} from "react";

function ConditinalRendering12(){
    const[isloggedin,setislogggesin]= useState(false)

    return(

        <>

        <p> this is condional rendering</p>
        <p>
            {isloggedin?"Welcome ravi ":"please login"}
        </p>

        <button onClick={()=>setislogggesin(!isloggedin)}>
            {isloggedin?"yes":"No"}
        </button>
        
        </>
    )
}