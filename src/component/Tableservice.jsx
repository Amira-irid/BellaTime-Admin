import { Pencil, Trash2 } from "lucide-react";
 import { useState } from "react";
 import Addservice from "./Addservice";
import api from "../services/Api";
function Tableservice({ services,refreshServices,}){
     console.log("services =", services);
   const [addservice,setAddservice]=useState(false)
   const [selectedService, setSelectedService] = useState(null);
   const deleteservice = async (id) => {
    try {
        await api.delete(`/suppservice/${id}`);

        refreshServices();

    } catch (error) {
        console.log(error);
    }
};

    return(
         <div className="bg-white rounded-3xl shadow-lg p-4 md:p-6">
                 <h1 className="text-xl md:text-2xl font-bold text-black"> Tous services</h1>
      <div className="overflow-x-auto mt-2">
      <table className="w-full min-w-[600px]"> 


      

        <thead>
          <tr className="border-b border-gray-200">

            <th className="text-left p-2 md:p-4 whitespace-nowrap">Nom</th>

            <th className="text-left p-2 md:p-4 whitespace-nowrap">Prix</th>

            <th className="text-left p-2 md:p-4 whitespace-nowrap">Durée</th>

            <th className="text-left p-2 md:p-4 whitespace-nowrap">Catégorie</th>

            <th className="text-center p-2 md:p-4 whitespace-nowrap">Actions</th>

          </tr>
        </thead>

        <tbody>
          {services.map((service)=>(

         

          <tr key={service.id} className="border-b border-gray-100 hover:bg-rose-50">

            <td className="p-2 md:p-4">{service.nom}</td>

            <td className="p-2 md:p-4">{service.prix}</td>

            <td className="p-2 md:p-4 whitespace-nowrap">{service.duree}min</td>

            <td className="p-2 md:p-4">{service.categorie}</td>

            <td className="p-2 md:p-4 text-center">
              <div className="flex flex-row px-1 md:px-4 justify-evenly">
                <button onClick={()=> {setSelectedService(service)
    setAddservice(true)
                  
                }}
                 className="p-2 rounded-full hover:bg-rose-100 transition" ><Pencil size={22} color="black"/> </button>
                <button   onClick={() => deleteservice(service.id)} className="p-2 rounded-full hover:bg-red-300 transition">  <Trash2 size={22} color="red" /></button>
              </div>
            </td>

          </tr>

         )
          
        
        
        )
          
          
          
          } 

        </tbody>
         

      </table>
      </div>
       {addservice && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
    <Addservice titre="Modifie un service" 
    textbtn="Modifie"
    service={selectedService}
     refreshServices={refreshServices}
    
     onClose={() => setAddservice(false)} />
  </div>
)}

    </div>
    );

} 
export default Tableservice