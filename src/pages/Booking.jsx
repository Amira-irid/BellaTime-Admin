 import Reservation from '../component/Reservation';
 import { useState,useEffect } from 'react';
import api from '../services/Api';
function Booking(){
    const [reservation,setReservation]=useState([])
    const getreservation=async()=>{
        try{
            const response =await api.get('/afficherreservation');
            setReservation(response.data.reservations)
        }catch(error){
            console.log(error)
        }


    }
    useEffect(()=>{
        getreservation();
    },[])
    return(

        <div className="w-full">
            <div className="flex flex-col gap-2">
                <h1 className="text-black font-bold text-2xl">Réservations</h1>
            <span className="text-gray-400 font-medium text-[20px]">Voir tous les rendez-vous au salon</span>
            </div> 
             <div className='p-6'>


                <Reservation 
                  reservation={reservation}
                  refreshReservation={getreservation}
                />
                  
             </div>
        </div>
    );
} 

export default Booking