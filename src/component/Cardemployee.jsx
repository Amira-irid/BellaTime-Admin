import { Phone, Mail, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import Addemployee from '../component/Addemployee'
import api from "../services/Api";

function Cardemployee({ nom, specialite, telephone, email ,refreshEmployee, employee}) {

  const initiale = (nom || "")
    .split(" ")
    .map((mot) => mot.charAt(0))
    .join("")
    .toUpperCase();
     const [addemployee,setAddemployee]=useState(false);
     const deleteemployee=async(id)=>{
      try{
        await api.delete(`/suppemployee/${id}`)
        refreshEmployee();
      }catch(error){
        console.log(error)
      }
     }

  return (
    <div className="bg-white w-80 rounded-[25px] shadow-lg p-6">

    
      <div className="flex flex-row items-center gap-4">

        <div className="w-16 h-16 rounded-full bg-rose-300 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl font-bold text-white">
            {initiale}
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {nom}
          </h1>

          <p className="text-gray-400 text-lg">
            {specialite}
          </p>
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

      
      <div className="mt-6 bg-rose-50 rounded-xl p-3 text-center text-gray-600 font-medium">
        Dim - Jeudi : 09:00 - 17:00
      </div>

      <hr className="my-6 border-rose-100" />

    
      <div className="flex justify-center gap-4">

        <button onClick={()=>setAddemployee(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-100 bg-gray-50 hover:bg-rose-100 transition">
          <Pencil size={18} />
          Modifier
        </button>

        <button onClick={() => deleteemployee(employee.id)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-100 bg-gray-50 text-red-500 hover:bg-red-100 transition">
          <Trash2 size={18} />
          Supprimer
        </button>

      </div>
       {addemployee && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center">
    <Addemployee titre="Modifie un Employee" 
    btntext="Modifie" 
    employee={employee}
    refreshEmployee={refreshEmployee}
    onClose={() => setAddemployee(false)}
    
     />
  </div>
)}   


    </div>
  );
}

export default Cardemployee;