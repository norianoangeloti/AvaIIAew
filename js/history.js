(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.AvaHistory = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    const MAX_HISTORY = 100;
    const MAX_TEXT = 60000;
    // Catálogo atual mais o máximo de termos manuais separados por vírgulas.
    const MAX_TERMS = 73 + Math.ceil(MAX_TEXT / 2);
    const titles = {
        resume: 'Avaliação de currículo',
        linkedin: 'Avaliação do LinkedIn',
        match: 'Compatibilidade com vaga'
    };
    const plain = value => value && typeof value === 'object' && !Array.isArray(value);
    const text = (value, max, empty = false) => typeof value === 'string' && value.length <= max && (empty || value.trim().length > 0);
    const numeric = (value, min, max) => typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
    const strings = (value, maxItems, maxLength) => Array.isArray(value) && value.length <= maxItems && value.every(item => text(item, maxLength));

    function normalizeRecord(value) {
        if (!plain(value) || typeof value.type !== 'string' || !Object.hasOwn(titles, value.type) || !text(value.id, 128) ||
            /[\u0000-\u001f\u007f]/.test(value.id) || !text(value.createdAt, 64) || value.max !== 100) return null;
        const date = Date.parse(value.createdAt);
        if (!Number.isFinite(date) || !strings(value.notes, 50, 2000) || !strings(value.skills, MAX_TERMS, MAX_TEXT) ||
            !Array.isArray(value.rows) || value.rows.length > 100) return null;
        if (!(numeric(value.score, 0, 100) || value.type === 'match' && value.score === null)) return null;

        const rows = [];
        const rowIds = new Set();
        for (const row of value.rows) {
            if (!plain(row) || !text(row.id, 64) || rowIds.has(row.id) || !text(row.label, 200) ||
                !text(row.why, 2000, true) || !text(row.tip, 2000, true) ||
                !numeric(row.max, 1, 100) || !numeric(row.score, 0, row.max)) return null;
            rowIds.add(row.id);
            rows.push({id: row.id, label: row.label, score: row.score, max: row.max, why: row.why, tip: row.tip});
        }

        const record = {
            id: value.id, createdAt: new Date(date).toISOString(), type: value.type,
            title: titles[value.type], score: value.score, max: 100,
            rows, skills: [...value.skills], notes: [...value.notes]
        };
        if (value.type === 'match') {
            if (rows.length || !Array.isArray(value.matches) || value.matches.length > MAX_TERMS) return null;
            const matches = [];
            for (const item of value.matches) {
                if (!plain(item) || !text(item.name, MAX_TEXT) || !['required', 'optional', 'unspecified'].includes(item.kind) ||
                    typeof item.found !== 'boolean' || item.weight !== (item.kind === 'optional' ? 1 : 2)) return null;
                matches.push({name: item.name, kind: item.kind, found: item.found, weight: item.weight});
            }
            const total = matches.reduce((sum, item) => sum + item.weight, 0);
            const found = matches.reduce((sum, item) => sum + (item.found ? item.weight : 0), 0);
            const expected = total ? Math.round(100 * found / total) : null;
            if (value.score !== expected) return null;
            record.matches = matches;
        } else {
            if (!rows.length || Math.abs(rows.reduce((sum, row) => sum + row.max, 0) - 100) > .00001 ||
                Math.abs(rows.reduce((sum, row) => sum + row.score, 0) - value.score) > .00001) return null;
            if (value.type === 'resume' && ['junior', 'first', 'experienced'].includes(value.level)) record.level = value.level;
        }
        return record;
    }

    function normalizeHistory(value) {
        if (!Array.isArray(value)) return [];
        const records = [], seen = new Set();
        for (const item of value) {
            const record = normalizeRecord(item);
            if (!record || seen.has(record.id)) continue;
            records.push(record);
            seen.add(record.id);
            if (records.length === MAX_HISTORY) break;
        }
        return records;
    }

    function importedText(value) {
        if (typeof value !== 'string' || !value.trim()) throw Error('Não encontramos texto selecionável. PDFs digitalizados precisam de OCR externo ou texto colado.');
        if (value.length > MAX_TEXT) throw Error('O arquivo ultrapassa 60.000 caracteres. Divida ou reduza o texto antes de importar.');
        return value;
    }

    return {MAX_HISTORY, MAX_TEXT, MAX_TERMS, normalizeHistory, importedText};
});
