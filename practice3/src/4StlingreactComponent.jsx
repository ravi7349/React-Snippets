import React  from "react";

import StyleSheet from './4StlingreactComponent.module.css';
function StylingReatComponent(){
    const name = "ravi";
    const date= new Date().getFullYear();

    return(
        <>

            <div className={StyleSheet.header}>
                <h1 className={StyleSheet.title}> Hello this is {name}</h1>
                <p className={StyleSheet.subtitle}> hello this is when scholl started {date}</p>

            </div>

        
        </>
    )
}