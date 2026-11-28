import SearchBar from '../ui/SearchBar';
import { Link } from 'react-router-dom';

function ChatHeader() {
    return (
        <>
            <div className="chat-header-bar">
                <Link to='/' className="back-to-list-btn">
                    <span className="material-symbols-outlined">arrow_back</span>
                </Link>
                <SearchBar placeholder="Поиск в чате..." />
            </div>
        </>
    );
}

export default ChatHeader;