import { use } from "react";
import Friend from './friden';

export default function Friends ({friendsPromise}){

    const value = use(friendsPromise);
    console.log(value);

    return(
        <div className="card">
            <h2>Friends : {value.length}</h2>

            {
                value.map(friend => <Friend key={friend.id} friend={friend}></Friend>)
            }
        </div>
    )
}