import { useState } from 'react'
import questions from './questions.json'
import QuizCard from './quizCards'

function App() {
  const [currentQuiz, setCurrentQuiz] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [quizCompleted, setquizCompleted] = useState(false)
  console.log(questions.questions)
  function handleCurrentQuiz(){   
    setCurrentQuiz((prev) => {
      if(prev === 7){
        setquizCompleted(true)
      } else{
       return prev + 1
      }
    })
  }  
  return (
   <>
   
   <QuizCard quizArry={questions.questions} onUpdate={handleCurrentQuiz} quizIndex={currentQuiz} quizTitle={questions.quizTitle}/>
   </>
   
  )
}

export default App
