"use client"
import { useRouter } from "next/navigation";
import { useState } from "react"


const page = () => {

  const [title, settitle ] = useState("");
  const [description, setdescription ] = useState("");
  const router = useRouter();

  const handlesubmit = async (e)=>{
    e.preventDefault();
    if(!title || !description){
      alert("input fields are required")
      return;
    }
     try {
     const res = await fetch("http://localhost:3000/api/topics",{
      method:"POST",
      headers:{
        "content-type": "application/json",
      },
      body: JSON.stringify({title, description}),
     });

     if(res.ok){
        router.push("/")
     }else{
      throw new Error("failed to add topics")

     }

    } catch (error) {
      console.log(error);
      
    
  }};
 
  
  return (
    <form onSubmit={handlesubmit} className='flex flex-col gap-5 p-5'>

        <input 
        onChange={(e)=> settitle(e.target.value)} 
        value={title}
        type="text" name="" placeholder='Topic title' className='border border-slate-400 p-3 outline-none' />
        
        <input 
        onChange={(e)=> setdescription(e.target.value)} 
        value={description}
        type="text" name="" placeholder='Topic description' className='border border-slate-400 p-3 outline-none' />
        
        <button type="submit" className='bg-blue-500 text-white p-2 rounded-2xl w-fit cursor-pointer'>Add Topic</button>
    </form>
  )
}

export default page