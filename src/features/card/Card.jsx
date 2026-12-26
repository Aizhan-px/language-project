import  React, { useState } from 'react'
import '../../components/style/card.css'




function Card({word,handleClick,clicked}) {
    return (
        <div className='separate-cards'>
        <p>{word.english}</p>
        <p>{word.transcription}</p>
        {clicked ?
    <p>{word.russian}</p>
     :
     <button onClick={handleClick} style={{ color:'blue','border':"1px solid gray",'borderRadius': "30%", 'padding':"5px 10px" }}>translate</button>
        }
        </div>
    )
    }

    export default Card;
