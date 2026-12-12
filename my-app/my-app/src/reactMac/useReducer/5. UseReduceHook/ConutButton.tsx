import {useState} from 'react'

// export default function ConutButton({incerement, decrement, reset} : {incerement : () => void, decrement : () => void, reset : () => void}) {
//   return (
//     <div>
//         <button onClick={incerement}>Increment</button>
//         <button onClick={decrement}>Decrement</button>
//         <button onClick={reset}>Reset</button>
//     </div> 
//   )
// }

type CountButtonType = {
  incerment : () => void,
  decrement : () => void,
  reset : () => void,
}
export default function ConutButton({incerment, decrement, reset} : CountButtonType) {
  return (
    <div>
      <button onClick={incerment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
