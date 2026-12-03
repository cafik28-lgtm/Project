import { useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import tests from '../data/tests.js';

import '../styles/QuizeCard.css';

export default function QuizCard() {
    const { testId } = useParams();
    const data = tests[testId];
    
    const [current, setCurrent] = useState(0);
    const [scores, setScores] = useState(data?.type === "personality" ? {} : 0);
    const [finished, setFinished] = useState(false);

    if (!data) {
        return <h1>Test not found</h1>;
    }

    function handlePersonalityAnswer(character){
        setScores({...scores, [character]: (scores[character] || 0) + 1});

        if(current + 1 < data.questions.length){
            setCurrent(current + 1);
        }
        else{
            setFinished(true);
        }
    } 

    function handleAnswer(option){
        const correct = data.questions[current].correct;

        if(option === data.questions[current].options[correct]){
            setScores(scores + 1);
        }

        if(current + 1 < data.questions.length){
            
            setCurrent(prev => prev + 1);
        }

        else{
            setFinished(true);
        }
        
    }

    function restart(){
        setCurrent(0);
        setScores(data.type === "personality" ? {} : 0);
        setFinished(false);
    }

    const question = data.questions[current];

    let result;
    let view;

    if(finished){
        if(data.type === "personality"){
            let winner = null;
            for(const name in scores){
                if(winner === null || scores[name] > scores[winner]){
                    winner = name;
                }
            }

            result = data.results[winner];
        }
        else{
            result = data.results[0];
            for(let i = 0; i < data.results.length; i++){
                if(scores >= data.results[i].min){
                    result = data.results[i];
                }
            }

        }

        view = (
            <div className="quiz-card quiz-result">
                <p className="quiz-progress">
                    {data.type === "personality"
                        ? "You are..."
                        : `Your result... ${scores}/${data.questions.length}`}
                </p>
                <h2 className="quiz-result-name"> 
                    {data.type === "personality" 
                        ? result.name 
                        : result.title} </h2>
                <p className="quiz-result-text"> {result.description} </p>
                <button className="quiz-btn quiz-btn-restart" onClick={restart}>
                    Try again
                </button>
            </div>
        );
    }
    else{
        const btns = [];

        for(let i = 0; i < question.options.length; i++){
            const option = question.options[i];

            btns.push(
                <button
                    key={i}
                    className="quiz-btn"
                    onClick={() => data.type === "personality"
                        ? handlePersonalityAnswer(option.character)
                        : handleAnswer(option)}
                >
                    {data.type === "personality" ? option.text : option}
                </button>
            );
        }

        view = (
            <div className="quiz-card">
                <p className="quiz-progress">
                    Question {current + 1} of {data.questions.length}
                </p>
                <h2 className="quiz-question">{question.question}</h2>
                <div className="quiz-options">{btns}</div>
            </div>
        );
    }

    return (
        <div className="quiz">
            <h1>{data.title}</h1>
            {view}
            <NavLink to="/tests" end className="quiz-back"> Back to tests </NavLink>
        </div>
    );
}