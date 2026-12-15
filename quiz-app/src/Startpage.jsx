import styles from './WelcomePage.module.css'
import sound from './assets/start-computer.mp3'
export default function StartPage({onUpdate}){
function play(){
 new Audio(sound).play()
}

    return (
    <section className={styles.start}>
<div className={styles.welcomeCard}>

    <div className={styles["hr-svg"]}>
    <hr /> 
 <svg
      width={150}
      height={150}
      viewBox="0 0 200 200"
      xmlns="http://w3.org"
    >
      <defs>
        {/* Clips the shapes into a circular globe */}
        <clipPath id="globe-clip">
          <circle cx="100" cy="100" r="85" />
        </clipPath>

        {/* Gradient for vibrant ocean depth */}
        <linearGradient id="ocean-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      {/* Main Ocean Base */}
      <circle cx="100" cy="100" r="85" fill="url(#ocean-grad)" />

      {/* Clipped Landmasses & Atmosphere */}
      <g clipPath="url(#globe-clip)">
        {/* North/Central America-inspired landmass */}
        <path
          d="M 10,30 Q 55,20 75,55 T 65,105 Q 85,120 75,145 L 40,185 L 5,185 Z"
          fill="#4ade80"
           />

        {/* Europe/Africa-inspired landmass */}
        <path
          d="M 125,25 Q 160,15 190,45 L 195,125 Q 165,155 145,130 T 130,85 Q 115,55 125,25 Z"
          fill="#facc15"
        />

        {/* Small Coral Island */}
        <circle cx="115" cy="150" r="10" fill="#fb7185" />

        {/* Stylized Floating Clouds */}
        <rect x="65" y="55" width="48" height="14" rx="7" fill="#ffffff" opacity="0.85" />
        <rect x="85" y="110" width="38" height="12" rx="6" fill="#ffffff" opacity="0.7" />

        {/* Subtle Globe Shadow for 3D effect */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="#0369a1"
          strokeWidth="12"
          opacity="0.25"
        />
      </g>
    </svg>
<hr />
</div>

  <h3 className={styles.wel}>Welcome to the</h3>
  <h1 className={styles.welText}>Global General Knowledge Challenge</h1>
  
  <p className={styles.info}>
    Put your awareness of the world to the test. This comprehensive 8-question 
    assessment is designed to evaluate your foundational knowledge across core 
    disciplines, including world geography, historical milestones, and scientific principles.
  </p>

  <div className={styles["quiz-details"]} style={{marginBottom: 10}}>
    <div className={styles.icon}>
      <i className="fa-solid fa-book-open" style={{color: "#8ec1fc"}}></i>
    </div>
      <div className={styles.vr}></div>
    <div className={styles.details}>
    <h4>What to Expect:</h4>
    <ul>
      <li><strong>Format:</strong> 8 multiple-choice questions</li>
      <li><strong>Topics Covered:</strong> Geography, World History, and General Science</li>
      <li><strong>Scoring:</strong> Instant results and performance breakdown upon completion</li>
    </ul>
  </div>
</div>
  <div className={styles["quiz-details"]}>
    <div className={styles.icon}>
      <i className="fa-solid fa-shield" style={{color: '#e6ecf8'}}></i>
    </div>
     <div className={styles.vr}></div>
    <div className={styles["integrity-details"]}>
    <h4>Participant Guidelines & Honor Code:</h4>
    <p>
      To maintain the fairness and accuracy of your final score, please complete 
      this challenge independently. <br />Consulting external resources—including search 
      engines, books, notes, or AI assistants—is strictly prohibited.
    </p>
  </div>
</div>
  <p className={styles['start-text']}><em>Ready to see where you stand? Click below to begin.</em></p>
  <button onClick={() => {onUpdate(); play()}} className={styles.btn}>Start Quiz
     <span><i className="fa-solid fa-arrow-right" style={{marginLeft: 10}}></i></span>
     </button>
</div>

        
    </section>
)

}