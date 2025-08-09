import React, { useContext, useEffect, useRef, useState } from 'react'
import { ChatContext } from '../context/ChatContext'
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { AuthContext } from '../context/AuthContext';

const Message = ({message}) => {
const {currentUser} = useContext(AuthContext);
const {data} = useContext(ChatContext);

const ref = useRef()

useEffect(()=>{
  ref.current?.scrollIntoView({behavior:"smooth"});
},[message])
//  console.log(message);
 

  return (
    <div ref={ref} 
    className={`message ${message.senderId === currentUser.uid && "owner"}`}>
      <div className="messageInfo">
            <img 
            src={
              message.senderId === currentUser.uid
              ?currentUser.photoURL
              :data.user.photoURL
              } 
              alt="" 
              />
            <span>{message.date?.toDate().toLocaleString()}</span>
      </div>
      <div className="messageContent">
        <p>{message.text}</p>

      {message.image && 
      <img src={message.image} alt="" />
      }
      </div>
    </div>
  )
}

export default Message
