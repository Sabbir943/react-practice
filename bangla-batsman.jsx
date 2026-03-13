import { useState } from "react"

const Runs=()=>{
    const [single,setSingle]=useState(0);

    const [four,setFour]=useState(0);
    const [six,setSix]=useState(0);
    const [sixes,setSixes]=useState(0);
    const [foures,setFoures]=useState(0);

const handleSix=()=>{
    const newSix=six+6;
    const sixesCount=sixes+1;
    setSixes(sixesCount);
    setSix(newSix);
}
const handleSignle=()=>{
    const newSingle=single+1;
    setSingle(newSingle);
}
const handleFour=()=>{
    const newFour=four+4;
    const foureCount=foures+1;
    setFoures(foureCount);
    setFour(newFour);
}
const design={
    border:'2px solid red',
    padding:'40px',
    fontSize:'30px',
    borderRadious:'30px',
    fontWeigth:'bloder'
    
    
    
}
const btn={
    backgroundColor:"pink",
    marginRight:'20px',
    marginTop:'40px'

}
const span={
    marginRight:'30px',
    marginButtom:"40px"
}

return(
    
<div style={design}>
    {
      single+four+six>=50&& <h2>half century</h2>
      

    }
    {
        single+four+six>=100&& <h2>century</h2>
    }
    {
        <small>Total six:{sixes}</small>
    }
    {
        <br></br>
    }
    {
        <small>Total four:{foures}</small>
    }
    
    <p>Total runs: {single+four+six}</p>
    <span style={span}>Signle:{single}</span>
    <span style={span}>Four:{four}</span>
    <span style={span}>Six:{six}</span>
    <br></br>
    <button style={btn} onClick={handleSignle}>signle</button>
    <button style={btn} onClick={handleFour}>Four</button>
    <button style={btn} onClick={handleSix}>Six</button>
</div>
)

}
export default Runs