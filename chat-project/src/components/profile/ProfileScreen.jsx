import '../../styles/profile.css';
import { useState, useEffect } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { getMe, updateMe } from '../../services/api';

function ProfileScreen() {
    const { user, updateProfile } = useUserStore();

    const [firstName, setFirstName] = useState(user?.first_name || '');
    const [lastName, setLastName] = useState(user?.last_name || '');
    
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;
        getMe()
            .then((data) => {
                if (cancelled) return;
                updateProfile(data);
                setFirstName(data.first_name || '');
                setLastName(data.last_name || '');
            })
            .catch((err) => {
                if (!cancelled) setError(err.message);
            });
        return () => { cancelled = true; };
    }, [updateProfile]);

    const handleSave = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);
        
        try {
            const updated = await updateMe({ 
                first_name: firstName.trim(), 
                last_name: lastName.trim() 
            });
            
            updateProfile(updated);
            setTimeout(() => setSaved(false), 1500);
            
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (!user) return null;

    const displayName = user.first_name || user.username;
    const avatarLetter = displayName ? displayName.charAt(0).toUpperCase() : '?';

    return (
        <div className="screen active" id="profile-screen">
            <div className="profile-box">
                <div className="profile-header">
                    <h2>Мой профиль</h2>
                </div>

                <div className="profile-avatar">
                    {user.avatar_url ? (
                        <img src={user.avatar_url} alt={displayName} />
                    ) : (
                        avatarLetter
                    )}
                </div>

                <form className="profile-form" onSubmit={handleSave}>
                    
                    <div className="profile-field">
                        <label>Логин</label>
                        <input 
                            type="text" 
                            value={user.username || ''} 
                            readOnly 
                            className="profile-input-readonly"
                            title="Логин изменить нельзя"
                        />
                    </div>

                    <div className="profile-field">
                        <label>Имя</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => { setFirstName(e.target.value); if (error) setError(''); }}
                            placeholder="Введите имя"
                            disabled={saving}
                        />
                    </div>

                    <div className="profile-field">
                        <label>Фамилия</label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => { setLastName(e.target.value); if (error) setError(''); }}
                            placeholder="Введите фамилию"
                            disabled={saving}
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}
                    
                    <button 
                        type="submit" 
                        className={`profile-save-btn ${saved ? 'profile-save-btn--saved' : ''}`} 
                        disabled={saving}
                    >
                        {saving ? 'Сохранение...' : 'Сохранить изменения'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ProfileScreen;