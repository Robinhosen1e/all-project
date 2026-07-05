import { useState } from 'react';


export default function Player (){
    const [run, setRun] = useState(0)
    const [singles, setSingles] = useState(0)
    const [four, setFour] = useState(0)
    const [six, setsix] = useState(0)


    const handleSingles= () =>{
        const updatedRun =run + 1;
        const updatedSingles = singles + 1;
        setSingles(updatedSingles)
        setRun(updatedRun);
    }
    const handleFour= () =>{
        const updatedRun =run + 4;
        const updatedFour = four + 1;
        setFour(updatedFour)
        setRun(updatedRun);
    }
    const handleSix= () =>{
        const updatedRun =run + 6;
        const updatedSix = six + 1;
        setsix(updatedSix)
        setRun(updatedRun);
    }


    return(
        <div>
            <h3>Player : Bangla Batsman</h3>

            <p>Total Singles ; {singles} </p>
            <p>Total Four ; {four} </p>
            <p>Total Six ; {six} </p>

            {/* {
                run > 50 && <P>Your Score 50</P>
            } */}
            <h2>Score: {run} </h2>
            <button onClick={handleSingles}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}