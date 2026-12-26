import '../../components/style/CardWrapper.css';

function CardWrapper({children,showNextCard,showPreviousCard,position,wordsData,count}) {
   


    
return(
    <>
    <div>
        <div className='Counter'>
           learnedWords {count}

        </div>
        <div className="cardWrapper">
            <button onClick={showPreviousCard}>Previous</button>
            {children} 
            <button onClick={showNextCard}>Next</button>
        </div>
        
        <div className="quantityWords">
        {position + 1}/{wordsData.length}
        </div>
    </div>
    </>
)
}
export default CardWrapper;