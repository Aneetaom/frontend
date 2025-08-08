 import { GiHamburgerMenu } from "react-icons/gi";

import { NavLink } from "react-router-dom";

import { useState } from "react";

import { useAuth0 } from "@auth0/auth0-react";

export const Headers = () => {

    const [show, setShow] = useState(false);

    const { loginWithRedirect, isAuthenticated, logout } = useAuth0();

    const handleButtonToggle = () => {
        setShow(!show); // toggle function
      };

    return (
    <header>
        <div className="container">
            <div className="grid navbar-grid">
                <div className="logo">
                    <NavLink to="/">

                    <h1>WorldAtlas</h1>

                    </NavLink>
            
                </div>

<nav 
 className={show ? "menu-mobile" : "menu-web"}
>
<ul>
    <li>
        <NavLink to="/">
            Home
        </NavLink>
    </li>
    <li>
        <NavLink to="/About">
           About
        </NavLink>
    </li>
    <li>
        <NavLink to="/Country">
          Country
        </NavLink>
    </li>
    <li>
        <NavLink to='/Contact'>
           Contact
        </NavLink>
    </li>
   
   {
    isAuthenticated ? (
     <li>
    <button className="nav-btn" onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
      Log Out
    </button>
    </li> )
    :
  ( 
  <li>
    <button className="nav-btn" onClick={() => loginWithRedirect()}>Log In</button>
    </li>
    )
 }
     {/* <li>
     <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
       Log Out
    </button>
    </li> */}
   
    
</ul>

</nav>

<div className="ham-menu">
    <button onClick={handleButtonToggle}>
        <GiHamburgerMenu />

    </button>

</div>
            </div>
        </div>
    </header>
   ); 
   
};