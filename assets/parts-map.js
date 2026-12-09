/* The AI parts map: shared by the lesson 'How the parts fit' and ai-map.html. Mounts into #map; data-base is the path prefix to the site root.
   One layered diagram, everything visible: model, agent, three supports, harness, a row of the six parts. Hover, focus or tap a layer (or a part in the row) to light up what it works with;
   a bar that stays in view says what the part does, how it works with each lit part (a button jumps there) and what goes wrong without it. Escape or a tap outside clears it. */
(function(){
 var m=document.getElementById('map');if(!m)return;
 var B=m.getAttribute('data-base')||'',T=TX.t;
 function L(en,zh){return T({en:en,zh:zh})}
 function li(a){return a.map(function(x){return '<li>'+L(x[0],x[1])+'</li>'}).join('')}
 var ORDER=['llm','agent','rag','skill','mcp','harness'];
 var NAME={llm:['Model','模型'],agent:['Agent','智能体'],rag:['RAG','RAG'],skill:['Skills','技能'],mcp:['MCP','MCP'],harness:['Harness','Harness']};
 /* What each part does, and the symptom when it is missing (as in 'How the parts fit', step 3). */
 var DO={llm:['reads what it is given and writes the next step or the answer.','读入给它的内容，写出下一步或答案。','Nothing thinks, so there is no system.','没有东西在思考，系统就不存在。'],
  agent:['turns one request into steps and repeats until the job is done.','把一个请求拆成步骤，反复执行直到做完。','The model can only answer; it cannot act.','模型只能回答，不能动手做事。'],
  rag:['finds the right passages in your own documents and hands them to the model.','从你自己的资料里找出对的段落，交给模型。','Wrong or out-of-date facts about your own work.','关于你自己工作的事实出错或过时。'],
  skill:['are packaged know-how for one kind of task: instructions, plus any scripts or templates, loaded only when needed.','是某类任务的封装做法：一套说明，加上可能用到的脚本或模板，只在需要时载入。','It cannot do the task the way your team needs.','做不成你团队要的那种做法。'],
  mcp:['is one shared plug for reaching outside tools and data.','是连接外部工具和数据的通用插头。','It cannot reach your files, systems or apps.','够不到你的文件、系统或应用。'],
  harness:['is the frame around it all: what the model sees and may do, what happens when a step breaks, plus logs and tests.','是包住一切的外框：模型看到什么、能做什么，某一步出错时怎么办，再加上日志和测试。','Hard to trust, measure or keep safe.','难以信任、难以衡量，也难保安全。']};
 /* REL[k][o]: what part o does with part k; 'it' is k. Sentences start after o's name. */
 var REL={
  llm:{agent:['hands it the task and the context, then acts on its answer.','把任务和上下文交给它，再按它的回答行动。'],rag:['adds the facts it needs to what it reads.','把它需要的事实放进它读的内容里。'],harness:['decides what it sees and checks what it writes.','决定它看到什么，并检查它写出的内容。']},
  agent:{llm:['thinks and plans each step for it.','替它思考、规划每一步。'],rag:['looks up the facts it asks for.','去查它要的事实。'],skill:['give it the know-how for a task.','给它做某件事的做法。'],mcp:['is the plug it uses to reach tools and data.','是它连接工具和数据用的插头。'],harness:['runs its loop, checks its permissions and retries when a step fails.','运行它的循环、检查它的权限，某一步失败时重试。']},
  rag:{agent:['decides when to look something up.','决定什么时候去查。'],llm:['reads the passages it finds and answers from them.','读它找到的段落，并据此回答。'],harness:['tests whether the right passages come back.','检验找回来的段落对不对。']},
  skill:{agent:['loads one only when a task needs it.','只在任务需要时载入它。'],mcp:['is how it reaches the real system, such as a calendar.','是它接上真实系统（比如日历）的方式。'],harness:['decides which ones are allowed.','决定哪些可以用。']},
  mcp:{agent:['calls tools and reads data through it.','通过它调用工具、读取数据。'],skill:['often use it to reach outside systems.','常通过它连接外部系统。'],harness:['limits which tools may be called through it.','限制通过它能调用哪些工具。']},
  harness:{llm:['sees only what it lets in.','只看到它放进来的内容。'],agent:['runs inside it, one checked step at a time.','在它里面运行，每一步都受检查。'],rag:['is tested on whether it finds the right passages.','接受它的检验，看找得对不对。'],skill:['are allowed or blocked by it.','由它决定放行还是拦下。'],mcp:['can only reach the tools it approves.','只能连接它批准的工具。']}};
 var GO={llm:['understanding-ai/03-language-models.html','Language models','语言模型'],agent:['agentic-ai/01-agentic-workflow.html','Agentic workflow','智能体工作流'],rag:['ai-engineer/13-why-model-needs-documents.html','Why models need documents','模型为何需要文档'],skill:['ai-coder/08-mcp-skills-and-plugins.html','MCP, skills and plugins','MCP、技能与插件'],mcp:['agentic-ai/21-why-mcp.html','Why MCP exists','为什么需要 MCP'],harness:['ai-fde/07-what-a-harness-is.html','What a harness is','什么是 harness']};
 function go(k){var g=GO[k];return '<a class="go" href="'+B+g[0]+'">'+L('Deeper reading: '+g[1]+' →','进阶阅读：'+g[2]+' →')+'</a>'}
 function head(t1,t2,s1,s2){return '<h2>'+L(t1,t2)+'</h2><p class="sb">'+L(s1,s2)+'</p>'}
 function arrow(){return '<span class="ar" aria-hidden="true">→</span>'}
 function cn(n){var s='';for(var i=0;i<n;i++)s+='<span aria-hidden="true">⇅</span>';return '<div class="cns c'+n+'">'+s+'</div>'}
 function nm(k){return L(NAME[k][0],NAME[k][1])}
 var brain='<svg viewBox="0 0 80 80" width="76" height="76" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" opacity=".55"><path d="M40 14L18 30M40 14L62 30M18 30L12 52M18 30L40 40M62 30L40 40M62 30L68 52M12 52L40 40M68 52L40 40M12 52L30 68M68 52L50 68M40 40L30 68M40 40L50 68"/></g><g fill="currentColor"><circle cx="40" cy="14" r="4"/><circle cx="18" cy="30" r="4"/><circle cx="62" cy="30" r="4"/><circle cx="40" cy="40" r="5"/><circle cx="12" cy="52" r="4"/><circle cx="68" cy="52" r="4"/><circle cx="30" cy="68" r="4"/><circle cx="50" cy="68" r="4"/></g></svg>';
 var H=[['📋','Context and instructions','上下文与指令','What the model sees at each step','每一步模型看到什么'],['🔐','Permissions','权限','Which tools and data are allowed','哪些工具和数据可以用'],['🔁','Errors and retries','出错与重试','Catch a failure, then retry or stop','接住失败，再重试或停下'],['📈','Logs and monitoring','日志与监控','A record of every step, alerts when it drifts','每一步都有记录，跑偏就告警'],['🧪','Tests and evals','测试与评测','Check results before and after each change','每次改动前后都检验结果']];
 var h='';
 h+='<section class="pn" data-k="llm" style="--h:215" tabindex="0">'+head('Model (LLM, large language model) · the brain','模型（LLM，大语言模型）· 大脑','Understands, reasons, plans and writes','理解、推理、规划、生成')+
  '<div class="llm"><div class="inout"><div class="ch">💬 '+L('Input (request, context)','输入（请求、上下文）')+'</div><div class="ch">📄 '+L('Output (answer or next action)','输出（回答或下一步行动）')+'</div></div><div class="brain"><span class="fl" aria-hidden="true">⇄</span>'+brain+'<span class="fl" aria-hidden="true">←</span></div><div class="src"><b>'+L('Where its abilities come from','能力来源')+'</b><ul>'+li([['Pretrained knowledge','预训练知识'],['Instruction following','指令遵循能力'],['Reasoning and planning','推理与规划能力'],['Learning from the prompt itself','从提示词中现学的能力']])+'</ul></div></div>'+go('llm')+'</section>';
 h+=cn(1);
 h+='<section class="pn" data-k="agent" style="--h:140" tabindex="0">'+head('Agent · the doer','Agent（智能体）· 执行者','Uses the model in a loop: perceive, plan, call tools, act, then check and remember','借助模型循环工作：感知、规划、调用工具、执行，再检查和记忆')+
  '<div class="steps">'+[['👁️','Perceive','感知'],['🗒️','Plan','规划'],['🔧','Choose tool / skill','选择工具 / 技能'],['▶️','Execute','执行'],['💭','Check / remember','检查 / 记忆']].map(function(s,i){return (i?arrow():'')+'<span class="ch">'+s[0]+' '+L(s[1],s[2])+'</span>'}).join('')+'</div><p class="loop"><span aria-hidden="true">↺</span> '+L('Repeat until the job is done','循环，直到任务完成')+'</p>'+go('agent')+'</section>';
 h+=cn(3);
 h+='<div class="trio">';
 h+='<section class="pn" data-k="rag" style="--h:275" tabindex="0">'+head('RAG (retrieval-augmented generation) · brings facts','RAG（检索增强生成）· 提供资料','Pulls relevant passages from your own knowledge base, so answers rest on your facts','从你自己的知识库取出相关段落，让回答建立在你的事实上')+
  '<div class="rag"><div class="kb"><b>'+L('Knowledge base','知识库')+'</b><ul>'+li([['Documents','文档'],['Web pages','网页'],['Structured data','结构化数据'],['…','……']])+'</ul></div>'+arrow()+'<div class="flow"><span class="ch">'+L('Retrieve','检索')+'</span><span class="dn" aria-hidden="true">↓</span><span class="ch">'+L('Rerank / filter','重排 / 过滤')+'</span><span class="dn" aria-hidden="true">↓</span><span class="ch">'+L('Add to the context','放进上下文')+'</span></div></div>'+go('rag')+'</section>';
 h+='<section class="pn" data-k="skill" style="--h:42" tabindex="0">'+head('Skills · packaged know-how','Skill（技能）· 封装的做法','Instructions, plus any scripts or templates, that teach the agent one kind of task','一套说明，加上可能用到的脚本或模板，教会 Agent 做某类事')+
  '<div class="ex"><b>'+L('Examples','技能示例')+'</b><ul>'+li([['📅 Book a meeting room','📅 预订会议室'],['📝 Weekly report in the team format','📝 按团队格式写周报'],['📊 Clean up a spreadsheet','📊 整理一张表格'],['🔎 Review code against a checklist','🔎 按清单审查代码'],['＋ …','＋ ……']])+'</ul></div><p class="note">'+L('<b>Tool or skill?</b> A tool is one action, such as search or send. A skill is the know-how for using tools on a whole task.','<b>工具还是技能？</b>工具是一个动作，比如搜索、发送。技能是用这些工具做完一整件事的做法。')+'</p>'+go('skill')+'</section>';
 h+='<section class="pn" data-k="mcp" style="--h:200" tabindex="0">'+head('MCP (Model Context Protocol) · connects the world','MCP（模型上下文协议）· 连接世界','One shared protocol for agents to reach outside tools and data safely','统一的协议标准，让 Agent 安全、规范地连接外部工具和数据')+
  '<div class="mcp"><div class="ch tall">🤖 '+L('Agent','Agent')+'</div>'+arrow()+'<div class="ch tall pro">'+L('MCP protocol','MCP 协议')+'</div>'+arrow()+'<div class="ext"><b>'+L('Outside tools and data','外部工具与数据')+'</b><ul>'+li([['File systems','文件系统'],['Databases','数据库'],['Web services (APIs)','网络服务（API）'],['Company systems','企业系统'],['…','……']])+'</ul></div></div>'+go('mcp')+'</section>';
 h+='</div>';
 h+=cn(3);
 h+='<section class="pn hz" data-k="harness" style="--h:175" tabindex="0">'+head('Harness · the frame that keeps it reliable','Harness · 让系统可靠、可控的外框','Everything around the model that turns it into a working, safe system','模型周围、让它变成可靠又安全的系统的一切')+
  '<div class="hs">'+H.map(function(x){return '<div class="hi"><span class="ic" aria-hidden="true">'+x[0]+'</span><b>'+L(x[1],x[2])+'</b><small>'+L(x[3],x[4])+'</small></div>'}).join('')+'</div>'+go('harness')+'</section>';
 h+='<div class="chain"><b>'+L('In short','一句话总结')+'</b><div class="cr">'+[['llm','thinks','负责思考'],['agent','acts','负责行动'],['rag','brings facts','提供资料'],['skill','bring know-how','提供做法'],['mcp','reaches out','连接外部'],['harness','keeps watch','全程把关']].map(function(s){return '<button type="button" class="pk" data-k="'+s[0]+'"><b>'+nm(s[0])+'</b> '+L(s[1],s[2])+'</button>'}).join('')+'</div><div class="span">'+L('These are not steps in a line: the agent uses the model, RAG, skills and MCP as it needs them, and the harness wraps all of it.','这不是一条流水线：Agent 按需调用模型、RAG、技能和 MCP，而 harness 包住这一切。')+'</div></div>';
 h+='<div class="bar" aria-live="polite"></div>';
 m.innerHTML=h;
 var bar=m.querySelector('.bar'),cur,kbd=false,lock=0;
 var hint=L('<b>Try it:</b> hover or tap any layer to see what it works with, and what breaks without it.','<b>试试看：</b>悬停或点一下任意一层，看看它和谁配合、缺了它会怎样。');
 function info(k){
  var r=REL[k],o=ORDER.filter(function(q){return r[q]});
  return '<p class="bh"><span class="dot" style="--h:'+m.querySelector('.pn[data-k="'+k+'"]').style.getPropertyValue('--h')+'"></span><b>'+nm(k)+'</b> '+L(DO[k][0],DO[k][1])+'</p>'+
   '<ul class="bw">'+o.map(function(q){return '<li><button type="button" class="jump" data-k="'+q+'">'+nm(q)+'</button> '+L(r[q][0],r[q][1])+'</li>'}).join('')+'</ul>'+
   '<p class="bx">'+L('<b>Without it:</b> '+DO[k][2],'<b>缺了它：</b>'+DO[k][3])+'</p>';
 }
 function show(k){
  if(k===cur)return;cur=k;m.classList.toggle('pick',!!k);
  m.querySelectorAll('.pn').forEach(function(p){var q=p.dataset.k;p.classList.toggle('on',q===k);p.classList.toggle('rel',!!k&&!!REL[k][q])});
  m.querySelectorAll('.pk').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k?'true':'false')});
  bar.innerHTML=k?info(k):'<p class="bh">'+hint+'</p>';bar.classList.toggle('idle',!k);
 }
 function jump(k){lock=Date.now()+1200;var p=m.querySelector('.pn[data-k="'+k+'"]');show(k);var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;p.scrollIntoView({block:'center',behavior:rm?'auto':'smooth'});p.focus({preventScroll:true})}
 show(null);
 m.querySelectorAll('.pn').forEach(function(p){
  p.addEventListener('click',function(e){if(e.target.closest('a'))return;show(p.dataset.k)});
  p.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target===p){e.preventDefault();show(p.dataset.k)}});
  p.addEventListener('focus',function(){show(p.dataset.k)});
  p.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&Date.now()>lock)show(p.dataset.k)});
  p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect();p.style.setProperty('--mx',(e.clientX-r.left)+'px');p.style.setProperty('--my',(e.clientY-r.top)+'px')})});
 /* Leaving one layer keeps its note, so the mouse can reach the bar; leaving the whole map clears it. */
 m.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')show(null)});
 m.addEventListener('click',function(e){var b=e.target.closest('.jump,.pk');if(!b)return;if(b.classList.contains('jump'))jump(b.dataset.k);else show(b.dataset.k)});
 m.addEventListener('keydown',function(){kbd=true},true);m.addEventListener('pointerdown',function(){kbd=false},true);
 m.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur){show(null);if(m.contains(document.activeElement))document.activeElement.blur()}});
 m.addEventListener('focusout',function(e){if(kbd&&!m.contains(e.relatedTarget))show(null)});
 document.addEventListener('click',function(e){if(e.composedPath().indexOf(m)<0)show(null)});
})();
