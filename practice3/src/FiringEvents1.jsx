import React,{use, useState} from "react";

function COunter(){
    const[count,setcount]= useState(0);

    function hanleClick(){
        setcount(count+1);
    }

    return(
        <div>
            <p>CCount :{count}</p>
            <button onClick={handleClick}>Increment</button>
        </div>
    )
}


// Input Handling
function InputBox() {
  const [text, setText] = React.useState("");

  return (
    <div>
      <input 
        type="text" 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type something"
      />
      <p>You typed: {text}</p>
    </div>
  );
}

// Form Submission
function LoginForm() {
  function handleSubmit(e) {
    e.preventDefault(); // stops page reload
    alert("Form Submitted!");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Username" />
      <button type="submit">Login</button>
    </form>
  );
}
