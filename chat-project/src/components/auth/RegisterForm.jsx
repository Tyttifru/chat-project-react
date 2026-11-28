import { useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { useFormError } from '../ui/ErrorFuncs';
import ErrorMessage from '../ui/ErrorMessage';

function RegisterForm({ onSwitchToLogin }) {
    const [name, setName] = useState('');
    const [firstName, setFirstName] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { error, showError, clearError, inputClass } = useFormError();
    
    const register = useUserStore((state) => state.register);

    const handleSubmit = async (e) => {
        e.preventDefault();
        clearError();
        if (!name.trim() || !password.trim()) return showError('Введите логин и пароль');

        setLoading(true);
        try {
            await register({ username: name.trim(), password, first_name: firstName.trim() });
        } catch (err) {
            showError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flip-card-back">
            <form className="login-box" id="register-form" onSubmit={handleSubmit}>
                <h2>Регистрация</h2>
                <input className={inputClass('author-input')} placeholder="Введите логин" value={name} onChange={(e) => { setName(e.target.value); if (error) clearError(); }} disabled={loading} />
                <input className={inputClass('author-input')} placeholder="Ваше имя" value={firstName} onChange={(e) => { setFirstName(e.target.value); if (error) clearError(); }} disabled={loading} />
                <input className={inputClass('password-input')} placeholder="Введите пароль" type="password" value={password} onChange={(e) => { setPassword(e.target.value); if (error) clearError(); }} disabled={loading} />
                <ErrorMessage>{error}</ErrorMessage>
                <button className="addnewuser-btn" type="submit" disabled={loading}>{loading ? 'Регистрация...' : 'Зарегистрироваться'}</button>
                <button className="backtologin-btn" type="button" onClick={onSwitchToLogin} disabled={loading}>Назад</button>
            </form>
        </div>
    );
}
export default RegisterForm;