//1 way
const myFun1=()=>{
    return(
        alert('This button clicked one')
    )
}
//2 way
function myFun2(){
    return(
        alert("This clicked from btn 2")
    )
}
//3 way
const mySum=(num)=>{
    const res=num+5;
    return(
        alert(res)
    )
}

export{myFun1,myFun2,mySum}