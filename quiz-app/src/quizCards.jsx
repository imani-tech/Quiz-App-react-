function QuizCard({ quizArry, onUpdate, quizIndex, quizTitle }){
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
                    {currentQuestion.options.map((choice)=>{
                        return (
                             <>
                             <button>{choice}</button>                        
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