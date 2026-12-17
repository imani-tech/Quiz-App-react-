import { useState } from "react";
import style from "./QuizCard.module.css";
function QuizCard({
  quizArry,
  onUpdate,
  quizIndex,
  quizTitle,
  wrong,
  correct,
  onAnswer,
}) {
  const [userAnswer, setUserAnswer] = useState(null);
  const currentQuestion = quizArry[quizIndex];

  function resetState() {
    setUserAnswer(null);
  }
  return (
    <div className={style.wrapper}>
      <h1 className={style.quizTitle}>{quizTitle}</h1>
      <section className={style.main}>
        <div className={style.card}>
          <h3 className={style.question}>{currentQuestion.question}</h3>
          <div className={style.options} key={currentQuestion.id}>
            {currentQuestion.options.map((choice, index) => {
              return (
                <button
                  className={style.optionBtn}
                  key={index}
                  onClick={() => {
                    setUserAnswer(index);
                    onAnswer(currentQuestion.id, index);
                    if (index === currentQuestion.answerIndex) {
                      correct();
                    } else {
                      wrong();
                    }
                  }}
                  disabled={userAnswer !== null ? true : false}
                  style={
                    userAnswer !== null
                      ? {
                          backgroundColor:
                            index === currentQuestion.answerIndex
                              ? "green"
                              : index === userAnswer
                                ? "red"
                                : "",
                        }
                      : {}
                  }
                >
                  {choice}
                </button>
              );
            })}
          </div>
          {userAnswer !== null && (
            <div className={style["why-wrapper"]}>
              <div className={style["info-icon"]}>
                <i className="fa-solid fa-circle-info"></i>
              </div>
              <div className="text-why-wrapper">
                <p className={style.cor}>Correct!</p>
                <p className={style.why}>{currentQuestion.why}</p>
              </div>
            </div>
          )}

          <button
            className={style.nextBtn}
            onClick={() => {
              onUpdate();
              resetState();
            }}
          >
            Next
            <span>
              <i
                className="fa-solid fa-arrow-right"
                style={{ marginLeft: 10 }}
              ></i>
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
export default QuizCard;
