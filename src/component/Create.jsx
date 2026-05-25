import { useEffect, useState } from "react"
import {useNavigate} from 'react-router-dom'
const Create = ({refresh}) => {
    const navigate = useNavigate()
    const [data,setData] = useState([])
    
    function get (){
        fetch('http://localhost:4444')
        .then(res=>res.json())
        .then(res=>setData(res.getTask))
        .catch(err=>console.log(err.message))
    }
    useEffect(()=>{
   get()    
    },[refresh])

    function handleDelete(id){
        fetch(`http://localhost:4444/${id}`,{
            method:'delete'
        }).then(res=>res.json())
        .then(()=>{setData(prev=>prev.filter(item=>item._id !== id))})
        .catch(err=>console.log(err))
        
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