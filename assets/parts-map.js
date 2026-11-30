/* The AI parts map: shared by the lesson 'How the parts fit' and ai-map.html. Mounts into #map; data-base is the path prefix to the site root.
   One layered diagram, everything visible: summary, model, agent, three supports, harness, summary chain. Hover, focus or tap a layer to light up what it works with. */
(function(){
 var m=document.getElementById('map');if(!m)return;
 var B=m.getAttribute('data-base')||'',T=TX.t;
 function L(en,zh){return T({en:en,zh:zh})}
 function li(a){return a.map(function(x){return '<li>'+L(x[0],x[1])+'</li>'}).join('')}
 var REL={llm:['agent'],agent:['llm','rag','skill','mcp'],rag:['agent'],skill:['agent'],mcp:['agent'],harness:['llm','agent','rag','skill','mcp']};
 var GO={llm:['understanding-ai/03-language-models.html','Language models','语言模型'],agent:['agentic-ai/01-agentic-workflow.html','Agentic workflow','智能体工作流'],rag:['ai-engineer/13-why-model-needs-documents.html','Why models need documents','模型为何需要文档'],skill:['ai-coder/08-mcp-skills-and-plugins.html','MCP, skills and plugins','MCP、技能与插件'],mcp:['agentic-ai/21-why-mcp.html','Why MCP exists','为什么需要 MCP'],harness:['ai-fde/07-what-a-harness-is.html','What a harness is','什么是 harness']};
 function go(k){var g=GO[k];return '<a class="go" href="'+B+g[0]+'">'+L('Deeper reading: '+g[1]+' →','进阶阅读：'+g[2]+' →')+'</a>'}
 function head(k,t1,t2,s1,s2){return '<h3>'+L(t1,t2)+'</h3><p class="sb">'+L(s1,s2)+'</p>'}
 function arrow(){return '<span class="ar" aria-hidden="true">→</span>'}
 function cn(n){var s='';for(var i=0;i<n;i++)s+='<span class="cn" aria-hidden="true">⇅</span>';return '<div class="cns c'+n+'">'+s+'</div>'}
 var brain='<svg viewBox="0 0 80 80" width="76" height="76" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" opacity=".55"><path d="M40 14L18 30M40 14L62 30M18 30L12 52M18 30L40 40M62 30L40 40M62 30L68 52M12 52L40 40M68 52L40 40M12 52L30 68M68 52L50 68M40 40L30 68M40 40L50 68"/></g><g fill="currentColor"><circle cx="40" cy="14" r="4"/><circle cx="18" cy="30" r="4"/><circle cx="62" cy="30" r="4"/><circle cx="40" cy="40" r="5"/><circle cx="12" cy="52" r="4"/><circle cx="68" cy="52" r="4"/><circle cx="30" cy="68" r="4"/><circle cx="50" cy="68" r="4"/></g></svg>';
 var H=[['🔍','Evaluation','评测','Effect checks: accuracy, robustness','效果评估：准确性、鲁棒性'],['📈','Monitoring','监控','Logs, metrics, alerts','日志、指标、告警'],['🔧','Tuning','调优','Prompt, retrieval, parameters','提示词、检索、参数'],['🛡️','Safety and governance','安全与治理','Permissions, content safety, compliance audit','权限控制、内容安全、合规审计'],['♻️','Regression and CI','回归与持续集成','Automated tests, version regression','自动化测试、版本回归']];
 var h='';
 h+='<div class="sum">'+L('<b>One picture:</b> the LLM is the brain, the agent is the doer, RAG brings knowledge, skills extend what it can do, MCP connects the outside world, and the harness keeps it all reliable.','<b>一张图看懂：</b>LLM 是大脑，Agent 是执行者，RAG 提供知识，Skill 扩展能力，MCP 连接外部世界，Harness 保障效果与可靠性。')+'</div>';
 h+='<section class="pn" data-k="llm" style="--h:215" tabindex="0">'+head('llm','LLM (large language model) · the core brain','LLM（大语言模型）· 核心大脑','Understand, reason, plan, generate','理解、推理、规划、生成')+
  '<div class="llm"><div class="io"><div class="ch">💬 '+L('Input (user / environment)','输入（用户 / 环境）')+'</div><div class="ch">📄 '+L('Output (answer / action)','输出（回答 / 行动）')+'</div></div><div class="brain"><span class="fl" aria-hidden="true">→</span>'+brain+'<span class="fl" aria-hidden="true">←</span></div><div class="src"><b>'+L('Where its abilities come from','能力来源')+'</b><ul>'+li([['Pretrained knowledge','预训练知识'],['Instruction following','指令遵循能力'],['Reasoning and planning','推理与规划能力'],['In-context learning','上下文学习能力']])+'</ul></div></div>'+go('llm')+'</section>';
 h+=cn(1);
 h+='<section class="pn" data-k="agent" style="--h:140" tabindex="0">'+head('agent','Agent · execution and coordination','Agent（智能体）· 执行与协调','Built on an LLM: perceive, plan, call tools, carry out tasks, reflect and remember','基于 LLM 进行感知、规划、调用工具、执行任务、反思记忆')+
  '<div class="steps">'+[['👁️','Perceive','感知'],['🗒️','Plan','规划'],['🔧','Choose tool / skill','选择工具 / 技能'],['▶️','Execute','执行'],['💭','Reflect / remember','反思 / 记忆']].map(function(s,i){return (i?arrow():'')+'<span class="ch">'+s[0]+' '+L(s[1],s[2])+'</span>'}).join('')+'</div>'+go('agent')+'</section>';
 h+=cn(3);
 h+='<div class="trio">';
 h+='<section class="pn" data-k="rag" style="--h:275" tabindex="0">'+head('rag','RAG (retrieval-augmented generation) · supplies knowledge','RAG（检索增强生成）· 提供知识','Pulls relevant facts from an outside knowledge base, so answers are better and easier to trust','从外部知识库取出相关信息，让回答更好、更可信')+
  '<div class="rag"><div class="kb"><b>'+L('Knowledge base','知识库')+'</b><ul>'+li([['Documents','文档'],['Web pages','网页'],['Structured data','结构化数据'],['…','……']])+'</ul></div>'+arrow()+'<div class="flow"><span class="ch">'+L('Retrieve','检索')+'</span><span class="dn" aria-hidden="true">↓</span><span class="ch">'+L('Rerank / filter','重排 / 过滤')+'</span><span class="dn" aria-hidden="true">↓</span><span class="ch">'+L('Inject into context','注入上下文')+'</span></div></div>'+go('rag')+'</section>';
 h+='<section class="pn" data-k="skill" style="--h:42" tabindex="0">'+head('skill','Skill · extends ability','Skill（技能）· 扩展能力','Packs reusable abilities so the agent can do more','封装可复用的能力单元，让 Agent 能做更多事情')+
  '<div class="ex"><b>'+L('Examples','技能示例')+'</b><ul>'+li([['🧮 Calculator','🧮 计算器'],['💻 Code interpreter','💻 代码解释器'],['📊 Data analysis','📊 数据分析'],['📅 Calendar / email','📅 日历 / 邮件'],['🔌 Third-party API calls','🔌 第三方 API 调用'],['＋ …','＋ ……']])+'</ul></div>'+go('skill')+'</section>';
 h+='<section class="pn" data-k="mcp" style="--h:200" tabindex="0">'+head('mcp','MCP (Model Context Protocol) · connects the world','MCP（模型上下文协议）· 连接世界','One standard protocol for models and agents to reach outside resources safely','统一的协议标准，让模型 / Agent 安全、规范地访问外部资源')+
  '<div class="mcp"><div class="ch tall">🤖 '+L('Agent / LLM','Agent / LLM')+'</div>'+arrow()+'<div class="ch tall pro">'+L('MCP protocol','MCP 协议')+'</div>'+arrow()+'<div class="ext"><b>'+L('External resources','外部资源')+'</b><ul>'+li([['File systems','文件系统'],['Databases','数据库'],['API services','API 服务'],['Enterprise systems','企业系统'],['IoT devices','IoT 设备'],['…','……']])+'</ul></div></div>'+go('mcp')+'</section>';
 h+='</div>';
 h+=cn(3);
 h+='<section class="pn hz" data-k="harness" style="--h:175" tabindex="0">'+head('harness','Harness (evaluation and safeguards) · makes it reliable and controllable','Harness（评测与保障体系）· 让系统更可靠、更可控','Evaluates, monitors, tunes and governs the whole system: LLM, agent, RAG, skills and MCP together','对整个系统（LLM / Agent / RAG / Skill / MCP 的组合）进行评测、监控、调优与治理')+
  '<div class="hs">'+H.map(function(x){return '<div class="hi"><span class="ic" aria-hidden="true">'+x[0]+'</span><b>'+L(x[1],x[2])+'</b><small>'+L(x[3],x[4])+'</small></div>'}).join('')+'</div>'+go('harness')+'</section>';
 h+='<div class="chain"><b>'+L('In short','总结关系')+'</b><div class="cr">'+[['LLM provides intelligence','LLM 提供智能'],['Agent organises and decides','Agent 组织与决策'],['RAG provides knowledge','RAG 提供知识'],['Skill extends ability','Skill 扩展能力'],['MCP connects the outside','MCP 连接外部世界']].map(function(s,i){return (i?arrow():'')+'<span>'+L(s[0],s[1])+'</span>'}).join('')+'</div><div class="span">'+L('Harness spans the whole flow: effect, reliability and safety','Harness 贯穿全流程，保障效果、可靠性与安全')+'</div></div>';
 m.innerHTML=h;
 var cur=null;
 function show(k){cur=k;m.classList.toggle('pick',!!k);m.querySelectorAll('.pn').forEach(function(p){var q=p.dataset.k;p.classList.toggle('on',q===k);p.classList.toggle('rel',!!k&&(REL[k]||[]).indexOf(q)>-1)})}
 m.querySelectorAll('.pn').forEach(function(p){
  p.addEventListener('click',function(e){if(e.target.closest('a'))return;show(cur===p.dataset.k?null:p.dataset.k)});
  p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){if(e.target===p){e.preventDefault();show(cur===p.dataset.k?null:p.dataset.k)}}});
  p.addEventListener('focus',function(){show(p.dataset.k)});
  p.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(p.dataset.k)});
  p.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')show(null)});
  p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect();p.style.setProperty('--mx',(e.clientX-r.left)+'px');p.style.setProperty('--my',(e.clientY-r.top)+'px')})});
})();
