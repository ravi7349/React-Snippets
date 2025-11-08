import React,{useState,useEffect} from "react";
function userdata(){
    const[user,setuser] = useState(null);

    useEffect(()=>{
        fetch("fghjkl")
        .then(respose=>respose.json())
        .then(data=>setuser(data))
    },[])
    if(user==null){
        return <p>User Not found</p>
    }
    return(
        <>
        <p>User.email</p>
        </>
    )
}