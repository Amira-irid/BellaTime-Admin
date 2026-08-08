import { Phone, Mail} from "lucide-react";
import { useState } from "react";
import Historiqueclient from '../component/Historiqueclient'
function Cardclient({ id,nom,telephone,email,reservation, prix }){
   const initiale = (nom || "")
    .split(" ")
    .map((mot) => mot.charAt(0))
    .join("")
    .toUpperCase();
  const [client , setClient]=useState(false)
    return(
        <div className="bg-white w-80 rounded-[25px] shadow-lg p-6">

                 <div className="flex flex-row items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-rose-300 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl font-bold text-white">
            {initiale}
          </span>
        </div>  
        <div>  
            <h1 className="text-2xl font-bold text-gray-800">{nom}</h1>
        </div>  


                 </div>

                 
      <div className="mt-8 flex flex-col gap-4">

        <div className="flex items-center gap-3 text-gray-600">
          <Phone size={20} className="text-rose-400" />
          <span>{telephone}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <Mail size={20} className="text-rose-400" />
          <span>{email}</span>
        </div>

      </div>  

         <div className="bg-gray-100 w-70 rounded-xl mt-6 flex justify-center">
            <div className="flex flex-row gap-6">
                <div className="flex flex-col gap-2">
                    <h1>réservation totale</h1>
                    <p className="text-black font-mono">{reservation}</p>

                </div>  
                <div className="flex flex-col gap-2">
                    <h1>prix totale</h1>
                    <p className="text-black font-mono">{prix}</p>

                </div>


            </div>

         </div>  
               <div className="flex justify-center">
                <button  onClick={()=>setClient(true)

                }
                 className="flex items-center px-4 my-6 py-3 rounded-xl border border-rose-100 bg-gray-50 hover:bg-rose-100 transition text-black font-medium">consulter l'historique</button>
               </div>

                {client && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center">
    <Historiqueclient 
     client_id={id}
      onClose={() => setClient(false)} 
     />
  </div>
)}   

        </div>

    );
} 
export default Cardclient