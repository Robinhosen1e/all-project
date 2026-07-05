import { useState } from 'react';


export default function counter (){
    const [count, setCount] = useState(0);


    const handleButton = () =>{
        const newCount =count + 1;
        setCount(newCount)
    }

    const counterStyle ={
        border : '2px solid yellow',
        padding : '20px'
    }

    return(
        <div style={counterStyle}>
            <h3>Counter : {count} </h3>
            <button onClick={handleButton}>Add</button>
        </div>
    )
}