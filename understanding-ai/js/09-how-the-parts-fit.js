document.addEventListener('DOMContentLoaded',function(){
 var $=TX2.$,game=TX2.game,predict=TX2.predict;TX2.init();
 predict($('p1'),{q:{en:"The assistant keeps quoting last year's price list. Which part do you fix first?",zh:"助手总是引用去年的价目表。你先改哪一块？"},opts:[{k:"a",en:"RAG, so it finds the current list",zh:"RAG，让它找到当前的价目表"},{k:"b",en:"MCP, so it has a plug",zh:"MCP，让它有个插头"},{k:"c",en:"The harness, so it logs more",zh:"harness，让它多记日志"}],a:"a",ex:{en:"Stale facts mean the right documents are not reaching the model. RAG is the part that fetches them.",zh:"事实过时，说明对的资料没有送到模型面前。RAG 负责把它们取来。"},hint:{en:"Which part supplies facts?",zh:"哪一块负责提供资料？"}});
 game($('g1'),[
  {en:"It answers from old information.",zh:"它根据旧信息回答。",a:"r",ex:{en:"Fresh documents come from RAG.",zh:"新的资料由 RAG 带来。"},hint:{en:"Which part supplies facts?",zh:"哪一块提供资料？"}},
  {en:"It cannot read our shared drive.",zh:"它读不了我们的共享盘。",a:"m",ex:{en:"Reaching outside systems is what MCP is for.",zh:"接上外部系统是 MCP 的用处。"},hint:{en:"Which part connects outward?",zh:"哪一块负责向外连接？"}},
  {en:"Nobody can tell if answers got worse after a change.",zh:"改动之后，没人说得清答案是不是变差了。",a:"h",ex:{en:"Tests and monitoring belong to the harness.",zh:"测试和监控属于 harness。"},hint:{en:"Which part measures and guards?",zh:"哪一块负责衡量和把关？"}},
  {en:"It cannot turn a table into a chart.",zh:"它没法把表格做成图表。",a:"s",ex:{en:"A packaged ability, a skill, adds that job.",zh:"打包好的本领，也就是技能，能补上这件事。"},hint:{en:"Which part adds an ability?",zh:"哪一块增加本领？"}}
 ],[{k:"r",en:"RAG",zh:"RAG"},{k:"s",en:"Skill",zh:"技能"},{k:"m",en:"MCP",zh:"MCP"},{k:"h",en:"Harness",zh:"Harness"}],{en:"Case",zh:"情形"});
});
