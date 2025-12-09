import React, { use, useEffect } from 'react'
import axios from 'axios';
import { useState } from 'react';
import Card from './components/Card';

const App = () => {

const [userData, setUserData] = useState([])

const  [index,setIndex] = useState(1)
  


let printUserData = <h3
  className='text-gray-400 
  text-xs absolute top-1/2 left-1/2
  -translate-x-1/2 -translate-y-1/2
  font-semibold'
  >Loading... </h3>

  const  getData = async () => {
   const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
   setUserData(response.data)
    console.log(response.data);
    
  }

useEffect(function(){
  getData()
},[index])

  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return (
         <div key={idx}>
        <Card elem={elem}/>
      </div>
      )
    })
  }


  return (
    <div className='bg-black h-screen text-white p-4 overflow-auto'>
<h1 className='fixed bg-red-500
 text-5xl'>{index}</h1>    <div className='flex h-[80%]
  flex-wrap gap-4 p-2'>
      {printUserData}
    </div>

<div
className='flex justify-center 
items-center 
p-4 gap-6
'
>
  <button
style={{opacity: index==1 ? 0.5 : 1}}
  onClick={()=>{
    if(index>1){
      setUserData([])
  setIndex (index-1)

}
   } }
  className='bg-amber-400 text-black rounded-2xl
  py-4 px-2 font-semibold  text-sm cursor-pointer active:scale-85'>Prev</button>

Page {index}

  <button 
    onClick={()=>{
      setUserData([])
   setIndex (index+1)
  
   } }
  
  className='bg-amber-400 text-black rounded-2xl
  py-4 px-2 font-semibold  text-sm cursor-pointer active:scale-85'>Next</button>
</div>


    </div>
  )
}

export default App