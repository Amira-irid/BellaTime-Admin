 import { Pencil, Trash2 } from "lucide-react";
 import { useState } from "react";
 import Cardmodifiecategorie from "./Cardmodifiecategorie";
import api from "../services/Api";

 function Cardcategorie({image,nom,categorie,refreshCategories}){
  const [open ,setopen]=useState(false);
  const id = categorie.id;

  const deletecategorie = async()=>{
    try{
      await api.delete(`/suppcategorie/${id}`);
       refreshCategories();
      
    }catch(error){
      console.log(error)
    }
  }
  
    return(
      <>
  <div className="bg-white w-80 h-110 rounded-[25px] shadow-lg">

      <div className="flex flex-col p-4">

        <img 
          src={image}
          alt={nom}
          className="w-full h-65 object-cover rounded-[25px]"
        />

        <h2 className="text-2xl font-semibold text-black mt-4 ">
          {nom}
        </h2>

        <div className="flex justify-between w-full mt-6">
          <button onClick={()=> setopen(true)} className=" flex items-center gap-3 border border-rose-100 w-30 h-10 rounded-[15px] text-[20px] text-black font-semibold hover:bg-rose-100 bg-gray-50">
          <Pencil size={18} />  Modifier</button>
          
          <button onClick={deletecategorie} className=" flex items-center gap-3 border  border-rose-100 w-30 h-10 rounded-[15px] text-[20px] text-red-500 font-semibold hover:bg-red-300  bg-gray-50">
              <Trash2 size={18} /> Supprimer</button>
        </div>

      </div>

    </div>
            {open && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center">
    <Cardmodifiecategorie   categorie={categorie}  onClose={() => setopen(false)} refreshCategories={refreshCategories} />
  </div>
)}
</>
    );
 } 
 export default Cardcategorie