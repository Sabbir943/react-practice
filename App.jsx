
import './App.css'
import Runs from './bangla-batsman.jsx'
import './count.jsx'
import Count from './count.jsx'

import {myFun1,myFun2,mySum} from './event.jsx'
function App() {
  

  return (
    <>
      <h1>Bangla batter:</h1>
     
      <Runs></Runs>
      {/* <Count></Count> */}
      {/* <button onClick={myFun1}>click me</button>
      <button onClick={myFun2}>Cliked 2</button>
      <button onClick={()=>alert("This is 3 btn clicked")}>clicked 3</button>
      <button onClick={()=>mySum(10)}>clicked 4</button> */}

    </>
  )
}

export default App
