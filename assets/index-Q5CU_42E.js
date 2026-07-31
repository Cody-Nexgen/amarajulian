(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const u of r.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const h={a:"Amara",b:"Julian"},p={dateShort:"September 14, 2026",dateLong:"Saturday, the fourteenth of September",year:"Two thousand and twenty-six",venue:"Villa Serrana",city:"Ravello, Amalfi Coast",ceremony:"Four o’clock in the afternoon",reception:"Six o’clock until late",dress:"Black tie",rsvpBy:"the first of July"},G=[{path:"/",label:"Home"},{path:"/story",label:"Our Story"},{path:"/gallery",label:"Gallery"},{path:"/details",label:"Details"},{path:"/rsvp",label:"RSVP"}],ae="cubic-bezier(0.16, 1, 0.3, 1)",te="cubic-bezier(0.4, 0, 1, 1)",V=window.matchMedia("(prefers-reduced-motion: reduce)"),Y=a=>V.matches?Math.min(a,160):a;function Q(a){const e=getComputedStyle(a).transform;if(!e||e==="none")return{s:0,p:0};try{const t=new DOMMatrixReadOnly(e),n=a.offsetWidth||1;return{s:t.a,p:t.e/n*100}}catch{return{s:0,p:0}}}function Z(a,e,t,n){return a.getAnimations().forEach(s=>s.cancel()),a.animate(e,{duration:t,easing:n,fill:"forwards"})}function W(a){const{s:e,p:t}=Q(a),n=e<.02&&!V.matches?[{transform:"translateX(0%) scaleX(0)",offset:0},{transform:"translateX(0%) scaleX(0.14)",offset:.18},{transform:"translateX(0%) scaleX(1)",offset:1}]:[{transform:`translateX(${t}%) scaleX(${e})`},{transform:"translateX(0%) scaleX(1)"}];Z(a,n,Y(700),ae)}function J(a){const{s:e,p:t}=Q(a);if(e<=.001)return;const n=e>=.92;Z(a,[{transform:`translateX(${t}%) scaleX(${e})`},n?{transform:"translateX(100%) scaleX(0)"}:{transform:`translateX(${t}%) scaleX(0)`}],Y(380),te)}function ee(a=document){a.querySelectorAll("[data-underline]").forEach(e=>{if(e.dataset.underlineBound)return;const t=e.querySelector(".nav__rule");t&&(e.dataset.underlineBound="1",e.addEventListener("mouseenter",()=>W(t)),e.addEventListener("mouseleave",()=>J(t)),e.addEventListener("focus",()=>{e.matches(":focus-visible")&&W(t)}),e.addEventListener("blur",()=>J(t)))})}let X;function se(a){X=a,a.innerHTML=G.map(e=>`
      <a class="nav__link" href="${e.path}" data-link data-underline>
        ${e.label}
        <span class="nav__rule" aria-hidden="true"></span>
        <span class="nav__dot" aria-hidden="true"></span>
      </a>`).join(""),ee(a)}function ne(a){X&&X.querySelectorAll(".nav__link").forEach(e=>{new URL(e.href,location.origin).pathname===a?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")})}let $;function re(){return $||($=new IntersectionObserver(a=>{for(const e of a)e.isIntersecting&&(e.target.classList.add("is-in"),$.unobserve(e.target))},{rootMargin:"0px 0px -8% 0px",threshold:.05})),$}function oe(a){const e=re(),t=new Map;a.querySelectorAll("[data-reveal]").forEach(n=>{const s=n.closest("[data-reveal-group]")??a,r=t.get(s)??0;t.set(s,r+1),n.style.setProperty("--reveal-delay",`${r*110}ms`),e.observe(n)})}function le(a){$&&a.querySelectorAll("[data-reveal]").forEach(e=>$.unobserve(e))}const L={hero:"/images/hero-couple.webp",arch:"/images/arch-scene.webp",foliage:"/images/foliage.webp","story-01":"/images/story-01.webp","story-02":"/images/story-02.webp","story-03":"/images/story-03.webp","gallery-01":null,"gallery-02":null,"gallery-03":null,"gallery-04":null,"gallery-05":null,"gallery-06":null,"gallery-07":null,"details-01":"/images/details-01.webp","details-02":"/images/details-02.webp","details-03":"/images/details-03.webp","rsvp-01":"/images/rsvp-01.webp"},v=(a="")=>String(a).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function F(a,{ratio:e="4 / 5",alt:t="",className:n=""}={}){const s=L[a],r=s?`<img class="frame__img" src="${v(s)}" alt="${v(t)}" loading="lazy" decoding="async" />`:`<div class="frame__ph">
         <span class="frame__ph-id">${v(a)}</span>
         <span class="frame__ph-ratio">${v(e.replace(/\s/g,""))}</span>
       </div>`;return`<figure class="frame ${n}" style="--ratio:${e}" data-slot="${v(a)}" data-ratio="${v(e)}">${r}</figure>`}function ie(a){a.querySelectorAll(".frame__img").forEach(e=>{e.addEventListener("error",()=>{const t=e.closest(".frame");if(!t)return;const n=t.dataset.slot??"",s=(t.dataset.ratio??"").replace(/\s/g,"");t.innerHTML=`<div class="frame__ph">
            <span class="frame__ph-id">${v(n)}</span>
            <span class="frame__ph-ratio">${v(s)}</span>
          </div>`,console.warn(`[images] ${e.getAttribute("src")} missing — see ASSETS.md`)},{once:!0})})}function de(){return`
    <section class="hero">
      <h1 class="sr-only">${h.a} &amp; ${h.b} — ${p.dateShort}, ${p.venue}, ${p.city}</h1>

      <img class="hero__scene" src="${L.arch}" alt="" fetchpriority="high" aria-hidden="true" />
      <span class="hero__scene-wash" aria-hidden="true"></span>

      <div class="hero__arch" data-depth="6" aria-hidden="true"></div>

      <div class="hero__type" aria-hidden="true">
        <div class="hero__wordmark" data-depth="14">
          <span class="hero__name hero__name--a">${h.a}</span>
          <span class="hero__amp">&amp;</span>
          <span class="hero__name hero__name--b">${h.b}</span>
        </div>
      </div>

      <img class="hero__couple" data-depth="22" src="${L.hero}" alt=""
           fetchpriority="high" decoding="async" aria-hidden="true" />

      <span class="hero__foliage-wrap hero__foliage-wrap--l" data-depth="-40" aria-hidden="true">
        <img class="hero__foliage" src="${L.foliage}" alt="" loading="lazy" />
      </span>
      <span class="hero__foliage-wrap hero__foliage-wrap--r" data-depth="-40" aria-hidden="true">
        <img class="hero__foliage hero__foliage--mirror" src="${L.foliage}" alt="" loading="lazy" />
      </span>
    </section>
  `}let x=null;function ce(a){const e=a.querySelector(".hero");requestAnimationFrame(()=>{requestAnimationFrame(()=>e.classList.add("is-ready"))}),a.querySelectorAll(".hero img").forEach(l=>{l.addEventListener("error",()=>{l.closest(".hero__arch, .layer")?.classList.add("is-missing"),l.style.display="none",console.warn(`[hero] ${l.getAttribute("src")} missing — see ASSETS.md`)})});const t=window.matchMedia("(pointer: fine)"),n=window.matchMedia("(prefers-reduced-motion: reduce)");if(!t.matches||n.matches)return;const s=[...a.querySelectorAll("[data-depth]")].map(l=>({el:l,d:Number(l.dataset.depth),x:0,y:0}));let r=0,u=0,y=!1,d=0,w=0;const i=.16,o=.03,g=4,S=24,E=26;let _=0,f=0,m=!1;const A=l=>{const B=Math.min(l-w,64)||16.667;if(w=l,!m&&(_+=1,_>g&&(f+=B),_>=g+S&&(m=!0,f/S>E))){console.info(`[hero] parallax disabled — averaged ${(f/S).toFixed(1)}ms/frame on this display.`),I();return}const D=1-(1-i)**(B/16.667);let H=!1;for(const c of s){const R=-r*c.d,j=-u*c.d*.55;c.x+=(R-c.x)*D,c.y+=(j-c.y)*D,Math.abs(R-c.x)>o||Math.abs(j-c.y)>o?H=!0:(c.x=R,c.y=j),c.el.style.transform=`translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0)`}H?d=requestAnimationFrame(A):(y=!1,d=0)};function I(){y=!1,d&&cancelAnimationFrame(d),d=0;for(const l of s)l.el.style.transform="",l.el.style.willChange="auto";x?.()}const b=()=>{y||m==="off"||(y=!0,w=performance.now(),d=requestAnimationFrame(A))},O=l=>{r=(l.clientX/window.innerWidth-.5)*2,u=(l.clientY/window.innerHeight-.5)*2,b()},q=()=>{r=0,u=0,b()};window.addEventListener("pointermove",O,{passive:!0}),document.addEventListener("pointerleave",q),x=()=>{window.removeEventListener("pointermove",O),document.removeEventListener("pointerleave",q),d&&cancelAnimationFrame(d),y=!1,x=null}}function ue(){x?.()}const pe=Object.freeze(Object.defineProperty({__proto__:null,mount:ce,render:de,unmount:ue},Symbol.toStringTag,{value:"Module"})),fe=[{numeral:"I",eyebrow:"2018",heading:"How we met",slot:"story-01",ratio:"4 / 5",alt:"Morning mist over a wild meadow",body:["We met at a friend’s birthday dinner. Amara was seated at the far end of the table and spent most of the night talking to someone else entirely.","Julian offered to walk her to the station afterwards. It was a fifteen-minute walk. It took an hour and a half."]},{numeral:"II",eyebrow:"2024",heading:"The question",slot:"story-02",ratio:"3 / 4",alt:"An old olive grove in late afternoon light",body:["Six years later, Julian planned something elaborate for a Saturday. Then he got nervous, and asked her on the Tuesday instead, in the kitchen, while dinner burned.","She said yes before he finished the sentence. We ordered takeaway and called everyone we love."]},{numeral:"III",eyebrow:"2026",heading:"What happens next",slot:"story-03",ratio:"1 / 1",alt:"A calm sea at golden hour seen from a clifftop",body:["We are getting married in September, on a terrace above the sea, in front of the people who got us here.","That means you. Please come — the details are on the next page."]}];function me(){return`
    <div class="section">
      <header class="section__head" data-reveal-group>
        <span class="label" data-reveal>Chapter and verse</span>
        <h2 class="display" data-reveal>Our&nbsp;Story</h2>
        <p class="prose" data-reveal>
          Eight years, told in three parts.
        </p>
      </header>

      ${fe.map((a,e)=>`
        <article class="block ${e%2?"block--flip":""}" data-reveal-group>
          <div class="block__media" data-reveal>
            ${F(a.slot,{ratio:a.ratio,alt:a.alt})}
          </div>
          <div class="block__body">
            <span class="block__numeral" data-reveal aria-hidden="true">${a.numeral}</span>
            <span class="label" data-reveal>${a.eyebrow}</span>
            <h3 class="display display--sm" data-reveal>${a.heading}</h3>
            ${a.body.map(t=>`<p class="prose" data-reveal>${t}</p>`).join("")}
          </div>
        </article>`).join("")}
    </div>
  `}const he=Object.freeze(Object.defineProperty({__proto__:null,render:me},Symbol.toStringTag,{value:"Module"})),ge=[{slot:"gallery-01",ratio:"4 / 5",cls:"g1",alt:"The couple on the villa steps"},{slot:"gallery-02",ratio:"3 / 4",cls:"g2",alt:"Lemon grove in late afternoon light"},{slot:"gallery-03",ratio:"1 / 1",cls:"g3",alt:"Hands, close"},{slot:"gallery-04",ratio:"4 / 3",cls:"g4",alt:"The terrace looking out to sea"},{slot:"gallery-05",ratio:"16 / 9",cls:"g5",alt:"The coast at dusk"},{slot:"gallery-06",ratio:"3 / 4",cls:"g6",alt:"Amara, laughing"},{slot:"gallery-07",ratio:"4 / 5",cls:"g7",alt:"Julian on the path down"}];function ve(){return`
    <div class="section section--gallery">
      <header class="section__head" data-reveal-group>
        <span class="label" data-reveal>Selected frames</span>
        <h2 class="display" data-reveal>Gallery</h2>
      </header>

      <div class="stagger">
        ${ge.map(a=>`
          <div class="stagger__item ${a.cls}" data-reveal data-reveal-group>
            ${F(a.slot,{ratio:a.ratio,alt:a.alt})}
          </div>`).join("")}
      </div>
    </div>
  `}const ye=Object.freeze(Object.defineProperty({__proto__:null,render:ve},Symbol.toStringTag,{value:"Module"})),_e=[{slot:"details-01",ratio:"3 / 4",alt:"The ceremony garden",eyebrow:"First",heading:"The Ceremony",lines:[[p.dateLong,p.year],[p.ceremony],["The upper garden",`${p.venue}, ${p.city}`]],note:"Arrive from half past three. The garden is reached by a gravel path — flat shoes are the wise choice."},{slot:"details-02",ratio:"3 / 4",alt:"The reception terrace at dusk",eyebrow:"Then",heading:"The Reception",lines:[["Dinner and dancing"],[p.reception],["The sea terrace","Same address, one level down"]],note:"Dinner is served at eight. There will be a very long table and a shorter speech than you fear."},{slot:"details-03",ratio:"3 / 4",alt:"Formal attire detail",eyebrow:"Wearing",heading:"Dress & Travel",lines:[[p.dress],["Naples is the nearest airport","Ninety minutes by car"],["Cars run from the piazza","From three o’clock"]],note:"September on the coast is warm by day and cool after ten. Bring something for your shoulders."}];function be(){return`
    <div class="section">
      <header class="section__head" data-reveal-group>
        <span class="label" data-reveal>Everything you need</span>
        <h2 class="display" data-reveal>Details</h2>
        <p class="prose" data-reveal>
          One venue, one afternoon into one night. Below is the shape of it.
        </p>
      </header>

      <div class="cards">
        ${_e.map((a,e)=>`
          <article class="card card--${e+1}" data-reveal-group>
            <div data-reveal>${F(a.slot,{ratio:a.ratio,alt:a.alt})}</div>
            <span class="label" data-reveal>${a.eyebrow}</span>
            <h3 class="display display--sm" data-reveal>${a.heading}</h3>
            <dl class="card__lines" data-reveal>
              ${a.lines.map(t=>`<div class="card__line">${t.map(n=>`<span>${n}</span>`).join("")}</div>`).join("")}
            </dl>
            <p class="prose prose--sm" data-reveal>${a.note}</p>
          </article>`).join("")}
      </div>

      <div class="section__tail" data-reveal-group>
        <hr class="rule" data-reveal />
        <p class="quote" data-reveal>Come early. Stay late. Wear what you can dance in.</p>
      </div>
    </div>
  `}const we=Object.freeze(Object.defineProperty({__proto__:null,render:be},Symbol.toStringTag,{value:"Module"}));function Se(){return`
    <div class="section section--rsvp">
      <div class="rsvp">
        <aside class="rsvp__aside" data-reveal-group>
          <div data-reveal>
            ${F("rsvp-01",{ratio:"3 / 4",alt:"The couple on the terrace"})}
          </div>
          <span class="label" data-reveal>Kindly reply by ${p.rsvpBy}</span>
        </aside>

        <div class="rsvp__main" data-reveal-group>
          <span class="label" data-reveal>Will you join us</span>
          <h2 class="display" data-reveal>RSVP</h2>
          <p class="prose" data-reveal>
            One card per guest, please — it keeps the seating chart honest.
          </p>

          <form class="form" novalidate data-reveal>
            <div class="field">
              <label class="field__label" for="rsvp-name">Full name</label>
              <input class="field__input" id="rsvp-name" name="name" type="text"
                     autocomplete="name" required />
              <span class="field__error" data-error-for="name"></span>
            </div>

            <div class="field">
              <label class="field__label" for="rsvp-email">Email</label>
              <input class="field__input" id="rsvp-email" name="email" type="email"
                     autocomplete="email" required />
              <span class="field__error" data-error-for="email"></span>
            </div>

            <fieldset class="field field--choice">
              <legend class="field__label">Attending</legend>
              <div class="choice">
                <label class="choice__opt">
                  <input type="radio" name="attending" value="yes" required />
                  <span>Joyfully accepts</span>
                </label>
                <label class="choice__opt">
                  <input type="radio" name="attending" value="no" />
                  <span>Regretfully declines</span>
                </label>
              </div>
              <span class="field__error" data-error-for="attending"></span>
            </fieldset>

            <div class="field field--half" data-when-attending>
              <label class="field__label" for="rsvp-guests">Party size</label>
              <select class="field__input field__input--select" id="rsvp-guests" name="guests">
                <option value="1">Just me</option>
                <option value="2">Two of us</option>
                <option value="3">Three</option>
                <option value="4">Four</option>
                <option value="5">Five</option>
                <option value="6">Six</option>
                <option value="7">Seven</option>
                <option value="8">Eight</option>
                <option value="other">Other — I’ll say</option>
              </select>
            </div>

            <div class="field field--half" data-when-attending>
              <label class="field__label" for="rsvp-meal">Menu</label>
              <select class="field__input field__input--select" id="rsvp-meal" name="meal">
                <option value="fish">Fish</option>
                <option value="meat">Meat</option>
                <option value="vegetarian">Vegetarian</option>
              </select>
            </div>

            <div class="field field--tuck" data-guest-other hidden>
              <label class="field__label" for="rsvp-guest-count">How many in your party</label>
              <input class="field__input" id="rsvp-guest-count" name="guestCount"
                     type="number" min="1" max="8" step="1" inputmode="numeric" />
              <span class="field__error" data-error-for="guestCount"></span>
            </div>

            <div class="field">
              <label class="field__label" for="rsvp-note">
                Anything we should know
                <span class="field__hint">Optional</span>
              </label>
              <textarea class="field__input field__input--area" id="rsvp-note" name="note"
                        rows="2"></textarea>
            </div>

            <button class="submit" type="submit" data-underline>
              Send it
              <span class="nav__rule" aria-hidden="true"></span>
            </button>
          </form>

          <div class="sent" hidden>
            <span class="label">Received</span>
            <p class="quote sent__line">Thank you. ${h.a} and ${h.b} will see you in September.</p>
            <p class="prose sent__meta"></p>
          </div>
        </div>
      </div>
    </div>
  `}function $e(a){const e=a.querySelector(".form"),t=a.querySelector(".sent");if(!e)return;const n=(i,o)=>{const g=e.querySelector(`[data-error-for="${i}"]`);g&&(g.textContent=o??"")},s=e.querySelectorAll("[data-when-attending]"),r=()=>{const i=e.querySelector('input[name="attending"]:checked')?.value==="yes";s.forEach(o=>o.classList.toggle("is-off",!i))};e.querySelectorAll('input[name="attending"]').forEach(i=>{i.addEventListener("change",()=>{n("attending",""),r()})}),r();const u=e.elements.guests,y=e.querySelector("[data-guest-other]"),d=e.elements.guestCount,w=({focus:i=!1}={})=>{const o=u.value==="other";y.hidden=!o,o?i&&d.focus():(d.value="",n("guestCount",""))};u.addEventListener("change",()=>w({focus:!0})),w(),e.querySelectorAll(".field__input").forEach(i=>{i.addEventListener("input",()=>n(i.name,""))}),e.addEventListener("submit",i=>{i.preventDefault();const o=new FormData(e),g=String(o.get("name")??"").trim(),S=String(o.get("email")??"").trim(),E=o.get("attending");let _=null;const f=(b,O,q)=>{n(b,O),_??(_=q)};g||f("name","We need a name for the card",e.elements.name),S?/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(S)||f("email","That address looks incomplete",e.elements.email):f("email","We need somewhere to write back",e.elements.email),E||f("attending","Please choose one",e.querySelector(".choice__opt input"));let m=Number(o.get("guests"));if(E==="yes"&&o.get("guests")==="other"){const b=String(o.get("guestCount")??"").trim();m=Number(b),!b||!Number.isInteger(m)||m<1?f("guestCount","Enter a number",d):m>8&&f("guestCount","Eight is the most per card — please send a second reply for the rest",d)}if(_){_.focus();return}const A=m===1?"one seat":`${m} seats`,I=E==="yes"?`${g} · ${A} · ${o.get("meal")}`:`${g} · we will miss you`;t.querySelector(".sent__meta").textContent=I,e.classList.add("is-sent"),e.addEventListener("transitionend",()=>{e.hidden=!0,t.hidden=!1,requestAnimationFrame(()=>t.classList.add("is-in"))},{once:!0})})}const Ee=Object.freeze(Object.defineProperty({__proto__:null,mount:$e,render:Se},Symbol.toStringTag,{value:"Module"})),P={"/":pe,"/story":he,"/gallery":ye,"/details":we,"/rsvp":Ee},K=document.getElementById("stage");let T=null,k=null,M=!1,C=0;const N=a=>{const e=(a||"/").replace(/\/+$/,"")||"/";return P[e]?e:"/"},Le=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--page-t"))||900;function Te(a){const e=document.createElement("main");return e.className="page",e.dataset.route=a,e.innerHTML=P[a].render(),e}function U(a,e){P[a].mount?.(e),ee(e),ie(e),oe(e),ne(a);const t=G.find(n=>n.path===a)?.label;document.title=a==="/"?`${h.a} & ${h.b}`:`${t} — ${h.a} & ${h.b}`}function Ae(a,e){P[a]?.unmount?.(e),le(e),e.remove()}function z(a,{back:e=!1,initial:t=!1}={}){const n=N(a);if(M||n===T&&!t)return;const s=Te(n);if(t||!k){K.appendChild(s),k=s,T=n,U(n,s);return}M=!0;const r=k,u=T;s.classList.add("page--incoming"),r.classList.add("page--outgoing"),e&&(s.classList.add("page--back"),r.classList.add("page--back")),K.appendChild(s),U(n,s),k=s,T=n,s.offsetHeight,requestAnimationFrame(()=>{s.classList.add("page--animate"),r.classList.add("page--animate")}),window.setTimeout(()=>{Ae(u,r),s.classList.remove("page--incoming","page--animate","page--back"),M=!1},Le()+80)}function Oe(a){const e=a.target.closest("a[data-link]");if(!e||a.button!==0||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey)return;const t=new URL(e.href,location.origin);if(t.origin!==location.origin||(a.preventDefault(),M))return;const n=N(t.pathname);n!==T&&(C+=1,history.pushState({i:C},"",n),z(n))}function qe(a){const e=a.state?.i??0,t=e<C;C=e,z(location.pathname,{back:t})}function ke(){history.replaceState({i:0},"",N(location.pathname)),document.addEventListener("click",Oe),window.addEventListener("popstate",qe),z(location.pathname,{initial:!0})}se(document.getElementById("nav"));ke();
