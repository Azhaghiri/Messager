import axios from 'axios';
import React, { useEffect, useState } from 'react'

const MessageList = () => {
    const [messages,setMessages] = useState([]);

    useEffect(()=> {
             axios.get('https://athi-pager-default-rtdb.asia-southeast1.firebasedatabase.app/message.json')
           .then(response => {
            console.log(response.data)
            let messageList = []
             for(let messageId in response.data){
                messageList.push(response.data[messageId])
            }
            console.log(messageList);
            messageList.reverse();
            let messageDidplay = messageList.slice(0,5);
            setMessages(messageDidplay);
           })
    },[])
  return (
    <div className='message-container'>
      {messages.length > 0 && messages.map ( (message,index) => {
        return (
            <div className='message-card' key={index}>
                <div className="message-name"> {index + 1}. {message.name}</div>
                <div className="message-message">{message.message}</div><br />
            </div>
        )
      })}
    </div>
  )
}

export default MessageList
