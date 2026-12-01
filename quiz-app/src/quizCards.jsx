function QuizCard({ quizArry, onUpdate, quizIndex, quizTitle }){
    console.log(quizArry)
    console.log(quizArry[0])
    console.log(quizArry[0].question)
    return (
        <>
        <h1>{quizTitle}</h1>
        <section className="main">
            <div className="card">
                <h3 className="question"></h3>
                <div className="options">
                    <p></p>
                    <p></p>
                    <p></p>
                    <p></p>
                </div>
                <p className="why"></p>
                <button className="nextButton">Next</button>                
            </div>
        </section>
        </>
    )
}
export default QuizCard