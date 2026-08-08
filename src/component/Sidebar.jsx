import logo from '../assets/bellatime-logo-horizontal.svg'
import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  Folder,
  Scissors,
  Users,
  CalendarDays,
  UserRound,
  X,
} from "lucide-react";

function Sidebar({ isOpen, onClose }){

    const linkClass = 'hover:bg-rose-100 text-xl text-gray-700 focus:bg-rose-200 rounded-[20px] font-medium px-6 py-3 flex items-center gap-3';

    return(
        <>
            {/* Overlay mobile */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                />
            )}

            <div className={`w-70 h-screen bg-white fixed z-50 transition-transform duration-300
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>

                <div className='flex items-center justify-between p-6'>
                    <img src={logo} />
                    <button onClick={onClose} className="lg:hidden text-gray-500">
                        <X size={26} />
                    </button>
                </div>

                <hr className='border-red-100'/>

                <div className='flex flex-col gap-10 p-6'>
                    <NavLink onClick={onClose} to="/dashboard" className={linkClass}>
                        <LayoutDashboard size={22} />Dashboard
                    </NavLink>

                    <NavLink onClick={onClose} to="categories" className={linkClass}>
                        <Folder size={22}/>Categories
                    </NavLink>

                    <NavLink onClick={onClose} to="/services" className={linkClass}>
                        <Scissors size={22}/>Services
                    </NavLink>

                    <NavLink onClick={onClose} to="/employees" className={linkClass}>
                        <Users size={22}/>Employés
                    </NavLink>

                    <NavLink onClick={onClose} to="/reservations" className={linkClass}>
                        <CalendarDays size={22}/>Reservations
                    </NavLink>

                    <NavLink onClick={onClose} to="/clients" className={linkClass}>
                        <UserRound size={22}/>Clients
                    </NavLink>
                </div>
            </div>
        </>
    )
}

export default Sidebar