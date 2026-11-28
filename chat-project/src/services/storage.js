export function getToken() { 
    return localStorage.getItem('access_token'); 
}

export function saveToken(token) { 
    localStorage.setItem('access_token', token); 
}

export function removeToken() { 
    localStorage.removeItem('access_token'); 
}

export function getRefreshToken() { 
    return localStorage.getItem('refresh_token'); 
}

export function saveRefreshToken(token) { 
    localStorage.setItem('refresh_token', token); 
}

export function removeRefreshToken() { 
    localStorage.removeItem('refresh_token'); 
}

export function getCurrentUser() {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
}

export function saveCurrentUser(user) { 
    localStorage.setItem('user', JSON.stringify(user)); 
}

export function removeCurrentUser() { 
    localStorage.removeItem('user'); 
}