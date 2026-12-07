document.addEventListener('DOMContentLoaded',function(){
 var T=TX2.T,$=TX2.$,game=TX2.game,predict=TX2.predict;TX2.init();

 game($('g1'),[
  {en:'Agree the budget and the overall direction',zh:'商定预算和总体方向',a:'l',ex:{en:'Direction and money belong to the leadership group.',zh:'方向和预算归领导小组。'},hint:{en:'Is it about direction or money?',zh:'它关乎方向还是预算？'}},
  {en:'Decide between phases whether the scope changes',zh:'在阶段之间决定范围要不要变',a:'c',ex:{en:'Decisions between phases are the project committee’s.',zh:'阶段之间的决定由项目委员会做。'},hint:{en:'Is it a decision between two phases?',zh:'它是两个阶段之间的决定吗？'}},
  {en:'Meet on Tuesday to sort this week’s test cases',zh:'星期二开会整理本周的测试用例',a:'w',ex:{en:'The weekly work is the working group’s.',zh:'每周的具体工作归工作小组。'},hint:{en:'Is it routine weekly work?',zh:'它是每周的常规工作吗？'}}],[{k:'l',en:'Leadership group',zh:'领导小组'},{k:'c',en:'Project committee',zh:'项目委员会'},{k:'w',en:'Working group',zh:'工作小组'}],{en:'Item',zh:'事项'});

 predict($('p1'),{q:{en:'A project has 5 phases and the sponsor says no-go at gate 2. How many phases were spent?',zh:'一个项目有 5 个阶段，发起人在第 2 道关口决定停止。花掉了几个阶段？'},opts:[{k:'a',en:'5, the whole plan is paid for',zh:'5 个，整个计划都要付费'},{k:'b',en:'2, only the phases that ran',zh:'2 个，只有已经跑过的阶段'},{k:'c',en:'0, a stop cancels the cost',zh:'0 个，停止会取消成本'}],a:'b',ex:{en:'Each gate is a chance to stop, so you pay for the phases up to it: 2.',zh:'每道关口都是一次可以停下的机会，所以只为到它为止的阶段付费：2 个。'},hint:{en:'How many phases finished before the stop?',zh:'停止之前完成了几个阶段？'}});

 predict($('p2'),{q:{en:'The target was “9 of 10 sorted correctly”. At handover 46 of 50 are correct, measured the same way as the baseline. Is it met?',zh:'目标是“10 单里分对 9 单”。交接时 50 单里分对 46 单，量法和基线相同。达标了吗？'},opts:[{k:'a',en:'Yes: 46 ÷ 50 = 92%, above 90%',zh:'达标：46 ÷ 50 = 92%，高于 90%'},{k:'b',en:'No: it must be 100%',zh:'不达标：必须 100%'},{k:'c',en:'Cannot tell without a new test',zh:'没有新测试无法判断'}],a:'a',ex:{en:'9 of 10 is 90%, and 92% is above it, so the target is met.',zh:'10 里 9 个是 90%，92% 高于它，所以达标。'},hint:{en:'Turn both into percentages.',zh:'把两个都换成百分比。'}});

 game($('g2'),[
  {en:'Their handlers do the task while you only watch',zh:'他们的处理员自己做任务，你只在旁观看',a:'k',ex:{en:'People doing it while you watch is knowledge transfer.',zh:'他们自己做、你在旁看，就是知识转移。'},hint:{en:'Who does the work here?',zh:'这里是谁在做？'}},
  {en:'They can rerun the evaluation after a model update',zh:'模型更新后他们能重新跑评估',a:'m',ex:{en:'Rerunning the evaluation is measurement.',zh:'重新跑评估是度量。'},hint:{en:'What are they measuring?',zh:'他们在量什么？'}},
  {en:'Each part has one named person responsible',zh:'每个部分都有一位指名的负责人',a:'o',ex:{en:'A named owner per part is ownership.',zh:'每部分一位指名负责人就是归属。'},hint:{en:'Is it about who owns a part?',zh:'它是关于谁负责某一部分吗？'}},
  {en:'A sheet says who to call when it breaks',zh:'一页纸写明出问题时该找谁',a:'e',ex:{en:'Who is called when it breaks is escalation.',zh:'出问题时找谁，是升级。'},hint:{en:'Is it about what happens when it breaks?',zh:'它是关于出问题时怎么办吗？'}}],[{k:'k',en:'Knowledge transfer',zh:'知识转移'},{k:'m',en:'Measurement',zh:'度量'},{k:'o',en:'Ownership',zh:'归属'},{k:'e',en:'Escalation',zh:'升级'}],{en:'Item',zh:'事项'});

 predict($('p3'),{q:{en:'Accuracy is 95%. Of 40 handlers, 12 use the system weekly. What do you report?',zh:'准确率是 95%。40 位处理员里每周有 12 位在用。你该报告什么？'},opts:[{k:'a',en:'Accuracy 95% only; it is the best number',zh:'只报告准确率 95%，它最好看'},{k:'b',en:'Accuracy 95% and adoption 30% (12 ÷ 40)',zh:'准确率 95% 和使用率 30%（12 ÷ 40）'},{k:'c',en:'Adoption 12, the count of users',zh:'使用率 12，也就是用户数'}],a:'b',ex:{en:'12 ÷ 40 = 30%. A system 70% of people ignore is not yet delivering, however accurate it is.',zh:'12 ÷ 40 = 30%。哪怕再准，七成的人不用，它也还没有发挥作用。'},hint:{en:'What share of the 40 actually use it?',zh:'40 人里有多大比例真的在用？'}});
});
