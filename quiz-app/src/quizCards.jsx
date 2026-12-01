import { useState } from "react"
function QuizCard({ quizArry, onUpdate, quizIndex, quizTitle }){
    const [userAnswer, setUserAnswer] = useState(null)
    console.log(quizArry)
    console.log(quizArry[0])
    console.log(quizArry[0].question)
    const currentQuestion = quizArry[quizIndex]
    return (
        <>
        <h1>{quizTitle}</h1>
        <section className="main">
            <div className="card">
                <h3 className="question">{currentQuestion.question}</h3>
                <div className="options" key={currentQuestion.id}>
                    {currentQuestion.options.map((choice, index)=>{
                        return (
                             <>
                             <button key={index} onClick={()=>setUserAnswer(index)}>{choice}</button>                        
                             </>)
                    })}                   
                </div>
                <p className="why"></p>
                <button className="nextButton" onClick={onUpdate}>Next</button>
             
            </div>
        </section>
        </>
    )
}
export default QuizCard