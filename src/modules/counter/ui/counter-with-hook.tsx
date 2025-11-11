import {useCounter} from '../hooks/use-counter'
import styles from './counter.module.css'

export const CounterWithHook = () =>{
    const{count, increment, decrement, reset} = useCounter(0) 
    return (
        <div className = {styles.counter}>
            <div className = {styles.value}>{count}</div>
            <div className = {styles.buttons}>
                <button className = {styles.button} onClick={decrement}>💔</button>
                <button className = {styles.button} onClick={reset}>Reset</button>
                <button className = {styles.button} onClick={increment}>💗</button>
            </div>
        </div>
    ) 
}