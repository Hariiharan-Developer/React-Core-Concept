import { useEffect, useState } from "react"
import { useParams,useNavigate } from "react-router-dom"


const Update = () => {
    const navigate =useNavigate()
    const {id} = useParams()
    const [data,setData] = useState({
        title:'',
        description:''
    })
    const {title,description} = data
    function handleChange(e){
        setData((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

    useEffect(()=>{
        fetch(`http://localhost:4444/getsingle/${id}`)
        .then(res=>res.json())
        .then(res=>setData({
            title:res.title,
            description:res.description
        }))
        .catch(err=>console.log(err.message))
    },[id])
    
    async function handleUpdate(e){
        e.preventDefault()
       const res = await fetch(`http://localhost:4444/${id}`,{
            method:'put',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        })

        const data =await res.json()
        if(!res.ok){
            return alert(data.message)
        }

        alert(data.message)
    }
  return (
    <div>
        <h2>UPDATE operation</h2>
        <form onSubmit={handleUpdate} style={{border:'2px solid' ,width:'400px',padding:'15px',borderRadius:'10px'}}>
            <h1>Task creating form</h1>
            <label style={{fontSize:'20px'}} htmlFor="title">Enter Task Title :</label>
            <input style={{height:'25px', width:'90%'}} 
            type="text" name="title" id="title" value={title}
            onChange={handleChange}
            />

            <br/><br/>
            <label  style={{fontSize:'20px'}}  htmlFor="description">Enter Description</label>
            <input  style={{height:'25px', width:'90%'}}
            type="text" name="description" id="description" value={description}
            onChange={handleChange}
            />

            <br/>
            <button onClick={(()=>navigate('/'))} style={{padding:'10px',margin:'10px',backgroundColor:'black' ,color:'white',borderRadius:'10px'}}>Update</button>

        </form>
    </div>
  )
}

export default Update