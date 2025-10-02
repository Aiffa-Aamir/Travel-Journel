import React from "react"
import globe from "../assets/Globe.png";


export default function NavBar(){
    return(
        <header className="Header" >
           <img id="img" src={globe} alt="GlobeLogo"/>
           <h1 id="nav-heading">My Travel Journal</h1>
        </header>
    )
}