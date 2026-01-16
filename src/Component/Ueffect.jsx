import React, { useEffect, useState } from 'react'

function Ueffect() {

    const [count,setcount]=useState(0)
    const [item,setitem]=useState(0)

    useEffect(()=>{
        console.log(count);
    },[count])

  return (
    <div>
      
        <h1>{count}</h1>
        <button onClick={()=>{setcount(count+1)}}>Counter</button>
        <button onClick={()=>{setitem(item+1)}}>Item</button>

    </div>
  )
}

export default Ueffect