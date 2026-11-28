import { formatTime } from '../../utils/formatDate';

import { getCurrentUser } from '../../services/storage';


function MessageItem({ sender_id, text, created_at, members }) {
    const currentUser = getCurrentUser();
    const isMine = currentUser && sender_id === currentUser.id;

    const sender = members[sender_id];
    
    const senderName = sender
        ? (sender.first_name || sender.username)
        : `Пользователь ${sender_id}`;

    const isLocation = text && text.startsWith('📍 Геопозиция:');
    
    let mapUrl = '';
        if (isLocation) {
            const urlMatch = text.match(/(https?:\/\/[^\s]+)/);
            if (urlMatch) mapUrl = urlMatch[0];
        }

    return (
        <div className="message-item">
            <span className="message-meta">
                {isMine ? 'Вы' : senderName} | {formatTime(created_at)}
            </span>

            {isLocation ? (
                <a 
                    href={mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="message-location"
                >
                    <span className="material-symbols-outlined">location_on</span>
                    <span className="message-location-text">Моя геопозиция</span>
                </a>
            ) : (
                <span className="message-text">{text}</span>
            )}
        </div>
    );
}
export default MessageItem;