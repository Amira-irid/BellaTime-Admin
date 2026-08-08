import { useState} from "react";
import { X } from "lucide-react";
 import api from "../services/Api";
 function Cardmodifiecategorie({onClose,categorie, refreshCategories}){
    const [nom, setNom] = useState(categorie.nom);
  const [ image,setImage] = useState(categorie.image_url);
  const id = categorie.id;
  

  const updatecategorie=async()=>{
    try{
     await api.put(`/modifiecategorie/${id}`,{
        
        nom,
        image_url :image
      });
      refreshCategories();
      
        onClose();
    }catch(error){
      console.log(error)


    }


  }  
 
    return(
        <div className="bg-rose-50 w-full max-w-[800px] rounded-2xl shadow-lg p-4 md:p-6 max-h-[90vh] overflow-y-auto">
         <div className="flex flex-row justify-between">
      <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-6">
        Modifie categorie
      </h2>  

      <button onClick={onClose} className="p-2">
        <X size={22}/>
      </button>

      </div>  
        <div  className="flex flex-col gap-2  mb-5"> 
            <label className="text-[16px] md:text-[18px] font-medium text-black" >    Nom de la catégorie</label>
       <input type="text"
       value={nom}
       onChange={(e)=>setNom(e.target.value)}
        placeholder="Entrer le nom" className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />
       </div>  
       <div className="flex flex-col gap-2  mb-5">
        <label className="text-[16px] md:text-[18px] font-medium text-black "> Image </label>
        <input type="file" accept="image/*"
       
        onChange={(e) => setImage(e.target.files[0].name)}
         className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />

       </div> 

       <div  className="flex flex-row justify-end gap-3 md:gap-5 pt-10 md:pt-20">
        <button   onClick={onClose} className= " border border-rose-200 px-4 md:px-6 py-2 rounded-2xl text-[14px] md:text-[16px] font-bold text-black">
            Annuler
        </button> 
        <button  onClick={updatecategorie} className= " border border-rose-200 px-4 md:px-6 py-2 rounded-2xl text-[14px] md:text-[16px] font-bold text-white bg-rose-200">Modifie</button>
       </div>

    </div>

    );

} 

export default Cardmodifiecategorie