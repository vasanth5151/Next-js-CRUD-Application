"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Editform = ({id, title, description }) => {

    const [newtitle, setnewtitle] = useState(title);
    const [newdescription, setnewdescription] = useState(description);
    const router = useRouter();

    const handlesubmit = async (e)=>{
      e.preventDefault();

      try {
        const res = await fetch(`http://localhost:3000/api/topics/${id}`,{
          method:"PUT",
          headers:{
              "Content-type":"application/json",
          },
          body: JSON.stringify({newtitle, newdescription})
        })
        if(!res.ok){
          throw new Error("failed to update")
        }
        router.push("/")
        
      } catch (error) {
        console.log(error);
        
      }
    }

  return (
     <form action="" onSubmit={handlesubmit} className='flex flex-col gap-5 p-5'>

        <input 
          onChange={(e)=>setnewtitle(e.target.value)}
          key={newtitle}
          type="text" name="" placeholder='Update Topic title' className='border border-slate-400 p-3 outline-none' />
        
        <input
          onChange={(e)=>setnewdescription(e.target.value)}
          key={{newdescription}}
          type="text" name="" placeholder='Update Topic description' className='border border-slate-400 p-3 outline-none' />
       
        <button type="submit" className='bg-blue-500 text-white p-2 rounded-2xl w-fit cursor-pointer'>Update Topic</button>
    </form>
  )
}

export default Editform