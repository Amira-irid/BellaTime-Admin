import { X } from "lucide-react";
 import {  useState,useEffect } from "react";
import api from "../services/Api";

function Addservice( {titre,textbtn ,onClose,refreshServices,service}){
     const [nom, setNom] = useState(service ? service.nom :"");
     const [prix, setPrix]= useState(service ? service.prix :"");
     const [duration,setDuration]=useState(service ? service.duree :"")
     const [categorie,setCategorie]=useState( service ? service.categorie_id :"")
     const [categories, setCategories] = useState([]);



     const getCategories = async () => {
    try {
        const response = await api.get("/affichecategorie");
        setCategories(response.data.categories);
    } catch (error) {
        console.log(error);
    }
};

useEffect(() => {
    getCategories();
}, []);

    
     
     const handleSubmit = async () => {
    try {

        if (service) {
            // UPDATE
            await api.put(`/modifieservices/${service.id}`, {
                nom,
                prix,
                duree: duration,
                categorie_id: categorie
            });

        } else {
            // CREATE
            await api.post(`/ajouteservice/${categorie}`, {
                nom,
                prix,
                duree: duration
            });
        }
        console.log("refreshServices =", refreshServices);
        console.log("onClose =", onClose);

      await  refreshServices();
      console.log("refresh terminé");
        onClose();
            console.log("close terminé");

    } catch (error) {
        console.log(error);
    }
};
    return(  

        <div className="bg-rose-50 w-full max-w-[800px] rounded-2xl shadow-lg p-4 md:p-6 max-h-[90vh] overflow-y-auto"> 
          <div className="flex flex-row justify-between">
      <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-6">
        {titre}
      </h2>  

      <button onClick={onClose} className="p-2">
        <X size={22}/>
      </button>

      </div>  
      <div  className="flex flex-col gap-2  mb-5"> 
            <label className="text-[16px] md:text-[18px] font-medium text-black" > Nom de service</label>
       <input type="text"
       value={nom}
       onChange={(e)=>setNom(e.target.value)}
        placeholder="Entrer le nom" className="border-2 border-white h-10 rounded-2xl hover:border-rose-200 focus:border-rose-200 w-full" />
       </div>  
       <div className="flex flex-col sm:flex-row justify-around gap-4 sm:gap-0 px-0 sm:px-4 py-4 sm:py-7"> 
        <div className="flex flex-col gap-2  mb-5">
        <label className="text-[16px] md:text-[18px] font-medium text-black">prix</label> 
        <input type="number" 
        value={prix}
        onChange={(e)=>setPrix(e.target.value)}
        placeholder="Entrer le prix" className="border-2 border-white h-10 w-full sm:w-70 rounded-2xl hover:border-rose-200 focus:border-rose-200 " />
        </div>
        <div className="flex flex-col gap-2  mb-5">
        <label className="text-[16px] md:text-[18px] font-medium text-black">Duration(min)</label> 
        <input type="number"
        value={duration}
        onChange={(e)=>setDuration(e.target.value)}
        placeholder="Entrer la duree" className="border-2 border-white h-10 w-full sm:w-70 rounded-2xl hover:border-rose-200 focus:border-rose-200 " />
        </div>

        </div>  
        <div className="flex flex-col gap-2  mb-5">
            <label className="text-[16px] md:text-[18px] font-medium text-black"> nom de categorie</label>
            <select
        value={categorie}
        onChange={(e) => setCategorie(e.target.value)}
        className="border-2 border-white h-10 w-full sm:w-70 rounded-2xl hover:border-rose-200 focus:border-rose-200 px-3"
    >
       { categories.map((categorie) => (
    <option key={categorie.id} value={categorie.id}>
        {categorie.nom}
    </option>
))}
    </select>
        </div> 
        <div  className="flex flex-row justify-end gap-3 md:gap-5 pt-10 md:pt-20">
        <button onClick={onClose}  className= " border border-rose-200 px-4 md:px-6 py-2 rounded-2xl text-[14px] md:text-[16px] font-bold text-black">
            Annuler
        </button> 
        <button onClick={handleSubmit} className= " border border-rose-200 px-4 md:px-6 py-2 rounded-2xl text-[14px] md:text-[16px] font-bold text-white bg-rose-200">{textbtn}</button>
       </div>


        </div>  

        

    );

}  
export default Addservice