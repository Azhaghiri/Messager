import React from 'react'
import Forms from './Components/Forms'
// import MessageList from './Components/MessageList1'
import MessageList from './Components/MessageList'

const App = () => {
  return (
    <div className='app'>
      <div className="container">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
        <Forms/>
      </div>
      <MessageList/>
    </div>
  )
}

export default App
