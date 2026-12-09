import { useEffect, useState } from "react"
import socket from "./socket"
import { Input } from "./components/ui/input"
import { Button } from "./components/ui/button"

const SendMessage = () => {
    const [message,setMessage]=useState("")//send
    const [messages,setMessages]=useState([])//receive

    useEffect(()=>{
        socket.connect()
        const handleMessage=(data)=>{
            setMessages((prev)=>[...prev,data])
        }
        socket.on('receive_message',handleMessage)
        return ()=>{
            socket.off("receive_message",handleMessage)
            socket.disconnect()
        }
    },[])
    const sendMessage=()=>{
        if(!message.trim()) return;
        socket.emit('send_messages',message)
        setMessage("")
    }

  return (
    <div>
        <h1>Socket Message demo</h1>
        <Input value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Enter msg"/>
        <Button onClick={sendMessage}>Send message</Button>
        <div className="mt-5">
            {messages.map((msg)=>(
                <p>
                    {msg}
                </p>
            ))}
        </div>
    </div>
  )
}
export default SendMessage