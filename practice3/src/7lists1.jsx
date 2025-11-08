import React from "react";

function ListsRendering(){
    const names = ['Ravi','Mithin','John'];

    return(
        <ul>

        {names.map((name,index)=>(
            <li key={index}>{name}</li>
        ))}
        
        </ul>
    );
}
export default ListsRendering;