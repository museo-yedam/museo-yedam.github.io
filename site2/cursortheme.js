(function(){var th=window.MUSEO_THEME;if(!th)return;var c=th.roseD||th.rose;
Promise.all(['cursor_arrow.svg?v=3','cursor_hand.svg?v=3'].map(function(u){return fetch(u).then(function(r){return r.text()})})).then(function(t){
var u=t.map(function(s){return 'url("data:image/svg+xml,'+encodeURIComponent(s.replace(/#ff8fb3/gi,c))+'")'}),A=u[0]+' 1 1,auto!important',H=u[1]+' 14 1,pointer!important',o='html.own-cursor:not(.is-fs) body';
var st=document.createElement('style');st.textContent='html,html *,html body *,'+o+','+o+' *{cursor:'+A+'}html body a,html body a *,html body button,html body button *,'+o+' a,'+o+' a *,'+o+' button,'+o+' button *,'+o+' [role=button],'+o+' .pl-track{cursor:'+H+'}.player.is-idle,.player.is-idle *{cursor:none!important}';document.head.appendChild(st)})})();
