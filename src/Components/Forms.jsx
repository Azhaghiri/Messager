import React, { useState } from 'react'
import axios from 'axios';

const Forms = () => {

    const [name,setName] = useState('');
    const [message,setMessage] = useState('');

    const handleNameChange = (e) => setName(e.target.value)
    const handleMessageChange = (e) => setMessage(e.target.value)


    const handleSubmit =async (e)=> {
        e.preventDefault()

        const formName = name;
        const formMessage = message;

        if(formName === '' || formMessage === ''){
            alert ("Fill all the input");
            return;
        }

        if(formName.length < 3){
            alert("Name must be atlest 3 Characters long");
        }

        if(formMessage.length < 10){
            
            alert ("message must be atlest 10 characters long");
        }

       const response = axios.post('https://athi-pager-default-rtdb.asia-southeast1.firebasedatabase.app/message.json',
        {
            name: name,
            message: message
        }
       )
      setName('');
      setMessage('');
    }

    const handleRefresh = (e) => {
        e.preventDefault()
        window.location.reload();
    }

  return (
    <div>
      <form>
        <div className="form-header">
            Send message to Athi
        </div>
        <div className="form-input">
          


   <i className="fa-solid fa-user"></i>
<input type="text" onChange={handleNameChange} placeholder='John don' value={name} />
        </div>

      <div className="form">
        <i className="fa-solid fa-message"></i>
    <input type="text" placeholder='Send your message!' onChange={handleMessageChange} value={message} />
      </div>

      <div className="form-btn">
        <button onClick={handleSubmit}>Send</button>
        <button onClick={handleRefresh}>Refresh</button>
      </div>
      </form>
    </div>
    
  )
}

export default Forms
