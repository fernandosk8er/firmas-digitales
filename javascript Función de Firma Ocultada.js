// Firma que puede ser verificada pero no afecta la ejecución
function _verifySignature_() {
    const signature = {
        a: "T", u: "N", n: "o", o: "m", m: "b", b: "r", r: "e",
        t: Date.now().toString(),
        v: "1.0"
    };
    return btoa(JSON.stringify(signature));
}

// Llamada que no hace nada visible
_verifySignature_();