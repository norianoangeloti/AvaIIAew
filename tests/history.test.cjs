const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../js/engine.js');
const H = require('../js/history.js');
const example = fs.readFileSync(path.join(__dirname, '../examples/curriculo.txt'), 'utf8');
const record = (result, id = 'saved-record') => ({...result, id, createdAt: '2026-12-15T12:00:00.000Z'});
const cv = () => record(E.resume(example));
const clone = value => JSON.parse(JSON.stringify(value));

test('histórico preserva os três diagnósticos reais e remove texto e campos que não devem ser persistidos', () => {
    const input = [
        {...cv(), cv: 'Documento particular', goal: 'Objetivo particular', unknown: {contact: 'Privado'}},
        record(E.linkedin({headline: 'Analista de suporte técnico', goal: 'Analista de suporte', about: 'Atendi clientes e organizei chamados de suporte para a equipe de atendimento.', skills: 'Excel, Suporte técnico'}), 'linkedin'),
        record(E.match(example, 'Requisitos obrigatórios:\nJavaScript e React\nDiferenciais:\nDocker'), 'match'),
        record(E.match('Experiência em atendimento.', 'Vaga para profissional dedicado.'), 'no-match')
    ];
    const clean = H.normalizeHistory(input);
    assert.equal(clean.length, 4);
    assert.deepEqual(clean.map(r => r.score), input.map(r => r.score));
    assert.deepEqual(clean[0].rows, input[0].rows);
    assert.equal(clean[3].score, null);
    for (const value of clean) for (const key of ['cv', 'goal', 'headlineSuggestion', 'unknown']) assert.ok(!Object.hasOwn(value, key));
    assert.notEqual(clean[0], input[0]);
    assert.notEqual(clean[0].rows, input[0].rows);
    assert.notEqual(clean[0].skills, input[0].skills);
});

test('dados corrompidos não derrubam nem removem os registros válidos do histórico', () => {
    const valid = cv(), corrupt = [];
    for (const patch of [
        {createdAt: undefined}, {createdAt: 'data inválida'}, {type: {toString: null, valueOf: null}},
        {type: 'unknown'}, {id: ''}, {id: 'a\nunsafe'}, {max: 0}, {score: '<img src=x>'},
        {score: null}, {score: 101}, {score: NaN}, {score: Infinity},
        {rows: null}, {skills: [null]}, {notes: [7]}
    ]) corrupt.push({...valid, ...patch});
    const wrongRow = clone(valid);wrongRow.rows[0].max = 0;corrupt.push(wrongRow);
    const invalidScore = clone(valid);invalidScore.rows[0].score = '6';corrupt.push(invalidScore);
    const duplicateRows = clone(valid);duplicateRows.rows[1].id = duplicateRows.rows[0].id;corrupt.push(duplicateRows);
    const inconsistentScore = clone(valid);inconsistentScore.score = valid.score - 1;corrupt.push(inconsistentScore);
    const input = [null, false, [], ...corrupt, valid, {...valid, id: 'second'}];
    const clean = H.normalizeHistory(input);
    assert.deepEqual(clean.map(r => r.id), ['saved-record', 'second']);
    assert.doesNotThrow(() => new Intl.DateTimeFormat('pt-BR').format(new Date(clean[0].createdAt)));
    assert.deepEqual(H.normalizeHistory({}), []);
});

test('histórico limita a cem resultados válidos sem repetir identificações nem alterar sua ordem', () => {
    const valid = cv();
    const input = Array.from({length: 120}, (_, n) => ({...valid, id: 'record-' + n}));
    input.splice(1, 0, clone(input[0]));
    input.unshift({...valid, id: 'record-0', createdAt: 'invalid'});
    const clean = H.normalizeHistory(input);
    assert.equal(clean.length, H.MAX_HISTORY);
    assert.equal(new Set(clean.map(r => r.id)).size, H.MAX_HISTORY);
    assert.equal(clean[0].id, 'record-0');
    assert.equal(clean.at(-1).id, 'record-99');
});

test('correspondência restaurada exige pesos, pontuação e campos válidos', () => {
    const valid = record(E.match('Conheço JavaScript e React.', 'Obrigatórios:\nJavaScript, React\nDiferenciais:\nDocker, AWS'));
    const broken = clone(valid);broken.matches[0].weight = 100;
    const wrongFound = clone(valid);wrongFound.matches[0].found = 'false';
    const wrongScore = clone(valid);wrongScore.score = 100;
    const wrongGroup = clone(valid);wrongGroup.matches[0].kind = '<script>';
    assert.equal(H.normalizeHistory([broken, wrongFound, wrongScore, wrongGroup, valid]).length, 1);
});

test('importação preserva o texto integral e rejeita conteúdo excessivo antes de substituir o formulário', () => {
    assert.equal(H.importedText('  Currículo\nJavaScript\n'), '  Currículo\nJavaScript\n');
    assert.equal(H.importedText('a'.repeat(H.MAX_TEXT)).length, H.MAX_TEXT);
    assert.throws(() => H.importedText('a'.repeat(H.MAX_TEXT + 1)), /60\.000 caracteres/);
    assert.throws(() => H.importedText(' \n '), /texto selecionável/);
    assert.throws(() => H.importedText(null), /texto selecionável/);
});
