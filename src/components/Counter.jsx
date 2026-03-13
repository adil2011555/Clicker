import React, { useState } from 'react'
import style from "../styles/Counter.module.css"

const Counter = () => {

const [count, setCount] = useState(0)

const Increase = () => {
    setCount(count + 1)
}

const Decrease = () => {
    setCount(count - 1)
}

const Reset = () => {
    setCount(0)
}


  return (
    <div className={style.div}>
      {count < 0 ? <h1>0</h1> : <h1>{count}</h1>}
      <div className={style.box}>
        <button onClick={Increase}>Increase</button>
        <button onClick={Decrease}>Decrease</button>
        <button onClick={Reset}>Reset</button>
      </div>
    </div>
  )
}

export default Counter
