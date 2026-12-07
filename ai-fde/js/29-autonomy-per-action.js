document.addEventListener('DOMContentLoaded',function(){
 var $=TX2.$,game=TX2.game,predict=TX2.predict;TX2.init();

 predict($('p1'),{q:{en:'100 claims a week, 30 of them above the S$200 line. How many does a person approve, and what share goes straight through?',zh:'每周 100 份理赔，其中 30 份超过 S$200 这条线。人要批准多少份，有多大比例直接通过？'},opts:[{k:'a',en:'30 approved, 70% straight through',zh:'批准 30 份，70% 直接通过'},{k:'b',en:'70 approved, 30% straight through',zh:'批准 70 份，30% 直接通过'},{k:'c',en:'100 approved, none straight through',zh:'批准 100 份，没有直接通过的'}],a:'a',ex:{en:'Only claims above the line wait for a person: 30. The other 100 − 30 = 70 are 70%.',zh:'只有超过线的理赔要等人：30 份。其余 100 − 30 = 70 份，占 70%。'},hint:{en:'Who waits for a person: the claims above the line or below it?',zh:'谁要等人：线以上的，还是线以下的？'}});

 predict($('p3'),{q:{en:'9 of 10 approval requests are approved with no change. What does that most likely mean?',zh:'10 个批准请求里有 9 个原样批准。这最可能说明什么？'},opts:[{k:'a',en:'The agent is perfect, so remove all checks',zh:'智能体很完美，把所有检查都去掉'},{k:'b',en:'The threshold is probably too low, so people are asked about things that are fine',zh:'门槛多半设得太低，人被问了一堆本来没问题的事'},{k:'c',en:'The reviewers should be told to read more carefully',zh:'应该要求审核的人看得更仔细'}],a:'b',ex:{en:'90% approved unchanged means most requests add nothing. Raise the threshold so fewer, riskier requests reach people, who will then read them.',zh:'90% 原样批准，说明多数请求没有价值。把门槛调高，让更少、更有风险的请求到人手里，他们才会认真看。'},hint:{en:'Is the problem the people, or how often they are asked?',zh:'问题出在人，还是出在被问的次数？'}});

 game($('g1'),[
  {en:'Reading a claim file',zh:'读理赔文件',a:'a',ex:{en:'It changes nothing, so a mistake costs little.',zh:'它不改变任何东西，错了代价也小。'},hint:{en:'Does it change anything?',zh:'它会改变什么吗？'}},
  {en:'Paying S$150 on a claim',zh:'在一份理赔上赔付 S$150',a:'a',ex:{en:'Below the S$200 line the stakes are small enough to run alone.',zh:'在 S$200 线以下，风险小到可以自己做。'},hint:{en:'Which side of the line is it?',zh:'它在线的哪一边？'}},
  {en:'Paying S$900 on a claim',zh:'在一份理赔上赔付 S$900',a:'p',ex:{en:'Above the line, so a person says yes first.',zh:'超过了线，所以先要有人点头。'},hint:{en:'Is it above the line?',zh:'它超过线了吗？'}},
  {en:'Changing a customer’s bank details',zh:'修改客户的银行账户信息',a:'n',ex:{en:'It is easy to abuse and hard to undo, so the agent never does it.',zh:'它容易被滥用又难撤销，所以智能体绝不做。'},hint:{en:'Can it be undone, and who could abuse it?',zh:'能撤销吗？谁可能滥用它？'}}],[{k:'a',en:'Automatic',zh:'自动'},{k:'p',en:'Approval above a threshold',zh:'超过门槛要批准'},{k:'n',en:'Never',zh:'绝不'}],{en:'Action',zh:'动作'});
});
