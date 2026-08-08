import Cardclient from '../component/Cardclient'
import { useState,useEffect } from 'react';
import api from '../services/Api';
function Client(){
    const[client,setClient]=useState([]);
    const getclient=async()=>{
        try{
           const response=await api.get('/afficheclient');
           setClient(response.data.clients)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getclient();
    },[]
)
    return (
        <div className="w-full">
             <div className="flex flex-col gap-2">
                <h1 className="text-black font-bold text-xl md:text-2xl">Clients</h1>
            <span className="text-gray-400 font-medium text-base md:text-[20px]">Consulter et gérer les informations client</span>
            </div> 

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mt-6">
                {client.map((client)=>(
                            <Cardclient
                            key={client.id}
                            nom={client.nom}
                         id={client.id}
                telephone={client.telephone}
                email ={client.email}
                reservation ={client.reservation}
                 prix ={client.prix}/>

                )
                )

                }
               
                


            </div>

        </div>
    );
} 
export default Client