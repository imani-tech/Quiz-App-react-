import { useState } from 'react'
import questions from './questions.json'
import QuizCard from './QuizCards'
import StartPage  from './Startpage'
import Results from './Results'

function App() {
  const [currentQuiz, setCurrentQuiz] = useState(0)  
  const [quizCompleted, setquizCompleted] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
   const [corrScore, setCorrScore] = useState(0)  
    const [wrongScore, setWrongScore] = useState(0)  
  function handleCurrentQuiz(){   
    setCurrentQuiz((prev) => {
      if(prev === 7){
        setquizCompleted(true)
        return
      } else{
       return prev + 1
      }
    })
  } 
  console.log(wrongScore) 
  console.log(corrScore) 

 function handleShowQuiz(){
  setShowQuiz(true)
 }
 function handleCorrectScore(){
  setCorrScore((prev) => prev + 1)
 }
 function handleWrongScore(){
  setWrongScore((prev) => prev + 1)
 }
  return (
   <>
   {!showQuiz && 
   <StartPage onUpdate={handleShowQuiz}/>
   }  
  
  {showQuiz && !quizCompleted && (<QuizCard quizArry={questions.questions} onUpdate={handleCurrentQuiz} quizIndex={currentQuiz} quizTitle={questions.quizTitle} wrong={handleWrongScore} correct={handleCorrectScore}/>)}
  {showQuiz && quizCompleted && (<Results correctScore={corrScore} wrongScore={wrongScore}/>)}
   </>
   
  )
}

export default App
