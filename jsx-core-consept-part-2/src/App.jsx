import Friends from './frends'
import User from './user'
import './App.css'
import { Suspense } from 'react'
import Posts from './post'


// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
//      .then(res => res.json())

//      const fetchFriends = async () =>{
//       const res = await fetch('https://jsonplaceholder.typicode.com/users');
//       return res.json();
//      }
     const fetchPost = async () =>{
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      return res.json();
     }

function App() {

  // const friendsPromise = fetchFriends();
  const postPromise = fetchPost();


  // function handleClick (){
  //   alert('I am click the button')
  // }
  // function handleClick3 (){
  //   alert('I am click 3')
  // }
  // function handleClick5 (number){
  //   const newNumber = number +5 ;
  //   alert(newNumber)
  // }


  return (
    <>     
      <div id="center" >
          <h1>Get started</h1>

          {/* <Suspense fallback={<h2>Loading.......</h2>}>
            <User fetchUsers = {fetchUsers}></User>
          </Suspense>

          <Suspense>
             <Friends friendsPromise={friendsPromise}>

             </Friends>
          </Suspense> */}


          <Suspense fallback={<h2>Post are loading ......</h2>}>
             <Posts postPromise={postPromise}></Posts>
          </Suspense>



          {/* <Player></Player>

          <Counter></Counter> */}
          
      </div>  

      {/* <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2 (){
        alert('Iam click the button 2 time')
      }}>Click Me2</button>
      <button onClick={handleClick3}>Click Me3</button>
      <button onClick={()=> alert('click 4')}>Click Me4</button>
      <button onClick={()=> handleClick5(10)}>Click Me5</button> */}



      
    </>
  )
}

export default App
