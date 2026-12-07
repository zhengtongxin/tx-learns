document.addEventListener('DOMContentLoaded',function(){
 var $=TX2.$,game=TX2.game,predict=TX2.predict;TX2.init();

 game($('g1'),[
  {en:'Measure how many minutes a claim takes today.',zh:'量一量现在一件理赔要花几分钟。',a:'d',ex:{en:'The baseline is made in discovery, before any build.',zh:'基线在发现阶段做出，早于任何开发。'},hint:{en:'Is anything built yet?',zh:'有东西建好了吗？'}},
  {en:'Try a simpler model because the first one is not accurate enough.',zh:'第一个模型不够准，换个更简单的模型试试。',a:'r',ex:{en:'Trying and switching to a plan B is research.',zh:'试验并切换到备选方案，是研究阶段的事。'},hint:{en:'Are you still finding out what can work?',zh:'你还在摸索什么可行吗？'}},
  {en:'Move the finished tool into the handlers’ daily routine.',zh:'把做好的工具放进理赔员的日常工作。',a:'i',ex:{en:'Putting it into real work is implementation.',zh:'放进真实工作就是落地。'},hint:{en:'Is it going live with real users?',zh:'它是不是正在交给真实用户？'}},
  {en:'Check each month whether the answers have drifted.',zh:'每个月检查答案有没有跑偏。',a:'m',ex:{en:'Keeping it working over time is maintenance.',zh:'长期保持可用属于维护。'},hint:{en:'Is it already live and running?',zh:'它是不是已经上线运行？'}}],[{k:'d',en:'Discovery',zh:'发现'},{k:'r',en:'Research',zh:'研究'},{k:'i',en:'Implementation',zh:'落地'},{k:'m',en:'Maintenance',zh:'维护'}],{en:'Work',zh:'工作'});

 predict($('p2'),{q:{en:'Sorting claims scores 80 and drafting reply letters scores 37.5. Which goes first, and why?',zh:'理赔分拣得 80 分，起草回信得 37.5 分。先做哪个，为什么？'},opts:[{k:'a',en:'Sorting: the higher score',zh:'分拣：分数更高'},{k:'b',en:'Letters: they have the higher impact (3 against 2)',zh:'回信：影响更高（3 对 2）'},{k:'c',en:'Letters: the effort is lower (2 weeks against 4)',zh:'回信：工作量更低（2 周对 4 周）'}],a:'a',ex:{en:'One score weighs everything together: 200 × 2 × 0.8 ÷ 4 = 80 beats 50 × 3 × 0.5 ÷ 2 = 37.5.',zh:'一个分数把所有因素放在一起：200 × 2 × 0.8 ÷ 4 = 80，高于 50 × 3 × 0.5 ÷ 2 = 37.5。'},hint:{en:'Which number does the score give?',zh:'分数给出的是哪个数字？'}});

 game($('g2'),[
  {en:'Measure today’s minutes per claim before building anything.',zh:'动手之前先量出现在每件理赔的分钟数。',a:'y',ex:{en:'Without a baseline, nobody can prove the result is better.',zh:'没有基线，就没人能证明结果更好。'},hint:{en:'Can you compare later without it?',zh:'没有它，之后还能比较吗？'}},
  {en:'Build first and decide what success means once it works.',zh:'先建，等能跑了再决定什么算成功。',a:'n',ex:{en:'The target gets bent to fit the result.',zh:'目标会被改得迁就结果。'},hint:{en:'Who sets the bar, and when?',zh:'谁在什么时候定标准？'}},
  {en:'Baseline 12 minutes, target 8, result 9: report “25% faster, 1 minute short”.',zh:'基线 12 分钟，目标 8 分钟，结果 9 分钟：汇报“快了 25%，还差 1 分钟”。',a:'y',ex:{en:'3 ÷ 12 = 25%, and 9 − 8 = 1. Honest against the same baseline.',zh:'3 ÷ 12 = 25%，9 − 8 = 1。对着同一条基线，说的是实话。'},hint:{en:'Are both numbers true?',zh:'两个数字都对吗？'}},
  {en:'Start research with one model and no fallback.',zh:'研究阶段只押一个模型，没有备选。',a:'n',ex:{en:'Research is uncertain; carry a plan B and a plan C.',zh:'研究有不确定性，要带着备选方案 B 和 C。'},hint:{en:'What if it does not work?',zh:'如果行不通呢？'}}],[{k:'y',en:'Good habit',zh:'好习惯'},{k:'n',en:'Risky habit',zh:'有风险的习惯'}],{en:'Habit',zh:'做法'});
});
