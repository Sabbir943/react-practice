import { useState } from "react"

export default function Count(){
    const myStyle={
         border:'2px solid red'
      }
      const[count,setCount] =useState(0)
      const handle=()=>{
       const newCount=count+1;
       setCount(newCount);
      }

   return(
     
      <div style={myStyle}>
         <h3>Count:{count}</h3>
         <button onClick={handle} >Add On</button>
      </div>
   )
}