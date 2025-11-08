import React from "react";

function FruitList(){
    const fruits = ["apple","Banana","Orange","Mango"];

    return(
        <ul>
            <h2>Fruit Lists</h2>
            {fruits.map((fruit,index)=>(
                <li key={index}>{fruit}</li>
            ))}
            {fruits.map((fruits,index)=>(
                <li key={index}>{fruit}</li>
            ))}
            {fruits.map((name,index)=>(
                <li key={index}></li>
            ))}
            
        </ul>
    )

}

// fruits is a list (array).

// We use .map() to loop through each item and render it.

// key={index} is required to uniquely identify each item (helps React optimize rendering).