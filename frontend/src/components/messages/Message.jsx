import { useAuthContext } from "../../context/AuthContext";
import { useChatContext } from "../../context/ChatContext";

const Message = ({ message }) => {
    const { authUser } = useAuthContext();
    const { selectedChat } = useChatContext();
    const fromMe = message.sender._id === authUser._id;
    const chatClassName = fromMe ? "chat-end" : "chat-start";
    const profilePic = fromMe ? authUser.avatar : message.sender.avatar;
    const bubbleBgColor = fromMe ? "bg-blue-500" : "";

    const shakeClass = message.shouldShake ? "shake" : "";

    return (
        <div className={`chat ${chatClassName}`}>
            <div className='chat-image avatar'>
                <div className='w-10 rounded-full'>
                    <img alt='Tailwind CSS chat bubble component' src={profilePic || "https://avatar.iran.liara.run/public"} />
                </div>
            </div>
            <div className={`chat-bubble text-white ${bubbleBgColor} ${shakeClass} pb-2`}>{message.content}</div>
            <div className='chat-footer opacity-50 text-xs flex gap-1 items-center'>
                {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
    );
};
export default Message;
