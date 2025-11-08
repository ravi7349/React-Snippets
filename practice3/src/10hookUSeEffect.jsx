import React,{useEffect,useState} from "react";

function UsersList(){
    const[users,setuser] = useState([]);


    useEffect(()=>{
        fetch("categories.json")
        .then((response)=> response.json())
        .then((data)=>setusers(data))
    },[]);

    return(
        <>

        <h2>USe effecct</h2>
        <ul>
            {users.map((user)=>(
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
        
        </>
    )
}

function Counter1(){
    const[count,setcount] = useState(0)

    function handleClick(){
        counter[count+1];
    }
    return(
        <>

        <h1>This is use State</h1>
        <button onClick={handleClick}>Increase</button>
        
        </>
    )
};