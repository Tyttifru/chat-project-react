import { useState } from 'react';

function MessageInput({ onSend, onSendLocation}) {
    const [value, setValue] = useState('');
    const [locating, setLocating] = useState(false); 

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!value.trim()) return;
        onSend(value);
        setValue(''); 
    };

    const handleLocationClick = () => {
        if (!navigator.geolocation) {
            alert('Геолокация не поддерживается вашим браузером');
            return;
        }

        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLocating(false);
                onSendLocation(pos.coords.latitude, pos.coords.longitude);
            },
            (err) => {
                setLocating(false);
                alert('Не удалось получить геопозицию. Разрешите доступ в браузере.');
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    return (
        <div className="form-row">
            <input 
                className="form-input" 
                placeholder="Введите сообщение..." 
                type="text" 
                maxLength="600"
                value={value}
                onChange={(e) => setValue(e.target.value)} 
            />

            <button
                type="button"
                className="geo-btn"
                onClick={handleLocationClick}
                disabled={locating}
                title="Отправить геопозицию"
            >
                <span className="material-symbols-outlined">
                    {locating ? 'hourglass_top' : 'location_on'}
                </span>
            </button>

            <button className="sendbtn" type="submit" title="Отправить" onClick={handleSubmit}>
                <span className="material-symbols-outlined">send</span>
            </button>
        </div>
    );
}
export default MessageInput;