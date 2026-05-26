// import Component from "./1.component/Component"
// import UseStateHook from "./2.useState/UseStateHook"

// import Form from "./3.form/Form"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Crud from "./component/Crud"
import Update from './component/Update'
import Register from './component/Register'
import Login from './component/Login'
import Protect from './component/Protect'
import Dashboard from './Dashboard'
import Create from './component/Create'

const App = () => {
  return (
    <div>
      {/* <Component/> */}
      {/* <UseStateHook/> */}
      {/* <Form/> */}
      <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/' element={<Dashboard/>}/>

        {/* ---------------------------- */}

        {/* PROTECTED ROUTES  */}
        <Route path='/crud' element={<Protect><Crud/></Protect>}/>
        <Route path='/create' element={<Protect><Create/></Protect>}/>
        <Route path='/update/:id' element={<Protect><Update/></Protect>}/>
      </Routes>
      </BrowserRouter>
      

    </div>
  )
}

export default App