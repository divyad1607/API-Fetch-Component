import React, { useEffect } from 'react'
import { useState } from 'react';

const Fetchapi = () => {

    const[data, setData] = useState([]);

    const getData = async() => {
        try{
            const response = await fetch('https://jsonplaceholder.typicode.com/');
            const data = await response.json();
            console.log(data);
        }catch{
            console.log(data);
        }
      
    }
    useEffect(()=> {
      getData();
    },[])
  return (
    <div> 
      {data ?
      data.map((curval)=>{
        console.log(curval);
        return <div>
        <h3>{curval.title}</h3>
        <p>{curval.body}</p>
        </div>
      })
      
      : <p>Data not found</p>}
    
   
    </div>
  )
}

export default Fetchapi
