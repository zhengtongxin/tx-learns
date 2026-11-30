/* The AI parts map: shared by the lesson 'How the parts fit' and ai-map.html. Mounts into #map; data-base is the path prefix to the site root. */
(function(){
 var N={
  llm:{en:'Model',zh:'模型',tag:{en:'The brain',zh:'大脑'},does:{en:'Reads text and writes the next words: it understands, reasons and drafts. On its own it can only answer; it cannot act or look anything up.',zh:'读文字、写出接下来的字：理解、推理、起草。单靠它只能回答，不能行动，也不能查资料。'},rel:['agent'],href:'understanding-ai/03-language-models.html',go:{en:'Language models',zh:'语言模型'}},
  agent:{en:'Agent',zh:'智能体',tag:{en:'The doer',zh:'执行者'},does:{en:'Wraps the model in a loop: look, plan, pick a step, act, check, remember. It decides which part below to use, and when.',zh:'把模型放进一个循环：观察、计划、选一步、行动、检查、记住。它决定何时用下面哪一块。'},rel:['llm','rag','skill','mcp'],href:'agentic-ai/01-agentic-workflow.html',go:{en:'Agentic workflow',zh:'智能体工作流'}},
  rag:{en:'RAG',zh:'RAG',tag:{en:'Knowledge',zh:'资料'},does:{en:'Finds the right pages in your documents and puts them in front of the model before it answers, so it works from facts, not memory.',zh:'在你的资料里找出对的内容，在模型回答前放到它面前，让它依据事实而不是凭记忆。'},rel:['agent','llm'],href:'ai-engineer/13-why-model-needs-documents.html',go:{en:'Why models need documents',zh:'模型为何需要文档'}},
  skill:{en:'Skills',zh:'技能',tag:{en:'Abilities',zh:'本领'},does:{en:'Packaged know-how the agent loads when it needs it, such as a calculation, a data check or a calendar step.',zh:'打包好的做法，智能体需要时才加载，比如计算、检查数据或排日程。'},rel:['agent','mcp'],href:'ai-coder/08-mcp-skills-and-plugins.html',go:{en:'MCP, skills and plugins',zh:'MCP、技能与插件'}},
  mcp:{en:'MCP',zh:'MCP',tag:{en:'Connections',zh:'连接'},does:{en:'A shared plug, so the agent reaches files, databases and services the same way every time instead of custom glue per tool.',zh:'一种共用的插头，让智能体用同样的方式接上文件、数据库和服务，不必为每个工具写专门的连接。'},rel:['agent','skill'],href:'agentic-ai/21-why-mcp.html',go:{en:'Why MCP exists',zh:'为什么需要 MCP'}},
  harness:{en:'Harness',zh:'Harness',tag:{en:'Control across it all',zh:'贯穿全程的把关'},does:{en:'Keeps the whole system reliable: tests, monitoring, tuning prompts and settings, permissions and safety checks, and re-testing after every change.',zh:'让整个系统可靠：测试、监控、调整提示词和设置、权限与安全检查，每次改动后重新测试。'},rel:['llm','agent','rag','skill','mcp'],href:'ai-fde/07-what-a-harness-is.html',go:{en:'What a harness is',zh:'什么是 harness'}}};
 var m=document.getElementById('map');if(!m)return;var B=m.getAttribute('data-base')||'',T=TX.t;
 function nd(k,c){return '<button type="button" class="nd '+(c||'')+'" data-k="'+k+'"><b>'+T(N[k])+'</b><small>'+T(N[k].tag)+'</small></button>'}
 m.innerHTML='<div class="pr one">'+nd('llm')+'</div><div class="cn"></div><div class="pr one">'+nd('agent')+'</div><div class="cn"></div><div class="pr">'+nd('rag')+nd('skill')+nd('mcp')+'</div>'+nd('harness','hz')+'<div class="info" aria-live="polite"></div>';
 var info=m.querySelector('.info'),cur=null;
 function show(k){cur=k;var n=N[k];m.classList.add('pick');
  m.querySelectorAll('.nd').forEach(function(b){var q=b.dataset.k;b.classList.toggle('on',q===k);b.setAttribute('aria-pressed',q===k?'true':'false');b.classList.toggle('rel',n.rel.indexOf(q)>-1)});
  info.innerHTML='<p><b>'+T(n)+' · '+T(n.tag)+'</b></p><p>'+T(n.does)+'</p><p>'+T({en:'Works with: ',zh:'配合：'})+n.rel.map(function(q){return T(N[q])}).join(', ')+'</p><p><a href="'+B+n.href+'">'+T({en:k==='llm'?'Learn it: ':'Deeper reading: ',zh:k==='llm'?'去学：':'进阶阅读：'})+T(n.go)+' →</a></p>'}
 m.querySelectorAll('.nd').forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)});b.addEventListener('focus',function(){show(b.dataset.k)});
  b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')});
  b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(b.dataset.k)})});
 show('agent');
})();
