import { useState } from "react";

export default function Main({ context }: { context: string }) {

    // let count = 1;


    const increment = () =>{
  // your code here...
    }
    const decrement = () =>{
  // your code here...
       
    }

    // console.log(count);


    return (
        <div>
            <h1>{context}</h1>
            <button onClick={increment}>+</button>
            {/* 0, 1, 2, 3, 4, 5 */}
            {count} 
            <button onClick={decrement}>-</button>


        </div>
    )
}