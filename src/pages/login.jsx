import Logo from '../assets/bellatime-logo-full.svg'
import { useState } from 'react';
import api from '../services/Api';
import { useNavigate } from 'react-router-dom';

function Login(){
     const [email,setEmail]=useState("")
     const [password,setPassword]=useState("")
     const navigate = useNavigate();

    const login=async()=>{
        try{
           await api.post('/loginadmin',{
                email,
                password,
            });
            navigate('/dashboard');
        }catch(error){
            console.log(error)
        }
    }

    return(
   <div className="min-h-screen flex items-center justify-center px-4 py-8">
    <div className="bg-white w-full max-w-md sm:max-w-lg md:max-w-xl shadow-2xl rounded-2xl p-6 md:p-8">
        <div className='flex flex-col items-center'>
            <img src={Logo}
            className="w-40 sm:w-48 md:w-56 mb-6"
            />
           <div className="flex flex-col gap-2 w-full mb-5">
            <label className="text-[16px] md:text-[18px] font-medium text-black">Email</label>
             <input type="email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        placeholder="Entrer email" className="border-2 border-rose-300 h-10 w-full rounded-2xl px-3 hover:border-rose-200 focus:border-rose-200 focus:outline-none" />
        <label className="text-[16px] md:text-[18px] font-medium text-black">Mot de passe</label>
             <input type="password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        placeholder="Entrer mot de passe" className="border-2 border-rose-300 h-10 w-full rounded-2xl px-3 hover:border-rose-200 focus:border-rose-200 focus:outline-none" />
           </div>
           <button onClick={login}  className="border border-rose-200 w-full sm:w-auto px-4 md:px-6 py-2 rounded-2xl text-[14px] md:text-[16px] font-bold text-black hover:bg-rose-50">
            connecte
        </button>
        </div>
    </div>
</div>
    );
}
export default Login