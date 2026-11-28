import '../../styles/chat.css';
import { useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useChatStore } from '../../store/useChatStore';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

function ChatScreen() {
    const { id: chatId } = useParams();
    const chatContainerRef = useRef(null);

    const { messages, members, loading, error, fetchChatData, sendMessage, startPolling, stopPolling, clearChat } = useChatStore();

    const scrollToBottom = () => {
        if (chatContainerRef.current) chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    };

    useEffect(() => {
        clearChat();
        fetchChatData(chatId).then(() => requestAnimationFrame(scrollToBottom));
        startPolling(chatId);
        
        return () => stopPolling();
    }, [chatId, fetchChatData, startPolling, stopPolling, clearChat]);

    const handleSend = async (text) => {
        try {
            await sendMessage(chatId, text);
            requestAnimationFrame(scrollToBottom);
        } catch (err) { alert('Ошибка отправки: ' + err.message); }
    };

    const handleSendLocation = async (lat, lng) => {
        const geoText = `📍 Геопозиция: ${lat.toFixed(5)}, ${lng.toFixed(5)}\nhttps://yandex.ru/maps/?pt=${lng},${lat}&z=16&l=map`;
        try {
            await sendMessage(chatId, geoText);
            requestAnimationFrame(scrollToBottom);
        } catch (err) { alert('Ошибка отправки гео: ' + err.message); }
    };

    if (loading) return <div className="screen chat active"><p style={{ padding: 20 }}>Загрузка чата...</p></div>;
    if (error) return <div className="screen chat active"><p style={{ padding: 20, color: 'red' }}>{error}</p></div>;

    return (
        <div className="screen chat active" id="chat-screen">
            <form className="form" onSubmit={(e) => e.preventDefault()}>
                <ChatHeader />
                <MessageList containerRef={chatContainerRef} messages={messages} members={members} />
                <MessageInput onSend={handleSend} onSendLocation={handleSendLocation} />
            </form>
        </div>
    );
}
export default ChatScreen;