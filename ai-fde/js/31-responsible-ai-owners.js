document.addEventListener('DOMContentLoaded',function(){
 var T=TX2.T,$=TX2.$,game=TX2.game,predict=TX2.predict;TX2.init();

 predict($('p1'),{q:{en:'In the table, 4 of the 6 areas have an owner. What share is covered, and what do you do about the rest?',zh:'表里 6 个方面中有 4 个有负责人。覆盖了多少，剩下的怎么办？'},opts:[{k:'a',en:'Two thirds covered; raise the 2 gaps with the sponsor first',zh:'覆盖了三分之二；先向发起人提出那 2 个空缺'},{k:'b',en:'Half covered; wait until all six have owners before telling anyone',zh:'覆盖了一半；等六个都有负责人再告诉别人'},{k:'c',en:'Two thirds covered; the gaps do not matter because the owned areas are the big ones',zh:'覆盖了三分之二；空缺无所谓，因为有人管的是大头'}],a:'a',ex:{en:'4 of 6 is two thirds. An area nobody owns is unchecked, so the 2 gaps are the first risks to raise.',zh:'6 个里有 4 个就是三分之二。没人负责的方面没人检查，所以那 2 个空缺是最先要提的风险。'},hint:{en:'4 ÷ 6, then ask who checks the other two.',zh:'先算 4 ÷ 6，再想另外两个由谁检查。'}});

 predict($('p2'),{q:{en:'A claim has 12 fields and the task needs 4. How many fields never leave, and what share of the personal data is that?',zh:'一份理赔有 12 个字段，任务只需要 4 个。有多少字段不会发出去，占多少？'},opts:[{k:'a',en:'8 fields, two thirds',zh:'8 个字段，三分之二'},{k:'b',en:'4 fields, one third',zh:'4 个字段，三分之一'},{k:'c',en:'8 fields, one half',zh:'8 个字段，一半'}],a:'a',ex:{en:'12 − 4 = 8, and 8 of 12 is two thirds. The allow-list drops every field that is not named.',zh:'12 − 4 = 8，12 个里的 8 个就是三分之二。白名单会丢掉所有没点名的字段。'},hint:{en:'Subtract, then divide by 12.',zh:'先相减，再除以 12。'}});

 game($('g1'),[
  {en:'The claims chatbot never tells customers it is an AI',zh:'理赔聊天机器人从不告诉客户它是 AI',a:'t',ex:{en:'People should know when they are dealing with an AI.',zh:'人们应该知道自己面对的是 AI。'},hint:{en:'Who is told what?',zh:'谁被告知了什么？'}},
  {en:'A refund goes wrong and the answer is “the model did it”',zh:'一笔退款出了错，回答是“是模型干的”',a:'a',ex:{en:'A person must answer for errors, so this is an accountability gap.',zh:'错误必须有人负责，所以这是问责上的缺口。'},hint:{en:'Who answers?',zh:'谁来负责？'}},
  {en:'Approval rates for two groups are compared on the same test set',zh:'在同一个测试集上比较两个群体的批准率',a:'f',ex:{en:'Fairness is measured by comparing outcomes between groups.',zh:'公平靠比较不同群体的结果来测量。'},hint:{en:'What is being compared?',zh:'在比较什么？'}},
  {en:'Only 4 of 12 claim fields are sent to the model provider',zh:'12 个理赔字段里只有 4 个发给模型提供方',a:'p',ex:{en:'Sending the least personal data that does the job is a privacy control.',zh:'只发刚好够用的个人数据，是隐私方面的控制。'},hint:{en:'What is the data about?',zh:'数据是关于什么的？'}}],[{k:'t',en:'Transparency',zh:'透明'},{k:'a',en:'Accountability',zh:'问责'},{k:'f',en:'Fairness',zh:'公平'},{k:'p',en:'Privacy',zh:'隐私'}],{en:'Situation',zh:'情况'});
});
