import { useState } from 'react'
import './App.css'
import Ex1 from './components/Exercise1'
import UserFetch from './components/UserFetch.jsx'
import UserAxios from './components/UserAxios.jsx'
import UserFetchAsync from './components/UserFetchAsync.jsx'
function App() {
  const [part, setPart] = useState(0);
  return (
    <>
      <div style={{background:'blue', color:'white', padding:5}}>
         <h4>Họ tên: Đỗ Thành Duy</h4>
         <h5>MSSV: 23673181</h5>
      </div>
      <br />
      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ width: 300 }}>
          <div style={{ background: "blue", color: "white", padding: 5 }}>Bài tập React Js</div>
          <ul>
            <li onClick={() => setPart(0)}><b>Phần 1: Hooks</b> <i>{part === 0 ? 'Đang chọn' : ''}</i></li>
            <li onClick={() => setPart(1)}><b>Phần 2: API</b> <i>{part === 1 ? 'Đang chọn' : ''}</i></li>
          </ul>
        </div>
        {part === 0 ? <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
            <div style={{ fontWeight: 'bold', fontSize: 20 }}>Phần 1: Hooks</div>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 1: useState</div>
              <Ex1 ex={'useState'} />
              <div style={{ fontStyle: 'italic' }}>
                <b>Giải thích:</b> Khi bấm nút "Đếm" số sẽ tăng lên 1 đơn vị mỗi lần bấm nhờ sử dụng Hook useState để quản lý trạng thái của biến count.
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 2: useEffect</div>
              <Ex1 ex={'useEffect'} />
              <div style={{ fontStyle: 'italic' }}>
                <b>Giải thích:</b> Sử dụng Hook useEffect để thiết lập một bộ đếm thời gian, mỗi giây biến time sẽ tăng lên 1 đơn vị và hiển thị thời gian đã trôi qua.
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 3: useReducer</div>
              <Ex1 ex={'useReducer'} />
              <div style={{ fontStyle: 'italic' }}>
                <b>Giải thích:</b> Sử dụng Hook useReducer để quản lý trạng thái của biến count với các hành động tăng, giảm và đặt lại giá trị.
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 4: useRef</div>
              <Ex1 ex={'useRef'} />
              <div style={{ fontStyle: 'italic' }}>
                <b>Giải thích:</b> Sử dụng Hook useRef để đếm số lần render của component mà không gây ra render lại khi giá trị thay đổi.
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 5: useMemo</div>
              <Ex1 ex={'useMemo'} />
              <div style={{ fontStyle: 'italic' }}>
                <b>Giải thích:</b> Sử dụng Hook useMemo để ghi nhớ kết quả của phép tính tổng 1 + 2 + 3, tránh việc tính toán lại không cần thiết khi component re-render do thay đổi trạng thái khác.
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 6: useCallback</div>
              <Ex1 ex={'useCallback'} />
              <div style={{ fontStyle: 'italic' }}>
                <b>Giải thích:</b> Sử dụng Hook useCallback để ghi nhớ hàm fn, tránh việc tạo lại hàm này khi component cha re-render, giúp tối ưu hiệu suất khi truyền hàm này xuống component con.
              </div>
            </div>
          </div>
        </> : ''}
        {part === 1 ? <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
            <div style={{ fontWeight: 'bold', fontSize: 20 }}>Phần 2: API</div>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 1: useEffect Fetch Users</div>
              <UserFetch />
            </div>

            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 2: Axios Fetch Users</div>
              <UserAxios />
            </div>

            <div>
              <div style={{ fontWeight: 'bold', fontSize: 15, color: 'gray' }}>Bài 3: Async/Await Fetch Users</div>
              <UserFetchAsync/>
            </div>
          </div>
        </> : ''}
      </div >
    </>
  )
}

export default App
