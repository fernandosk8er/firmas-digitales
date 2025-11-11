class DigitalSignature {
    constructor() {
        this.author = "TuNombre";
        this.license = "PRIVATE";
        this.version = "1.0.0";
    }

    generate() {
        const data = {
            author: this.author,
            timestamp: new Date().toISOString(),
            project: document.title || "Unknown",
            hash: this._generateHash()
        };
        
        // Guardar en localStorage para verificación posterior
        if (typeof Storage !== 'undefined') {
            localStorage.setItem('_codeSignature_', JSON.stringify(data));
        }
        
        return data;
    }

    _generateHash() {
        const str = this.author + Date.now();
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString(36);
    }

    verify() {
        const stored = localStorage.getItem('_codeSignature_');
        return stored ? JSON.parse(stored) : null;
    }
}

// Uso automático
const mySignature = new DigitalSignature();
mySignature.generate();