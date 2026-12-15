"use client";

import { signIn } from "next-auth/react";
import Link from "next/link"
import { useState } from "react"
import toast from "react-hot-toast";



export default function login() {
    const [userDeatils, setUserDeatils] = useState({ email: "", password: "" })
  const handleLogin= async (e:any)=>{
    e.preventDefault()
    const {email,password}= userDeatils
    if(!email || !password){
        toast.error("please fill missing fields")
    }else{
        const res = await signIn("credentials",{
            email,password,redirect:false
        })
        if(res?.ok){
            toast.success("Login successfull")
            window.location.href='/Notes'
        }else{
             toast.error("Invaild credentials")
             setUserDeatils({email:"",password:""})
        }
    }


  }

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="bg-blue-400 p-5 rounded-xl w-100">
                <h1 className="text-2xl font-bold text-white">Notes</h1>
                <p className="text-white">Note Taking Made Easier !! </p>
                <form onSubmit={handleLogin}>
                    <div className=" mb-3 w-full">
                        <input onChange={e=>setUserDeatils({...userDeatils,email:e.target.value})} type="email" placeholder="Email" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className=" mb-3 w-full">
                        <input onChange={e=>setUserDeatils({...userDeatils,password:e.target.value})} type="password" placeholder="Password" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className="mb-3 flex text-white items-center">
                        <button type="submit" className="bg-blue-700 rounded px-3 py-2 text-white">Login</button>
                        <span className="ms-5 text-sm gap-3 "> Already a user ? Click here to <Link href={'/Register'} className="underline text-blue-800 "> Register</Link></span>
                    </div>
                </form>
            </div>
        </div>
    )
}