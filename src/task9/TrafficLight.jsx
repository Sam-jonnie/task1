import React, { useReducer } from 'react';
import './index.css';

export default function TrafficLight() {
  function lightReducer(state, action) {
    switch (action.type) {
      case 'NEXT': {
        const sequence = {
          red: 'green',
          green: 'yellow',
          yellow: 'red',
        };
        return { currentLight: sequence[state.currentLight] };
      }
      case 'RESET':
        return { currentLight: 'red' };
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(lightReducer, { currentLight: 'red' });

    return (
    <>
    <div className='traffic-light'>
    <div className={`container red ${state.currentLight === 'red' ? 'active' : ''}`}></div>
    <div className={`container yellow ${state.currentLight === 'yellow' ? 'active' : ''}`}></div>
    <div className={`container green ${state.currentLight === 'green' ? 'active' : ''}`}></div>

    </div>
    <div className="controls">
        <button className="button button-next" onClick={() => dispatch({ type: 'NEXT' })}>Next</button>
        <button className="button button-reset" onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
    </>
  );
}
