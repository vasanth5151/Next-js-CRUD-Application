import Editform from '../../../components/Editform';

const getTopicById = async(id)=>{

  try {
    const res = await fetch(`http://localhost:3000/api/topics/${id}`,{
    cache:"no-store"
  });

  if(!res.ok){
    throw new Error("failed to get topics")

  }
  return await res.json()
  
  } catch (error) {
    console.error("Error fetching topic:", error);
    return null; 
  }

}
const edittopic = async ({params}) => {
  const {id} = await params;
   console.log("Topic ID:", id); // Debug log
  const alltopics = await getTopicById(id)

  
  const {title, description} = alltopics;

  
  return <Editform id={id} title={title} description={description} />
}

export default edittopic;