import '../../styles/chat-list.css';

import { useState, useEffect } from 'react';
import SearchBar from '../ui/SearchBar';
import DropdownMenu from '../ui/DropdownMenu';
import ChatList from './ChatList';
import { getChats, createGroupChat } from '../../services/api';
import { useNotificationStore } from '../../store/useNotificationStore';

function ChatListScreen() {
    const setUnreadCount = useNotificationStore((state) => state.setUnreadCount);
    const [chats, setChats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showCreate, setShowCreate] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [creating, setCreating] = useState(false);

    const loadChats = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getChats();
            setChats(data);
            
            const total = data.reduce((sum, chat) => sum + (chat.unread_count || 0), 0);

            setUnreadCount(total);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    

    useEffect(() => {
        loadChats();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newTitle.trim()) return;

        setCreating(true);
        try {
            await createGroupChat(newTitle.trim());
            setNewTitle('');
            setShowCreate(false);
            await loadChats();
        } catch (err) {
            setError(err.message);
        } finally {
            setCreating(false);
        }
    };

    const menuItems = (
        <>
            <button className="dropdown-item" type="button">
                <span className="material-symbols-outlined">contacts</span>
                <span>Контакты</span>
            </button>
            <button className="dropdown-item" type="button">
                <span className="material-symbols-outlined">settings</span>
                <span>Настройки</span>
            </button>
        </>
    );

    return (
        <div className="screen active" id="chat-list-screen">
            <div className="chat-list-box">
                <DropdownMenu items={menuItems} />
                <SearchBar placeholder="Поиск..." />

                {loading && <div className="chat-list-status">Загрузка чатов...</div>}
                {error && <div className="chat-list-status chat-list-status--error">{error}</div>}
                {!loading && !error && <ChatList chats={chats} />}

                <button
                    className="fab-btn"
                    type="button"
                    title="Создать чат"
                    onClick={() => setShowCreate(true)}
                >
                    <span className="material-symbols-outlined">add_circle</span>
                </button>
            </div>

            {showCreate && (
                <div className="modal-overlay" onClick={() => setShowCreate(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Создать чат</h3>
                        <form onSubmit={handleCreate}>
                            <input
                                className="modal-input"
                                type="text"
                                placeholder="Название чата"
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                                autoFocus
                            />
                            <div className="modal-actions">
                                <button
                                    className="modal-btn modal-btn-cancel"
                                    type="button"
                                    onClick={() => setShowCreate(false)}
                                    disabled={creating}
                                >
                                    Отмена
                                </button>
                                <button
                                    className="modal-btn modal-btn-primary"
                                    type="submit"
                                    disabled={creating || !newTitle.trim()}
                                >
                                    {creating ? 'Создание...' : 'Создать'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ChatListScreen;