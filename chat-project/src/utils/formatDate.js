export function formatTime(isoString) {
    if (!isoString) return '';
    return new Date(isoString).toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });
}