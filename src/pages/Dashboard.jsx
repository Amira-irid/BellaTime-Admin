import Carddashboard from "../component/Carddashboard";
import {
  CalendarDays,
  Scissors,
  Users,
  UserRound,
  Folder,
  Wallet,
} from "lucide-react";
import Linecharts from "../component/Charts/Linecharts";
import Barcharts from "../component/Charts/Barcharts";
import Reservation from '../component/Reservation';
import { useState,useEffect } from "react";
import api from "../services/Api";
function Dashboard(){
    const[nbrreservation,setNbrreservation]=useState(0)
    const [nbrclient,setNbrclient]=useState(0)
    const[nbrservice,setNbrservice]=useState(0)
    const[nbrcategorie,setNbrcategorie]=useState(0)
    const[nbremployee,setNbremployee]=useState(0)
    const[revenu,setRevenu]=useState(0)
    const [reservation,setReservation]=useState([])
    const [barchart,setBarchart]=useState([])
    const[linechart,setLinechart]=useState([])

    const getnbrreservation = async()=>{
        try{
            const response=await api.get('/nombrereservation')
            setNbrreservation(response.data.nombre_reservation)
        }catch(error){
            console.log(error)
        }
    } 
    useEffect(()=>{
         getnbrreservation()

    },[]);
    const getnbrclient=async()=>{
        try{
            const response=await api.get('/nombreclients')
            setNbrclient(response.data.nombre_client)
        }catch(error){
            console.log(error)
        }
    } 
    useEffect(()=>{
        getnbrclient();
    },[]);
    const getnbrservice =async()=>{
        try{
            const response=await api.get('/nombreservices')
            setNbrservice(response.data.nombre_services)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getnbrservice()
    },[]);
    const getnbrcategorie=async()=>{
        try{
            const response=await api.get('/nombrecategories')
            setNbrcategorie(response.data.nombre_categories)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getnbrcategorie()
    },[])
    const getnbremployee=async()=>{
        try{
            const response=await api.get('/nombreemployees')
            setNbremployee(response.data. nombre_employee)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getnbremployee()
    },[])
    const getrevenu=async()=>{
        try{
            const response=await api.get('/revenu')
            setRevenu(response.data.revenus)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getrevenu()
    },[])

    const getreservation =async()=>{
        try{
            const response=await api.get('/reservationrecentes')
            setReservation(response.data.reservation_recentes)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getreservation()
    },[])

    const getreservationsemain=async()=>{
        try{
            const response=await api.get('/nombrereservationsemain')
              console.log(response.data);
            setBarchart(response.data.reservation_semain)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
         getreservationsemain()
    },[])
    const getTendancesrevenus=async()=>{
        try{
            const response=await api.get('/tendancesrevenu')
            setLinechart(response.data.Tendances_revenus)
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        getTendancesrevenus()
    },[])

    return(
        <div className="w-full">
            <h1 className="text-black font-bold text-xl md:text-2xl">Dashboard</h1>
            <span className="text-gray-400 font-medium text-base md:text-[20px]">Bienvenue ! Voici le programme du jour</span>

             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mt-6">
                <Carddashboard 
                titre="Nombre total de réservations"
                nombre={nbrreservation}
                icon={<CalendarDays size={22}/>}
                />
                 <Carddashboard 
                titre="Nombre total de clients"
                nombre={nbrclient}
                icon={<UserRound size={22}/>}/>
                 <Carddashboard 
                titre="Services"
                nombre={nbrservice}
                icon={<Scissors size={22}/>}/>
                 <Carddashboard 
                titre="Catégorie"
                nombre={nbrcategorie}
                icon={<Folder size={22}/>}/>
                 <Carddashboard 
                titre="Employés"
                nombre={nbremployee}
                icon={<Users size={22}/>}/>
                 <Carddashboard 
                titre="Revenu"
                nombre={revenu}
                icon={<Wallet size={22}/>}/>
             </div>  

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-6">
                <Barcharts 
                data={barchart}
                />
                <Linecharts
                data={linechart}
                 />
            </div>

            <div className="mt-6 overflow-x-auto">
                <Reservation titre="Réservations récentes"
                              reservation={reservation}
                               />
            </div> 
        </div>
    );
} 

export default Dashboard