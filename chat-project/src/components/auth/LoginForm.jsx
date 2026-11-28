import { useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { useFormError } from '../ui/ErrorFuncs';
import ErrorMessage from '../ui/ErrorMessage';

function LoginForm({ onSwitchToRegister }) {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { error, showError, clearError, inputClass } = useFormError();
    
    const login = useUserStore((state) => state.login);

    const handleSubmit = async (e) => {
        e.preventDefault();
        clearError();
        if (!name.trim() || !password.trim()) return showError('Введите логин и пароль');

        setLoading(true);
        try {
            await login(name.trim(), password);
        } catch (err) {
            showError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flip-card-front">
            <form className="login-box" id="login-form" onSubmit={handleSubmit}>
                <h2>Вход в чат</h2>
                <input className={inputClass('author-input')} placeholder="Введите логин" value={name} onChange={(e) => { setName(e.target.value); if (error) clearError(); }} disabled={loading} />
                <input className={inputClass('password-input')} placeholder="Введите пароль" type="password" value={password} onChange={(e) => { setPassword(e.target.value); if (error) clearError(); }} disabled={loading} />
                <ErrorMessage>{error}</ErrorMessage>
                <button className="login-btn" type="submit" disabled={loading}>{loading ? 'Вход...' : 'Войти'}</button>
                <h3>Нет аккаунта?</h3>
                <button className="registration-btn" type="button" onClick={onSwitchToRegister} disabled={loading}>Регистрация</button>
            </form>
        </div>
    );
}
export default LoginForm;