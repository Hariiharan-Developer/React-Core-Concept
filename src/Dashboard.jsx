import { useNavigate } from "react-router-dom"

const Dashboard = () => {
  const navigate = useNavigate()
  return (
    <div>
        <h1>Hi User welcome back</h1>
        <button onClick={()=>navigate('/crud')}>Task Manager</button>
    </div>
  )
}

export default Dashboard