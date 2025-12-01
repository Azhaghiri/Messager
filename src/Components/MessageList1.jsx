import React, { useEffect, useState } from 'react'
import axios from 'axios';

const MessageList = () => {
    const [messages,setMessages] =useState([]);

    const fetchMessages = async() => {
        const response =await axios.get('https://athi-pager-default-rtdb.asia-southeast1.firebasedatabase.app/message.json')
        console.log(response);
      
        if(response.data != null || response.data != undefined || response.data != {}){
            let messageList = []
            for(let key in response.data){
                messageList.push(data[key])
        }
        console.log(messageList)

        }
    }

    useEffect(()=> {
        fetchMessages()
    },[])
  return (
    <div>
       {/* {messages != {} && Object.keys(messages).map(messageId => <p>{messages(messageId)}</p>)} */}
    </div>
  )
}

export default MessageList
