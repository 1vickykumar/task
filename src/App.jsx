
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/header/Header'
import Home from './page/home/home'

function App() {
  

  return (
    <>
     <Header/>
     
     <Routes>
      <Route path='/' element={<Home/>}></Route>
     </Routes>
 
    </>
  )
}

export default App
