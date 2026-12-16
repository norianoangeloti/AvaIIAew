/* AvaIIAew — motor transparente de avaliação, sem IA ou serviços externos. */
(function (root, factory) { const api = factory(); if (typeof module === 'object' && module.exports)
    module.exports = api;
else
    root.AvaEngine = api; })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';
    const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[–—]/g, '-');
    const words = s => String(s ?? '').trim().split(/\s+/).filter(Boolean).length;
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const contains = (text, term) => { const t = norm(term).trim(); return !!t && new RegExp('(^|[^a-z0-9])' + esc(t).replace(/\s+/g, '\\s+') + '(?![a-z0-9])', 'i').test(norm(text)); };
    const skills = { 'HTML': ['HTML5'], 'CSS': ['CSS3'], 'JavaScript': ['JS', 'ECMAScript'], 'TypeScript': ['TS'], 'React': ['React.js', 'ReactJS'], 'Node.js': ['NodeJS', 'Node JS'], 'Python': [], 'Django': [], 'Flask': [], 'FastAPI': [], 'Java': [], 'Spring Boot': [], 'C#': ['C Sharp'], '.NET': ['dotnet'], 'C++': [], 'PHP': [], 'Laravel': [], 'SQL': [], 'PostgreSQL': ['Postgres'], 'MySQL': [], 'SQL Server': ['MSSQL'], 'MongoDB': [], 'SQLite': [], 'Git': [], 'GitHub': [], 'Docker': [], 'Kubernetes': ['K8s'], 'AWS': ['Amazon Web Services'], 'Azure': [], 'Google Cloud': ['GCP'], 'Linux': [], 'Windows Server': [], 'REST': ['RESTful', 'API REST'], 'GraphQL': [], 'Odoo': [], 'GLPI': [], 'Zabbix': [], 'Excel': [], 'Power BI': ['PowerBI'], 'Word': [], 'Google Sheets': ['Planilhas Google'], 'Atendimento ao cliente': ['Atendimento ao público'], 'Vendas': [], 'Negociação': [], 'CRM': [], 'ERP': [], 'Gestão de estoque': ['Controle de estoque'], 'Logística': [], 'Compras': [], 'Faturamento': [], 'Contabilidade': [], 'Fluxo de caixa': [], 'Comunicação': [], 'Trabalho em equipe': [], 'Liderança': [], 'Organização': [], 'Inglês': [], 'Espanhol': [], 'Scrum': [], 'Kanban': [], 'Figma': [], 'Photoshop': [], 'AutoCAD': [], 'Redes de computadores': ['Redes TCP/IP'], 'Suporte técnico': ['Help desk', 'Helpdesk'], 'Testes automatizados': [], 'Segurança da informação': [], 'Análise de dados': [], 'Marketing digital': [], 'SEO': [], 'Gestão de projetos': [], 'UX Design': ['UX'], 'UI Design': ['UI'] };
    const findSkills = text => Object.entries(skills).filter(([k, a]) => [k, ...a].some(t => contains(text, t))).map(([k]) => k);
    const headings = { summary: /^(?:resumo(?: profissional)?|perfil(?: profissional)?|objetivos?(?: profissional)?|sobre(?: mim)?)(?:\s*[:|-]\s*|\s*$)/i, experience: /^(?:experiencias?(?: profissional| profissionais)?|historico profissional|atuacao profissional|trajetoria profissional|empregos?|projetos? e experiencias?)(?:\s*[:|-]\s*|\s*$)/i, education: /^(?:formacao(?: academica)?|educacao|escolaridade|formacao escolar|graduacao|cursos(?: e certificacoes)?)(?:\s*[:|-]\s*|\s*$)/i, skills: /^(?:competencias(?: tecnicas)?|habilidades(?: tecnicas)?|tecnologias|conhecimentos(?: tecnicos)?|skills|qualificacoes)(?:\s*[:|-]\s*|\s*$)/i, projects: /^(?:projetos(?: pessoais| academicos| profissionais)?|portfolio|trabalhos voluntarios|voluntariado)(?:\s*[:|-]\s*|\s*$)/i, other: /^(?:idiomas|certificacoes|informacoes adicionais|contato|dados pessoais|referencias)(?:\s*[:|-]\s*|\s*$)/i };
    function sections(text) { const out = { summary: '', experience: '', education: '', skills: '', projects: '', other: '' }; let current = null; for (const line of String(text).split(/\r?\n/)) {
        const clean = line.trim(), n = norm(clean).replace(/^[#*•\s]+/, '');
        const hit = Object.entries(headings).find(([, re]) => re.test(n));
        if (hit) {
            current = hit[0];
            const rest = clean.replace(/^[#*•\s]+/, '').split(/\s*[:|]\s*|\s+-\s+/).slice(1).join(' ');
            if (rest)
                out[current] += rest + '\n';
        }
        else if (current)
            out[current] += clean + '\n';
    } return out; }
    const action = /\b(desenvolv\w*|implement\w*|cri(?:ei|ou|acao|ar)|gerenci\w*|lider\w*|organiz\w*|automatiz\w*|realiz\w*|atendi\w*|atendimento|reduz\w*|aument\w*|otimiz\w*|elabor\w*|constru\w*|particip\w*|colabor\w*|analisei|resolvi|mantive|configurei|projetei|apoiei|executei|responsavel)\b/;
    const evidence = /\b\d+(?:[.,]\d+)?\s*(?:%|clientes|usuarios|projetos|chamados|horas|dias|equipes|pedidos|atendimentos|sistemas|unidades|reais|meses|anos)\b|\b\d+(?:[.,]\d+)?\s*%|r\$\s*\d+/i;
    const row = (id, label, score, max, why, tip) => ({ id, label, score: Math.max(0, Math.min(max, score)), max, why, tip });
    function finish(type, title, rows, extra = {}) { return { type, title, score: rows.reduce((s, r) => s + r.score, 0), max: rows.reduce((s, r) => s + r.max, 0), rows, ...extra }; }
    function resume(text, level = 'junior', goal = '') {
        const raw = String(text ?? '').trim();
        if (words(raw) < 8)
            throw Error('Informe pelo menos 8 palavras do currículo.');
        const n = norm(raw), s = sections(raw), skillsFound = findSkills(raw);
        const email = /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(raw);
        const phone = /(?:\+?55[\s-]?)?(?:\(\d{2}\)|\b\d{2})[\s-]?\d{4,5}[\s-]?\d{4}\b/.test(raw);
        const links = /linkedin\.com\/in\/|github\.com\/|https?:\/\//i.test(raw);
        const exp = s.experience + '\n' + s.projects;
        const first = level === 'first';
        const summaryN = words(s.summary);
        const expN = words(exp);
        const edu = words(s.education);
        const skN = words(s.skills);
        const hasAction = action.test(norm(exp));
        const hasEvidence = evidence.test(norm(exp));
        const date = /\b(?:19|20)\d{2}\b|\b(?:atual|presente)\b/.test(norm(exp));
        const goalMatch = !goal.trim() || goal.trim().split(/\s+/).filter(x => x.length > 3).some(x => contains(raw, x));
        const headingCount = Object.keys(s).filter(k => words(s[k]) > 0).length;
        const count = words(raw);
        return finish('resume', 'Avaliação de currículo', [
            row('contact', 'Contato', (email ? 6 : 0) + (phone ? 4 : 0), 10, `E-mail: ${email ? 'identificado' : 'não identificado'}; telefone: ${phone ? 'identificado' : 'não identificado'}.`, 'Inclua meios de contato profissionais e atualizados.'),
            row('summary', 'Resumo profissional', (summaryN ? 5 : 0) + (summaryN >= 15 ? 5 : 0) + (summaryN >= 15 && summaryN <= 100 && goalMatch ? 5 : 0), 15, `Resumo identificado: ${summaryN} palavras.`, 'Inclua um resumo objetivo com área de atuação, conhecimentos e objetivo profissional.'),
            row('experience', first ? 'Projetos e experiências' : 'Experiências profissionais', (expN >= 8 ? 8 : 0) + (hasAction ? 6 : 0) + (date || first && expN >= 20 ? 6 : 0), 20, `${expN} palavras em experiências/projetos; ${hasAction ? 'ação identificada' : 'ação não identificada'}.`, 'Descreva atividades reais, seu papel e período. Projetos, estágio e voluntariado também contam.'),
            row('education', 'Formação e cursos', (edu ? 5 : 0) + (edu >= 5 ? 5 : 0), 10, `Formação: ${edu} palavras detectadas.`, 'Informe sua formação, cursos relevantes e situação de conclusão.'),
            row('skills', 'Competências', (skN ? 5 : 0) + Math.min(10, Math.max(skillsFound.length, skN >= 6 ? 3 : 0) * 2), 15, `${skillsFound.length} competências do catálogo identificadas.`, 'Liste competências reais relacionadas à vaga. O catálogo é limitado e não valida domínio.'),
            row('projects', 'Evidências e portfólio', (words(s.projects) >= 5 ? 6 : 0) + (links ? 4 : 0), 10, `${links ? 'Link identificado' : 'Nenhum link detectado'}; ${words(s.projects)} palavras em projetos.`, 'Se relevante para sua área, apresente projetos, trabalhos ou um link profissional; não invente informações.'),
            row('results', 'Resultados e contexto', (hasEvidence ? 6 : 0) + (hasAction && expN >= 20 ? 4 : 0), 10, `${hasEvidence ? 'Indício de resultado ou contexto quantitativo' : 'Nenhum indicador reconhecido'}.`, 'Quando possível, descreva resultados reais, números verificáveis ou impactos qualitativos.'),
            row('organization', 'Organização textual', (headingCount >= 3 ? 5 : headingCount * 1.5) + (count >= 50 ? 3 : 0) + (raw.includes('\n') ? 2 : 0), 10, `${headingCount} seções reconhecidas e ${count} palavras.`, 'Use títulos de seção claros e texto selecionável. A ferramenta não inspeciona layout visual.')
        ], { skills: skillsFound, level, goal, notes: ['A avaliação é heurística e não valida veracidade, qualidade visual ou compatibilidade com um ATS específico.', 'A nota representa apenas os critérios internos. Seções com títulos não reconhecidos podem reduzir a pontuação.'] });
    }
    function linkedin(d) {
        const h = String(d.headline || ''), a = String(d.about || ''), e = String(d.experience || ''), sk = String(d.skills || ''), p = String(d.projects || ''), ed = String(d.education || ''), goal = String(d.goal || '');
        if (words(h + ' ' + a + ' ' + e + ' ' + sk + ' ' + p + ' ' + ed) < 5)
            throw Error('Preencha pelo menos 5 palavras do perfil.');
        const found = findSkills([h, a, e, sk, p].join(' '));
        const headlineSkills = findSkills(h);
        const stated = sk.split(/[,;\n]/).map(t => t.trim()).filter(Boolean);
        const role = goal.trim() && goal.trim().split(/\s+/).filter(x => x.length > 3).some(x => contains(h, x));
        const extraTerms = stated.filter(t => contains(h, t));
        return finish('linkedin', 'Avaliação do LinkedIn', [
            row('photo', 'Foto — autodeclaração', d.photo ? 5 : 0, 5, d.photo ? 'Presença confirmada pelo usuário.' : 'Não confirmada.', 'Use uma foto se desejar; ela não é obrigatória para ser um bom profissional.'),
            row('cover', 'Capa — autodeclaração', d.cover ? 5 : 0, 5, d.cover ? 'Presença confirmada pelo usuário.' : 'Não confirmada.', 'Uma capa profissional é opcional; pode comunicar sua área.'),
            row('headline', 'Título profissional', (h.trim() ? 8 : 0) + (role ? 5 : 0) + (headlineSkills.length || extraTerms.length ? 5 : 0) + (h.length >= 15 && h.length <= 220 ? 2 : 0), 20, `${h.length} caracteres; ${headlineSkills.length} competências reconhecidas.`, 'Indique o cargo ou área desejada e competências verdadeiras, com linguagem clara.'),
            row('about', 'Seção Sobre', (words(a) >= 10 ? 7 : 0) + (words(a) >= 35 ? 7 : 0) + (action.test(norm(a)) ? 6 : 0), 20, `${words(a)} palavras na seção Sobre.`, 'Apresente trajetória, conhecimentos, exemplos de atuação e objetivo profissional.'),
            row('experience', 'Experiências', (words(e) >= 10 ? 8 : 0) + (action.test(norm(e)) ? 6 : 0) + (evidence.test(norm(e)) || words(e) >= 35 ? 6 : 0), 20, `${words(e)} palavras nas experiências.`, 'Mostre responsabilidades e resultados reais. Projetos e voluntariado podem ser relevantes.'),
            row('skills', 'Competências', Math.min(10, Math.max(stated.length, findSkills(sk).length) * 2), 10, `${stated.length} itens informados.`, 'Inclua competências pertinentes à área e que você possa demonstrar.'),
            row('projects', 'Destaques e projetos', (words(p) >= 3 ? 5 : 0) + (/https?:\/\/|github\.com\//i.test(p) || words(p) >= 12 ? 5 : 0), 10, `${words(p)} palavras nos destaques.`, 'Apresente projetos, certificados ou trabalhos publicados, quando aplicável.'),
            row('recommendations', 'Recomendações', d.recommendations ? 5 : 0, 5, d.recommendations ? 'Presença confirmada pelo usuário.' : 'Não confirmada.', 'Recomendações são opcionais; não compre ou invente referências.'),
            row('education', 'Formação', words(ed) >= 3 ? 5 : words(ed) > 0 ? 2 : 0, 5, `${words(ed)} palavras na formação.`, 'Informe cursos e formação relevantes.')
        ], { skills: found, goal, headlineSuggestion: [goal.trim() || h.trim(), ...stated.slice(0, 5)].filter(Boolean).join(' | ').slice(0, 220), notes: ['Não acessamos o LinkedIn. A foto, capa e recomendações são apenas autodeclarações opcionais; não há julgamento de aparência.', 'O indicador mede completude segundo regras próprias, não visibilidade ou ranking no LinkedIn.'] });
    }
    function match(cv, job, manual = '') {
        if (words(cv) < 3 || words(job) < 3)
            throw Error('Informe o currículo e a descrição da vaga (pelo menos 3 palavras cada).');
        const required = new Map();
        let group = 'unspecified';
        for (const line of String(job).split(/\r?\n/)) {
            const n = norm(line);
            if (/\b(desejaveis?|desejado|diferencia(?:l|is)|opcionais?|nice to have)\b/.test(n))
                group = 'optional';
            else if (/\b(obrigatorios?|requisitos?|essencia(?:l|is)|necessarios?|must have)\b/.test(n))
                group = 'required';
            for (const skill of findSkills(line)) {
                const prev = required.get(skill);
                if (!prev || group === 'required')
                    required.set(skill, group);
            }
        }
        for (const term of String(manual).split(/[,;\n]/).map(x => x.trim()).filter(Boolean)) {
            const known = Object.entries(skills).find(([k, a]) => [k, ...a].some(v => norm(v) === norm(term)));
            const existing = [...required.keys()].find(k => norm(k) === norm(term));
            required.set(known ? known[0] : (existing || term), 'required');
        }
        const list = [...required].map(([name, kind]) => ({ name, kind, found: (Object.hasOwn(skills, name) ? [name, ...skills[name]] : [name]).some(x => contains(cv, x)), weight: kind === 'optional' ? 1 : 2 }));
        const max = list.reduce((s, x) => s + x.weight, 0);
        const value = list.reduce((s, x) => s + (x.found ? x.weight : 0), 0);
        return { type: 'match', title: 'Compatibilidade com vaga', score: max ? Math.round(100 * value / max) : null, max: 100, rows: [], matches: list, skills: list.filter(x => x.found).map(x => x.name), notes: ['Requisitos identificados por catálogo e termos adicionados manualmente. Revise a lista: menções não comprovam domínio e negações podem gerar falsos positivos.', 'Obrigatórios e não classificados valem 2; desejáveis valem 1. O agrupamento depende dos títulos e linhas do anúncio. Não é probabilidade de contratação.'] };
    }
    return { norm, words, contains, findSkills, sections, resume, linkedin, match, skills };
});
