import { X } from "lucide-react";
 import { Phone, Mail ,CalendarDays , Wallet} from "lucide-react";
 import { useState,useEffect } from "react";
import api from "../services/Api";

function Historiqueclient({onClose,client_id}){
  const [historique,setHistorique]=useState([]);
  const [client,setClient]=useState([]);
  const gethistorique = async(client_id)=>{
    try{
      const response =await api.get(`/historiqueclient/${client_id}`)
      setClient(response.data.client);
      setHistorique(response.data.historique)
    }catch(error){
      console.log(error)
    }
  }
  useEffect(()=>{
    gethistorique(client_id);
  },[]
  )
    return( 
 

 
          
  

        <div className="bg-rose-50 w-full max-w-[600px] rounded-2xl shadow-lg p-4 md:p-6 max-h-[90vh] overflow-y-auto">
                    <div className="flex flex-row justify-between">
      <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-6">
                     Détail client
      </h2>  

      <button onClick={onClose} className="p-2">
        <X size={22}/>
      </button>
 
      </div>     

      <div className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-0">
        <div className="flex flex-col ">
            <h1 className="font-medium text-[18px] md:text-[22px] p-3">coordonnées</h1>  

             <div className="flex items-center gap-3 text-gray-600">
          <Phone size={20} className="text-rose-400" />
          <span>{client.telephone}</span>
        </div>  
         <div className="flex items-center gap-3 text-gray-600">
          <Mail size={20} className="text-rose-400" />
          <span className="break-all">{client.email}</span>
        </div>



        </div>
        <div className="flex flex-col ">
            <h1 className="font-medium text-[18px] md:text-[22px] p-3">statistiques</h1>
            <div className="flex items-center gap-3 text-gray-600">
          <CalendarDays size={20} className="text-rose-400" />
          <span>{client.nombreReservation}reservation</span>
        </div>  
        <div className="flex items-center gap-3 text-gray-600">
          <Wallet size={20} className="text-rose-400" />
          <span>{client.totalDepense}DA</span>
        </div>  

        </div>

      </div>  

      <h1 className="text-lg md:text-xl font-bold text-gray-800 mt-5">Historique des réservations</h1>

      <div className="bg-pink-50 w-full m-0 sm:m-6 mt-3 rounded-xl border-2 border-pink-100"> 
        {historique.map((historique)=>(
          <div key={historique.id} className="flex justify-between items-center flex-wrap gap-2">

            <div className="flex flex-col gap-3 p-3">


                <h1 className="text-black font-medium">{historique.service}</h1>
                <span className="text-gray-400 font-mono">{historique.date_rdv.split("T")[0]}</span>

            </div>  
            <span className="text-rose-400 font-bold p-4 md:p-8">{historique.prix} DA</span>

        </div>


        )
      )}

        


      </div>
      
        </div>
    );
}  

export default Historiqueclient