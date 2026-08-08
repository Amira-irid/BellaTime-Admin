import { useState ,useEffect} from "react";
import Addservice from '../component/Addservice'
import Tableservice from "../component/Tableservice";
import api from "../services/Api";
function Service(){
    const [addservice,setAddservice]=useState(false)

    const[service,setService]=useState([]);
    const getservice=async()=>{
      try{
        const response = await api.get('/afficheservice');
        console.log(response.data);
        setService(response.data.services);
      }catch(error){
        console.log(error)
      }
    }
    useEffect(()=>{
      getservice();
    },[]
  
  )
   
    return(
        <div className="w-full">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                <div className="flex flex-col gap-2">
                <h1 className="text-black font-bold text-xl md:text-2xl">Services</h1>
            <span className="text-gray-400 font-medium text-base md:text-[20px]">Gérez vos services de salon</span>
            </div>  
                  <div>
                    <button onClick={()=>setAddservice(true)} className="bg-rose-300 text-white font-bold text-[16px] md:text-[18px] rounded-2xl px-4 py-3 w-full md:w-auto">Ajouter un service</button>
                  </div>

            </div>    
            <div className="p-2 md:p-6 overflow-x-auto">

              <Tableservice
               services={service}
                 refreshServices={getservice}
   
              
              />
              </div>
             {addservice && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
    <Addservice titre="Ajouter un service"
     textbtn="Ajouter" 
     onClose={() => setAddservice(false)} 
      refreshServices={getservice}
     
     /> 
    
     
  </div>
)}
            </div>

    );
}

export default Service