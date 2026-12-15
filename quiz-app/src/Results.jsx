import styles from './Resultspage.module.css'
import trophy from './assets/trophy.png'
export default function Results({correctScore, wrongScore}){
    return(
    <section className={styles.main} >       
        <div className={styles["main-wrapper"]}>
             <h1 className={styles.heading}>Quiz Results</h1>
            <div className={styles["finish-message"]}>
                <hr />
                <img src={trophy} width={190}/> 
                <h2>Great Job!</h2>  
                <p>You've completed the quiz.</p>             
            </div>
        
        <div className={styles["info-cards"]}>
            <div className={styles["card"]}>
                <div className={styles.top}>   
                    <i className="fa-regular fa-circle-check" style={{color: '#36b67f'}}></i>
                    <h3 className={styles.score} >6/8</h3>
                </div>
                <div className={styles.bottom}>
                    <p>Correct Answers</p>
                 </div>   
            </div>
            <div className={styles["card"]}>
                <div className={styles.top}>
                    <i className="fa-solid fa-circle-xmark" style={{color: '#be3f44'}}></i>
                    <span>

                    </span>
                    <h3 className={styles.score}>2</h3>
                </div>
                <div className={styles.bottom}>
                    <p>Incorrect Answers</p>
                 </div>   
            </div>
            <div className={styles["card"]}>
                <div className={styles.top}>
                    <i className="fa-solid fa-chart-pie" style={{color: '#5c40c7'}}></i>
                    <h3>75%</h3>
                </div>
                <div className={styles.bottom}>
                    <p>Your Score</p>
                 </div>   
            </div>
        </div>
        <div className={styles.messages}>
            <div className={styles.i}>
                <i className="fa-regular fa-lightbulb"></i>
            </div>
            <div className={styles.ver}></div>
            <div className={styles["done-message"]}>
                <p className={styles.message}>Good Effort!</p>
                <p className={styles.moti}>Keep going and aim for even higher score!</p>
            </div>
        </div>
        <button className={styles.retake}>
            <span style={{marginRight: '10px'}}><i class="fa-solid fa-rotate" style={{fontSize: '20px'}}></i></span>
            Retake Quiz
        </button>
</div>
    </section>)

}