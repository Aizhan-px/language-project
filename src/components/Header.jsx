import React from 'react';
import './style/Header.css';
import {Link} from "react-router-dom";





export default function Header() {
return (
<header className='header'>
    <div className="logo">
        <Link to="/" className="logoText">
            Lexi <span>Learn</span>
        </Link>
    </div>

   <nav className='nav'>
          <ul>
            <li >
              <Link to="/">TABLE</Link>
            </li>
            <li>
              <Link to="/game">GAME</Link>
            </li>
            <li>
              <Link to="/cards">CARD</Link>
            </li>
          </ul>
        </nav>
</header>
)
}

 
