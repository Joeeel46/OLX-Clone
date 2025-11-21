import CounterContext from "./CouterContext";
import { useState } from "react";

export default function CounterProvider({children}){
    const [count, setCount] = useState(0)

    const increment = () => setCount(c => c + 1)
    const decrement = () => setCount(c => c - 1)
    const reset = () => setCount(c => c + 1)

    return(
        <CounterContext.Provider value={{count,increment,decrement,reset}}>
            {children}
        </CounterContext.Provider>
    )
}