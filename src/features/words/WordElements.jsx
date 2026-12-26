
import "./../../components/style/WordElements.css"
import Card from "../card/Card";

    function WordElements({words}) {
      return (
        <div className="cardsArray" >
        {
            words.map((word)=> {
                return(
                    <Card word={word}/>
                )
            })
        }
        </div>
      )
    }
    export default WordElements;