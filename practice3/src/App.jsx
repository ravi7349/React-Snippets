import React from "react";
import Counting from "./UseState";
import { Home,about } from "./Components";
import { BrowserRouter,Route,Router,Link,Routes } from "react-router-dom";

function App() {
  return (
    <>

    <BrowserRouter>

    <nav>
      <link to = "/">Home</link>
      <link to = "/About">About </link>
    </nav>

    <Routes>
      <Route path  = "/" element = {<Home/>}/>
      <Route path = "/About" element = {<About/>}/>
    

    </Routes>
    
    </BrowserRouter>

    <BrowserRouter>

    <nav>
      <link to = "/" >Home</link>
      <link to = "/About">About</link>
    </nav>
    <Routes>
      <Route path = "/" element ={<Home/>}/>
      <Route path = "/About" element = {<About/>}/>
    </Routes>
    
    </BrowserRouter>
      
    </>
  );
}

export default App;
