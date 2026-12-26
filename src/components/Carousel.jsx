import { useState } from "react";
import CardWrapper from "../features/card/CardWrapper";
import Card from "../features/card/Card";






const Carousel = ({wordsData})=>{
    const [position, setPosition] = useState(0);
    const [count, setCount] = useState(0);
    const [isClicked,setIsClicked]=useState(false)



    function handleClick(){
        setIsClicked(!isClicked)
        setCount(count+1)
    }


    function showNextCard(){
        if (position=== wordsData.length-1){
            setPosition(0)
            setIsClicked(false)
        } else {
            setPosition(position+1)
            setIsClicked(false)
        }
    }

    function showPreviousCard(){
        if(position===0){
            setPosition(wordsData.length-1)
            setIsClicked(false)
        } else {
            setPosition(position-1)
            setIsClicked(false)
    }
}


return(
   <div>
     {wordsData?.length > 0 &&
     <CardWrapper showNextCard= {showNextCard}
     showPreviousCard={showPreviousCard}
     position={position}
     wordsData={wordsData}
     count={count}>

        <Card word={wordsData[position]} handleClick={handleClick} clicked={isClicked}/>
    </CardWrapper>}
   </div>
)
}
export default Carousel;
