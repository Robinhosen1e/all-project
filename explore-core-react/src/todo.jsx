// export default function ToDo ({task , inDone}){
//     if(inDone === true){
//        return <li>The Task in Done : {task}</li>
//     }else{
//        return <li>The Task is pandding : {task}</li>
//     }
// }

export default function ToDo({task , inDone}){
    if (inDone === true){
        return <li>The task is Done : {task}</li>
    }else{
        return <li>The task is pandding : {task}</li>
    }
}