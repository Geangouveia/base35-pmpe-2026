import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{r as t,t as n}from"./vendor-react-i4ilBXWJ.js";import{n as r}from"./questions-bank-DT5IEUEp.js";import{Vt as i,et as a,r as o}from"./vendor-icons-ui-Dtwfs4Rz.js";import{dn as s}from"./index-Cv7MPoKJ.js";var c=e(t(),1),l=n(),u=({isOpen:e,onClose:t,questions:n,initialSimuladoId:u=`caderno_pmpe_estatuto`,userName:d=`Aluno Militar`})=>{let[f,p]=(0,c.useState)(u),[m,h]=(0,c.useState)(30),[g,_]=(0,c.useState)(!1),[v,y]=(0,c.useState)(!0);if(!e)return null;let b=()=>{let e=[];return e=f===`all`?[...n]:f===`caderno_extra_200_base35`?n.filter(e=>e.simuladoOrigem===`caderno_extra_200_base35`||e.id.startsWith(`base35_extra200_`)):f===`caderno_200_base35`?n.filter(e=>e.simuladoOrigem===`caderno_200_base35`||e.id.startsWith(`base35_200_`)):f===`caderno_pmpe_estatuto`?n.filter(e=>e.categoryId===`legislacao_pmpe`||e.topicoEdital&&e.topicoEdital.includes(`Estatuto`)||e.materiaNome&&e.materiaNome.includes(`PMPE`)):f===`caderno_direitos_humanos`?n.filter(e=>e.categoryId===`humanos_leis`||e.topicoEdital&&(e.topicoEdital.includes(`Direitos Humanos`)||e.topicoEdital.includes(`Pacto`))):f===`caderno_leg_extravagante`?n.filter(e=>e.categoryId===`legislacao_extravagante`||e.simuladoOrigem&&e.simuladoOrigem.includes(`Extravagante`)):f===`caderno_rlm_probabilidade`?n.filter(e=>e.categoryId===`raciocinio`||e.simuladoOrigem&&e.simuladoOrigem.includes(`Probabilidade`)):f===`caderno_const_pmpe`?n.filter(e=>e.categoryId===`constitucional`):f===`caderno_portugues_aocp`?n.filter(e=>e.categoryId===`portugues`):f===`caderno_informatica`?n.filter(e=>e.categoryId===`informatica`):f===`caderno_historia_pe`?n.filter(e=>e.categoryId===`historia_pe`):f===`caderno_600_ineditas_edital`?n.filter(e=>e.simuladoOrigem===`Caderno Oficial Edital AOCP 100 Inéditas`):f===`caderno_100_portugues_aocp`?n.filter(e=>e.categoryId===`portugues`&&e.id.startsWith(`port_inedita_100`)):f===`caderno_100_historia_pe_aocp`?n.filter(e=>e.categoryId===`historia_pe`&&e.id.startsWith(`hist_pe_inedita_100`)):f===`caderno_100_rlm_aocp`?n.filter(e=>e.categoryId===`raciocinio`&&e.id.startsWith(`rlm_inedita_100`)):f===`caderno_100_informatica_aocp`?n.filter(e=>e.categoryId===`informatica`&&e.id.startsWith(`info_inedita_100`)):f===`caderno_100_constitucional_aocp`?n.filter(e=>e.categoryId===`constitucional`&&e.id.startsWith(`const_inedita_100`)):f===`caderno_100_humanos_leis_aocp`?n.filter(e=>e.categoryId===`humanos_leis`&&e.id.startsWith(`humanos_leis_inedita_100`)):f===`caderno_100_leg_extravagante_aocp`?n.filter(e=>e.categoryId===`legislacao_extravagante`&&e.id.startsWith(`leg_ext_inedita_100`)):f===`caderno_100_legislacao_pmpe_aocp`?n.filter(e=>e.categoryId===`legislacao_pmpe`&&e.id.startsWith(`leg_pmpe_inedita_100`)):n.filter(e=>e.simuladoOrigem===f),e.length===0&&(e=n.slice(0,50)),e.slice(0,m)};return(0,l.jsx)(`div`,{style:{position:`fixed`,inset:0,zIndex:9999,background:`rgba(5, 10, 7, 0.88)`,backdropFilter:`blur(16px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`1rem`},children:(0,l.jsxs)(`div`,{style:{width:`100%`,maxWidth:`680px`,background:`linear-gradient(145deg, #131b15 0%, #0c120e 100%)`,border:`1.5px solid rgba(56, 189, 248, 0.4)`,borderRadius:`24px`,boxShadow:`0 25px 60px rgba(0, 0, 0, 0.8), 0 0 35px rgba(56, 189, 248, 0.2)`,display:`flex`,flexDirection:`column`,overflow:`hidden`},children:[(0,l.jsxs)(`div`,{style:{padding:`1.25rem 1.75rem`,background:`rgba(18, 28, 22, 0.95)`,borderBottom:`1px solid rgba(56, 189, 248, 0.25)`,display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,l.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.75rem`},children:[(0,l.jsx)(`div`,{style:{width:`42px`,height:`42px`,borderRadius:`12px`,background:`linear-gradient(135deg, #0284c7 0%, #0369a1 100%)`,display:`flex`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 0 15px rgba(2, 132, 199, 0.4)`},children:(0,l.jsx)(i,{size:22,color:`#ffffff`})}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`h3`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:900,color:`#f8fafc`},children:`Gerador de Caderno em PDF`}),(0,l.jsx)(`p`,{style:{margin:0,fontSize:`0.8rem`,color:`#7dd3fc`},children:`Baixe e imprima listas de questões com cartão-resposta oficial`})]})]}),(0,l.jsx)(`button`,{type:`button`,onClick:t,style:{width:`36px`,height:`36px`,borderRadius:`10px`,background:`rgba(255, 255, 255, 0.06)`,border:`1px solid rgba(255, 255, 255, 0.15)`,color:`#94a3b8`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`},children:(0,l.jsx)(o,{size:18})})]}),(0,l.jsxs)(`div`,{style:{padding:`1.5rem`,display:`flex`,flexDirection:`column`,gap:`1.25rem`},children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`label`,{style:{display:`block`,fontSize:`0.82rem`,fontWeight:800,color:`#e2e8f0`,marginBottom:`0.5rem`,textTransform:`uppercase`},children:`Escolha a Matéria / Caderno:`}),(0,l.jsxs)(`select`,{value:f,onChange:e=>p(e.target.value),style:{width:`100%`,padding:`0.8rem 1rem`,background:`rgba(24, 34, 27, 0.9)`,border:`1px solid rgba(56, 189, 248, 0.4)`,borderRadius:`12px`,color:`#ffffff`,fontSize:`0.92rem`,outline:`none`},children:[(0,l.jsx)(`option`,{value:`caderno_100_leg_extravagante_aocp`,children:`🚨 100 Inéditas: Legislação Extravagante AOCP`}),(0,l.jsx)(`option`,{value:`caderno_100_legislacao_pmpe_aocp`,children:`🛡️ 100 Inéditas: Legislação da PMPE (Estatuto & LC 108)`}),(0,l.jsx)(`option`,{value:`caderno_pmpe_estatuto`,children:`🛡️ Legislação da PMPE & Estatuto (Acervo Completo)`}),(0,l.jsx)(`option`,{value:`caderno_direitos_humanos`,children:`🕊️ Direitos Humanos & Pacto de São José (200 Questões)`}),(0,l.jsx)(`option`,{value:`caderno_leg_extravagante`,children:`🚨 Legislação Extravagante (Acervo Completo)`}),(0,l.jsx)(`option`,{value:`caderno_rlm_probabilidade`,children:`🧠 RLM & Probabilidade com Passo a Passo (250 Questões)`}),(0,l.jsx)(`option`,{value:`caderno_const_pmpe`,children:`⚖️ Direito Constitucional & Art. 144 (160 Questões)`}),(0,l.jsx)(`option`,{value:`caderno_portugues_aocp`,children:`📖 Língua Portuguesa AOCP (250 Questões)`}),(0,l.jsx)(`option`,{value:`caderno_informatica`,children:`💻 Noções de Informática PMPE (300 Questões)`}),(0,l.jsx)(`option`,{value:`caderno_historia_pe`,children:`🦁 História de Pernambuco`}),(0,l.jsx)(`option`,{value:`nuce_completo`,children:`🎯 Simulado Completo PMPE (60 Questões)`}),(0,l.jsx)(`option`,{value:`all`,children:`⭐ Acervo Geral (Todas as Disciplinas)`})]})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`label`,{style:{display:`block`,fontSize:`0.82rem`,fontWeight:800,color:`#e2e8f0`,marginBottom:`0.5rem`,textTransform:`uppercase`},children:`Quantidade de Questões para o PDF:`}),(0,l.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(4, 1fr)`,gap:`0.6rem`},children:[15,30,60,100].map(e=>(0,l.jsxs)(`button`,{type:`button`,onClick:()=>{s.playClick(),h(e)},style:{padding:`0.75rem`,borderRadius:`10px`,background:m===e?`rgba(56, 189, 248, 0.25)`:`rgba(255, 255, 255, 0.05)`,border:m===e?`2px solid #38bdf8`:`1px solid rgba(255, 255, 255, 0.12)`,color:m===e?`#38bdf8`:`#cbd5e1`,fontWeight:800,fontSize:`0.88rem`,cursor:`pointer`},children:[e,` Questões`]},e))})]}),(0,l.jsxs)(`div`,{style:{background:`rgba(255, 255, 255, 0.03)`,padding:`1rem`,borderRadius:`14px`,border:`1px solid rgba(255, 255, 255, 0.08)`},children:[(0,l.jsx)(`label`,{style:{display:`block`,fontSize:`0.82rem`,fontWeight:800,color:`#e2e8f0`,marginBottom:`0.6rem`,textTransform:`uppercase`},children:`Opções de Impressão:`}),(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.6rem`},children:[(0,l.jsxs)(`label`,{style:{display:`flex`,alignItems:`center`,gap:`0.6rem`,cursor:`pointer`,fontSize:`0.86rem`,color:`#f1f5f9`},children:[(0,l.jsx)(`input`,{type:`checkbox`,checked:v,onChange:e=>y(e.target.checked),style:{width:`18px`,height:`18px`,accentColor:`#38bdf8`}}),(0,l.jsxs)(`span`,{children:[`Incluir `,(0,l.jsx)(`strong`,{children:`Cartão-Resposta (Folha de Bolhas)`}),` e Gabarito ao final`]})]}),(0,l.jsxs)(`label`,{style:{display:`flex`,alignItems:`center`,gap:`0.6rem`,cursor:`pointer`,fontSize:`0.86rem`,color:`#f1f5f9`},children:[(0,l.jsx)(`input`,{type:`checkbox`,checked:g,onChange:e=>_(e.target.checked),style:{width:`18px`,height:`18px`,accentColor:`#38bdf8`}}),(0,l.jsxs)(`span`,{children:[`Imprimir como `,(0,l.jsx)(`strong`,{children:`Apostila Comentada`}),` (com resoluções abaixo de cada questão)`]})]})]})]}),(0,l.jsx)(`div`,{style:{display:`flex`,gap:`0.75rem`,marginTop:`0.5rem`},children:(0,l.jsxs)(`button`,{type:`button`,onClick:()=>{s.playLevelUp();let e=b(),t=r.find(e=>e.id===f)||{name:`Caderno de Questões PMPE`},n=window.open(``,`_blank`);if(!n){alert(`Por favor, permita pop-ups no seu navegador para gerar o PDF de impressão!`);return}let i=`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>Caderno de Questões - PMPE 2026</title>
        <style>
          @page {
            size: A4;
            margin: 15mm 15mm 15mm 15mm;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            color: #111827;
            background: #ffffff;
            line-height: 1.45;
            font-size: 11pt;
            margin: 0;
            padding: 0;
          }
          .header {
            border: 2px solid #0f172a;
            border-radius: 8px;
            padding: 12px 16px;
            margin-bottom: 20px;
            background: #f8fafc;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .header-title {
            text-align: center;
            flex: 1;
          }
          .header-title h1 {
            margin: 0;
            font-size: 14pt;
            text-transform: uppercase;
            font-weight: 900;
            letter-spacing: 0.5px;
          }
          .header-title h2 {
            margin: 4px 0 0;
            font-size: 11pt;
            color: #15803d;
            font-weight: 700;
          }
          .header-meta {
            border-top: 1px dashed #cbd5e1;
            margin-top: 8px;
            padding-top: 6px;
            display: flex;
            justify-content: space-between;
            font-size: 9pt;
            color: #475569;
          }
          .instructions {
            background: #f1f5f9;
            border-left: 4px solid #16a34a;
            padding: 8px 12px;
            font-size: 9pt;
            margin-bottom: 18px;
            color: #334155;
          }
          .question-card {
            margin-bottom: 18px;
            padding-bottom: 14px;
            border-bottom: 1px solid #e2e8f0;
            page-break-inside: avoid;
          }
          .question-header {
            font-weight: 800;
            font-size: 11pt;
            color: #0f172a;
            margin-bottom: 6px;
          }
          .question-tag {
            font-size: 8pt;
            background: #e2e8f0;
            color: #475569;
            padding: 2px 6px;
            border-radius: 4px;
            margin-left: 6px;
            font-weight: 600;
          }
          .question-text {
            margin-bottom: 10px;
            text-align: justify;
          }
          .options-list {
            margin-left: 10px;
          }
          .option-row {
            display: flex;
            align-items: flex-start;
            margin-bottom: 5px;
            font-size: 10.5pt;
          }
          .option-letter {
            width: 22px;
            height: 22px;
            border: 1px solid #64748b;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 8.5pt;
            margin-right: 8px;
            flex-shrink: 0;
          }
          .option-text {
            flex: 1;
          }
          .comment-box {
            margin-top: 8px;
            padding: 8px 12px;
            background: #f0fdf4;
            border: 1px solid #bbf7d0;
            border-radius: 6px;
            font-size: 9pt;
            color: #166534;
          }
          .answer-grid {
            page-break-before: always;
            border: 2px solid #0f172a;
            border-radius: 8px;
            padding: 16px;
            background: #ffffff;
          }
          .grid-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
          }
          .grid-table th, .grid-table td {
            border: 1px solid #cbd5e1;
            padding: 6px 8px;
            text-align: center;
            font-size: 9.5pt;
          }
          .grid-table th {
            background: #f1f5f9;
            font-weight: 800;
          }
          .bubble {
            width: 18px;
            height: 18px;
            border: 1.5px solid #475569;
            border-radius: 50%;
            display: inline-block;
            margin: 0 3px;
          }
          .print-bar {
            background: #0f172a;
            color: #ffffff;
            padding: 12px;
            text-align: center;
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .print-btn {
            background: #22c55e;
            color: #ffffff;
            border: none;
            padding: 8px 20px;
            font-weight: 900;
            font-size: 11pt;
            border-radius: 6px;
            cursor: pointer;
            margin-left: 12px;
          }
          @media print {
            .print-bar {
              display: none !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-bar">
          📄 <strong>Caderno de Questões Gerado com Sucesso!</strong>
          <button class="print-btn" onclick="window.print()">🖨️ Imprimir / Salvar como PDF</button>
        </div>

        <div style="padding: 15px;">
          <!-- CABEÇALHO MILITAR -->
          <div class="header">
            <div class="header-title">
              <h1>POLÍCIA MILITAR DE PERNAMBUCO • EDITAL SOLDADO 2026</h1>
              <h2>${t.name} • BANCA INSTITUTO AOCP</h2>
              <div class="header-meta">
                <span>👤 <strong>Aluno:</strong> ${d||`Guerreiro(a)`}</span>
                <span>📅 <strong>Data:</strong> ${new Date().toLocaleDateString(`pt-BR`)}</span>
                <span>🎯 <strong>Total:</strong> ${e.length} Questões</span>
              </div>
            </div>
          </div>

          <div class="instructions">
            <strong>Instruções de Prova:</strong> Preencha o cartão-resposta com caneta esferográfica preta ou azul. Cada questão possui 5 alternativas (A, B, C, D, E) com apenas 1 alternativa correta.
          </div>

          <!-- LISTA DE QUESTÕES -->
          ${e.map((e,t)=>{let n=[`A`,`B`,`C`,`D`,`E`];return`
              <div class="question-card">
                <div class="question-header">
                  QUESTÃO ${String(t+1).padStart(2,`0`)}
                  <span class="question-tag">${e.banca||`AOCP`} • ${e.topicoEdital||`PMPE`}</span>
                </div>
                <div class="question-text">${e.question}</div>
                <div class="options-list">
                  ${e.options.map((e,t)=>`
                    <div class="option-row">
                      <span class="option-letter">${n[t]}</span>
                      <span class="option-text">${e}</span>
                    </div>
                  `).join(``)}
                </div>
                ${g?`
                  <div class="comment-box">
                    <strong>Gabarito Oficial: ${n[e.correctIndex]}</strong><br>
                    <strong>Fundamentação:</strong> ${e.fundamentacaoLegal||`Legislação aplicável`}<br>
                    <strong>Comentário:</strong> ${e.explanation}
                  </div>
                `:``}
              </div>
            `}).join(``)}

          <!-- CARTÃO-RESPOSTA / FOLHA DE GABARITO -->
          ${v?`
            <div class="answer-grid">
              <div style="text-align: center; margin-bottom: 12px;">
                <h3 style="margin: 0; font-size: 13pt; text-transform: uppercase;">FOLHA DE RESPOSTAS (CARTÃO-RESPOSTA)</h3>
                <p style="margin: 3px 0 0; font-size: 9pt; color: #64748b;">Marque preenchendo totalmente a bolha correspondente.</p>
              </div>

              <table class="grid-table">
                <thead>
                  <tr>
                    <th>Nº</th>
                    <th>OPÇÕES</th>
                    <th>Nº</th>
                    <th>OPÇÕES</th>
                  </tr>
                </thead>
                <tbody>
                  ${Array.from({length:Math.ceil(e.length/2)}).map((t,n)=>{let r=n+1,i=n+1+Math.ceil(e.length/2);return`
                      <tr>
                        <td><strong>${String(r).padStart(2,`0`)}</strong></td>
                        <td>
                          <span class="bubble"></span> A
                          <span class="bubble"></span> B
                          <span class="bubble"></span> C
                          <span class="bubble"></span> D
                          <span class="bubble"></span> E
                        </td>
                        ${i<=e.length?`
                          <td><strong>${String(i).padStart(2,`0`)}</strong></td>
                          <td>
                            <span class="bubble"></span> A
                            <span class="bubble"></span> B
                            <span class="bubble"></span> C
                            <span class="bubble"></span> D
                            <span class="bubble"></span> E
                          </td>
                        `:`<td>-</td><td>-</td>`}
                      </tr>
                    `}).join(``)}
                </tbody>
              </table>

              <!-- GABARITO CONSOLIDADO NO FINAL DA PÁGINA -->
              <div style="margin-top: 30px; border-top: 2px dashed #94a3b8; padding-top: 15px;">
                <h4 style="margin: 0 0 10px; font-size: 11pt; text-align: center; color: #15803d;">
                  GABARITO OFICIAL DO PROFESSOR (DESTAQUE APÓS TERMINAR)
                </h4>
                <div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; font-size: 9.5pt;">
                  ${e.map((e,t)=>`<span style="background: #f1f5f9; padding: 4px 8px; border-radius: 4px; border: 1px solid #cbd5e1;">
                      <strong>${t+1}:</strong> [ ${[`A`,`B`,`C`,`D`,`E`][e.correctIndex]} ]
                    </span>`).join(``)}
                </div>
              </div>
            </div>
          `:``}
        </div>
      </body>
      </html>
    `;n.document.open(),n.document.write(i),n.document.close()},style:{flex:1,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:`0.6rem`,padding:`0.95rem`,borderRadius:`14px`,background:`linear-gradient(135deg, #0284c7 0%, #0369a1 100%)`,color:`#ffffff`,fontWeight:900,fontSize:`0.95rem`,border:`none`,cursor:`pointer`,boxShadow:`0 8px 20px rgba(2, 132, 199, 0.4)`},children:[(0,l.jsx)(a,{size:20}),(0,l.jsx)(`span`,{children:`Gerar & Imprimir Caderno em PDF`})]})})]})]})})};export{u as QuestionPdfModal};