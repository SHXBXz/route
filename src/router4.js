import React from 'react'
import { BrowserRouter,NavLink,Route,Routes,Navigate } from 'react-router-dom'
import Products from './products';
import './navlink.css'
import Home from './home';
import Member from './member';

<Route style={{margin:'20px'}}>
<Route path="/"element={<Home/>} />
<Route path="/products"element={<Products/>} />
<Route path="/member" Component={Member} />
<Route path="/contact"element={<div style={{textAlign:'center'}}>Contact Page</div>} />
<Route path="/*"element={<div style={{textAlign:'center'}}>Error 404 Not Found</div>>} />

</Route>