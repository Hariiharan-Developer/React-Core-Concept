import ComponentB from "./ComponentB"

const Component = ()=>{
    const color = {
        car: 'red',
        bike:'black',
        truck:'white'
    }
    return(
        <>
        <div style={{border:'1px solid',width:'250px',height:'250px',textAlign:'center'}}>
            <p>This is a component-A</p>
            <p>car color is <i>{color.car}</i></p>
            <p>bike color is {color.bike}</p>
            <p>truck color is {color.truck}</p>
        </div>
        <ComponentB color={color}/>
        </>
    )
}

export default Component