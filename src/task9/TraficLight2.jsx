import React, { useReducer, useEffect } from 'react';
import './index2.css';

export default function TrafficLight() {
  function lightReducer(state, action) {
    switch (action.type) {
        case 'NEXT': {
            const sequence = {
                red: 'green',
                green: 'yellow',
                yellow: 'red',
            };
            return { ...state, currentLight: sequence[state.currentLight] };
        }
      case 'RESET':
        return { currentLight: 'red', isRunning: false };
      case 'TOGGLE_AUTO':
        return { ...state, isRunning: !state.isRunning };
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(lightReducer, { 
    currentLight: 'red', 
    isRunning: false 
  });

  useEffect(() => {
    let timer;
    if (state.isRunning) {
      timer = setInterval(() => {
        dispatch({ type: 'NEXT' });
      }, 2000); 
    }
    return () => clearInterval(timer); 
  }, [state.isRunning]);

  return (
    <div className='traffic-light-wrapper'>
      <div className='traffic-light'>
        <div className={`container red ${state.currentLight === 'red' ? 'active' : ''}`}></div>
        <div className={`container yellow ${state.currentLight === 'yellow' ? 'active' : ''}`}></div>
        <div className={`container green ${state.currentLight === 'green' ? 'active' : ''}`}></div>
      </div>

      <div className="controls">
        <button className="button button-next" onClick={() => dispatch({ type: 'NEXT' })}>Next</button>
        <button className="button button-reset" onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
        <button 
          className={state.isRunning ? 'button button-stop' : 'button button-start'} 
          onClick={() => dispatch({ type: 'TOGGLE_AUTO' })}
        >
          {state.isRunning ? 'Stop' : 'Start Auto'}
        </button>
      </div>
    </div>
  );
}
