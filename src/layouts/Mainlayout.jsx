import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { useState } from "react";

export default function MainLayout(){
    const [toggle,setToggle]=useState(false)

    return (
        <>
        <Navbar toggle={toggle} setToggle={setToggle}/>
        <main><Outlet/></main>
        </>
    )
}