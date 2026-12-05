import"./base-CBQVKg9E.js";import{a as e,b as t,d as n,g as r,l as i,m as a,p as o,s,t as c,u as l,y as ee}from"./icons-DQg92a8s.js";import{A as u,C as d,D as f,E as p,F as te,I as ne,L as re,M as m,N as ie,O as h,P as ae,R as oe,S as se,T as g,_ as ce,a as _,b as v,c as le,d as y,f as ue,g as de,h as b,j as fe,k as pe,l as me,m as he,n as ge,o as _e,p as ve,s as ye,t as be,u as xe,v as x,w as Se,x as Ce,y as we,z as Te}from"./demo-crm-DyRgwwbO.js";var S=ge(location.search),C=`mapa-de-lotes:admin-session`,w=new URLSearchParams(location.search).has(`empreendimento`)?`?empreendimento=${encodeURIComponent(S.id)}`:``,T=document.querySelector(`#app`),E=new Map(S.lots.map(e=>[e.id,e])),D=_e(`local`),O=_e(`session`),k=u(D,S.id,S.fictional?()=>be(S):d),A=y(D,S.id),j=_(S.lots,A),M=d(),N=``,P=``,F=``,I=``,L=`lotes`;document.title=`Painel, ${S.shortName}, Mapa de Lotes`;var Ee=`<p class="demo-banner" role="note"><strong>Demonstração.</strong> As pessoas e os telefones são inventados, e tudo fica guardado só neste navegador. O painel de um cliente real usa login próprio e vale para todos os aparelhos. <a href="../#preco">Ver preço e como contratar</a></p>`,R=e=>T.querySelector(e),z=e=>j.find(t=>t.id===e);function B(e=``){T.innerHTML=`
    <main class="login">
      <form class="login-card" id="login" novalidate>
        <span class="lock">${c.lock}</span>
        <p class="kicker">${i(t.productName)}, ${i(S.shortName)}</p>
        <h1>Painel da loteadora</h1>
        <div class="demo-hint">
          <p><strong>Demonstração:</strong> entre sem senha e veja o painel com pessoas e vendas inventadas.</p>
          <button class="btn btn--primary btn--block" type="button" id="demo-enter">Entrar na demonstração</button>
        </div>
        <label for="pin">Ou digite o PIN de acesso</label>
        <input id="pin" name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="12"
          aria-describedby="pin-help${e?` pin-error`:``}" ${e?`aria-invalid="true"`:``} />
        ${e?`<p class="error" id="pin-error" role="alert">${e}</p>`:``}
        <button class="btn btn--ghost btn--block" type="submit">Entrar</button>
        <p class="pin-note" id="pin-help">O PIN de demonstração é <code>${t.demoAdminPin}</code>. Ele só mostra o painel; não é uma proteção de verdade.</p>
        <a class="back" href="../mapa/${w}">${c.map} Ver o mapa do comprador</a>
      </form>
    </main>`;let n=R(`#pin`);(e||!window.matchMedia(`(pointer: coarse)`).matches)&&n.focus(),R(`#demo-enter`).addEventListener(`click`,()=>{O.setItem(C,`1`),$()}),R(`#login`).addEventListener(`submit`,e=>{e.preventDefault(),n.value.trim()===t.demoAdminPin?(O.setItem(C,`1`),$()):B(`PIN incorreto. Tente de novo.`)})}var V=e=>A.lots[e.id]!==void 0,H=(e,t,n)=>`${e} ${e===1?t:n}`,De=e=>M.leads.filter(t=>t.lotId===e&&t.stage!==`descartado`).length,Oe=()=>j.filter(e=>e.status===`reservado`&&M.reservations[e.id]&&h(M.reservations[e.id]));function ke(){let e=N.toUpperCase().replace(/[^A-Z0-9]/g,``);return j.filter(t=>(!P||t.block===P)&&(!F||t.status===F)&&(!e||t.id.replace(`-`,``).includes(e)||String(t.number)===e))}function Ae(){let e=de(j),t=f(j,M),n=t=>e.total?t/e.total*100:0,r=(t,n)=>`
    <div class="tile tile--${t}">
      <span class="tile-label"><span class="dot" aria-hidden="true"></span>${s[t]}s</span>
      <strong class="tile-count">${e.count[t]}</strong>
      <span class="tile-value"><span>${n}</span> <b>${o(e.value[t])}</b></span>
    </div>`,i=Object.keys(A.lots).length,c=Oe();return`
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
      <li><strong id="funnel-leads">${t.leads}</strong><span>${t.leads===1?`interessado`:`interessados`} em ${H(t.lotsWithLeads,`lote`,`lotes`)}</span></li>
      <li><strong>${t.reserved}</strong><span>${t.reserved===1?`reservado`:`reservados`}</span></li>
      <li><strong>${t.sold}</strong><span>${t.sold===1?`vendido`:`vendidos`}</span></li>
    </ol>
    ${c.length?`<p class="alert" id="expired" role="status"><strong>${H(c.length,`reserva vencida`,`reservas vencidas`)}:</strong> ${c.map(e=>e.id).join(`, `)}. Renove a reserva ou marque o lote como livre.</p>`:``}
    <p class="saved">${i===0?`Nada alterado ainda. Mude a situação ou o preço de um lote e veja o mapa do comprador acompanhar.`:`${i} ${i===1?`lote alterado`:`lotes alterados`}, salvo neste navegador em ${a(A.updatedAt??``)}`}</p>`}function je(e){let t=M.reservations[e.id],n=M.sales[e.id],r=De(e.id),a=r?H(r,`interessado`,`interessados`):`Sem interessados`,o=!1;e.status===`reservado`?t?(o=h(t),a=`${i(t.buyerName)}, ${o?`reserva vencida em`:`até`} ${Se(t.expiresAt).slice(0,5)}`):a=`Reserva sem comprador informado`:e.status===`vendido`&&(a=n?.buyerName?`Vendido para ${i(n.buyerName)}`:`Comprador não informado`);let s=e.status===`reservado`?t:e.status===`vendido`?n:void 0,c=v(M,s?.brokerId??M.lotBrokers[e.id]);return`
    <span class="crm-line${o?` crm-line--warn`:``}">${a}</span>
    <span class="crm-sub">${c?`Corretor: ${i(c)}`:`Sem corretor`}</span>
    <button type="button" class="link-btn" data-edit aria-label="Comprador e corretor do lote ${e.id}">${e.status===`reservado`&&!t?`Informar comprador`:`Editar`}</button>`}var Me=e=>`Quadra ${e.block}, Lote ${e.number}${V(e)?`, <em>alterado</em>`:``}`;function Ne(e){return`
    <tr role="row" data-lot="${e.id}" class="row row--${e.status}${V(e)?` is-changed`:``}">
      <th scope="row" role="rowheader">
        <span class="lot-id">${e.id}</span>
        <span class="lot-sub">${Me(e)}</span>
      </th>
      <td role="cell" class="cell-area">${l(e.area)}</td>
      <td role="cell" class="cell-status">
        <div class="seg" role="group" aria-label="Situação do lote ${e.id}">
          ${b.map(t=>`<button type="button" class="seg-btn seg-btn--${t}" data-status="${t}" aria-pressed="${e.status===t}">${s[t]}</button>`).join(``)}
        </div>
      </td>
      <td role="cell" class="cell-crm">${je(e)}</td>
      <td role="cell" class="cell-price">
        <label class="price-input"><span>R$</span>
          <input type="text" inputmode="numeric" autocomplete="off" value="${r(e.price)}" data-price aria-label="Preço do lote ${e.id}, em reais" />
        </label>
      </td>
    </tr>`}function U(){let e=ke();R(`#rows`).innerHTML=e.map(Ne).join(``)||`<tr role="row"><td role="cell" colspan="5" class="empty">Nenhum lote com esse filtro.</td></tr>`,R(`#row-count`).textContent=`${e.length} de ${j.length} lotes`}function W(){R(`#stats`).innerHTML=Ae(),R(`#reset`).disabled=!1;let e=M.leads.filter(e=>e.stage===`novo`).length;R(`#tab-count`).textContent=e?String(e):``,R(`#tab-count`).hidden=e===0}function Pe(t){let r=j.find(e=>e.id===t.lotId),a=t.name.split(` `)[0],o=r?`Olá${a?`, ${a}`:``}! Aqui é do ${S.name}. Vi seu interesse no Lote ${r.number} da Quadra ${r.block}. Posso ajudar?`:``,l=v(M,M.lotBrokers[t.lotId]);return`
    <li class="lead lead--${t.stage}" data-lead="${i(t.id)}">
      <div class="lead-who">
        <strong>${t.name?i(t.name):`Sem nome`}</strong>
        <span>${t.phone?i(p(t.phone)):`Foi direto ao WhatsApp, sem deixar contato`}</span>
      </div>
      <div class="lead-lot">
        <b>Lote ${i(t.lotId)}</b>
        <span>${r?`${s[r.status]}, ${n(r.price)}`:`Lote fora do arquivo`}</span>
      </div>
      <p class="lead-meta">${g(t.createdAt)}${l?`, corretor: ${i(l)}`:``}</p>
      <div class="lead-actions">
        <label class="sr-only" for="stage-${i(t.id)}">Etapa do atendimento</label>
        <select id="stage-${i(t.id)}" data-lead-stage>
          ${ce.map(e=>`<option value="${e}"${e===t.stage?` selected`:``}>${x[e]}</option>`).join(``)}
        </select>
        ${t.phone&&o?`<a class="btn btn--ghost" href="${i(e(t.phone,o))}" target="_blank" rel="noopener noreferrer">${c.whatsapp}<span>Chamar</span></a>`:``}
      </div>
    </li>`}function G(){let e=M.leads.filter(e=>!I||e.stage===I);R(`#leads`).innerHTML=e.map(Pe).join(``)||`<li class="empty">${M.leads.length?`Nenhum interessado nessa etapa.`:`Ainda não há interessados. Eles aparecem aqui quando alguém toca em "Tenho interesse" no mapa.`}</li>`,R(`#lead-count`).textContent=`${e.length} de ${H(M.leads.length,`interessado`,`interessados`)}`,R(`#export-leads`).disabled=M.leads.length===0}var Fe=(e=``)=>`<option value="">Sem corretor</option>${M.brokers.map(t=>`<option value="${i(t.id)}"${t.id===e?` selected`:``}>${i(t.name)}</option>`).join(``)}`;function K(){R(`#brokers`).innerHTML=M.brokers.map(e=>{let t=j.filter(t=>M.lotBrokers[t.id]===e.id),n=j.filter(t=>t.status===`vendido`&&(M.sales[t.id]?.brokerId??M.lotBrokers[t.id])===e.id),r=j.filter(t=>t.status===`reservado`&&(M.reservations[t.id]?.brokerId??M.lotBrokers[t.id])===e.id);return`
        <li class="broker" data-broker="${i(e.id)}">
          <div class="broker-who"><strong>${i(e.name)}</strong><span>${e.phone?i(p(e.phone)):`Sem telefone`}</span></div>
          <dl class="broker-numbers">
            <div><dt>Lotes</dt><dd>${t.length}</dd></div>
            <div><dt>Reservas</dt><dd>${r.length}</dd></div>
            <div><dt>Vendas</dt><dd>${n.length}</dd></div>
            <div><dt>Vendido</dt><dd>${o(n.reduce((e,t)=>e+t.price,0))}</dd></div>
          </dl>
          <button type="button" class="link-btn link-btn--danger" data-remove-broker aria-label="Remover ${i(e.name)}">Remover</button>
        </li>`}).join(``)||`<li class="empty">Nenhum corretor cadastrado.</li>`,R(`#assign-broker`).innerHTML=Fe()}function q(){for(let e of[`lotes`,`interessados`,`corretores`])R(`#tab-${e}`).hidden=e!==L,R(`[data-tab="${e}"]`).setAttribute(`aria-pressed`,String(e===L));L===`lotes`&&U(),L===`interessados`&&G(),L===`corretores`&&K()}var Ie=0;function J(e){let t=R(`#toast`);t.textContent=e,t.classList.add(`is-visible`),clearTimeout(Ie),Ie=window.setTimeout(()=>t.classList.remove(`is-visible`),2800)}function Y(e=A){A=e,j=_(S.lots,A),ue(D,S.id,A)||J(`Não foi possível salvar neste navegador.`),W()}function X(e){M=e,k.save(M).then(e=>{e||J(`Não foi possível salvar neste navegador.`)}),W()}function Z(e,t,n){let r=document.createElement(`a`);r.href=URL.createObjectURL(new Blob([t],{type:n})),r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3)}var Q=()=>new Date().toISOString().slice(0,10);function $(){let e=S.blocks.map(e=>e.id);T.innerHTML=`
    <header class="admin-top">
      <div>
        <p class="kicker">${i(t.productName)}, painel ${S.fictional?`<span class="demo-tag">Demonstração</span>`:``}</p>
        <h1>${i(S.name)}</h1>
      </div>
      <nav class="admin-nav" aria-label="Painel">
        <a class="btn btn--ghost" href="../mapa/${w}" target="_blank" rel="noopener">${c.map}<span>Ver mapa</span></a>
        <button type="button" class="btn btn--ghost" id="logout">Sair</button>
      </nav>
    </header>
    <main class="admin-main">
      ${S.fictional?Ee:``}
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
              <select id="status"><option value="">Todas</option>${b.map(e=>`<option value="${e}">${s[e]}</option>`).join(``)}</select>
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
            <caption class="sr-only">Lotes do ${i(S.name)}: situação, comprador, corretor e preço</caption>
            <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Lote</th><th scope="col" role="columnheader">Área</th><th scope="col" role="columnheader">Situação</th><th scope="col" role="columnheader">Comprador e corretor</th><th scope="col" role="columnheader">Preço</th></tr></thead>
            <tbody id="rows" role="rowgroup"></tbody>
          </table>
        </div>
      </div>

      <div id="tab-interessados" class="tab-panel" hidden>
        <section class="toolbar" aria-label="Filtro e exportação dos interessados">
          <div class="toolbar-filters">
            <label class="tf"><span>Etapa</span>
              <select id="lead-filter"><option value="">Todas</option>${ce.map(e=>`<option value="${e}">${x[e]}</option>`).join(``)}</select>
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
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`,W(),q(),T.querySelector(`.tabs`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-tab]`);t&&(L=t.dataset.tab,q())});let a=R(`#rows`),o=(e,t)=>{e.className=`row row--${t.status}${V(t)?` is-changed`:``}`,e.querySelector(`.lot-sub`).innerHTML=Me(t),e.querySelector(`.cell-crm`).innerHTML=je(t)};a.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`tr[data-lot]`);if(!n)return;let r=E.get(n.dataset.lot);if(t.closest(`[data-edit]`))return d(r.id);let i=t.closest(`[data-status]`);if(!i)return;let a=i.dataset.status;if(z(r.id).status===a)return;let c=M;c=a===`vendido`?ne(c,r.id):oe(c,r.id),a===`livre`&&(c=ie(c,r.id)),M=c,k.save(M),Y(he(A,r,{status:a})),n.querySelectorAll(`[data-status]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e===i))}),o(n,z(r.id)),J(`Lote ${r.id} marcado como ${s[a].toLowerCase()}`)}),a.addEventListener(`change`,e=>{let t=e.target;if(!t.matches(`[data-price]`))return;let i=t.closest(`tr[data-lot]`),a=E.get(i.dataset.lot),s=z(a.id),c=ee(t.value);!c||c<1e3?(t.value=r(s.price),J(`Preço inválido: digite o valor em reais, sem centavos.`)):(t.value=r(c),c!==s.price&&(Y(he(A,a,{price:c})),o(i,z(a.id)),J(`Preço do lote ${a.id}: ${n(c)}`)))}),a.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`[data-price]`)&&e.target.blur()}),R(`#search`).addEventListener(`input`,e=>{N=e.target.value,U()}),R(`#block`).addEventListener(`change`,e=>{P=e.target.value,U()}),R(`#status`).addEventListener(`change`,e=>{F=e.target.value,U()});let l=R(`#lot-dialog`),u=``;function d(e){u=e;let t=z(e),r=M.reservations[e],i=t.status===`reservado`?r:t.status===`vendido`?M.sales[e]:void 0;R(`#lot-dialog-title`).textContent=`Lote ${t.number}, Quadra ${t.block}`,R(`#lot-dialog-note`).textContent=t.status===`livre`?`Lote livre. Para registrar um comprador, marque o lote como reservado ou vendido.`:`${s[t.status]}, ${n(t.price)}.`,R(`#lot-broker`).innerHTML=Fe(i?.brokerId??M.lotBrokers[e]??``),R(`#lot-buyer`).hidden=t.status===`livre`,R(`#buyer-name`).value=i?.buyerName??``,R(`#buyer-phone`).value=i?.buyerPhone?p(i.buyerPhone):``,R(`#lot-days-field`).hidden=t.status!==`reservado`,R(`#lot-days-label`).textContent=r?`Reserva ${h(r)?`vencida em`:`válida até`} ${Se(r.expiresAt)}`:`Reserva válida por`,R(`#lot-days`).innerHTML=(r?`<option value="">Manter a data</option>`:``)+[3,7,15,30].map(e=>`<option value="${e}"${!r&&e===7?` selected`:``}>${r?`Renovar por `:``}${e} dias</option>`).join(``),R(`#lot-error`).hidden=!0,l.showModal()}R(`#lot-cancel`).addEventListener(`click`,()=>l.close()),R(`#lot-form`).addEventListener(`input`,()=>{R(`#lot-error`).hidden=!0}),R(`#broker-form`).addEventListener(`input`,()=>{R(`#broker-error`).hidden=!0}),R(`#lot-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=z(u),n=e=>{R(`#lot-error`).textContent=e,R(`#lot-error`).hidden=!1},r=R(`#lot-broker`).value,i=we(M,t.id,r||null);if(t.status!==`livre`){let e=R(`#buyer-name`).value.trim(),a=R(`#buyer-phone`).value.trim(),o=a?m(a):``;if(o===null)return n(`Telefone inválido. Use DDD e número, por exemplo (11) 98765-4321.`);let s=Number(R(`#lot-days`).value);if(t.status===`reservado`&&(s||!i.reservations[t.id])){if(!e)return n(`Informe o nome do comprador para registrar a reserva.`);i=te(i,t.id,{buyerName:e,buyerPhone:o,days:s||7,...r?{brokerId:r}:{}})}else{if(t.status===`reservado`&&!e)return n(`Informe o nome do comprador.`);i=se(i,t.id,{buyerName:e,buyerPhone:o})}let c=r?{brokerId:r}:{};if(i.reservations[t.id]){let{brokerId:e,...n}=i.reservations[t.id];i={...i,reservations:{...i.reservations,[t.id]:{...n,...c}}}}if(i.sales[t.id]){let{brokerId:e,...n}=i.sales[t.id];i={...i,sales:{...i.sales,[t.id]:{...n,...c}}}}}X(i),l.close();let s=a.querySelector(`tr[data-lot="${t.id}"]`);s&&o(s,t),J(`Lote ${t.id} atualizado`)}),R(`#lead-filter`).addEventListener(`change`,e=>{I=e.target.value,G()}),R(`#leads`).addEventListener(`change`,e=>{let t=e.target,n=t.closest(`[data-lead]`);t.matches(`[data-lead-stage]`)&&n&&(X(re(M,n.dataset.lead,t.value)),n.className=`lead lead--${t.value}`,J(`Etapa: ${x[t.value].toLowerCase()}`))}),R(`#export-leads`).addEventListener(`click`,()=>{Z(`interessados-${S.id}-${Q()}.csv`,pe(M,j),`text/csv;charset=utf-8`),J(`Planilha de interessados exportada`)}),R(`#export-csv`).addEventListener(`click`,()=>{Z(`lotes-${S.id}-${Q()}.csv`,fe(j,M),`text/csv;charset=utf-8`),J(`Planilha de lotes exportada`)}),R(`#broker-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=R(`#broker-name`),n=R(`#broker-phone`),r=R(`#broker-error`),i=n.value.trim()?m(n.value):``;r.hidden=!0,!t.value.trim()||i===null?(r.textContent=t.value.trim()?`Telefone inválido. Use DDD e número, por exemplo (11) 98765-4321.`:`Informe o nome do corretor.`,r.hidden=!1):(X(Te(M,{name:t.value,phone:i})),t.value=``,n.value=``,K(),J(`Corretor cadastrado`))}),R(`#brokers`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-broker]`);t&&e.target.closest(`[data-remove-broker]`)&&(X(ae(M,t.dataset.broker)),K(),J(`Corretor removido. Os lotes dele ficaram sem corretor.`))}),R(`#assign-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=R(`#assign-block`).value,n=R(`#assign-broker`).value||null,r=M;for(let e of j.filter(e=>e.block===t))r=we(r,e.id,n);X(r),K(),J(n?`Quadra ${t} entregue a ${v(M,n)}`:`Quadra ${t} ficou sem corretor`)}),R(`#export`).addEventListener(`click`,()=>{let e=me(S,j);Z(`mapa-de-lotes-${S.id}-${e.exportedAt.slice(0,10)}.json`,JSON.stringify(e,null,2),`application/json`),J(`Arquivo exportado`)});let f=R(`#import-file`);R(`#import`).addEventListener(`click`,()=>f.click()),f.addEventListener(`change`,async()=>{let e=f.files?.[0];if(f.value=``,!e)return;let t;try{t=JSON.parse(await e.text())}catch{J(`O arquivo não é um JSON válido.`);return}let n=xe(t,S);n.ok?(Y(n.overrides),U(),J(n.changed===0?`Importado: nenhuma diferença do original`:`Importado: ${n.changed} lotes alterados`)):J(n.error)});let g=R(`#confirm`);R(`#reset`).addEventListener(`click`,()=>g.showModal()),R(`#confirm-no`).addEventListener(`click`,()=>g.close()),R(`#confirm-yes`).addEventListener(`click`,async()=>{g.close(),ye(D,S.id),A=le(),j=_(S.lots,A),await k.reset(),M=await k.load(),W(),q(),J(`Demonstração restaurada`)}),R(`#logout`).addEventListener(`click`,()=>{O.removeItem(C),B()})}window.addEventListener(`storage`,async e=>{(e.key===null||e.key===ve(S.id)||e.key===Ce(S.id))&&(A=y(D,S.id),j=_(S.lots,A),M=await k.load(),T.querySelector(`#rows`)&&(W(),q()))}),k.load().then(e=>{M=e,O.getItem(C)===`1`?$():B()});