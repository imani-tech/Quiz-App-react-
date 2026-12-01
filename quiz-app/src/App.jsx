import { useState } from 'react'
import questions from './questions.json'
import QuizCard from './QuizCards'
import StartPage  from './Startpage'


function App() {
  const [currentQuiz, setCurrentQuiz] = useState(0)  
  const [quizCompleted, setquizCompleted] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
  function handleCurrentQuiz(){   
    setCurrentQuiz((prev) => {
      if(prev === 7){
        setquizCompleted(true)
      } else{
       return prev + 1
      }
    })
  }  
 function handleShowQuiz(){
  setShowQuiz(true)
 }
  return (
   <>
   {!showQuiz && 
   <StartPage onUpdate={handleShowQuiz}/>
   }
   {showQuiz && 
   <QuizCard quizArry={questions.questions} onUpdate={handleCurrentQuiz} quizIndex={currentQuiz} quizTitle={questions.quizTitle} />
   }
   </>
   
  )
}

export default App
