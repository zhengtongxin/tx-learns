document.addEventListener('DOMContentLoaded',function(){
 var $=TX2.$,game=TX2.game,predict=TX2.predict,T=TX2.T;TX2.init();
 var N={
  llm:{en:'Model',zh:'模型',tag:{en:'The brain',zh:'大脑'},does:{en:'Reads text and writes the next words: it understands, reasons and drafts. On its own it can only answer; it cannot act or look anything up.',zh:'读文字、写出接下来的字：理解、推理、起草。单靠它只能回答，不能行动，也不能查资料。'},rel:['agent'],href:'03-language-models.html',go:{en:'Language models',zh:'语言模型'}},
  agent:{en:'Agent',zh:'智能体',tag:{en:'The doer',zh:'执行者'},does:{en:'Wraps the model in a loop: look, plan, pick a step, act, check, remember. It decides which part below to use, and when.',zh:'把模型放进一个循环：观察、计划、选一步、行动、检查、记住。它决定何时用下面哪一块。'},rel:['llm','rag','skill','mcp'],href:'../agentic-ai/01-agentic-workflow.html',go:{en:'Agentic workflow',zh:'智能体工作流'}},
  rag:{en:'RAG',zh:'RAG',tag:{en:'Knowledge',zh:'资料'},does:{en:'Finds the right pages in your documents and puts them in front of the model before it answers, so it works from facts, not memory.',zh:'在你的资料里找出对的内容，在模型回答前放到它面前，让它依据事实而不是凭记忆。'},rel:['agent','llm'],href:'../ai-engineer/13-why-model-needs-documents.html',go:{en:'Why models need documents',zh:'模型为何需要文档'}},
  skill:{en:'Skills',zh:'技能',tag:{en:'Abilities',zh:'本领'},does:{en:'Packaged know-how the agent loads when it needs it, such as a calculation, a data check or a calendar step.',zh:'打包好的做法，智能体需要时才加载，比如计算、检查数据或排日程。'},rel:['agent','mcp'],href:'../ai-coder/08-mcp-skills-and-plugins.html',go:{en:'MCP, skills and plugins',zh:'MCP、技能与插件'}},
  mcp:{en:'MCP',zh:'MCP',tag:{en:'Connections',zh:'连接'},does:{en:'A shared plug, so the agent reaches files, databases and services the same way every time instead of custom glue per tool.',zh:'一种共用的插头，让智能体用同样的方式接上文件、数据库和服务，不必为每个工具写专门的连接。'},rel:['agent','skill'],href:'../agentic-ai/21-why-mcp.html',go:{en:'Why MCP exists',zh:'为什么需要 MCP'}},
  harness:{en:'Harness',zh:'Harness',tag:{en:'Control across it all',zh:'贯穿全程的把关'},does:{en:'Keeps the whole system reliable: tests, monitoring, tuning prompts and settings, permissions and safety checks, and re-testing after every change.',zh:'让整个系统可靠：测试、监控、调整提示词和设置、权限与安全检查，每次改动后重新测试。'},rel:['llm','agent','rag','skill','mcp'],href:'../ai-fde/07-what-a-harness-is.html',go:{en:'What a harness is',zh:'什么是 harness'}}};
 var m=$('map');
 function nd(k,c){return '<button type="button" class="nd '+(c||'')+'" data-k="'+k+'"><b>'+T(N[k])+'</b><small>'+T(N[k].tag)+'</small></button>'}
 m.innerHTML='<div class="pr one">'+nd('llm')+'</div><div class="cn"></div><div class="pr one">'+nd('agent')+'</div><div class="cn"></div><div class="pr">'+nd('rag')+nd('skill')+nd('mcp')+'</div>'+nd('harness','hz')+'<div class="info" aria-live="polite"></div>';
 var info=m.querySelector('.info'),cur=null;
 function show(k){cur=k;var n=N[k];m.classList.add('pick');
  m.querySelectorAll('.nd').forEach(function(b){var q=b.dataset.k;b.classList.toggle('on',q===k);b.setAttribute('aria-pressed',q===k?'true':'false');b.classList.toggle('rel',n.rel.indexOf(q)>-1)});
  info.innerHTML='<p><b>'+T(n)+' · '+T(n.tag)+'</b></p><p>'+T(n.does)+'</p><p>'+T({en:'Works with: ',zh:'配合：'})+n.rel.map(function(q){return T(N[q])}).join(', ')+'</p><p><a href="'+n.href+'">'+T({en:k==='llm'?'Learn it: ':'Deeper reading: ',zh:k==='llm'?'去学：':'进阶阅读：'})+T(n.go)+' →</a></p>'}
 m.querySelectorAll('.nd').forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)});b.addEventListener('focus',function(){show(b.dataset.k)});
  b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')});
  b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(b.dataset.k)})});
 show('agent');
 predict($('p1'),{q:{en:"The assistant keeps quoting last year's price list. Which part do you fix first?",zh:"助手总是引用去年的价目表。你先改哪一块？"},opts:[{k:"a",en:"RAG, so it finds the current list",zh:"RAG，让它找到当前的价目表"},{k:"b",en:"MCP, so it has a plug",zh:"MCP，让它有个插头"},{k:"c",en:"The harness, so it logs more",zh:"harness，让它多记日志"}],a:"a",ex:{en:"Stale facts mean the right documents are not reaching the model. RAG is the part that fetches them.",zh:"事实过时，说明对的资料没有送到模型面前。RAG 负责把它们取来。"},hint:{en:"Which part supplies facts?",zh:"哪一块负责提供资料？"}});
 game($('g1'),[
  {en:"It answers from old information.",zh:"它根据旧信息回答。",a:"r",ex:{en:"Fresh documents come from RAG.",zh:"新的资料由 RAG 带来。"},hint:{en:"Which part supplies facts?",zh:"哪一块提供资料？"}},
  {en:"It cannot read our shared drive.",zh:"它读不了我们的共享盘。",a:"m",ex:{en:"Reaching outside systems is what MCP is for.",zh:"接上外部系统是 MCP 的用处。"},hint:{en:"Which part connects outward?",zh:"哪一块负责向外连接？"}},
  {en:"Nobody can tell if answers got worse after a change.",zh:"改动之后，没人说得清答案是不是变差了。",a:"h",ex:{en:"Tests and monitoring belong to the harness.",zh:"测试和监控属于 harness。"},hint:{en:"Which part measures and guards?",zh:"哪一块负责衡量和把关？"}},
  {en:"It cannot turn a table into a chart.",zh:"它没法把表格做成图表。",a:"s",ex:{en:"A packaged ability, a skill, adds that job.",zh:"打包好的本领，也就是技能，能补上这件事。"},hint:{en:"Which part adds an ability?",zh:"哪一块增加本领？"}}
 ],[{k:"r",en:"RAG",zh:"RAG"},{k:"s",en:"Skill",zh:"技能"},{k:"m",en:"MCP",zh:"MCP"},{k:"h",en:"Harness",zh:"Harness"}],{en:"Case",zh:"情形"});
});
