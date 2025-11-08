import React,{useState,useEffect} from "react";
import axios from "axios";

function setdata(){
    const[data,setdata] = useState("");

    useEffect(()=>{
        axios.get('Http://')
        .then(res=>setdata(res.data.title))
        .catch(err=> console.log(err))
    },[])
    return(
        <>
        <p>data :{data}</p>
        </>
    )
}

// Line-by-Line Explanation

// 1. import React, { useState, useEffect } from "react";
// We import React and two hooks:

// useState → to store data.

// useEffect → to run code when component loads.

// 2. import axios from "axios";
// Import Axios so we can make an API request.

// 3. const [data, setData] = useState("");

// data → state variable to store the API result.

// setData → function that updates data.

// Initial value is an empty string.

// 4. useEffect(() => { ... }, []);
// useEffect runs the code inside it only once when the component is first displayed.
// The [] means run once (on mount).

// 5. Inside useEffect:

// axios.get("https://jsonplaceholder.typicode.com/posts/1")


// This sends a GET request to the API to get one post.

// 6. .then(res => setData(res.data.title))

// res is the response from the API.

// res.data is the actual JSON data.

// res.data.title is the title field in that data.

// We call setData(...) to store the title in state.

// Once state updates → React re-renders UI.Line-by-Line Explanation

// 1. import React, { useState, useEffect } from "react";
// We import React and two hooks:

// useState → to store data.

// useEffect → to run code when component loads.

// 2. import axios from "axios";
// Import Axios so we can make an API request.

// 3. const [data, setData] = useState("");

// data → state variable to store the API result.

// setData → function that updates data.

// Initial value is an empty string.

// 4. useEffect(() => { ... }, []);
// useEffect runs the code inside it only once when the component is first displayed.
// The [] means run once (on mount).

// 5. Inside useEffect:

// axios.get("https://jsonplaceholder.typicode.com/posts/1")


// This sends a GET request to the API to get one post.

// 6. .then(res => setData(res.data.title))

// res is the response from the API.

// res.data is the actual JSON data.

// res.data.title is the title field in that data.

// We call setData(...) to store the title in state.

// Once state updates → React re-renders UI.