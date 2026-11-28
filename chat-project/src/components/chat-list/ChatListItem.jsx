import { Link } from 'react-router-dom';
import { formatTime } from '../../utils/formatDate';

function ChatListItem({ chat }) {
    if (!chat) return null;

    const title = chat.title || 'Без названия';

    const avatar = chat.avatar_url ? (
        <img src={chat.avatar_url} alt={title} />
    ) : (
        title.charAt(0).toUpperCase()
    );

    const last = chat.last_message;
    let lastText = 'Нет сообщений';
    let lastTime = '';

    if (last) {
        lastTime = last.created_at ? formatTime(last.created_at) : '';

        if (last.is_deleted) {
            lastText = 'Сообщение удалено';
        } else if (last.attachment) {
            const isImage = last.attachment.mime_type?.startsWith('image/');
            lastText = isImage ? '📎 Фото' : '📎 Вложение';
        } else if (last.text) {
            lastText = last.text;
        } else {
            lastText = 'Пустое сообщение';
        }
    }

    return (
        <Link to={`/chat/${chat.id}`} className="chat-item">
            <div className="chat-avatar">
                {avatar}
            </div>

            <div className="chat-info">
                <div className="chat-top">
                    <span className="chat-name">{title}</span>
                    <span className="chat-time">{lastTime}</span>
                </div>

                <div className="chat-bottom">
                    <span className="chat-last-message">{lastText}</span>
                </div>
            </div>
        </Link>
    );
}

export default ChatListItem;