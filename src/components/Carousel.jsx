import { useState } from "react";
import CardWrapper from "../features/card/CardWrapper";
import Card from "../features/card/Card";

const Carousel = ({ wordsData }) => {
    const [position, setPosition] = useState(0);
    const [count, setCount] = useState(0);
    const [isClicked, setIsClicked] = useState(false);

    function handleClick() {
        setIsClicked(prev => !prev);
        setCount(prev => prev + 1);
    }

    function showNextCard() {
        setPosition(prev =>
            prev === wordsData.length - 1 ? 0 : prev + 1
        );
        setIsClicked(false);
    }

    function showPreviousCard() {
        setPosition(prev =>
            prev === 0 ? wordsData.length - 1 : prev - 1
        );
        setIsClicked(false);
    }

    return (
        <div>
            {wordsData?.length > 0 && (
                <CardWrapper
                    showNextCard={showNextCard}
                    showPreviousCard={showPreviousCard}
                    position={position}
                    wordsData={wordsData}
                    count={count}
                >
                    <Card
                        word={wordsData[position]}
                        handleClick={handleClick}
                        clicked={isClicked}
                    />
                </CardWrapper>
            )}
        </div>
    );
};

export default Carousel;