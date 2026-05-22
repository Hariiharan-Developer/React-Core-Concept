import { useState } from "react"

const UseStateHook = () => {
    // USING STRING IN USESTATE HOOK
    const [color,setColor] = useState('pink')
    // const [name,setName] = useState('Activa')
    // const[brand,setBrand] = useState('Honda')
    // const[year,setYear] =useState('2024')
    // const[price,setPrice] = useState('1,10,000')

    const [list,setList] = useState([])
    const [count,setCount] = useState(0)

    const[product,setProduct] =useState({
        name:'Active',
        brand:'Honda',
        year:'2024',
        price:'1,10,000'
    })

    const{name,brand,year,price} = product

    const colorChange =(newColor)=>{
        setColor(newColor)
    }

    const changeProduct= ()=>{
        setProduct((prev)=>(
            {...prev,
            price:'2,10,000'}
        ))
    }


    function addItem (){
        let item = 'list'+count
        setList((prev)=>([...prev,item]))
        setCount((prev)=>prev+1)
    }
  return (
    <div>
        <h1>My favourite color is {color}</h1>
        <button onClick={()=>colorChange('black')}>black color</button>
        <button onClick={()=>colorChange('red')}>red color</button>
        <button onClick={()=>colorChange('blue')}>blue color</button>

        <hr/>
        
        <h1>Bike Information</h1>
        <h1>Name:{name}</h1>
        <h1>Brand:{brand}</h1>
        <h1>Year:{year}</h1>
        <h1>Price:{price}</h1>

        <button onClick={changeProduct}>change product</button>

    <hr/>

    <h1>List</h1>
    {list.map((e,key)=>(<h1 key={key}>{e}</h1>))}
    {count}
    <button onClick={addItem}>add list</button>

    </div>
  )
}

export default UseStateHook