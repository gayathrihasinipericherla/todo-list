import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className = 'main-body d-flex justify-content-center align-items-center'>
      <div className='todo-list-mainDiv'>
        <h3>My To do List</h3>

      <div>
      <div className='todo-task-input-div'>
      <div className="form-floating mb-3">
        <input type="text" classNmae="form-control" id="floatingInput" placeholder="todo task"/>
        <label htmlFor="floatingInput">todo task</label>
      </div>
      <button className = 'btn btn-danger btn-sm'>+</button>
      </div>
      <ul>
        <li>writing notes</li>
        <li>reading book</li>
        <li>work</li>
      </ul>
    </div>
  </div>
</div>
  )
}

export default App
