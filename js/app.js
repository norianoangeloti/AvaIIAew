'use strict';
(() => {
    const E = window.AvaEngine, H = window.AvaHistory, $ = (s, root = document) => root.querySelector(s), $$ = (s, root = document) => [...root.querySelectorAll(s)];
    const main = $('#main');
    const KEY = 'ava-iiaew.history.v1';
    const themeKey = 'ava-iiaew.theme';
    const esc = v => String(v ?? '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
    const icons = { dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6"/>', linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7h.01M12 17v-7m0 3a3 3 0 0 1 6 0v4"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', history: '<path d="M3 12a9 9 0 1 1 2.5 6.5M3 5v7h7M12 7v5l3 2"/>', shield: '<path d="m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM9 12l2 2 4-4"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>', moon: '<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/>', upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>', arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', check: '<path d="m5 12 4 4L19 6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>', spark: '<path d="M12 2 9 9l-7 3 7 3 3 7 3-7 7-3-7-3z"/>', trend: '<path d="m3 17 6-6 4 4 8-8m-6 0h6v6"/>', print: '<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM17 12h.01"/>', trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>', save: '<path d="M4 3h13l4 4v14H3V3h1m4 0v7h8V3M7 21v-7h10v7"/>' };
    const ic = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[n] || icons.info}</svg>`;
    $$('[data-icon]').forEach(el => el.innerHTML = ic(el.dataset.icon));
    const sampleCV = `Alex Santos\nalex@example.com | (21) 99999-0000\n\nResumo profissional\nDesenvolvedor júnior focado em aplicações web, com conhecimentos em JavaScript, HTML, CSS, React e PostgreSQL. Busco oportunidades para desenvolver soluções úteis.\n\nExperiência profissional\nAssistente de suporte | Empresa Exemplo | 2024 - 2026\nImplementei rotinas de atendimento e organizei o registro de chamados. Colaborei com a equipe na resolução de problemas técnicos.\n\nFormação acadêmica\nEngenharia de Software — cursando desde 2025.\n\nCompetências\nHTML, CSS, JavaScript, React, Git, PostgreSQL, Python, comunicação.\n\nProjetos\nDesenvolvi um painel web de organização de chamados com dados locais e interface responsiva.`;
    const sampleJob = `Desenvolvedor Full Stack Júnior\nRequisitos obrigatórios:\nHTML5, CSS3, JavaScript, React, Git e PostgreSQL.\nConhecimento em Node.js e TypeScript.\nDiferenciais:\nDocker, AWS e Scrum.`;
    const sampleProfile = { goal: 'Desenvolvedor Full Stack Jr.', headline: 'Desenvolvedor júnior | JavaScript | React', about: 'Sou estudante de Engenharia de Software e desenvolvedor júnior. Desenvolvi aplicações web com HTML, CSS e JavaScript, e colaborei em projetos de suporte técnico. Busco uma oportunidade para aplicar conhecimentos de React e PostgreSQL e aprender com uma equipe.', experience: 'Assistente de suporte, 2024 a 2026. Organizei o registro de 120 chamados e participei da resolução de problemas técnicos.', skills: 'JavaScript, React, HTML, CSS, Git, PostgreSQL', projects: 'Painel de chamados com interface responsiva. https://github.com/exemplo', education: 'Engenharia de Software — cursando', photo: true, cover: true, recommendations: false };
    let lastResume = '', current = null, toastTimer;
    const drafts = {};
    let history = [];
    let storageAvailable = true, historyRecovered = false;
    try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                history = H.normalizeHistory(parsed);
                historyRecovered = !Array.isArray(parsed) || history.length < Math.min(parsed.length, H.MAX_HISTORY);
            } catch {
                historyRecovered = true;
            }
        }
    }
    catch {
        storageAvailable = false;
    }
    function persist() { try {
        localStorage.setItem(KEY, JSON.stringify(history));
        storageAvailable = true;
        return true;
    }
    catch {
        storageAvailable = false;
        return false;
    } }
    function notify(s) { const t = $('#toast'); t.textContent = s; t.className = 'toast-visible'; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = ''; t.textContent = ''; }, 3500); }
    const fmt = d => new Date(d).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
    const typeName = { resume: 'Currículo', linkedin: 'LinkedIn', match: 'Vaga' };
    const routeName = { dashboard: 'Visão geral', curriculo: 'Avaliar currículo', linkedin: 'Avaliar LinkedIn', vagas: 'Match de vagas', historico: 'Meu histórico', privacidade: 'Privacidade e método' };
    function theme(t) { document.documentElement.dataset.theme = t; $('#theme').innerHTML = ic(t === 'light' ? 'moon' : 'sun'); try {
        localStorage.setItem(themeKey, t);
    }
    catch { } }
    let initial = 'dark';
    try {
        initial = localStorage.getItem(themeKey) === 'light' ? 'light' : 'dark';
    }
    catch { }
    theme(initial);
    $('#theme').onclick = () => theme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
    function closeMenu() { $('#sidebar').classList.remove('open'); $('#overlay').hidden = true; $('#menu').setAttribute('aria-expanded', 'false'); }
    $('#menu').onclick = () => { const open = $('#sidebar').classList.toggle('open'); $('#overlay').hidden = !open; $('#menu').setAttribute('aria-expanded', String(open)); };
    $('#overlay').onclick = closeMenu;
    document.addEventListener('keydown', e => { if (e.key === 'Escape')
        closeMenu(); });
    const page = (tag, title, desc, action = '') => `<div class="page-head"><div><div class="eyebrow">${tag}</div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`;
    const notice = (t, w = false) => `<div class="notice ${w ? 'warn' : ''}">${ic(w ? 'info' : 'shield')}<span>${t}</span></div>`;
    const btn = (label, attrs = '', icon = '', cls = '') => `<button type="button" class="button ${cls}" ${attrs}>${icon ? ic(icon) : ''}${label}</button>`;
    const field = (id, label, placeholder = '', type = 'text', help = '') => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" placeholder="${placeholder}" maxlength="250" autocomplete="off">${help ? `<small>${help}</small>` : ''}</div>`;
    const area = (id, label, placeholder = '', large = false, help = '') => `<div class="field"><label for="${id}">${label}</label><textarea id="${id}" name="${id}" class="${large ? 'large' : ''}" placeholder="${placeholder}" maxlength="60000" spellcheck="false"></textarea>${help ? `<small>${help}</small>` : ''}</div>`;
    const check = (id, label) => `<label class="check"><input type="checkbox" id="${id}" name="${id}">${label}</label>`;
    const submit = (label) => `<div class="actions"><button class="button primary" type="submit">${ic('spark')}${label}</button>${btn('Preencher exemplo', 'data-demo', 'file', 'ghost')}</div><p class="error" role="alert" id="form-error"></p>`;
    const resultDiv = '<section class="result" id="result" aria-live="polite" tabindex="-1"></section>';
    const tips = (heading, items) => `<aside class="panel tips"><div class="tile-icon purple">${ic('info')}</div><h2>${heading}</h2><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>${notice('A pontuação é um indicador interno. Nenhuma avaliação garante contratação.')}</aside>`;
    function stat(label, value, hint, icon, color) { return `<article class="stat"><div class="tile-icon ${color}">${ic(icon)}</div><small>${label}</small><div class="value">${value}</div><span class="hint">${hint}</span></article>`; }
    function dashboard() { const latest = t => history.find(x => x.type === t); const scores = history.filter(x => x.type === 'match' && x.score !== null); const average = scores.length ? Math.round(scores.reduce((s, x) => s + x.score, 0) / scores.length) + '%' : '—'; const val = t => latest(t)?.score != null ? `${Math.round(latest(t).score * 10) / 10}/100` : '—'; const tool = (route, icon, title, text, color) => `<a class="tool-card" href="#${route}"><div class="tile-icon ${color}">${ic(icon)}</div><h3>${title}</h3><p>${text}</p><span class="arrow inline">Começar ${ic('arrow')}</span></a>`; main.innerHTML = `<section class="hero"><div><div class="eyebrow">SEU PRÓXIMO PASSO COMEÇA AQUI</div><h1>Seu talento merece<br>ser <span class="accent">encontrado.</span></h1><p>Avalie seu currículo, fortaleça sua presença profissional e descubra competências em comum com vagas de emprego. Tudo com critérios claros e sem enviar seus documentos a um servidor.</p><div class="actions"><a class="button primary" href="#curriculo">${ic('file')} Avaliar meu currículo</a><a class="button ghost" href="#vagas">Comparar uma vaga ${ic('arrow')}</a></div></div><div class="hero-art" aria-hidden="true"><div class="hero-ring"></div><div class="hero-ring"></div><div class="hero-mark">${ic('trend')}</div><span class="hero-spark">✦</span><span class="hero-spark second">✦</span></div></section><div class="grid stats">${stat('Último currículo', val('resume'), 'Avaliações salvas', 'file', '')}${stat('Último LinkedIn', val('linkedin'), 'Completude do perfil', 'linkedin', 'purple')}${stat('Match médio', average, 'Vagas salvas', 'target', 'green')}${stat('Diagnósticos salvos', history.length, 'Somente neste navegador', 'history', 'amber')}</div><h2 class="section-title">Ferramentas para sua carreira</h2><div class="grid three">${tool('curriculo', 'file', 'Avaliador de currículo', 'Identifique seções, competências e oportunidades de melhoria.', '')}${tool('linkedin', 'linkedin', 'Avaliador de LinkedIn', 'Revise seu título, Sobre, experiências e destaques.', 'purple')}${tool('vagas', 'target', 'Match de vagas', 'Compare requisitos e descubra termos que ainda não aparecem no currículo.', 'green')}</div><h2 class="section-title">Sua evolução</h2><div class="grid two"><section class="panel"><h3>Pontuações recentes</h3>${chart()}</section><section class="panel"><h3>Últimos diagnósticos</h3><div class="history-list" style="margin-top:14px">${history.length ? history.slice(0, 3).map(historyItem).join('') : `<div class="empty">${ic('history')}<p>Você ainda não salvou nenhuma análise.</p><a href="#curriculo" class="button small">Começar agora</a></div>`}</div></section></div>`; bindHistory(); }
    function chart() { const arr = history.slice(0, 8).reverse().filter(x => x.score !== null); if (!arr.length)
        return `<div class="empty">${ic('trend')}<p>Salve avaliações para acompanhar sua evolução.</p></div>`; const W = 480, H = 185; const pts = arr.map((r, i) => [arr.length === 1 ? 240 : 45 + i * 390 / (arr.length - 1), 150 - r.score * 1.25]); return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pontuações recentes: ${arr.map(x => Math.round(x.score)).join(', ')}">${[0, 25, 50, 75, 100].map(n => `<path d="M36 ${150 - n * 1.25}H452" stroke="var(--line)"/><text x="29" y="${154 - n * 1.25}" font-size="10" text-anchor="end" fill="var(--muted)">${n}</text>`).join('')}<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2"/>${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="var(--accent)"/><text x="${x}" y="169" fill="var(--muted)" text-anchor="middle" font-size="10">${i + 1}</text>`).join('')}</svg><small>Ordem das últimas avaliações salvas; tipos diferentes não são diretamente comparáveis.</small>`; }
    function resumePage() { main.innerHTML = page('DIAGNÓSTICO PROFISSIONAL', 'Avalie seu currículo', 'Veja quais informações estão presentes e receba sugestões práticas para melhorar.') + `<div class="form-layout"><form id="eval-form" class="panel form-panel"><h2>Seu currículo</h2><div class="grid two">${field('goal', 'Cargo desejado (opcional)', 'Ex.: Desenvolvedor Full Stack Jr.')}<div class="field"><label for="level">Momento profissional</label><select id="level" name="level"><option value="junior">Júnior / recolocação</option><option value="first">Primeiro emprego</option><option value="experienced">Profissional experiente</option></select></div></div><div class="upload" id="drop-zone">${ic('upload')}<b>Importar currículo</b><small>PDF com texto selecionável ou TXT · até 10 MB e 60.000 caracteres</small><input type="file" id="cv-file" accept=".pdf,.txt,application/pdf,text/plain" aria-label="Selecionar currículo"><small id="file-status" role="status">Você também pode colar o texto abaixo.</small></div>${area('cv', 'Conteúdo do currículo', 'Cole aqui seu currículo, mantendo os títulos das seções...', true, 'Revise o texto extraído antes de analisar. Você pode remover dados pessoais.')}${submit('Analisar currículo')}</form>${tips('O que verificamos', ['Contato, resumo profissional e formação.', 'Experiências, projetos e indícios de resultados.', 'Competências e organização textual.', 'Não avaliamos aparência, idade ou dados sensíveis.'])}</div>${resultDiv}`; bindForm('curriculo', () => E.resume($('#cv').value, $('#level').value, $('#goal').value), () => { $('#cv').value = sampleCV; $('#goal').value = 'Desenvolvedor Full Stack Jr.'; $('#level').value = 'junior'; }); bindImport(); }
    function linkedinPage() { main.innerHTML = page('POSICIONAMENTO PROFISSIONAL', 'Avalie seu LinkedIn', 'Copie as seções do seu perfil. Não precisamos de login, senha ou acesso à sua conta.') + `<div class="form-layout"><form id="eval-form" class="panel form-panel"><h2>Informações do perfil</h2>${field('goal', 'Cargo ou área desejada', 'Ex.: Analista de suporte')}${field('headline', 'Título profissional', 'Ex.: Desenvolvedor | React | JavaScript')}${area('about', 'Seção Sobre', 'Cole seu resumo profissional...')}${area('experience', 'Experiências e atividades', 'Cole suas experiências, estágio ou voluntariado...')}${area('skills', 'Competências', 'Separe por vírgulas: JavaScript, Excel, Atendimento...')}${area('projects', 'Destaques e projetos', 'Informe links e descrições de trabalhos...')}${area('education', 'Formação e cursos', 'Informe sua formação...')}<div class="divider"></div><span class="field-label">Itens do perfil (autodeclaração opcional)</span>${check('photo', 'Possuo foto de perfil')}${check('cover', 'Possuo imagem de capa')}${check('recommendations', 'Possuo recomendações profissionais')}${submit('Analisar perfil')}</form>${tips('Perfil mais completo', ['Título que comunica sua área de atuação.', 'Seção Sobre com trajetória e objetivo.', 'Experiências com exemplos e resultados reais.', 'Competências, formação e destaques relevantes.', 'Foto, capa e recomendações são autodeclaradas; nenhuma imagem é analisada.'])}</div>${resultDiv}`; bindForm('linkedin', () => E.linkedin(Object.fromEntries($$('input,textarea', $('#eval-form')).map(x => [x.name, x.type === 'checkbox' ? x.checked : x.value]))), () => { Object.entries(sampleProfile).forEach(([k, v]) => { const el = $('#' + k); if (el.type === 'checkbox')
        el.checked = v;
    else
        el.value = v; }); }); }
    function matchPage() { main.innerHTML = page('COMPATIBILIDADE DE VAGAS', 'Encontre seu próximo match', 'Compare as competências mencionadas no seu currículo com os requisitos de uma oportunidade.') + `<div class="form-layout"><form id="eval-form" class="panel form-panel"><h2>Currículo × vaga</h2>${area('cv', 'Texto do currículo', 'Cole seu currículo...', true)}${lastResume ? btn('Usar último currículo desta sessão', 'id="reuse-cv"', 'file', 'ghost') : ''}${area('job', 'Descrição da vaga', 'Cole os requisitos da vaga...', true, 'Separe requisitos obrigatórios e diferenciais em linhas quando possível.')}${area('manual', 'Outros requisitos obrigatórios (opcional)', 'Ex.: NR-10, atendimento telefônico, SAP', '', 'Separe por vírgulas. Use para termos fora do catálogo ou correções.')}${submit('Comparar competências')}</form>${tips('Como funciona', ['Reconhecemos competências e sinônimos em um catálogo local.', 'Obrigatórios e não classificados valem 2; desejáveis valem 1.', 'Você pode inserir requisitos adicionais manualmente.', 'Termo não encontrado não significa que você não possui a competência.'])}</div>${resultDiv}`; bindForm('vagas', () => E.match($('#cv').value, $('#job').value, $('#manual').value), () => { $('#cv').value = sampleCV; $('#job').value = sampleJob; $('#manual').value = ''; }); if ($('#reuse-cv'))
        $('#reuse-cv').onclick = () => { $('#cv').value = lastResume; saveDraft('vagas'); }; }
    function saveDraft(route) { const form = $('#eval-form'); if (form)
        drafts[route] = Object.fromEntries($$('input:not([type=file]),textarea,select', form).map(x => [x.name, x.type === 'checkbox' ? x.checked : x.value])); }
    function bindForm(route, run, demo) { const form = $('#eval-form'); Object.entries(drafts[route] || {}).forEach(([k, v]) => { const el = form.elements.namedItem(k); if (el) {
        if (el.type === 'checkbox')
            el.checked = v;
        else
            el.value = v;
    } }); form.addEventListener('input', () => saveDraft(route)); form.addEventListener('change', () => saveDraft(route)); $('[data-demo]', form).onclick = () => { demo(); saveDraft(route); $('#form-error').textContent = ''; notify('Exemplo fictício preenchido.'); }; form.onsubmit = e => { e.preventDefault(); $('#form-error').textContent = ''; try {
        const r = run();
        if (route === 'curriculo')
            lastResume = $('#cv').value;
        current = { ...r, id: globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2), createdAt: new Date().toISOString() };
        showResult(current);
        saveDraft(route);
    }
    catch (err) {
        $('#form-error').textContent = err.message;
    } }; }
    async function importFile(file) { if (!file)
        return; const status = $('#file-status'); if (!status)
        return; status.textContent = 'Lendo arquivo…'; try {
        if (file.size > 10 * 1024 * 1024)
            throw Error('Arquivo maior que 10 MB.');
        let text;
        if (/\.txt$/i.test(file.name) || file.type === 'text/plain')
            text = await file.text();
        else if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') {
            let lib;
            try {
                lib = await import(new URL('vendor/pdf.min.mjs', document.baseURI).href);
            }
            catch {
                throw Error('Não foi possível carregar o leitor de PDF. Tente novamente ou cole o texto do documento abaixo.');
            }
            lib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', new URL('js/app.js', document.baseURI)).href;
            const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false, cMapUrl: new URL('vendor/cmaps/', document.baseURI).href, cMapPacked: true, standardFontDataUrl: new URL('vendor/standard_fonts/', document.baseURI).href }).promise;
            try {
                if (doc.numPages > 50)
                    throw Error('Limite de 50 páginas.');
                const pages = [];
                for (let i = 1; i <= doc.numPages; i++) {
                    const p = await doc.getPage(i);
                    const c = await p.getTextContent();
                    pages.push(c.items.map(x => x.str + (x.hasEOL ? '\n' : ' ')).join(''));
                }
                text = pages.join('\n\n');
            }
            finally {
                await doc.destroy();
            }
        }
        else
            throw Error('Selecione um PDF ou TXT.');
        if (!$('#cv') || !status.isConnected)
            return;
        $('#cv').value = H.importedText(text);
        saveDraft('curriculo');
        status.textContent = 'Texto importado. Confira a organização antes de avaliar.';
    }
    catch (err) {
        status.textContent = err.message;
        notify('Não foi possível importar. Veja a orientação no formulário.');
    } }
    function bindImport() { const input = $('#cv-file'), drop = $('#drop-zone'); input.onchange = () => importFile(input.files[0]); drop.ondragover = e => { e.preventDefault(); drop.classList.add('drag'); }; drop.ondragleave = () => drop.classList.remove('drag'); drop.ondrop = e => { e.preventDefault(); drop.classList.remove('drag'); importFile(e.dataTransfer.files[0]); }; }
    const color = (v) => v >= 80 ? 'var(--good)' : v >= 50 ? 'var(--warn)' : 'var(--bad)';
    function scoreDisplay(r) { return r.score === null ? '—' : `${Math.round(r.score * 10) / 10}${r.type === 'match' ? '%' : ''}`; }
    function showResult(r, scroll = true) { const target = $('#result'); if (!target)
        return; const percent = r.score ?? 0; const title = r.score === null ? 'Nenhum requisito reconhecido' : r.score >= 80 ? 'Boa cobertura dos critérios' : r.score >= 50 ? 'Há pontos para revisar' : 'Há oportunidades de melhoria'; const rows = r.rows || []; const matches = r.matches || []; target.innerHTML = `<section class="panel"><div class="result-summary"><div class="score-ring" style="--percent:${Math.min(100, Math.max(0, percent))}%;--ring-color:${color(percent)}"><div><b>${scoreDisplay(r)}</b><small>${r.type === 'match' ? 'correspondência' : 'de 100 pontos'}</small></div></div><div class="summary-text"><div class="eyebrow">RESULTADO DA ANÁLISE</div><h2>${title}</h2><p>${r.type === 'match' ? `${matches.filter(x => x.found).length} de ${matches.length} termos identificados aparecem no currículo.` : 'Veja como a pontuação foi calculada e priorize as melhorias.'}</p><small>Indicador próprio, sem IA generativa e sem previsão de contratação.</small></div><div class="actions">${btn('Salvar análise', 'id="save-result"', 'save', 'primary')}${btn('Imprimir / PDF', 'id="print-result"', 'print')}</div></div></section>${r.type === 'match' ? `<section class="panel"><h2>Requisitos identificados</h2><div class="match-row muted"><b>Competência</b><b>Classificação</b><b>No currículo</b></div>${matches.length ? matches.map(x => `<div class="match-row"><strong>${esc(x.name)}</strong><span>${{ optional: 'Desejável', required: 'Obrigatório', unspecified: 'Não classificado' }[x.kind] || 'Não classificado'} · ${x.weight} pt</span><span class="${x.found ? 'good' : 'warn-text'}">${x.found ? 'Encontrado' : 'Não encontrado'}</span></div>`).join('') : '<p class="muted">Acrescente requisitos manualmente para comparar.</p>'}</section><section class="panel"><h2>Próximos passos</h2><div class="recommend">${matches.filter(x => !x.found).map(x => `<div class="rec"><b>${esc(x.name)}</b><p>Verifique se possui esta competência. Se possuir, descreva evidências reais; caso contrário, considere estudá-la.</p></div>`).join('') || '<p class="muted">Nenhuma lacuna detectada entre os termos reconhecidos.</p>'}</div></section>` : `<div class="grid two"><section class="panel"><h2>Critérios avaliados</h2><div class="criteria" style="margin-top:16px">${rows.map(x => `<div class="criterion"><div class="criterion-top"><b>${esc(x.label)}</b><span>${x.score}/${x.max}</span></div><div class="bar"><span style="width:${x.score / x.max * 100}%;background:${color(x.score / x.max * 100)}"></span></div><p>${esc(x.why)}</p></div>`).join('')}</div></section><section class="panel"><h2>Recomendações</h2><div class="recommend">${rows.filter(x => x.score < x.max).sort((a, b) => (b.max - b.score) - (a.max - a.score)).map(x => `<div class="rec"><b>${esc(x.label)} · ${Math.round((x.max - x.score) * 10) / 10} pontos possíveis</b><p>${esc(x.tip)}</p></div>`).join('') || '<p class="good">Todos os critérios internos foram atendidos.</p>'}</div>${r.headlineSuggestion ? `<div class="divider" style="margin:18px 0"></div><h3>Modelo de título</h3><p class="rec" id="headline-suggest">${esc(r.headlineSuggestion)}</p>${btn('Copiar modelo', 'id="copy-headline"', '', 'small')}` : ''}</section></div>`}<section class="panel"><h3>Competências reconhecidas</h3><div class="chip-list" style="margin-top:12px">${(r.skills || []).map(x => `<span class="chip ok">${esc(x)}</span>`).join('') || '<span class="muted">Nenhuma competência do catálogo identificada.</span>'}</div><ul class="note-list">${r.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`; const save = $('#save-result'); if (history.some(x => x.id === r.id)) {
        save.disabled = true;
        save.textContent = 'Análise salva';
    } save.onclick = () => { if (!confirm('Salvar somente o diagnóstico neste navegador? O texto original não será salvo. Outros usuários deste navegador podem ver o histórico.'))
        return; const previous = history.slice(); history = H.normalizeHistory([r, ...history]); if (!persist()) {
        history = previous;
        notify('Não foi possível salvar no navegador.');
        return;
    } save.disabled = true; save.textContent = 'Análise salva'; notify('Diagnóstico salvo localmente.'); }; $('#print-result').onclick = () => printResult(r); if ($('#copy-headline'))
        $('#copy-headline').onclick = async () => { try {
            await navigator.clipboard.writeText(r.headlineSuggestion);
            notify('Modelo copiado.');
        }
        catch {
            notify('Selecione e copie o texto manualmente.');
        } }; if (scroll) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } }
    function printResult(r) { const rows = r.rows || []; const matches = r.matches || []; $('#print-area').innerHTML = `<div class="print-head"><h1>AvaIIAew</h1><p>Relatório de diagnóstico profissional · ${esc(fmt(r.createdAt))}</p></div><h2>${esc(r.title)} — ${scoreDisplay(r)}${r.type !== 'match' ? '/100' : ''}</h2>${rows.length ? `<table><thead><tr><th>Critério</th><th>Pontos</th><th>Observação / sugestão</th></tr></thead><tbody>${rows.map(x => `<tr><td>${esc(x.label)}</td><td>${x.score}/${x.max}</td><td>${esc(x.why)} ${esc(x.tip)}</td></tr>`).join('')}</tbody></table>` : ''}${matches.length ? `<table><thead><tr><th>Termo</th><th>Classificação</th><th>Resultado</th></tr></thead><tbody>${matches.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.kind)}</td><td>${x.found ? 'Encontrado' : 'Não encontrado'}</td></tr>`).join('')}</tbody></table>` : ''}<h2>Competências</h2><p>${esc((r.skills || []).join(', ') || 'Nenhuma reconhecida')}</p><h2>Limitações</h2><ul>${r.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="print-foot">Projeto educacional independente. A pontuação não é de um ATS comercial nem representa probabilidade de contratação.</p>`; window.print(); }
    function historyItem(r) { return `<div class="history-item"><div class="tile-icon">${ic(r.type === 'match' ? 'target' : r.type === 'linkedin' ? 'linkedin' : 'file')}</div><div class="info"><b>${typeName[r.type]}</b><br><small>${esc(fmt(r.createdAt))}</small></div><span class="score">${scoreDisplay(r)}${r.type !== 'match' ? '/100' : ''}</span><div class="actions">${btn('Ver', `data-view="${esc(r.id)}"`, '', 'small')}${btn('Excluir', `data-delete="${esc(r.id)}" aria-label="Excluir análise"`, 'trash', 'small danger')}</div></div>`; }
    function bindHistory() { $$('[data-view]').forEach(b => b.onclick = () => { const r = history.find(x => x.id === b.dataset.view); if (!r)
        return; if (location.hash !== '#historico') {
        location.hash = 'historico';
        setTimeout(() => showResult(r), 50);
    }
    else
        showResult(r); }); $$('[data-delete]').forEach(b => b.onclick = () => { if (!confirm('Excluir esta avaliação?'))
        return; const old = history.slice(); history = history.filter(x => x.id !== b.dataset.delete); if (!persist()) {
        history = old;
        notify('Não foi possível excluir.');
        return;
    } route(); notify('Análise excluída.'); }); }
    function historyPage() { main.innerHTML = page('ACOMPANHAMENTO', 'Meu histórico', 'Consulte avaliações salvas neste navegador e acompanhe seus próximos passos.', history.length ? btn('Excluir todo o histórico', 'id="clear-history"', 'trash', 'danger') : '') + `<section class="panel"><div class="history-list">${history.length ? history.map(historyItem).join('') : `<div class="empty">${ic('history')}<h3>Nenhuma avaliação salva</h3><p>Faça um diagnóstico e escolha salvar o resultado.</p><a class="button primary" href="#curriculo">Avaliar currículo</a></div>`}</div></section>${resultDiv}`; bindHistory(); if ($('#clear-history'))
        $('#clear-history').onclick = () => { if (!confirm('Excluir permanentemente todos os diagnósticos salvos neste navegador?'))
            return; const old = history; history = []; if (!persist()) {
            history = old;
            notify('Não foi possível excluir.');
            return;
        } historyPage(); notify('Histórico excluído.'); }; }
    function privacy() { main.innerHTML = page('TRANSPARÊNCIA', 'Privacidade e método', 'Entenda o que o AvaIIAew avalia, como calcula as notas e quais dados ficam no dispositivo.') + `<section class="panel prose"><h2>Dados locais, sob seu controle</h2><p>O texto dos currículos, perfis e vagas é processado no navegador. O aplicativo não envia documentos para servidores e não utiliza telemetria. Rascunhos ficam apenas na memória da sessão até recarregar ou usar o botão abaixo. O histórico é opcional, guarda os resultados e termos reconhecidos, não o texto original, e pode ser apagado a qualquer momento. Não há criptografia do armazenamento local: evite salvar em computadores compartilhados.</p><h2>Método de avaliação</h2><p>O currículo e o perfil são avaliados por critérios determinísticos e pontuações cuja soma é 100. O sistema reconhece títulos de seções, padrões e palavras-chave. Foto, capa e recomendações são autodeclarações opcionais, não avaliações visuais. O match de vagas calcula a proporção ponderada dos termos encontrados; obrigatórios e não classificados têm peso 2, desejáveis peso 1. Quando nenhum termo é reconhecido, não há nota.</p><h2>Limitações importantes</h2><ul><li>Não utiliza IA generativa, não acessa o LinkedIn e não é um ATS comercial.</li><li>Não verifica a veracidade de informações, a qualidade visual de um PDF ou a experiência real.</li><li>O catálogo de competências é limitado; sinônimos, negações e seções diferentes podem causar erros.</li><li>A importação aceita PDFs com texto selecionável de até 50 páginas. PDFs digitalizados exigem OCR externo ou texto colado. O limite do texto importado é de 60.000 caracteres.</li><li>Não há sincronização, login ou garantia de contratação. Não use a nota como decisão de seleção.</li></ul><h2>Controle de dados</h2><div class="actions">${btn('Limpar rascunhos da sessão', 'id="clear-drafts"', 'trash')}${btn('Apagar histórico local', 'id="privacy-clear"', 'trash', 'danger')}</div></section>`; $('#clear-drafts').onclick = () => { for (const k of Object.keys(drafts))
        delete drafts[k]; lastResume = ''; current = null; $('#print-area').replaceChildren(); notify('Rascunhos da sessão limpos.'); }; $('#privacy-clear').onclick = () => { if (confirm('Apagar todas as avaliações salvas?')) {
        const old = history;
        history = [];
        if (!persist()) {
            history = old;
            notify('Não foi possível excluir.');
        }
        else
            notify('Histórico apagado.');
    } }; }
    function route() { const r = location.hash.slice(1) || 'dashboard'; const actual = Object.hasOwn(routeName, r) ? r : 'dashboard'; closeMenu(); $$('[data-route]').forEach(a => { const active = a.dataset.route === actual; a.classList.toggle('active', active); if (active)
        a.setAttribute('aria-current', 'page');
    else
        a.removeAttribute('aria-current'); }); $('#crumb').textContent = routeName[actual]; document.title = `${routeName[actual]} · AvaIIAew`; ({ dashboard, curriculo: resumePage, linkedin: linkedinPage, vagas: matchPage, historico: historyPage, privacidade: privacy })[actual](); window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
    window.addEventListener('hashchange', route);
    route();
    if (!storageAvailable)
        notify('Armazenamento local indisponível. Você ainda pode analisar documentos.');
    else if (historyRecovered)
        notify('O histórico continha registros inválidos. As avaliações válidas foram preservadas.');
})();
