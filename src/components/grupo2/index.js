
import { useEffect, useState } from 'react';
import './styles.css';
import Image from '../../assets/profissao-programador.jpg'
import SendMessagesIcon from '../../assets/send.png'
import socket from 'socket.io-client';
import { useNavigate } from 'react-router-dom';



const io = socket('http://localhost:4000');

function Grupo2() {
  const navigate = useNavigate();
  const [name] = useState("");
  const [users , setUsers] = useState([]);
  const [message , setMessage] = useState("");
  const [messages , setMessages] = useState([]);
  

  useEffect(() => {
    io.on("users", (users) => setUsers(users))
    io.on("message", (message) => setMessages((messages) => [...messages, message]) )
    io.on("connect", (socket) => (socket.id) )

  }, []);

  const handleMessage = () => {
    if(message){
      io.emit("message", {message, name});
      setMessage("");
    }
  }

 
 


  return (
    <div className='container'>
      <div className="back-ground"></div>
      <div className='chat-container'>
        <div className='chat-contacts'>
          <div className='chat-options'></div>
            <div className='chat-item'>
              <img src={Image} className='image-profile' alt='' onClick={() => navigate('/')} />
              <div className='title-chat-container'>
                <span className='title-message'>networking profissão programador</span>
                <span className='last-message'>{messages.length? `${messages[messages.length -1].name}: ${messages[messages.length -1].message}` : ''}</span>
              </div>
            </div>

            <div className='chat-item'>
              <img src={Image} className='image-profile' alt='' />
              <div className='title-chat-container'>
                <span className='title-message'>Grupo two</span>
                <span className='last-message'>{messages.length? `${messages[messages.length -1].name}: ${messages[messages.length -1].message}` : ''}</span>
              </div>
            </div>
         
          </div>

          <div className='chat-messages'>
            <div className='chat-options'>
              <div className='chat-item'>
              <img src={Image} className='image-profile' alt='' />
              <div className='title-chat-container'>
                <span className='title-message'>grupo two</span>
                <span className='last-message'>{users.map((user, index) => (
                  <span> {user.name}{index + 1 < users.length? ', ' : ''} </span>
                ))}</span>
              </div>
            </div>
            </div>

            <div className='chat-messages-area'>
              {messages.map((message, index) => (
                <div className={message.name === name? 'user-container-message right' : 'user-container-message left'}>
                <span 
                key={index}
                className={message.name === name? 'user-my-message' : 'user-other-message'}
                >
                  
                      {message.name? `${message.name}` : ''}: {message.message}
                </span>
                </div>
              )
              )}
            </div>
          
            <div className='chat-input-area'>
              <input
               className='chat-input'
               placeholder='mensagem'
               value={message}
               onChange={(e) => setMessage(e.target.value) }
                />
              <img src={SendMessagesIcon}  alt='' className='send-message-icon' onClick={() => handleMessage()} />
            </div>
            
          </div>


          </div>
      </div>
  );
}

export default Grupo2;
