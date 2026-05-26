import { useState } from "react"
import {useNavigate} from 'react-router-dom'

const Register = () => {
    const navigate = useNavigate()
    const [input,setInput] = useState({
        name:'',
        email:'',
        password:'',
        cpassword:''
    })

    const {name,email,password,cpassword} = input

    const handleChange = (e)=>{
        setInput((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

    const handleSubmit =async(e)=>{
        e.preventDefault()
        if(!input.name || !input.email || !input.password || !input.password){
            return alert ('required fields are missing , please fill the form')
        }
        if(input.password !==input.cpassword){
            return alert('password mismatch')
        }
        try{
          const res = await fetch('http://localhost:4444/register',{
                method:'post',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(input)
            })
            const data =await res.json()
            if(!res.ok){
                return alert (data.message)
            }
            navigate('/login')
            console.log('data', data)
        }catch(err){
            console.log(err.message)
            alert(err.message)
        }
    }
  return (
    <div>
        <h1>Register to continue</h1>
        <form onSubmit={handleSubmit} style={{margin:'5px',width:'300px'}}>
            <div style={{marginBottom:'5px',fontSize:'18px'}}>
            <label htmlFor="name">Enter Name :</label>
            <input onChange={handleChange} 
             type="text" name="name" id="name" value={name} style={{width:'100%',padding:'7px'}}/>
            <br/>
            </div>

            <div style={{marginBottom:'5px'}}>
            <label htmlFor="email">Enter Email</label>
            <input onChange={handleChange} 
             type="text"  name="email" id=" email" value={email} style={{width:'100%',padding:'7px'}}/>
            <br/>
            </div>

            <div style={{marginBottom:'5px'}}>
            <label htmlFor="password">Enter password</label>
            <input onChange={handleChange} 
             type="text" name="password" id="password" value={password} style={{width:'100%',padding:'7px'}}/>
            <br/>
            </div>

            <div style={{marginBottom:'5px'}}>
            <label htmlFor="cpassword">Confirm password</label>
            <input onChange={handleChange} 
             type="text" name="cpassword" id="cpassword" value={cpassword} style={{width:'100%',padding:'7px'}}/>
            <br/>
            </div>

            <div style={{marginBottom:'5px'}}>
            <button type="submit" style={{padding:'10px'}}>Register</button>
            </div>

        </form>
    </div>
  )
}

export default Register