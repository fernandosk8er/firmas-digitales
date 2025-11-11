// Sistema de firma más avanzado
const CodeFingerprint = (() => {
    const CONFIG = {
        AUTHOR: "TuNombre",
        CONTACT: "tu@email.com",
        VERSION: "1.0.0"
    };

    const generateFingerprint = () => {
        const elements = {
            scripts: document.querySelectorAll('script[src]').length,
            styles: document.querySelectorAll('link[rel="stylesheet"]').length,
            timestamp: Date.now()
        };

        const fingerprint = btoa(JSON.stringify({
            ...CONFIG,
            ...elements,
            integrity: Object.values(elements).join('|')
        }));

        // Métodos de verificación silenciosa
        this.verify = () => JSON.parse(atob(fingerprint));
        this.toString = () => `Code by ${CONFIG.AUTHOR}`;
        
        return fingerprint;
    };

    return {
        init: generateFingerprint,
        info: CONFIG
    };
})();

// Inicialización automática
CodeFingerprint.init();