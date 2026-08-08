import { useState ,useEffect} from "react";
 import Addemployee from '../component/Addemployee'
 import Cardemployee from "../component/Cardemployee";
import api from "../services/Api";
function Employee(){
    const [addemployee,setAddemployee]=useState(false);
    const[employee,setEmployee]=useState([]);
    const getemployee=async()=>{
        try{
            const response=await api.get('/afficheemployee');
            console.log(response.data);
            setEmployee(response.data.employees);
        }  
        catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getemployee();
    },[]

    )
    return(
        <div className="w-full">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                <div className="flex flex-col gap-2">
                <h1 className="text-black font-bold text-xl md:text-2xl">Employees</h1>
            <span className="text-gray-400 font-medium text-base md:text-[20px]">Gérez le personnel de votre salon</span>
            </div>  
                  

            </div> 
             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mt-6">

                 {employee.map((employe)=>(
                    <Cardemployee
                    key={employe.id}
                    nom={employe.nom} 
                    employee={employe}
                specialite ={employe.specialite} 
                telephone={employe.telephone}
                 email ={employe.email}
                
                 refreshEmployee={getemployee}/>
                 )


                 )

                 }
                
                
             </div>

             {addemployee && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
    <Addemployee titre="Ajouter un service" btntext="Ajouter" onClose={() => setAddemployee(false)} />
  </div>
)}   

        </div>
    );
}
export default Employee