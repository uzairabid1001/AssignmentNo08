import './App.css'
import { Routes,Route } from 'react-router-dom'
import MyTable from './Components/Table/Table'
import Createuser from './Screens/Createuser'
import Edituser from './Screens/Edituser'
function App() {
  return (
    <>
  <Routes>
    <Route path="/" element={<MyTable/>} />
    <Route path='/Createuser' element={<Createuser/>}/>
    <Route path='/Edituser/:id' element={<Edituser/>}/>

  </Routes>
    </>
  )
}

export default App
