import { X } from "lucide-react";
  import {  useState } from "react";
import api from "../services/Api";


function Addemployee({titre , btntext , onClose,employee,refreshEmployee}){
     const [nom, setNom] = useState(employee ? employee.nom :"");
      const [specialite, setSpecialite] = useState(employee ? employee.specialite:"");
       const [phone, setPhone] = useState(employee ? employee.telephone :"");
        const [email, setEmail] = useState(employee ? employee.email :"");
         const [heurtrv, setHeurtrv] = useState(employee ? employee.  heure_travail :"");
         

         const updateemployee=async(id)=>{
          try{
               await api.put(`/modifieemployee/${id}`,{
                     nom,
                 specialite,
                  telephone: phone,
                          email,
                       heure_travail: heurtrv
                          })
               refreshEmployee()
               onClose()
          }catch(error){
               console.log(error)
          }
         }
     

    return(
               <div className="bg-rose-50 w-full max-w-[800px] rounded-2xl shadow-lg p-4 md:p-6 max-h-[90vh] overflow-y-auto">
                  <div className="flex flex-row justify-between">
      <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-6">
           {titre}
      </h2>  

      <button  onClick={onClose}className="p-2">
        <X size={22}/>
      </button>

      </div>     
            <div  className="flex flex-col gap-2  mb-5"> 
            <label className="text-[16px] md:text-[18px] font-medium text-black" > Nom d'employe</label>
       <input type="text"
       value={nom}
       onChange={(e)=>setNom(e.target.value)}
        placeholder="Nom" className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />
       </div>  
       <div  className="flex flex-col gap-2  mb-5"> 
            <label className="text-[16px] md:text-[18px] font-medium text-black" > specialite</label>
       <input type="text"
       value={specialite}
       onChange={(e)=>setSpecialite(e.target.value)}
        placeholder="specialite" className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />
       </div>  
       <div  className="flex flex-col gap-2  mb-5"> 
            <label className="text-[16px] md:text-[18px] font-medium text-black" >  telephone</label>
       <input type="tel"
       value={phone}
       onChange={(e)=>setPhone(e.target.value)}
        placeholder="telephone" className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />
       </div>  
       <div  className="flex flex-col gap-2  mb-5"> 
            <label className="text-[16px] md:text-[18px] font-medium text-black" > Email</label>
       <input type="email"
       value={email}
       onChange={(e)=>setEmail(e.target.value)}
        placeholder="Email" className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />
       </div>  
       <div  className="flex flex-col gap-2  mb-5"> 
            <label className="text-[16px] md:text-[18px] font-medium text-black" > Horarire de travaille</label>
       <input type="text"
       value={heurtrv}
       onChange={(e)=>setHeurtrv(e.target.value)}
        placeholder="Horaire de travaille" className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />
       </div>  
       <div  className="flex flex-row justify-end gap-3 md:gap-5 pt-10 md:pt-20">
        <button onClick={onClose} className= " border border-rose-200 px-4 md:px-6 py-2 rounded-2xl text-[14px] md:text-[16px] font-bold text-black">
            Annuler
        </button> 
        <button onClick={()=>{
         updateemployee(employee.id)
     
        }} className= " border border-rose-200 px-4 md:px-6 py-2 rounded-2xl text-[14px] md:text-[16px] font-bold text-white bg-rose-200">{btntext}</button>
       </div>

  
               </div>
    );
} 

export default Addemployee