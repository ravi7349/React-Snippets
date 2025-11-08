import React, { useState } from "react";

function Counting() {
    const [count, setCount] = useState(0);

    function handleClick() {
        // use functional update to be safe
        setCount(count+1);
    }

    return (
        <>
            <p>Count: {count}</p>
            <button onClick={handleClick}>Increase</button>
        </>
    );
}

export default Counting;