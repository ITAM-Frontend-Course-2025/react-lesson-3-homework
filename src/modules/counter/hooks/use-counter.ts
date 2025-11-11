import { useState } from "react"

export const useCounter = (initialValue: number = 0) =>{
    const[count, setCount] = useState(initialValue)
    const increment = () => setCount((prevCount : number) => prevCount + 1)
    const decrement = () => setCount((prevCount : number) => prevCount - 1)
    const reset = () => setCount(initialValue)
    return{
        count,
        increment, 
        decrement,
        reset
    }
}