import ChatListItem from './ChatListItem';

function ChatList({ chats }) {

    if (chats.length === 0) {
        return <div className="chat-list-status">Чатов пока нет...</div>;
    }

    return (
        <div className="chat-list-container">
            {chats.map(chat => (
                <ChatListItem 
                    key={chat.id} 
                    chat={chat} 
                />
            ))}
        </div>
    );
}
export default ChatList;