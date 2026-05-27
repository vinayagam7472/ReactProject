import React, { useState } from 'react'
import { BrowserRouter,Routes, Route} from 'react-router-dom'
import User from './Component/User'
import Question from './Component/Question'
import Result from './Component/Result'
import { createContext } from 'react'
import Counter from './CounterUsereducer/Counter'

export const data=createContext()
function App() {
const [name,setName]=useState("")
const[score,setScore]=useState(0)

  return (
    <>
    <BrowserRouter>
    <data.Provider value={{name,setName,score,setScore}}>
    <Routes>
      <Route path='/' element={<User/>}/>
      <Route path='/question' element={<Question/>}/>
      <Route path='/result' element={<Result/>}/>
    </Routes>
    </data.Provider>
    </BrowserRouter>
    </>
    // <>
    // <Counter/>

    // </>
  )


}

export default App