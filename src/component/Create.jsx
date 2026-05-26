import { useEffect, useState } from "react"
import {useNavigate} from 'react-router-dom'
const Create = ({refresh}) => {
    const navigate = useNavigate()
    const [data,setData] = useState([])
    const token = localStorage.getItem('token')
   async function get(){
      const res = await  fetch('http://localhost:4444',{
        method:'get',
        headers:{
            Authorization: `Bearer ${token}`,
            'Content-Type':'application/json'
        }
      })
        const data =await res.json()
        console.log(data)
        setData(data)
    }
    useEffect(()=>{
    get() 
    },[refresh])

    async function handleDelete(id){
       const res= await fetch(`http://localhost:4444/${id}`,{
            method:'delete',
            headers:{
                'Authorization':`Bearer ${token}`
            }
        })
        const data = await res.json()        
        if(!res.ok){
            return alert (data.message)
        }
        setData((prev)=>prev.filter(res=>res._id !==id))

        alert(data.message)
        
    }

  return (
    <div>
        <h1>Task form</h1>
        {data && data.length>0 ? (
             <table border={1} cellPadding={20} style={{borderCollapse:'collapse'}}>
            <thead>
                <tr>
                    <th>s.no</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Update</th>
                    <th>Delete</th>
                </tr>
                </thead>
                <tbody >
                    {data.map((res,key)=>{
                        return <tr key={res._id}>
                        <td>{key+1}</td>
                        <td>{res.title}</td>
                        <td>{res.description}</td>
                        <td><button onClick={()=>navigate(`/update/${res._id}`)}>Update</button></td>
                        <td><button onClick={()=>handleDelete(res._id)}>Delete</button></td>
                    </tr>
                    })}    
                </tbody>
        </table>
        ) :( <h3>Task is empty ....create taskes</h3>)}


       

    </div>
  )
}

export default Create