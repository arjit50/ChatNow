import { useEffect, useState } from "react";
import { useChatContext } from "../context/ChatContext";
import toast from "react-hot-toast";
import axios from "axios";

const useGetMessages = () => {
    const [loading, setLoading] = useState(false);
    const { messages, setMessages, selectedChat } = useChatContext();

    useEffect(() => {
        const getMessages = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`/api/message/${selectedChat._id}`);
                const data = res.data;
                if (data.error) throw new Error(data.error);
                setMessages(data);
            } catch (error) {
                toast.error(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (selectedChat?._id) getMessages();
    }, [selectedChat?._id, setMessages]);

    return { messages, loading };
};
export default useGetMessages;
