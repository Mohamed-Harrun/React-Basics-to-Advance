// import React, { useReducer } from 'react';

// function UseReducer() {
//     const initialState = { count: 0 };

//     function reducer(state, action) {
//         switch (action.type) {
//             case 'increment':
//                 return { count: state.count + 1 };
//             case 'decrement':
//                 return { count: state.count - 1 };
//             default:
//                 throw new Error('Unknown action type');
//         }
//     }

import React, { useReducer } from 'react'

const UseReducer = () => {
    const initialState = {count:0}
    
    const  reducerFunction =   (state, action)=> {
        switch (action.type) {
            case 'increment':
                return {count : state.count+1 }
            case 'decrement':
                return {count : state.count-1 }
            
        }
    }
    
    
//     const [state, dispatch] = useReducer(reducer, initialState);

//      return (
//         <div>
//             <p>Count: {state.count}</p>
//             <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
//             <button onClick={() => dispatch({ type: 'decrement' })}>Decrement</button>
//         </div>
//     );
// }

// export default UseReducer;

    
    const [state, dispatch] = useReducer(reducerFunction, initialState)    

  return (
    <div>
        <p>Count: {state.count}</p>
        <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
        <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>
    </div>
  )
}

export default UseReducer





