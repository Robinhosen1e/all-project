import { use } from 'react';

export default function User ({fetchUsers}){
    const value = use(fetchUsers);

    console.log(value);
    return(
        <div className="card">
            <h2>User : {value.length}</h2>
        </div>
    )
}