const ComponentB =(props)=>{

    const{car,bike,truck} = props.color
    return(
        <div style={{border:'1px solid',width:'250px',height:'250px',textAlign:'center'}}>
            <p>This is component B</p>
            <p>car color is {car}</p>
            <p>bike color is {bike}</p>
            <p>truck color is {truck}</p>
        </div>
    )
}

export default ComponentB