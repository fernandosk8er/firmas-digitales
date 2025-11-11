// tyrvox-signature.js
const TyrVoxSignature = {
    brand: "ᛏᛉᚱ ⎈ ᚢᛟᛉ",
    name: "T Y R V O X",
    meaning: "ᛞᛖ ᛚᚨ ᚢᛟᛉ ᛞᛖ ᛚᚨ ᛃᚢᛊᛏᛁᚲᛁᚨ",
    translation: "La Voz de la Justicia",
    values: "ᛊᚨᚲᚱᛁᚠᛁᚲᛁᛟ · ᚺᛟᚾᛟᚱ · ᚢᛖᚱᛞᚨᛞ",
    year: new Date().getFullYear(),
    
    print: function() {
        return `
${this.brand} · ${this.name}
─────────────────────
${this.meaning}
"${this.translation}"
─────────────────────
${this.values}
${this.year} · TyrVox Codex
        `.trim();
    }
};

module.exports = TyrVoxSignature;