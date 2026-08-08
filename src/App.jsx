
//import Sidebar from './component/Sidebar';
import { Routes, Route } from "react-router-dom";
//import Carddashboard from './component/Carddashboard';
//import {UserRound} from "lucide-react"; 
//import Cardcategorie from './component/Cardcategorie';
//import hair from '../src/assets/hairservices.jpg'
//import Cardaddcategorie from './component/Cardaddcategorie';
//import Cardmodifiecategorie from './component/Cardmodifiecategorie';
//import Addservice from './component/Addservice';
//import Tableservice from './component/Tableservice';
//import Cardemployee from './component/Cardemployee';
//import Addemployee from './component/Addemployee';
//import Cardclient from './component/Cardclient';
//import Historiqueclient from './component/Historiqueclient';
//import Reservation from './component/Reservation';
import Adminlayout from '../src/layout/Adminlayout';
import Dashboard from "./pages/Dashboard";
import Categorie from "./pages/Categorie";
import Service from "./pages/Service";
import Employee from "./pages/Employee";
import Client from "./pages/Client";
import Booking from "./pages/Booking";
import Login from "./pages/login";
import { Navigate } from 'react-router-dom';

import './App.css'

function App() {
  return(
  
   
  <Routes>
     <Route path="/" element={<Navigate to="/login" replace />} />
       <Route path="/login" element={<Login />} />
           <Route element={<Adminlayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/categories" element={<Categorie/>} />
        <Route path="/services" element={<Service/>} />
        <Route path="/employees" element={<Employee/>} />
        <Route path="/reservations" element={< Booking/>} />
        <Route path="/clients" element={<Client/>} />
         </Route>
      </Routes>
    
      
  );
}

export default App
