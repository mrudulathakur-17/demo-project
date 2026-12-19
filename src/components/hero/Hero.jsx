import React from 'react'
import {useState} from 'react'

const tasks=[
    {id:1,title:"hello"},
     {id:2,title:"world"},
      {id:3,title:"gpm"},
       {id:4,title:"college"},
]
const Hero = ({title}) => {
    const[count,setcount] = useState(0);
  return (
    <div>
        <ul>
            {tasks.map((task)=>(
                <li key = {task.id}>{task.title}</li>
            ))}
        </ul>
      <h1>{title}</h1>
      <h1>{count}</h1>
      <button onClick={()=>setcount(count+1)}>addition</button>
    </div>
  )
}

export default Hero
