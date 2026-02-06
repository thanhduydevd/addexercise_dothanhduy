import React, { useEffect } from 'react'
import { useState, useReducer, useRef, useMemo, useCallback, memo} from 'react'

const Child = memo(() => {
    console.log("Child render");
    return <div>Child</div>;
});

function Exercise1(props) {
    const [count, setCount] = useState(0);
    const [time, setTime] = useState(0);
    const initialState = { count: 0 };
    const renderCount = useRef(0);
    const [click, setClick] = useState(0);
    const [countCallback, setCountCallback] = useState(0);

    function reducer(state, action) {
        switch (action.type) {
            case 'INC':
                return { count: state.count + 1 };
            case 'DEC':
                return { count: state.count - 1 };
            case 'RESET':
                return initialState;
            default:
                return state;
        }
    }
    const [state, dispatch] = useReducer(reducer, initialState);
    useEffect(() => {
        setTimeout(() => {
            setTime(time + 1);
        }, 1000);
    });

    useEffect(() => {
        renderCount.current++;
    });

    const total = useMemo(() => {
        console.log("Đang tính...");
        return 1 + 2 + 3;
    }, []);

    const fn = useCallback(() => {
        console.log("hello");
    }, []);
    return (

        <>
            <div style={{ marginLeft: 10 }}>
                {props.ex === 'useState' ? <>
                    <p>Số: {count}</p>
                    <button onClick={() => setCount(count + 1)}>Đếm</button>
                </> : ''}

                {props.ex === 'useEffect' ? <>
                    <p><b>Thời gian đã trôi qua:</b> {time} giây</p>
                </> : ''}

                {props.ex === 'useReducer' ? <>
                    <p>Số: {state.count}</p>
                    <button onClick={() => dispatch({ type: "INC" })}>+</button>
                    <button onClick={() => dispatch({ type: "DEC" })}>-</button>
                    <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
                </> : ''}

                {props.ex === 'useRef' ? <>
                    <p>Số lần render: {renderCount.current}</p>
                </> : ''}

                {props.ex === 'useMemo' ? <>
                    <p>Tổng: {total}</p>
                    <button onClick={() => setClick(click + 1)}>
                        Click {click}
                    </button>
                </> : ''}

                {props.ex === 'useCallback' ? <>
                    <button onClick={() => setCountCallback(countCallback + 1)}>
                        Parent {countCallback}
                    </button>
                    <Child fn={fn} />
                </> : ''}
            </div>
        </>
    )
}

export default Exercise1
