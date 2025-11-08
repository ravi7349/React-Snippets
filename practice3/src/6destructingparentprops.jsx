import React from "react";
import Greeting from './6destructingchild';

function App(){
    return(
        <>

        <Greeting name = "ravi" age = "23" skills = "React"/>
        <Greeting name = "mithin" age = "24" skills = "Angular"/>
        
        </>
    )
}
export default App;