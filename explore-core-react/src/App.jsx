import Singer from './singer'
import Actor from './actor'
import './App.css'
import ToDo from './todo'

function App() {
  const actors = ['Sihan' , 'Rajo' , 'Robin' , 'Liko']

  const singers = [
    {id: 1 , name: 'Robin' , age : 16},
    {id: 2 , name: 'Emon' , age : 19},
    {id: 3 , name: 'Roni' , age : 12}
  ]

  return (
    <>
     <h1>React Core Concepts</h1>


     {
      singers.map(singer => <Singer key={singer.id} singer={singer} ag></Singer>)
     }


     {/* {
      actors.map(actor => <Actor actor={actor}></Actor>)
     } */}





     {/* <Student></Student>
     <Person></Person>

     <Developer name="Robin"  dpt="Js"></Developer>
     <Developer name="Sabana"  dpt="Html"></Developer>
     <Developer name="Mojonder" dpt="Css"></Developer>


     <Player name="Tamim" run="176" ></Player>
     <Player name="Taskin" run="186" ></Player>
     <Player name="Robin" run="116" ></Player>
     <Player name="Liton" run="130" ></Player>

     <Salami event="Romadan Eid" amount="500 tk"></Salami> */}

     {/* <ToDo task="Reacp Js" isDone={true}></ToDo>
     <ToDo task="Learn React" isDone={false}></ToDo>
     <ToDo task="Upcoming Learning Next Js" isDone={true}></ToDo> */}
    </>
  )
}

function Salami ({event, amount=50}){
  return(
    <div className='student'>
      <p>Salami For : {event}</p>
      <p>Amaount : {amount}</p>
    </div>
  )
}

function Player ({name , run}){
  return(
    <div className='student'>
      <p>Name: {name}</p>
      <p>Run: {run}</p>
    </div>
  )
}

function Developer (props){
  console.log(props);

  return(
    <div style={{
      border: '2px solid gray',
      padding:'20px',
      backgroundColor:"green",
      margin:'10px'
    }}>
      <h1>Developer info</h1>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Dpartment: {props.dpt}</p>
    </div>
  )
}

function Person (){
  const age = 16;
  const name = "Robin" ;
  return (
    <p>I am a {name} {age}</p>
  )
}

function Pet (){
  return (
    <ul>
      <li>Popi</li>
      <li>joseb</li>
      <li>konanki</li>
    </ul>
  )
}

function Student (){
  const name = 'Robin'
  const dpt = 'Bangla'
  return(
    <div className='student'>
      <p>Name:{name}</p>
      <p>Dpt:{dpt}</p>
    </div>
  )
}

export default App
