import { useState } from "react"

const Form = () => {
// const[name,setName] = useState('')
// const[email,setEmail] = useState('')
// const[password,setPassword] = useState('')

const [input,setInput] = useState({})

const handleChange=(e)=>{
    setInput((prev)=>({...prev,[e.target.name]:e.target.value}))
}

const handleSubmit=(e)=>{
    e.preventDefault()
    console.log(input)
}
  return (
    <div>
        <form onSubmit={handleSubmit}> 
            <label>Enter Name<input name="name" type="text" onChange={handleChange}/></label>
            <label>Enter email<input name="password" type="text" onChange={handleChange}/></label>
            <label>Enter password<input name="email" type="text" onChange={handleChange}/></label>
            <button >submit</button>
        </form>
    </div>
  )
}

export default Form