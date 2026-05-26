import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const Dashboard = () => {
  const [user,setUser] = useState('')
  const token = localStorage.getItem('token')
  const navigate = useNavigate()
  async function getUser(){
    const res = await fetch('http://localhost:4444/getUser',{
      method:'get',
      headers:{
        'Authorization' :`Bearer ${token}`
      }
    })
      const data =await res.json()
      setUser(data.name) 
  }

    useEffect(()=>{
        getUser()
      },[])
  return (
    <div>
        <h1>Hi {user ? user : 'buddy'} welcome back</h1>
        <button onClick={()=>navigate('/crud')}>Task Manager</button>
    </div>
  )
}

export default Dashboard