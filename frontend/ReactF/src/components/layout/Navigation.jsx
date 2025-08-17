import React from 'react'

import {
  Navbar,
  NavbarBrand,
} from 'reactstrap';

import Logo from '../../assets/images/logo.jpg'
import { NavLink } from 'react-router-dom';




function Navigation() {
  return (
    <div>  <Navbar
      className="my-2"
      color="dark"
      dark
    >
      <NavbarBrand href="/">
        <img
          alt="logo"
        src={Logo}
          style={{
            height: 40,
            width: 40
          }}
        />
        Reactstrap
      </NavbarBrand>
      <NavLink style={{color:"white"}} className="nav-link" to="/contact">Contact</NavLink>
            <NavLink style={{color:"white"}} className="nav-link"  to="/about">About</NavLink>
            <NavLink style={{color:"white"}} className="nav-link"  to="/employes">Employe</NavLink>
    </Navbar>
    </div>
  )
}

export default Navigation