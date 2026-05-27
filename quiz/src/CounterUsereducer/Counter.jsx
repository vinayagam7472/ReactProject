import React, { useReducer } from 'react'
function Counter() {
function reducerFn(state,action){
switch(action.type){
    case "add":
        return {count:state.count+1}
    case "sub":
        return {count:state.count-1}
        
    case "reset":
        return{count:0}
    case "addextra":
        return{count:state.count+action.payload}
}

}
 const [state,dispatch]=useReducer(reducerFn,{count:0})
  return (
    <>
    <h1>{state.count}</h1>
    <button onClick={()=>dispatch({type:"add"})}>+</button>
    <button onClick={()=>dispatch({type:"sub"})}>-</button>
    <button onClick={()=>dispatch({type:"reset"})}>reset</button>
    <button onClick={()=>dispatch({type:"addextra" ,payload:5 })}>+5</button>
    <button onClick={()=>dispatch({type:"addextra" ,payload:10 })}>+10</button>
    </>
  )
}

export default Counter