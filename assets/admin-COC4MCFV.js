import"./base-CBQVKg9E.js";import{a as e,b as t,d as n,g as r,l as i,m as a,p as o,s,t as c,u as l,y as ee}from"./icons-DQg92a8s.js";import{A as u,C as d,D as f,E as p,F as te,I as ne,L as re,M as ie,N as ae,O as m,P as oe,R as se,S as ce,T as h,_ as le,a as g,b as _,c as ue,d as v,f as de,g as fe,h as y,j as pe,k as me,l as he,m as b,n as ge,o as x,p as _e,s as ve,t as ye,u as be,v as S,w as xe,x as Se,y as Ce,z as we}from"./demo-crm-DyRgwwbO.js";var C=ge(location.search),w=`mapa-de-lotes:admin-session`,T=new URLSearchParams(location.search).has(`empreendimento`)?`?empreendimento=${encodeURIComponent(C.id)}`:``,E=document.querySelector(`#app`),D=new Map(C.lots.map(e=>[e.id,e])),O=x(`local`),k=x(`session`),A=u(O,C.id,C.fictional?()=>ye(C):d),j=v(O,C.id),M=g(C.lots,j),N=d(),P=``,F=``,I=``,L=``,R=`lotes`;document.title=`Painel, ${C.shortName}, Mapa de Lotes`;var Te=`<p class="demo-banner" role="note"><strong>Demonstração.</strong> As pessoas e os telefones são inventados, e tudo fica guardado só neste navegador. O painel de um cliente real usa login próprio e vale para todos os aparelhos.</p>`,z=e=>E.querySelector(e),B=e=>M.find(t=>t.id===e);function V(e=``){E.innerHTML=`
    <main class="login">
      <form class="login-card" id="login" novalidate>
        <span class="lock">${c.lock}</span>
        <p class="kicker">${i(t.productName)}, ${i(C.shortName)}</p>
        <h1>Painel da loteadora</h1>
        <label for="pin">PIN de acesso</label>
        <input id="pin" name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="12"
          aria-describedby="pin-help${e?` pin-error`:``}" ${e?`aria-invalid="true"`:``} />
        ${e?`<p class="error" id="pin-error" role="alert">${e}</p>`:``}
        <button class="btn btn--primary btn--block" type="submit">Entrar</button>
        <p class="demo-hint" id="pin-help"><strong>Demonstração:</strong> o PIN é <code>${t.demoAdminPin}</code>. Ele serve só para mostrar o painel; não é uma proteção de verdade.</p>
        <a class="back" href="../mapa/${T}">${c.map} Ver o mapa do comprador</a>
      </form>
    </main>`;let n=z(`#pin`);n.focus(),z(`#login`).addEventListener(`submit`,e=>{e.preventDefault(),n.value.trim()===t.demoAdminPin?(k.setItem(w,`1`),$()):V(`PIN incorreto. Tente de novo.`)})}var H=e=>j.lots[e.id]!==void 0,U=(e,t,n)=>`${e} ${e===1?t:n}`,Ee=e=>N.leads.filter(t=>t.lotId===e&&t.stage!==`descartado`).length,De=()=>M.filter(e=>e.status===`reservado`&&N.reservations[e.id]&&m(N.reservations[e.id]));function Oe(){let e=P.toUpperCase().replace(/[^A-Z0-9]/g,``);return M.filter(t=>(!F||t.block===F)&&(!I||t.status===I)&&(!e||t.id.replace(`-`,``).includes(e)||String(t.number)===e))}function ke(){let e=fe(M),t=f(M,N),n=t=>e.total?t/e.total*100:0,r=(t,n)=>`
    <div class="tile tile--${t}">
      <span class="tile-label"><span class="dot" aria-hidden="true"></span>${s[t]}s</span>
      <strong class="tile-count">${e.count[t]}</strong>
      <span class="tile-value"><span>${n}</span> <b>${o(e.value[t])}</b></span>
    </div>`,i=Object.keys(j.lots).length,c=De();return`
    <div class="tiles">
      ${r(`livre`,`VGV disponível`)}
      ${r(`reservado`,`Em negociação`)}
      ${r(`vendido`,`VGV vendido`)}
      <div class="tile tile--total">
        <span class="tile-label">Total do loteamento</span>
        <strong class="tile-count">${e.total} <small>lotes</small></strong>
        <span class="tile-value"><span>VGV total</span> <b>${o(e.totalValue)}</b></span>
      </div>
    </div>
    <div class="progress" role="img" aria-label="${e.count.vendido} vendidos, ${e.count.reservado} reservados e ${e.count.livre} livres, de ${e.total} lotes">
      <span class="progress--vendido" style="width:${n(e.count.vendido)}%"></span>
      <span class="progress--reservado" style="width:${n(e.count.reservado)}%"></span>
      <span class="progress--livre" style="width:${n(e.count.livre)}%"></span>
    </div>
    <ol class="funnel" aria-label="Funil de vendas">
      <li><strong id="funnel-leads">${t.leads}</strong><span>${t.leads===1?`interessado`:`interessados`} em ${U(t.lotsWithLeads,`lote`,`lotes`)}</span></li>
      <li><strong>${t.reserved}</strong><span>${t.reserved===1?`reservado`:`reservados`}</span></li>
      <li><strong>${t.sold}</strong><span>${t.sold===1?`vendido`:`vendidos`}</span></li>
    </ol>
    ${c.length?`<p class="alert" id="expired" role="status"><strong>${U(c.length,`reserva vencida`,`reservas vencidas`)}:</strong> ${c.map(e=>e.id).join(`, `)}. Renove a reserva ou marque o lote como livre.</p>`:``}
    <p class="saved">${i===0?`Nenhuma alteração: os dados são os do arquivo original.`:`${i} ${i===1?`lote alterado`:`lotes alterados`}, salvo neste navegador em ${a(j.updatedAt??``)}`}</p>`}function Ae(e){let t=N.reservations[e.id],n=N.sales[e.id],r=Ee(e.id),a=r?U(r,`interessado`,`interessados`):`Sem interessados`,o=!1;e.status===`reservado`?t?(o=m(t),a=`${i(t.buyerName)}, ${o?`reserva vencida em`:`até`} ${xe(t.expiresAt).slice(0,5)}`):a=`Reserva sem comprador informado`:e.status===`vendido`&&(a=n?.buyerName?`Vendido para ${i(n.buyerName)}`:`Comprador não informado`);let s=e.status===`reservado`?t:e.status===`vendido`?n:void 0,c=_(N,s?.brokerId??N.lotBrokers[e.id]);return`
    <span class="crm-line${o?` crm-line--warn`:``}">${a}</span>
    <span class="crm-sub">${c?`Corretor: ${i(c)}`:`Sem corretor`}</span>
    <button type="button" class="link-btn" data-edit aria-label="Comprador e corretor do lote ${e.id}">${e.status===`reservado`&&!t?`Informar comprador`:`Editar`}</button>`}var je=e=>`Quadra ${e.block}, Lote ${e.number}${H(e)?`, <em>alterado</em>`:``}`;function Me(e){return`
    <tr role="row" data-lot="${e.id}" class="row row--${e.status}${H(e)?` is-changed`:``}">
      <th scope="row" role="rowheader">
        <span class="lot-id">${e.id}</span>
        <span class="lot-sub">${je(e)}</span>
      </th>
      <td role="cell" class="cell-area">${l(e.area)}</td>
      <td role="cell" class="cell-status">
        <div class="seg" role="group" aria-label="Situação do lote ${e.id}">
          ${y.map(t=>`<button type="button" class="seg-btn seg-btn--${t}" data-status="${t}" aria-pressed="${e.status===t}">${s[t]}</button>`).join(``)}
        </div>
      </td>
      <td role="cell" class="cell-crm">${Ae(e)}</td>
      <td role="cell" class="cell-price">
        <label class="price-input"><span>R$</span>
          <input type="text" inputmode="numeric" autocomplete="off" value="${r(e.price)}" data-price aria-label="Preço do lote ${e.id}, em reais" />
        </label>
      </td>
    </tr>`}function W(){let e=Oe();z(`#rows`).innerHTML=e.map(Me).join(``)||`<tr role="row"><td role="cell" colspan="5" class="empty">Nenhum lote com esse filtro.</td></tr>`,z(`#row-count`).textContent=`${e.length} de ${M.length} lotes`}function G(){z(`#stats`).innerHTML=ke(),z(`#reset`).disabled=!1;let e=N.leads.filter(e=>e.stage===`novo`).length;z(`#tab-count`).textContent=e?String(e):``,z(`#tab-count`).hidden=e===0}function Ne(t){let r=M.find(e=>e.id===t.lotId),a=t.name.split(` `)[0],o=r?`Olá${a?`, ${a}`:``}! Aqui é do ${C.name}. Vi seu interesse no Lote ${r.number} da Quadra ${r.block}. Posso ajudar?`:``,l=_(N,N.lotBrokers[t.lotId]);return`
    <li class="lead lead--${t.stage}" data-lead="${i(t.id)}">
      <div class="lead-who">
        <strong>${t.name?i(t.name):`Sem nome`}</strong>
        <span>${t.phone?i(p(t.phone)):`Foi direto ao WhatsApp, sem deixar contato`}</span>
      </div>
      <div class="lead-lot">
        <b>Lote ${i(t.lotId)}</b>
        <span>${r?`${s[r.status]}, ${n(r.price)}`:`Lote fora do arquivo`}</span>
      </div>
      <p class="lead-meta">${h(t.createdAt)}${l?`, corretor: ${i(l)}`:``}</p>
      <div class="lead-actions">
        <label class="sr-only" for="stage-${i(t.id)}">Etapa do atendimento</label>
        <select id="stage-${i(t.id)}" data-lead-stage>
          ${le.map(e=>`<option value="${e}"${e===t.stage?` selected`:``}>${S[e]}</option>`).join(``)}
        </select>
        ${t.phone&&o?`<a class="btn btn--ghost" href="${i(e(t.phone,o))}" target="_blank" rel="noopener noreferrer">${c.whatsapp}<span>Chamar</span></a>`:``}
      </div>
    </li>`}function K(){let e=N.leads.filter(e=>!L||e.stage===L);z(`#leads`).innerHTML=e.map(Ne).join(``)||`<li class="empty">${N.leads.length?`Nenhum interessado nessa etapa.`:`Ainda não há interessados. Eles aparecem aqui quando alguém toca em "Tenho interesse" no mapa.`}</li>`,z(`#lead-count`).textContent=`${e.length} de ${U(N.leads.length,`interessado`,`interessados`)}`,z(`#export-leads`).disabled=N.leads.length===0}var Pe=(e=``)=>`<option value="">Sem corretor</option>${N.brokers.map(t=>`<option value="${i(t.id)}"${t.id===e?` selected`:``}>${i(t.name)}</option>`).join(``)}`;function q(){z(`#brokers`).innerHTML=N.brokers.map(e=>{let t=M.filter(t=>N.lotBrokers[t.id]===e.id),n=M.filter(t=>t.status===`vendido`&&(N.sales[t.id]?.brokerId??N.lotBrokers[t.id])===e.id),r=M.filter(t=>t.status===`reservado`&&(N.reservations[t.id]?.brokerId??N.lotBrokers[t.id])===e.id);return`
        <li class="broker" data-broker="${i(e.id)}">
          <div class="broker-who"><strong>${i(e.name)}</strong><span>${e.phone?i(p(e.phone)):`Sem telefone`}</span></div>
          <dl class="broker-numbers">
            <div><dt>Lotes</dt><dd>${t.length}</dd></div>
            <div><dt>Reservas</dt><dd>${r.length}</dd></div>
            <div><dt>Vendas</dt><dd>${n.length}</dd></div>
            <div><dt>Vendido</dt><dd>${o(n.reduce((e,t)=>e+t.price,0))}</dd></div>
          </dl>
          <button type="button" class="link-btn link-btn--danger" data-remove-broker aria-label="Remover ${i(e.name)}">Remover</button>
        </li>`}).join(``)||`<li class="empty">Nenhum corretor cadastrado.</li>`,z(`#assign-broker`).innerHTML=Pe()}function J(){for(let e of[`lotes`,`interessados`,`corretores`])z(`#tab-${e}`).hidden=e!==R,z(`[data-tab="${e}"]`).setAttribute(`aria-pressed`,String(e===R));R===`lotes`&&W(),R===`interessados`&&K(),R===`corretores`&&q()}var Fe=0;function Y(e){let t=z(`#toast`);t.textContent=e,t.classList.add(`is-visible`),clearTimeout(Fe),Fe=window.setTimeout(()=>t.classList.remove(`is-visible`),2800)}function X(e=j){j=e,M=g(C.lots,j),de(O,C.id,j)||Y(`Não foi possível salvar neste navegador.`),G()}function Z(e){N=e,A.save(N).then(e=>{e||Y(`Não foi possível salvar neste navegador.`)}),G()}function Q(e,t,n){let r=document.createElement(`a`);r.href=URL.createObjectURL(new Blob([t],{type:n})),r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3)}var Ie=()=>new Date().toISOString().slice(0,10);function $(){let e=C.blocks.map(e=>e.id);E.innerHTML=`
    <header class="admin-top">
      <div>
        <p class="kicker">${i(t.productName)}, painel ${C.fictional?`<span class="demo-tag">Demonstração</span>`:``}</p>
        <h1>${i(C.name)}</h1>
      </div>
      <nav class="admin-nav" aria-label="Painel">
        <a class="btn btn--ghost" href="../mapa/${T}" target="_blank" rel="noopener">${c.map}<span>Ver mapa</span></a>
        <button type="button" class="btn btn--ghost" id="logout">Sair</button>
      </nav>
    </header>
    <main class="admin-main">
      ${C.fictional?Te:``}
      <section id="stats" aria-label="Resumo de vendas"></section>

      <div class="tabs" role="group" aria-label="Seções do painel">
        <button type="button" class="tab" data-tab="lotes" aria-pressed="true">Lotes</button>
        <button type="button" class="tab" data-tab="interessados" aria-pressed="false">Interessados <span class="tab-count" id="tab-count" hidden></span></button>
        <button type="button" class="tab" data-tab="corretores" aria-pressed="false">Corretores</button>
      </div>

      <div id="tab-lotes" class="tab-panel">
        <section class="toolbar" aria-label="Filtros e ações">
          <div class="toolbar-filters">
            <label class="tf"><span>Buscar lote</span>
              <input type="search" id="search" placeholder="Ex.: B-10" autocomplete="off" />
            </label>
            <label class="tf"><span>Quadra</span>
              <select id="block"><option value="">Todas</option>${e.map(e=>`<option value="${e}">Quadra ${e}</option>`).join(``)}</select>
            </label>
            <label class="tf"><span>Situação</span>
              <select id="status"><option value="">Todas</option>${y.map(e=>`<option value="${e}">${s[e]}</option>`).join(``)}</select>
            </label>
          </div>
          <div class="toolbar-actions">
            <button type="button" class="btn btn--ghost" id="export-csv">${c.download}<span>Exportar planilha</span></button>
            <button type="button" class="btn btn--ghost" id="export">${c.download}<span>Exportar JSON</span></button>
            <button type="button" class="btn btn--ghost" id="import">${c.upload}<span>Importar JSON</span></button>
            <input type="file" id="import-file" accept="application/json,.json" hidden />
            <button type="button" class="btn btn--ghost btn--danger" id="reset">${c.reset}<span>Restaurar demonstração</span></button>
          </div>
        </section>

        <p class="row-count" id="row-count" aria-live="polite"></p>
        <div class="table-wrap">
          <table class="lots-table" role="table">
            <caption class="sr-only">Lotes do ${i(C.name)}: situação, comprador, corretor e preço</caption>
            <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Lote</th><th scope="col" role="columnheader">Área</th><th scope="col" role="columnheader">Situação</th><th scope="col" role="columnheader">Comprador e corretor</th><th scope="col" role="columnheader">Preço</th></tr></thead>
            <tbody id="rows" role="rowgroup"></tbody>
          </table>
        </div>
      </div>

      <div id="tab-interessados" class="tab-panel" hidden>
        <section class="toolbar" aria-label="Filtro e exportação dos interessados">
          <div class="toolbar-filters">
            <label class="tf"><span>Etapa</span>
              <select id="lead-filter"><option value="">Todas</option>${le.map(e=>`<option value="${e}">${S[e]}</option>`).join(``)}</select>
            </label>
          </div>
          <div class="toolbar-actions">
            <button type="button" class="btn btn--ghost" id="export-leads">${c.download}<span>Exportar planilha</span></button>
          </div>
        </section>
        <p class="row-count" id="lead-count" aria-live="polite"></p>
        <ul class="leads" id="leads"></ul>
      </div>

      <div id="tab-corretores" class="tab-panel" hidden>
        <ul class="brokers" id="brokers"></ul>
        <form class="card-form" id="broker-form" novalidate>
          <h2>Cadastrar corretor</h2>
          <label class="tf"><span>Nome</span><input id="broker-name" autocomplete="off" required /></label>
          <label class="tf"><span>WhatsApp com DDD (opcional)</span><input id="broker-phone" type="tel" inputmode="tel" autocomplete="off" /></label>
          <p class="error" id="broker-error" role="alert" hidden></p>
          <button type="submit" class="btn btn--primary">Cadastrar</button>
        </form>
        <form class="card-form" id="assign-form">
          <h2>Entregar uma quadra a um corretor</h2>
          <label class="tf"><span>Quadra</span>
            <select id="assign-block">${e.map(e=>`<option value="${e}">Quadra ${e}</option>`).join(``)}</select>
          </label>
          <label class="tf"><span>Corretor</span><select id="assign-broker"></select></label>
          <button type="submit" class="btn btn--primary">Aplicar à quadra</button>
        </form>
      </div>
    </main>

    <dialog class="confirm" id="confirm" aria-labelledby="confirm-title">
      <h2 id="confirm-title">Restaurar a demonstração?</h2>
      <p>Situações, preços, interessados, reservas e corretores voltam ao início. O que foi alterado neste navegador será apagado.</p>
      <div class="confirm-actions">
        <button type="button" class="btn btn--ghost" id="confirm-no">Cancelar</button>
        <button type="button" class="btn btn--primary" id="confirm-yes">Restaurar</button>
      </div>
    </dialog>

    <dialog class="confirm" id="lot-dialog" aria-labelledby="lot-dialog-title">
      <form id="lot-form" novalidate>
        <h2 id="lot-dialog-title"></h2>
        <p id="lot-dialog-note"></p>
        <label class="tf"><span>Corretor responsável</span><select id="lot-broker"></select></label>
        <div id="lot-buyer">
          <label class="tf"><span>Nome do comprador</span><input id="buyer-name" autocomplete="off" /></label>
          <label class="tf"><span>WhatsApp do comprador, com DDD (opcional)</span><input id="buyer-phone" type="tel" inputmode="tel" autocomplete="off" /></label>
          <label class="tf" id="lot-days-field"><span id="lot-days-label">Reserva válida por</span>
            <select id="lot-days"></select>
          </label>
        </div>
        <p class="error" id="lot-error" role="alert" hidden></p>
        <div class="confirm-actions">
          <button type="button" class="btn btn--ghost" id="lot-cancel">Cancelar</button>
          <button type="submit" class="btn btn--primary">Salvar</button>
        </div>
      </form>
    </dialog>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`,G(),J(),E.querySelector(`.tabs`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-tab]`);t&&(R=t.dataset.tab,J())});let a=z(`#rows`),o=(e,t)=>{e.className=`row row--${t.status}${H(t)?` is-changed`:``}`,e.querySelector(`.lot-sub`).innerHTML=je(t),e.querySelector(`.cell-crm`).innerHTML=Ae(t)};a.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`tr[data-lot]`);if(!n)return;let r=D.get(n.dataset.lot);if(t.closest(`[data-edit]`))return d(r.id);let i=t.closest(`[data-status]`);if(!i)return;let a=i.dataset.status;if(B(r.id).status===a)return;let c=N;c=a===`vendido`?ne(c,r.id):se(c,r.id),a===`livre`&&(c=ae(c,r.id)),N=c,A.save(N),X(b(j,r,{status:a})),n.querySelectorAll(`[data-status]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e===i))}),o(n,B(r.id)),Y(`Lote ${r.id} marcado como ${s[a].toLowerCase()}`)}),a.addEventListener(`change`,e=>{let t=e.target;if(!t.matches(`[data-price]`))return;let i=t.closest(`tr[data-lot]`),a=D.get(i.dataset.lot),s=B(a.id),c=ee(t.value);!c||c<1e3?(t.value=r(s.price),Y(`Preço inválido: digite o valor em reais, sem centavos.`)):(t.value=r(c),c!==s.price&&(X(b(j,a,{price:c})),o(i,B(a.id)),Y(`Preço do lote ${a.id}: ${n(c)}`)))}),a.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`[data-price]`)&&e.target.blur()}),z(`#search`).addEventListener(`input`,e=>{P=e.target.value,W()}),z(`#block`).addEventListener(`change`,e=>{F=e.target.value,W()}),z(`#status`).addEventListener(`change`,e=>{I=e.target.value,W()});let l=z(`#lot-dialog`),u=``;function d(e){u=e;let t=B(e),r=N.reservations[e],i=t.status===`reservado`?r:t.status===`vendido`?N.sales[e]:void 0;z(`#lot-dialog-title`).textContent=`Lote ${t.number}, Quadra ${t.block}`,z(`#lot-dialog-note`).textContent=t.status===`livre`?`Lote livre. Para registrar um comprador, marque o lote como reservado ou vendido.`:`${s[t.status]}, ${n(t.price)}.`,z(`#lot-broker`).innerHTML=Pe(i?.brokerId??N.lotBrokers[e]??``),z(`#lot-buyer`).hidden=t.status===`livre`,z(`#buyer-name`).value=i?.buyerName??``,z(`#buyer-phone`).value=i?.buyerPhone?p(i.buyerPhone):``,z(`#lot-days-field`).hidden=t.status!==`reservado`,z(`#lot-days-label`).textContent=r?`Reserva ${m(r)?`vencida em`:`válida até`} ${xe(r.expiresAt)}`:`Reserva válida por`,z(`#lot-days`).innerHTML=(r?`<option value="">Manter a data</option>`:``)+[3,7,15,30].map(e=>`<option value="${e}"${!r&&e===7?` selected`:``}>${r?`Renovar por `:``}${e} dias</option>`).join(``),z(`#lot-error`).hidden=!0,l.showModal()}z(`#lot-cancel`).addEventListener(`click`,()=>l.close()),z(`#lot-form`).addEventListener(`input`,()=>{z(`#lot-error`).hidden=!0}),z(`#broker-form`).addEventListener(`input`,()=>{z(`#broker-error`).hidden=!0}),z(`#lot-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=B(u),n=e=>{z(`#lot-error`).textContent=e,z(`#lot-error`).hidden=!1},r=z(`#lot-broker`).value,i=Ce(N,t.id,r||null);if(t.status!==`livre`){let e=z(`#buyer-name`).value.trim(),a=z(`#buyer-phone`).value.trim(),o=a?ie(a):``;if(o===null)return n(`Telefone inválido. Use DDD e número, por exemplo (11) 98765-4321.`);let s=Number(z(`#lot-days`).value);if(t.status===`reservado`&&(s||!i.reservations[t.id])){if(!e)return n(`Informe o nome do comprador para registrar a reserva.`);i=te(i,t.id,{buyerName:e,buyerPhone:o,days:s||7,...r?{brokerId:r}:{}})}else{if(t.status===`reservado`&&!e)return n(`Informe o nome do comprador.`);i=ce(i,t.id,{buyerName:e,buyerPhone:o})}let c=r?{brokerId:r}:{};if(i.reservations[t.id]){let{brokerId:e,...n}=i.reservations[t.id];i={...i,reservations:{...i.reservations,[t.id]:{...n,...c}}}}if(i.sales[t.id]){let{brokerId:e,...n}=i.sales[t.id];i={...i,sales:{...i.sales,[t.id]:{...n,...c}}}}}Z(i),l.close();let s=a.querySelector(`tr[data-lot="${t.id}"]`);s&&o(s,t),Y(`Lote ${t.id} atualizado`)}),z(`#lead-filter`).addEventListener(`change`,e=>{L=e.target.value,K()}),z(`#leads`).addEventListener(`change`,e=>{let t=e.target,n=t.closest(`[data-lead]`);t.matches(`[data-lead-stage]`)&&n&&(Z(re(N,n.dataset.lead,t.value)),n.className=`lead lead--${t.value}`,Y(`Etapa: ${S[t.value].toLowerCase()}`))}),z(`#export-leads`).addEventListener(`click`,()=>{Q(`interessados-${C.id}-${Ie()}.csv`,me(N,M),`text/csv;charset=utf-8`),Y(`Planilha de interessados exportada`)}),z(`#export-csv`).addEventListener(`click`,()=>{Q(`lotes-${C.id}-${Ie()}.csv`,pe(M,N),`text/csv;charset=utf-8`),Y(`Planilha de lotes exportada`)}),z(`#broker-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=z(`#broker-name`),n=z(`#broker-phone`),r=z(`#broker-error`),i=n.value.trim()?ie(n.value):``;r.hidden=!0,!t.value.trim()||i===null?(r.textContent=t.value.trim()?`Telefone inválido. Use DDD e número, por exemplo (11) 98765-4321.`:`Informe o nome do corretor.`,r.hidden=!1):(Z(we(N,{name:t.value,phone:i})),t.value=``,n.value=``,q(),Y(`Corretor cadastrado`))}),z(`#brokers`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-broker]`);t&&e.target.closest(`[data-remove-broker]`)&&(Z(oe(N,t.dataset.broker)),q(),Y(`Corretor removido. Os lotes dele ficaram sem corretor.`))}),z(`#assign-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=z(`#assign-block`).value,n=z(`#assign-broker`).value||null,r=N;for(let e of M.filter(e=>e.block===t))r=Ce(r,e.id,n);Z(r),q(),Y(n?`Quadra ${t} entregue a ${_(N,n)}`:`Quadra ${t} ficou sem corretor`)}),z(`#export`).addEventListener(`click`,()=>{let e=he(C,M);Q(`mapa-de-lotes-${C.id}-${e.exportedAt.slice(0,10)}.json`,JSON.stringify(e,null,2),`application/json`),Y(`Arquivo exportado`)});let f=z(`#import-file`);z(`#import`).addEventListener(`click`,()=>f.click()),f.addEventListener(`change`,async()=>{let e=f.files?.[0];if(f.value=``,!e)return;let t;try{t=JSON.parse(await e.text())}catch{Y(`O arquivo não é um JSON válido.`);return}let n=be(t,C);n.ok?(X(n.overrides),W(),Y(n.changed===0?`Importado: nenhuma diferença do original`:`Importado: ${n.changed} lotes alterados`)):Y(n.error)});let h=z(`#confirm`);z(`#reset`).addEventListener(`click`,()=>h.showModal()),z(`#confirm-no`).addEventListener(`click`,()=>h.close()),z(`#confirm-yes`).addEventListener(`click`,async()=>{h.close(),ve(O,C.id),j=ue(),M=g(C.lots,j),await A.reset(),N=await A.load(),G(),J(),Y(`Demonstração restaurada`)}),z(`#logout`).addEventListener(`click`,()=>{k.removeItem(w),V()})}window.addEventListener(`storage`,async e=>{(e.key===null||e.key===_e(C.id)||e.key===Se(C.id))&&(j=v(O,C.id),M=g(C.lots,j),N=await A.load(),E.querySelector(`#rows`)&&(G(),J()))}),A.load().then(e=>{N=e,k.getItem(w)===`1`?$():V()});