"use client"
import { HiOutlineTrash } from 'react-icons/hi'
import { useRouter } from 'next/navigation'

const Removebutton = ({ id }) => {
  const router = useRouter();
  const removebtn = async() =>{
  const confirmed = confirm("are you sured!")

    if(confirmed){
     const res = await fetch(`http://localhost:3000/api/topics?id=${id}`,{
        method: "DELETE",
      });

      if(res.ok){
        router.refresh();

      }
    }

    
  };

  return (
    <button onClick={removebtn}>
        <HiOutlineTrash size={24} color="red" className='cursor-pointer' />
    </button>
  )
}

export default Removebutton
