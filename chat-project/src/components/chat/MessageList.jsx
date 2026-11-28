import MessageItem from './MessageItem';

function MessageList({ messages, containerRef, members }) {
    return (
        <div className="message" ref={containerRef}>
            {messages.map((msg) => (
                <MessageItem
                    key={msg.id}
                    {...msg}
                    members={members}
                />
            ))}
        </div>
    );
}
export default MessageList;