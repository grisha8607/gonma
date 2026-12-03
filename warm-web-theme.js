/* GONMA premium iOS-inspired web styling. Web bundle only; preserves layout and behavior. */
(()=>{
  if(document.getElementById('gonma-premium-web-theme'))return;
  const style=document.createElement('style');
  style.id='gonma-premium-web-theme';
  style.textContent=`
    :root{
      --ios-canvas:#f5f6fc;--ios-paper:#ffffff;--ios-paper-soft:#fbfaff;
      --ios-ink:#191a32;--ios-muted:#777991;--ios-line:#e5e5f1;
      --ios-violet:#7055df;--ios-violet-deep:#563bc8;--ios-lilac:#eee9ff;
      --ios-blue:#58a9eb;--ios-mint:#39bba3;--ios-pink:#f08eb9;
      --ios-shadow:0 14px 38px rgba(63,53,123,.10);
      --bg:var(--ios-canvas);--card:var(--ios-paper);--ink:var(--ios-ink);
      --muted:var(--ios-muted);--line:var(--ios-line);--green:var(--ios-violet);
      --pale:var(--ios-lilac);--gold:#fff2df;
    }
    html{background:var(--ios-canvas);scrollbar-color:#a99be7 #eeedf6;scrollbar-width:thin}
    body{color:var(--ios-ink)!important;background:radial-gradient(ellipse at 8% 0%,rgba(211,204,255,.48),transparent 31%),radial-gradient(ellipse at 95% 6%,rgba(199,235,255,.53),transparent 29%),linear-gradient(145deg,#f9f9ff 0%,#f5f6fc 54%,#f7f4fb 100%)!important}
    body,button,input,select,textarea{font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','DM Sans',sans-serif}
    .card:not(.modal-card){border:1px solid rgba(255,255,255,.96)!important;border-radius:24px!important;background:linear-gradient(145deg,rgba(255,255,255,.99),rgba(253,252,255,.98) 68%,rgba(246,249,255,.98))!important;box-shadow:0 12px 32px rgba(63,53,123,.09),inset 0 1px 0 #fff!important}
    .tile,.patient-card,.history-row,.service-check,.staff-service-row,.service-batch-row{border-color:#e7e4f2!important;border-radius:18px!important;background:linear-gradient(145deg,#fff,#fbfaff 70%,#f5f9ff)!important;box-shadow:0 6px 18px rgba(63,53,123,.06);transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}
    .tile:hover,.patient-card:hover,.history-row:hover,.service-check:hover,.staff-service-row:hover,.service-batch-row:hover{transform:translateY(-2px);border-color:#d6cff4!important;box-shadow:0 11px 25px rgba(82,65,169,.12)}
    .stat{border:1px solid #e9e6f3!important;border-radius:19px!important;background:linear-gradient(145deg,#fff,#f8f6ff 68%,#f1f8ff)!important;box-shadow:0 7px 20px rgba(63,53,123,.08)!important}
    .btn:not(.alt):not(.staff-delete):not(.admin-delete):not(.owner-delete):not(.payroll-delete):not(.pass-delete):not(.pass-remove):not(#edit-delete):not([data-remove-service]):not([data-remove-override]){min-height:43px;border:1px solid rgba(255,255,255,.32)!important;border-radius:15px!important;background:linear-gradient(125deg,#7155df 0%,#8a5be3 55%,#5e9de8 125%)!important;color:#fff!important;box-shadow:0 8px 18px rgba(102,75,208,.22),inset 0 1px 0 rgba(255,255,255,.25)!important;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}
    .btn:not(.alt):not(.staff-delete):not(.admin-delete):not(.owner-delete):not(.payroll-delete):not(.pass-delete):not(.pass-remove):not(#edit-delete):not([data-remove-service]):not([data-remove-override]):hover{transform:translateY(-1px);filter:saturate(1.12);box-shadow:0 11px 24px rgba(102,75,208,.29),inset 0 1px 0 rgba(255,255,255,.3)!important}
    .btn:not(.alt):active{transform:scale(.985)}
    .btn.alt{min-height:41px;border:1px solid #e2dff0!important;border-radius:15px!important;background:linear-gradient(135deg,#fff,#f1effa)!important;color:#535071!important;box-shadow:inset 0 1px 0 #fff,0 4px 11px rgba(58,51,115,.05)!important;transition:transform .18s ease,box-shadow .18s ease}
    .btn.alt:hover{transform:translateY(-1px);box-shadow:0 7px 17px rgba(58,51,115,.12)!important}
    .tablewrap{border-radius:16px;scrollbar-color:#a99be7 #eeedf6;scrollbar-width:thin}
    .table th{color:#77778f!important;border-color:#e7e4f1!important}
    .table td{border-color:#efedf5!important}
    .table tbody tr{transition:background .16s ease}
    .table tbody tr:hover{background:linear-gradient(90deg,#f8f6ff,#f2f8ff)!important}
    a{color:#6048ca;text-decoration-thickness:1px;text-underline-offset:3px}
    a:hover{color:#4932b5}
    .muted,.loginlabel{color:#777991!important}
    button,.tab,[role=button],a{cursor:pointer}
    ::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:#efeff7;border-radius:99px}::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#b9afea,#8d81cf);border:2px solid #efeff7;border-radius:99px}::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#a99ae8,#7564c5)}
    .wrap{scrollbar-gutter:stable}
    .bar{border:1px solid rgba(255,255,255,.9)!important;border-radius:22px!important;background:rgba(255,255,255,.82)!important;backdrop-filter:blur(20px) saturate(1.3);box-shadow:0 9px 30px rgba(62,56,122,.09)!important}
    .admin-layout .admin-rail{background:linear-gradient(165deg,rgba(255,255,255,.97),rgba(249,247,255,.95) 58%,rgba(243,249,255,.96))!important;border:1px solid rgba(255,255,255,.95)!important;box-shadow:0 18px 50px rgba(61,52,124,.12),inset 0 1px 0 #fff!important}
    .admin-layout .admin-org-brand{border-color:#e6e3f2!important}
    .admin-layout .admin-org-brand strong,.admin-work-area .head h2,.admin-work-area #sectitle{color:#211d42!important}
    .admin-layout .admin-org-brand small{color:#77778f!important}
    .admin-layout .admin-section-tabs .tab[data-section]{color:#555671!important;border-color:transparent!important;border-radius:17px!important;transition:background .2s ease,color .2s ease,box-shadow .2s ease,transform .2s ease}
    .admin-layout .admin-section-tabs .tab[data-section]:hover{background:linear-gradient(105deg,#f1edff,#eef8ff)!important;color:#513ac1!important;transform:translateX(2px)}
    .admin-layout .admin-section-tabs .tab[data-section].active{background:linear-gradient(110deg,#e8e1ff,#e5f4ff)!important;color:#553dc9!important;box-shadow:inset 0 0 0 1px #dcd3ff,0 7px 18px rgba(91,72,190,.12)!important}
    .admin-layout .admin-section-tabs .admin-nav-icon{filter:saturate(1.08) drop-shadow(0 4px 7px rgba(95,76,191,.14))}
    .admin-layout .admin-work-area>.card,.admin-layout .admin-work-area .card{border:1px solid rgba(255,255,255,.96)!important;border-radius:26px!important;background:linear-gradient(145deg,rgba(255,255,255,.99),rgba(253,252,255,.98) 70%,rgba(247,250,255,.98))!important;box-shadow:var(--ios-shadow),inset 0 1px 0 #fff!important}
    .admin-layout .admin-work-area #stats .stat,.admin-layout .admin-work-area .stat{border:1px solid #e9e7f5;background:linear-gradient(145deg,#fff,#f9f7ff 66%,#f3f9ff);border-radius:21px;box-shadow:0 8px 22px rgba(61,54,121,.08)}
    .admin-layout .admin-work-area .tile,.admin-layout .admin-work-area .patient-card{border:1px solid #e7e5f2!important;border-radius:20px!important;background:linear-gradient(145deg,#fff,#fbfaff 65%,#f6faff)!important;box-shadow:0 8px 24px rgba(61,54,121,.08)!important;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
    .admin-layout .admin-work-area .tile:hover,.admin-layout .admin-work-area .patient-card:hover{transform:translateY(-2px);border-color:#d5cdf6!important;box-shadow:0 13px 30px rgba(82,65,169,.13)!important}
    .admin-layout .journal-tools select,.admin-layout .journal-tools input,.admin-layout .journal-staff-filter{border-color:#e1deef!important;border-radius:16px!important;background:#fff!important;color:#34344f!important;box-shadow:0 3px 10px rgba(68,60,130,.05)}
    .admin-layout .date-step-web,.admin-layout .journal-tools button{border-radius:15px!important;border-color:#e4e1f0!important;background:linear-gradient(145deg,#fff,#f8f7ff)!important;color:#5844bf!important;box-shadow:0 4px 12px rgba(67,59,127,.07);transition:transform .16s ease,box-shadow .16s ease}
    .admin-layout .date-step-web:hover,.admin-layout .journal-tools button:hover{transform:translateY(-1px);box-shadow:0 7px 17px rgba(67,59,127,.12)}
    .admin-layout .tabs:not(.admin-section-tabs) .tab,.tabs:not(.admin-section-tabs) .tab{border:1px solid #e5e2f1!important;border-radius:15px!important;background:linear-gradient(145deg,#fff,#faf9ff)!important;color:#5d5e78!important;transition:transform .18s ease,box-shadow .18s ease,background .18s ease}
    .admin-layout .tabs:not(.admin-section-tabs) .tab:hover,.tabs:not(.admin-section-tabs) .tab:hover{transform:translateY(-1px);box-shadow:0 6px 15px rgba(73,63,144,.1)}
    .admin-layout .tabs:not(.admin-section-tabs) .tab.active,.tabs:not(.admin-section-tabs) .tab.active{background:linear-gradient(125deg,#765ce6,#9365e8 56%,#699fe9)!important;color:#fff!important;border-color:transparent!important;box-shadow:0 8px 20px rgba(101,77,208,.3)!important}
    .admin-layout .btn:not(.alt):not(.staff-delete):not(.admin-delete):not(.owner-delete):not(.payroll-delete):not(.pass-delete):not(.pass-remove):not(#edit-delete):not([data-remove-service]):not([data-remove-override]){border:1px solid rgba(255,255,255,.32)!important;border-radius:16px!important;background:linear-gradient(125deg,#7155df 0%,#8a5be3 55%,#5e9de8 125%)!important;color:#fff!important;box-shadow:0 9px 21px rgba(102,75,208,.25),inset 0 1px 0 rgba(255,255,255,.28)!important;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}
    .admin-layout .btn:not(.alt):hover{transform:translateY(-2px);filter:saturate(1.12);box-shadow:0 13px 27px rgba(102,75,208,.31),inset 0 1px 0 rgba(255,255,255,.35)!important}
    .admin-layout .btn:not(.alt):active{transform:translateY(0) scale(.98)}
    .admin-layout .btn.alt{border:1px solid #e2dff0!important;border-radius:15px!important;background:linear-gradient(135deg,#fff,#f3f1fb)!important;color:#535071!important;box-shadow:inset 0 1px 0 #fff,0 4px 11px rgba(58,51,115,.05)!important;transition:transform .18s ease,box-shadow .18s ease}
    .admin-layout .btn.alt:hover{transform:translateY(-1px);box-shadow:0 7px 17px rgba(58,51,115,.12)!important}
    .field label{color:#555671!important}
    .field input,.field select,.field textarea{border-color:#e3e0ee!important;border-radius:15px!important;background:#fff!important;color:#282943!important;transition:border-color .18s ease,box-shadow .18s ease,background .18s ease}
    .field input:focus,.field select:focus,.field textarea:focus{outline:0!important;border-color:#8a75e6!important;box-shadow:0 0 0 4px rgba(119,91,224,.13),0 4px 12px rgba(86,70,165,.08)!important;background:#fff!important}
    .hero{border:1px solid rgba(255,255,255,.94)!important;border-radius:25px!important;background:radial-gradient(ellipse at 90% 0%,rgba(175,220,255,.55),transparent 38%),radial-gradient(ellipse at 7% 100%,rgba(219,200,255,.55),transparent 42%),linear-gradient(120deg,#f2efff,#f8f5ff 52%,#eef8ff)!important;box-shadow:0 14px 34px rgba(77,64,153,.1)!important}
    .hero h1{color:#241f49!important;letter-spacing:-.035em}
    .hero p{color:#73748c!important}
    .modal-shade{background:rgba(32,29,63,.42)!important;backdrop-filter:blur(12px) saturate(1.18)}
    .modal-card{position:relative;overflow:auto;border:1px solid rgba(255,255,255,.96)!important;border-radius:28px!important;padding:28px!important;background:linear-gradient(145deg,#fff 0%,#fdfcff 67%,#f4f7ff 100%)!important;box-shadow:0 34px 100px rgba(31,27,70,.3),0 7px 23px rgba(78,63,158,.14),inset 0 1px 0 #fff!important;color:#23223f!important;max-height:min(90vh,950px)!important;animation:gonmaIrisPop .25s cubic-bezier(.2,.8,.2,1)}
    .modal-card::before,.gc-dialog::before{content:"";position:absolute;top:0;left:34px;right:34px;height:3px;border-radius:0 0 5px 5px;background:linear-gradient(90deg,transparent,#b49bff 18%,#6d57df 50%,#7dc9ee 82%,transparent);pointer-events:none}
    .modal-card h2,.modal-card h3{color:#242044!important;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display','Manrope',sans-serif;letter-spacing:-.035em}
    .modal-card h2{font-size:23px}
    .modal-card .field{gap:7px}
    .modal-card .field label{font-size:12px;color:#5d5d79!important;font-weight:700;letter-spacing:.01em}
    .modal-card .field input,.modal-card .field select,.modal-card .field textarea,.modal-card input:not([type=checkbox]):not([type=radio]),.modal-card select,.modal-card textarea{min-height:49px;border:1px solid #e4e1ef!important;border-radius:16px!important;background:rgba(255,255,255,.98)!important;color:#292943!important;padding:12px 15px!important;box-shadow:inset 0 1px 2px rgba(57,48,115,.04);transition:border-color .18s ease,box-shadow .18s ease,background .18s ease}
    .modal-card textarea{min-height:96px}
    .modal-card .field input:focus,.modal-card .field select:focus,.modal-card .field textarea:focus,.modal-card input:focus,.modal-card select:focus,.modal-card textarea:focus{outline:0!important;border-color:#8a75e6!important;box-shadow:0 0 0 4px rgba(119,91,224,.14),0 4px 12px rgba(86,70,165,.08)!important;background:#fff!important}
    .modal-card .field .hint,.modal-card .muted{color:#7b7c94!important}
    .modal-card .notice{border:1px solid #f1dfc7;border-radius:16px;background:linear-gradient(110deg,#fff4e9,#fffaf0);color:#77582c}
    .modal-card .notice.error{border-color:#f0c8ce;background:linear-gradient(110deg,#fff0f2,#fff8f7);color:#9e394a}
    .modal-card .btn:not(.alt):not(.staff-delete):not(.admin-delete):not(.owner-delete):not(.payroll-delete):not(.pass-delete):not(.pass-remove):not(#edit-delete):not([data-remove-service]):not([data-remove-override]){min-height:48px;border-radius:17px!important;background:linear-gradient(125deg,#7155df 0%,#8a5be3 55%,#5e9de8 125%)!important;color:#fff!important;border:1px solid rgba(255,255,255,.35)!important;box-shadow:0 10px 23px rgba(102,75,208,.28),inset 0 1px 0 rgba(255,255,255,.3)!important;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}
    .modal-card .btn:not(.alt):hover{transform:translateY(-2px);filter:saturate(1.12);box-shadow:0 14px 29px rgba(102,75,208,.34),inset 0 1px 0 rgba(255,255,255,.35)!important}
    .modal-card .btn:not(.alt):active{transform:scale(.98)}
    .modal-card .btn.alt{min-height:45px;border-radius:16px!important;background:linear-gradient(135deg,#fff,#f1effa)!important;color:#535071!important;border:1px solid #e2dff0!important;box-shadow:inset 0 1px 0 #fff,0 4px 11px rgba(58,51,115,.05)!important}
    .modal-card .modal-close{border-radius:15px!important}
    .gc-dialog{position:fixed;border:1px solid rgba(255,255,255,.97)!important;border-radius:28px!important;background:linear-gradient(145deg,#fff 0%,#fdfcff 67%,#f4f7ff 100%)!important;color:#23223f!important;box-shadow:0 34px 100px rgba(31,27,70,.32),0 7px 23px rgba(78,63,158,.14),inset 0 1px 0 #fff!important;max-height:min(90vh,950px);overflow:auto;animation:gonmaIrisPop .25s cubic-bezier(.2,.8,.2,1)}
    .gc-dialog::backdrop{background:rgba(32,29,63,.44)!important;backdrop-filter:blur(12px) saturate(1.15)}
    .gc-dialog-body{padding:28px!important}
    .gc-dialog h3{font:800 23px -apple-system,BlinkMacSystemFont,'SF Pro Display','Manrope',sans-serif!important;letter-spacing:-.035em;color:#242044!important;margin:0 0 18px!important}
    .gc-dialog label{color:#5d5d79!important;font-size:13px!important;gap:7px!important;margin:14px 0!important}
    .gc-dialog input,.gc-dialog select,.gc-dialog textarea{min-height:49px;border:1px solid #e4e1ef!important;border-radius:16px!important;background:#fff!important;color:#292943!important;padding:12px 15px!important;box-shadow:inset 0 1px 2px rgba(57,48,115,.04);transition:border-color .18s ease,box-shadow .18s ease}
    .gc-dialog input:focus,.gc-dialog select:focus,.gc-dialog textarea:focus{outline:0!important;border-color:#8a75e6!important;box-shadow:0 0 0 4px rgba(119,91,224,.14)!important}
    .gc-hint{border:1px solid #e5e2f2!important;border-radius:18px!important;background:linear-gradient(125deg,#f0ecff,#eef8ff)!important;color:#4d4b70!important;padding:14px 16px!important}
    .gc-dialog-actions{gap:10px!important;margin-top:21px!important;flex-wrap:wrap}
    .gc-dialog-actions .gc-button{min-height:46px;border:1px solid #e2dff0;border-radius:16px;background:linear-gradient(135deg,#fff,#f3f1fb);color:#535071;padding:10px 17px;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}
    .gc-dialog-actions .gc-button:hover{transform:translateY(-1px);box-shadow:0 8px 18px rgba(77,64,153,.13)}
    .gc-dialog-actions .gc-button.active{background:linear-gradient(125deg,#7155df,#8a5be3 55%,#5e9de8)!important;color:#fff;border-color:transparent;box-shadow:0 9px 21px rgba(102,75,208,.28)}
    .gc-dialog-actions .gc-button[data-cancel-booking]{background:linear-gradient(135deg,#fff2f1,#fff8f6);color:#a33349;border-color:#f0cdd1}
    #messenger-window{border:1px solid rgba(255,255,255,.95)!important;border-radius:28px!important;background:#fff!important;box-shadow:0 34px 100px rgba(31,27,70,.31),0 7px 23px rgba(78,63,158,.14)!important;overflow:hidden}
    #messenger-window .messenger-side{background:linear-gradient(180deg,#fbfaff,#f1effa 78%,#eef8ff)!important;border-right:1px solid #e7e4f1!important}
    #messenger-window .messenger-sidehead,#messenger-window .messenger-head{background:rgba(255,255,255,.94)!important;border-color:#e9e6f3!important;padding:16px 18px;backdrop-filter:blur(16px)}
    #messenger-window .messenger-sidehead b,#messenger-window .messenger-head strong{color:#242044!important}
    #messenger-window .messenger-head small{color:#777991!important}
    #messenger-window .messenger-search,#messenger-window .messenger-compose input{min-height:46px;border:1px solid #e3e0ef!important;border-radius:16px!important;background:#fff!important;color:#292943!important;padding:11px 14px;box-shadow:inset 0 1px 2px rgba(57,48,115,.04)}
    #messenger-window .messenger-search:focus,#messenger-window .messenger-compose input:focus{outline:0;border-color:#8a75e6!important;box-shadow:0 0 0 4px rgba(119,91,224,.13)}
    #messenger-window .messenger-contact{border-radius:16px;margin:3px 6px;width:calc(100% - 12px);transition:background .18s ease,transform .18s ease,box-shadow .18s ease}
    #messenger-window .messenger-contact:hover{background:linear-gradient(110deg,#f1edff,#eef8ff)!important;transform:translateX(2px)}
    #messenger-window .messenger-contact.active{background:linear-gradient(110deg,#e9e2ff,#e6f4ff)!important;box-shadow:inset 0 0 0 1px #ded7f8}
    #messenger-window .messenger-avatar{background:linear-gradient(145deg,#ddd4ff,#cbeeff)!important;color:#563bc8!important;box-shadow:inset 0 1px 0 #fff,0 4px 10px rgba(74,60,151,.12)}
    #messenger-window .messenger-scroll{background:radial-gradient(ellipse at 100% 0%,rgba(224,215,255,.32) 0,transparent 42%),linear-gradient(180deg,#fbfaff,#f5f8fd)!important}
    #messenger-window .messenger-message{border:1px solid #e8e5f1;border-radius:20px;background:#fff;box-shadow:0 5px 15px rgba(61,54,121,.08);padding:12px 15px}
    #messenger-window .messenger-message.mine{background:linear-gradient(135deg,#eee9ff,#eaf5ff);border-color:#ddd6f8}
    #messenger-window .messenger-message small{color:#777991}
    #messenger-window .messenger-compose{background:rgba(255,255,255,.96);border-color:#e7e4f1!important;padding:13px;backdrop-filter:blur(16px)}
    #messenger-window .messenger-compose .btn{min-height:46px;border-radius:16px;background:linear-gradient(125deg,#7155df,#8a5be3 55%,#5e9de8)!important;border-color:rgba(255,255,255,.34)!important;box-shadow:0 8px 18px rgba(102,75,208,.27)}
    #messenger-window .messenger-close{border-radius:16px!important}
    button,a,[role=button],.tab,.gc-free-chip,.admin-nav-icon{ -webkit-tap-highlight-color:transparent }
    button:focus-visible,a:focus-visible,[role=button]:focus-visible,.tab:focus-visible{outline:3px solid rgba(116,91,224,.55)!important;outline-offset:3px!important}
    @keyframes gonmaIrisPop{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
    @media(max-width:760px){.modal-card{padding:20px!important;border-radius:24px!important}.gc-dialog{border-radius:24px!important}.gc-dialog-body{padding:20px!important}}
    @media(max-width:600px){#messenger-window{border-radius:0!important}}
    @media(prefers-reduced-motion:reduce){.admin-section-tabs .tab,.tabs .tab,.modal-card .btn,.gc-dialog-actions .gc-button,#messenger-window .messenger-contact,.admin-work-area .tile,.patient-card{transition:none!important}.modal-card,.gc-dialog{animation:none!important}}
  `;
  document.head.appendChild(style);
})();
