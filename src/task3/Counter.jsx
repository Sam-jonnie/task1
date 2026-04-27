import React, {useState} from 'react'

export default function Counter() {
    const [counter, setCounter] = useState(0);      

    const onClickIncreement = () => {
        setCounter(counter+1)
    }

    const onClickDecreement = () => {
        if (counter>0){
            setCounter(counter-1)
        }
    }

    const onClickReset = () => {
        setCounter(0)
    }

    const buttonStyle = {
        padding: '10px 20px',
        fontSize: '17px',
        cursor: 'pointer',
        borderRadius: '22px',
        border: 'none',
        color: '#ffffff'
    };

    const containerStyle = {
        listStyleType: 'none',
        paddingLeft: '0px',
        display: 'flex',
        width: '400px',
        justifyContent: 'space-between'
    };

    const incre = {
        backgroundColor: 'green'
    };

    const decre = {
        backgroundColor: '#9B870C'
    };

    const reset = {
        backgroundColor: 'red'
    };

  return (
    <div style={{backgroundColor: "lightgrey", padding: "40px", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
      <h1>Counter: <span style={{color: 'purple', fontSize: "65px", fontWeight: 'bold'}}>{counter}</span></h1>
      <ul style = {containerStyle}>
        <li><button style={{...buttonStyle, ...incre}} type='button' onClick={onClickIncreement}>Increement</button></li>
        <li><button style={{...buttonStyle, ...decre}} type='button' onClick={onClickDecreement}>Decreement</button></li>
        <li><button style={{...buttonStyle, ...reset}} type='button' onClick={onClickReset}>Reset</button></li>
      </ul>
    </div>
  )
}
