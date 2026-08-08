import Sidebar from '../component/Sidebar'
import Navbar from '../component/Navbar';
import { Outlet } from "react-router-dom";
import { useState } from "react";

function Adminlayout(){
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return(
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className='lg:ml-70 flex-1 flex flex-col w-full'>
                <Navbar onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
} 

export default Adminlayout