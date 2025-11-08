// if/else Rendering

import React from "react";

function Greeting({isLoggedIn}){
    if(isLoggedIn){
        return <h1> Welcome BAck!</h1>
    }
    else{
        return <h1>Please Sign In</h1>
    }
}

export default Greeting;

//Ternary Operators

function UserStatus({isLoggedIn}){
    return(
        <div>
            {isLoggedIn? <button>Log Out</button> :<button>Log In</button>}
        </div>
    );
}

//Using &&(AND operator)

function Notifications({hasNotifications}){
    return(
        <div>
            <h2>DashBoard</h2>
            {
                hasNotifications && <p>You have new messages</p>
            }
        </div>
    )
}