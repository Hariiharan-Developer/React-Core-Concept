// import Component from "./1.component/Component"
// import UseStateHook from "./2.useState/UseStateHook"

// import Form from "./3.form/Form"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Crud from "./component/Crud"
import Update from './component/Update'

const App = () => {
  return (
    <div>
      {/* <Component/> */}
      {/* <UseStateHook/> */}
      {/* <Form/> */}
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Crud/>}/>
        <Route path='/update/:id' element={<Update/>}/>
      </Routes>
      </BrowserRouter>
      

    </div>
  )
}

export default App