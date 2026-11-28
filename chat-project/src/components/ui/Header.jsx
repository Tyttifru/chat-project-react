import '../../styles/header.css';

import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useUserStore } from '../../store/useUserStore';
import { useNotificationStore } from '../../store/useNotificationStore';

function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const { user, isAuth, logout } = useUserStore();
    const unreadCount = useNotificationStore((state) => state.unreadCount);

    const isProfilePage = location.pathname === '/profile';
    const displayName = user?.first_name || user?.username || '';

    return (
        <header className="vk-header">
            <Link to='/' className="vk-logo">
                 <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="#ffffff"><path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.576-1.496c.588-.19 1.341 1.26 2.14 1.817.604.421 1.063.329 1.063.329l2.134-.03s1.116-.07.587-.965c-.043-.073-.308-.661-1.588-1.87-1.34-1.264-1.16-1.059.453-3.246 1.585-2.14 1.958-2.506 1.958-2.506s.323-.553-.232-.553h-2.42s-.25-.035-.436.13c-.182.162-.298.546-.298.546s-.783 2.07-1.824 3.772c-1.09 1.78-1.53 1.875-1.708 1.763-.417-.27-.313-1.083-.313-1.662 0-1.806.287-2.56-.556-2.756-.28-.065-.485-.107-1.198-.115-.915-.01-1.688.003-2.126.217-.292.143-.516.462-.38.48.17.023.555.105.758.383.26.356.252 1.158.252 1.158s.15 2.13-.35 2.394c-.342.18-.81-.187-1.816-1.86-.514-.878-.904-1.849-.904-1.849s-.15-.376-.42-.476c-.323-.122-.774-.13-.774-.13H4.18s-.607.017-.807.282c-.178.237-.014.727-.014.727s1.316 3.098 2.805 4.668c1.366 1.442 2.917 1.347 2.917 1.347h1.156z" /></svg>
            </Link>
            <div className="vk-title">Школята мессенджер</div>

            {isAuth && user && (
                <div className="header-user-actions">
                    <span className="header-greeting">Привет, {displayName}!</span>

                    {unreadCount > 0 && (
                        <Link to="/chat-list" className="notification-bell" title="Непрочитанные сообщения">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="notification-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
                        </Link>
                    )}

                    {isProfilePage ? (
                        <button className="profile-icon-btn" onClick={() => navigate(-1)}>
                            <span className="material-symbols-outlined">account_circle</span>
                        </button>
                    ) : (
                        <Link to="/profile" className="profile-icon-btn">
                            <span className="material-symbols-outlined">account_circle</span>
                        </Link>
                    )}

                    <button className="logoutbtn" type="button" title="Выйти" onClick={logout}>
                        <span className="material-symbols-outlined">logout</span>
                    </button>
                </div>
            )}
        </header>
    );
}
export default Header;