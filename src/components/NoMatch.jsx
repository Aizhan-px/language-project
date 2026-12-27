import React from 'react';
import { Link } from 'react-router-dom';
import bg from '../images/404bg.png';
import './style/NoMatch.css';

function NoMatch() {
    return(
        <main className="not-found-page" style={{ backgroundImage: `url(${bg})` }}>
        <div  className="overlay">
         <h1>Whoops!</h1>
         <h3>404 Page not found!</h3>
          <Link  className="" to="/"> Back to Homepage </Link>
         </div>
    </main>
)}

export default NoMatch;