import React, { useContext, useState } from 'react'
import Img from "../img/add.png"
import Attach from "../img/attach.png"
import { ChatContext } from '../context/ChatContext';
import { AuthContext } from '../context/AuthContext';
import { arrayUnion, doc, serverTimestamp, Timestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { v4 as uuid } from "uuid";

const Input = () => {
  const [text, setText] = useState("");
  const [img, setImg] = useState(null);

  const { currentUser } = useContext(AuthContext);
  const { data } = useContext(ChatContext);

  console.log(currentUser);
  console.log(data);
  
  

  const handleSend = async () => {
    if (img) {
      const formData = new FormData();
      formData.append("file", img);
      formData.append("upload_preset", "mychat_avatar");
      formData.append("cloud_name", "dxp4t1qdu");

      try {
        const uploadRes = await fetch(
          "https://api.cloudinary.com/v1_1/dxp4t1qdu/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const uploadData = await uploadRes.json();
        const imageUrl = uploadData.secure_url;

        await updateDoc(doc(db, "chats", data.chatId), {
          messages: arrayUnion({
            id: uuid(),
            text,
            senderId: currentUser.uid,
            date: Timestamp.now(),
            image: imageUrl, 
          }),
        });

      } catch (err) {
        // console.error("Image upload failed", err);
      }

    }
    else {
      await updateDoc(doc(db, "chats", data.chatId), {
        messages: arrayUnion({
          id: uuid(),
          text,
          senderId: currentUser.uid,
          date: Timestamp.now(),

        }),
      });
    }
    await updateDoc(doc(db, "userChats",currentUser.uid),{
      [data.chatId + ".lastMessage"]:{
        text,
      },
      [data.chatId + ".date"]:serverTimestamp(),
    });

    await updateDoc(doc(db, "userChats",data.user.uid),{
      [data.chatId + ".lastMessage"]:{
        text,
      },
      [data.chatId + ".date"]:serverTimestamp(),
    });
    //Reset input
    setText("");
    setImg(null);
  };

  return (
    <div className='input'>
      <input type="text"
       placeholder='Type something...'
      onChange={(e) => setText(e.target.value)}
      value={text}
       />
      <div className="send">
        <img src={Attach} alt="" />
        <input
          type="file"
          style={{ display: "none" }}
          id="file"
          onChange={(e) => setImg(e.target.files[0])} />
        <label htmlFor="file">
          <img src={Img} alt="" />
        </label>
        <button onClick={handleSend} style={{cursor:'pointer'}}>Send</button>
      </div>
    </div>
  )
}

export default Input