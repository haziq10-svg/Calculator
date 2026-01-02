import './calculator.css'
import { useState } from 'react'

export function Calculator(){
    let [initial , update] = useState('')
    function clickOne(){
        update(initial + '1')
    }
    function clickTwo(){
        update(initial + '2')
    }
    function clickThree(){
        update(initial + '3')
    }
    function clickFour(){
        update(initial + '4')
    }
    function plus(){
        update(initial + '+')
    }
    function clickFive(){
        update(initial + '5')
    }
    function clickSix(){
        update(initial + '6')
    }
    function clickSeven(){
        update(initial + '7')
    }
    function minus(){
        update(initial + '-')
    }
    function clickEight(){
        update(initial + '8')
    }
    function clickNine(){
        update(initial + '9')
    }
    function clickTen(){
        update(initial + '10')
    }

    function multi(){
        update(
            initial + '*'
        )
    }

    function deletes(){
        update(
            initial.slice(0 ,-1)
        )
    }

    function divide(){
        update(initial + '/')
    }

    function sum(){
        update(eval(initial))
    }

    function reset(){
        update('')
    }
    return(
        <div className ="container">
            <div className ="showCal">
                <p>{initial}</p>
            </div>
            <div className = "forBut">
                <button onClick = {clickOne}>1</button>
                <button onClick = {clickTwo}>2</button>
                <button onClick = {clickThree}>3</button>
                <button onClick = {plus}>+</button>
                <button onClick = {clickFour}>4</button>
                <button onClick = {clickFive}>5</button>
                <button onClick = {clickSix}>6</button>
                <button onClick = {minus}>-</button>
                <button onClick={clickSeven}>7</button>
                <button onClick = {clickEight}>8</button>
                <button onClick = {clickNine}>9</button>
                <button onClick={multi}>*</button>
                <button onClick = {clickTen}>10</button>
                <button onClick={divide}>/</button>
                <button onClick={sum}>=</button>
                <button onClick={reset}>Clear</button>
                <button onClick={deletes}>Del</button>
            </div>
        </div>
    )
}