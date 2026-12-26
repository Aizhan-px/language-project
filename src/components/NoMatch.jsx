import React from 'react';
import { Link } from 'react-router-dom';
import bg from '../images/404bg.png';
import s from './style/NoMatch.css';

function NoMatch() {
    return(
        <main className="s" style={{ backgroundImage: `url(${bg})` }}>
        <div  className="overlay">
         <h1>Whoops!</h1>
         <h3>404 Page not found!</h3>
          <Link  className="" to="/">Back Homepage</Link>
         </div>
    </main>
)}

export default NoMatch;