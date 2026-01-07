import React from 'react'
import Removebutton from './Removebutton'
import Link from 'next/link'
import { HiPencilAlt } from 'react-icons/hi'


const getalltopics = async() =>{
  try {
      const res = await fetch("http://localhost:3000/api/topics",{
        cache:"no-store",
      }); 
      
      if(!res.ok){
        throw new Error("failed to fetch data from db");
      }     
      return res.json()
    
    } catch (error) {
      console.log("Error loading topics: ", error); 
      return { topics: [] };   
    } 
};

const Topiclist = async() => {
   const {alltopics}  = await getalltopics();
   
  return (
    <>

    {alltopics.map((t) =>(
      <div key={t._id} className='border border-slate-400 flex justify-between items-start'>
          <div className='m-4'>
              <h2 className='font-bold text-2xl'>{t.title}</h2>
              <p>{t.description}</p>
          </div>

          <div className='m-4 flex gap-5'>
          <Removebutton id={t._id} />
          <Link href={`/Edit-topic/${t._id}`}> <HiPencilAlt size={24} /> </Link>

          </div>
      </div>
    ))}
    </>
  )
}

export default Topiclist