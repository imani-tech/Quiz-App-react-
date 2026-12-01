import  './WelcomePage.css'
export default function StartPage({onUpdate}){
    return (
    <section>
<div className="welcome-card">
    <hr /> 
  <h3>Welcome to the</h3>
  <h1>Global General Knowledge Challenge</h1>
  
  <p>
    Put your awareness of the world to the test. <br /> This comprehensive 8-question 
    assessment is designed to evaluate your foundational knowledge across core 
    disciplines, including world geography, historical milestones, and scientific principles.
  </p>

  <div className="quiz-details">
    <h4>What to Expect:</h4>
    <ul>
      <li><strong>Format:</strong> 8 multiple-choice questions</li>
      <li><strong>Topics Covered:</strong> Geography, World History, and General Science</li>
      <li><strong>Scoring:</strong> Instant results and performance breakdown upon completion</li>
    </ul>
  </div>

  <div className="integrity-rules">
    <h4>Participant Guidelines & Honor Code:</h4>
    <p>
      To maintain the fairness and accuracy of your final score, please complete 
      this challenge independently. <br />Consulting external resources—including search 
      engines, books, notes, or AI assistants—is strictly prohibited.
    </p>
  </div>

  <p><em>Ready to see where you stand? Click below to begin.</em></p>
  <button onClick={onUpdate}>Start Quiz</button>
</div>

        
    </section>
)

}