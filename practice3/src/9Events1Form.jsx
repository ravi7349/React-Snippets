import React from "react";
function loginform(){
    function handlesubmit(e){
        e.preventDefault();
        alert("Form submiited")

    }

    return(
        <>

        <h2>Form submit</h2>
        <form onSubmit={handlesubmit}>
        <input type="text" name="FN" id="1" />
        <button type="submit"></button>
        </form>
        
        </>
    )
}
export default loginform;