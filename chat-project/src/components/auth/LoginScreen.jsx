import '../../styles/login.css';

import { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

function LoginScreen() {

    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div className="screen active" id="login-screen">
            <div className="flip-card">
                <div className={`flip-card-inner ${isFlipped ? 'flipped' : ''}`}>

                    <LoginForm 
                        onSwitchToRegister={() => setIsFlipped(true)} 
                    />
                    
                    <RegisterForm
                        onSwitchToLogin={() => setIsFlipped(false)} 
                    />
                    
                </div>
            </div>
        </div>
    );
}
export default LoginScreen;