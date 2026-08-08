import CardAddCategorie from '../component/Cardaddcategorie'
import Cardcategorie from '../component/Cardcategorie';
 import { useState ,useEffect} from "react";
 import api from "../services/Api";
 

function Categorie(){
     const [open ,setopen]=useState(false)
     const [categories,setCategories]=useState([]);
     const getcategorie=async()=>{
      try{
        const response=await api.get( "/affichecategorie");
        console.log("RESPONSE =", response);
    console.log("DATA =", response.data);
    console.log("CATEGORIES =", response.data.categories);

        setCategories(response.data.categories);
         
      } catch(error){
        console.log(error)
      }
     } 
     useEffect(()=>{
      getcategorie();
     },[]

     );
     console.log(categories);
    return( 
        
        <div className="w-full">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                <div className="flex flex-col gap-2">
                <h1 className="text-black font-bold text-xl md:text-2xl">Categories</h1>
            <span className="text-gray-400 font-medium text-base md:text-[20px]">Gérer les catégories de services</span>
            </div>  
                  <div>
                    <button  onClick={()=>setopen(true)} className="bg-rose-300 text-white font-bold text-[16px] md:text-[18px] rounded-2xl px-4 py-3 w-full md:w-auto">Ajouter une catégorie</button>
                  </div>

            </div>  

               <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mt-6">
                {categories.map((categorie)=>(
                  <Cardcategorie
                  key={categorie.id}
                    categorie={categorie}
                  nom={categorie.nom}
                  image={`${import.meta.env.VITE_API_URL}/upload/${categorie.image_url}`}
                   refreshCategories={getcategorie}
                  
                  />
                ))}

               </div>
                {open && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
    <CardAddCategorie  onClose={() => setopen(false)} 
     refreshCategories={getcategorie} />
  </div>
  
)}
               

        </div>
           
                
    );
} 
export default Categorie