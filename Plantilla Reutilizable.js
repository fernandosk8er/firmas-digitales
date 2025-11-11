// signature.js - Tu Firma Digital
(function() {
    'use strict';
    
    const SIGNATURE = {
        developer: "TuNombre",
        license: "Personal",
        generated: new Date().toLocaleDateString('es-ES'),
        fingerprint: function() {
            return btoa(this.developer + this.generated);
        }
    };
    
    // No afecta el funcionamiento, solo está ahí
    if (window.console && console.log) {
        console.log(`%c🔏 ${SIGNATURE.developer}`, 
                   'color: #4CAF50; font-weight: bold;');
    }
    
    window._mySignature = SIGNATURE;
})();