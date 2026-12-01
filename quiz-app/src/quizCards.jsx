function QuizCard({quizArry}){
    console.log(quizArry)
    console.log(quizArry[0])
    console.log(quizArry[0].question)
    return (
        <>
        <h1>{quizArry[0].question}</h1>
        </>
    )
}
export default QuizCard