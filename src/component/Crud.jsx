import { useState } from "react"
import Create from "./Create"

const Crud = () => {
    const token = localStorage.getItem('token')
    const [refresh,setRefresh] = useState(false)
    const [data,setData] = useState({
        title:'',
        description:''
    })
    const {title,description} = data
    function handleChange(e){
        setData((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

    async function handleSubmit (e){
        e.preventDefault()

       const res = await fetch('http://localhost:4444',{
            method:'post',
            headers:{
                'Content-Type': 'application/json',
                'Authorization' : `Bearer ${token}`
                },
            body:JSON.stringify(data)
        })
        const resData =await res.json()
        console.log(resData)
        if(!res.ok){
            return alert (resData.message)
        }
        alert (resData.message)
        setData({
            title:'',
            description:''
        })
        setRefresh(prev=>!prev)
    }
  return (
    <div>
        <h2>CRUD operation</h2>
        <form onSubmit={handleSubmit} style={{border:'2px solid' ,width:'400px',padding:'15px',borderRadius:'10px'}}>
            <h1>Task creating form</h1>
            <label style={{fontSize:'20px'}} htmlFor="title">Enter Task Title :</label>
            <input style={{height:'25px', width:'90%'}} 
            type="text" name="title" placeholder="enter task "id="title" value={title}
            onChange={handleChange}
            />

            <br/><br/>
            <label  style={{fontSize:'20px'}}  htmlFor="description">Enter Description</label>
            <input  style={{height:'25px', width:'90%'}}
            type="text" name="description" placeholder="enter description "id="description" value={description}
            onChange={handleChange}
            />

            <br/>
            <button style={{padding:'10px',margin:'10px',backgroundColor:'black' ,color:'white',borderRadius:'10px'}}>Submit</button>

        </form>
        <br/>
        <hr/>
        <Create refresh={refresh}/>
    </div>
  )
}

export default Crud