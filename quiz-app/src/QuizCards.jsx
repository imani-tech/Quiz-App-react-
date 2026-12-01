import { useState } from "react"
function QuizCard({ quizArry, onUpdate, quizIndex, quizTitle }){
    const [userAnswer, setUserAnswer] = useState(null)   
    const currentQuestion = quizArry[quizIndex]
   function resetState(){
    setUserAnswer(null)
   }
    return (
        <div>
        <h1>{quizTitle}</h1>
        <section className="main">
            <div className="card">
                <h3 className="question">{currentQuestion.question}</h3>
                <div className="options" key={currentQuestion.id}>
                    {currentQuestion.options.map((choice, index)=>{
                        
                        return (
                             <>
                             <button key={index} onClick={()=>{
                                setUserAnswer(index)                                                          
                             }} disabled={userAnswer !== null ? true : false} 
                             style={ userAnswer !== null ? {backgroundColor: index === currentQuestion.answerIndex ? 'green': index === userAnswer ? "red" : {}}: {}}>{choice}</button>                        
                             </>)
                    })}                   
                </div>
              {userAnswer !== null && <p>{currentQuestion.why}</p>}             
                <button className="nextButton" onClick={()=>{onUpdate(); resetState()}}>Next</button> 
             
            </div>
        </section>
        </div>
    )
}
export default QuizCard