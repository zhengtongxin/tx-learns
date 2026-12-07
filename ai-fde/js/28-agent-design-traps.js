document.addEventListener('DOMContentLoaded',function(){
 var $=TX2.$,game=TX2.game,predict=TX2.predict;TX2.init();

 game($('g1'),[
  {en:'“Let’s build an agent for HR” before anyone has said what to fix',zh:'还没人说清要解决什么，就“来给人事做个智能体”',a:'1',ex:{en:'It starts from the wish for an agent, not from a measurable problem.',zh:'它从“想要智能体”出发，而不是从可衡量的问题出发。'},hint:{en:'Is there a problem with a number on it?',zh:'有没有一个带数字的问题？'}},
  {en:'A “manager agent”, a “senior agent” and an “intern agent” because a human team has them',zh:'因为人的团队有，就设“经理智能体”“资深智能体”“实习智能体”',a:'2',ex:{en:'Titles copy a human org chart. Context, cost and permissions are what matter.',zh:'头衔照搬了人的组织架构。要紧的是上下文、成本和权限。'},hint:{en:'Where did the roles come from?',zh:'这些角色是从哪来的？'}},
  {en:'The summaries read well, so the team ships them without scoring any',zh:'摘要读着通顺，团队就直接上线，一份也没打分',a:'3',ex:{en:'Plausible is not measured. Compare with a baseline first.',zh:'看起来合理不等于量过。先和基线比。'},hint:{en:'Was anything measured?',zh:'有没有量过？'}}],[{k:'1',en:'Trap one',zh:'陷阱一'},{k:'2',en:'Trap two',zh:'陷阱二'},{k:'3',en:'Trap three',zh:'陷阱三'}],{en:'Design',zh:'设计'});

 predict($('p1'),{q:{en:'Per 100 claims: baseline 70 right, one agent 82, two agents 83 at twice the cost. What do you ship?',zh:'每 100 份理赔：基线对 70，一个智能体对 82，两个智能体对 83 且成本翻倍。你上线哪个？'},opts:[{k:'a',en:'Two agents, since 83 is the highest',zh:'两个智能体，因为 83 最高'},{k:'b',en:'One agent: the second adds 1 more right per 100 for double the spend',zh:'一个智能体：第二个每 100 份只多对 1 份，却多花一倍'},{k:'c',en:'The baseline, since agents are risky',zh:'基线，因为智能体有风险'}],a:'b',ex:{en:'83 − 82 = 1 extra right answer for twice the cost. The jump from 70 to 82 is the one worth paying for.',zh:'83 − 82 = 多对 1 份，成本却翻倍。从 70 到 82 的提升才值得花钱。'},hint:{en:'Compare 83 with 82, not with 70.',zh:'把 83 和 82 比，不要和 70 比。'}});

 predict($('p2'),{q:{en:'What does the second <code>print</code>, <code>check_payout(800)</code>, show?',zh:'第二个 <code>print</code>，也就是 <code>check_payout(800)</code>，会显示什么？'},opts:[{k:'a',en:'ok',zh:'ok'},{k:'b',en:'refer',zh:'refer'},{k:'c',en:'800',zh:'800'}],a:'b',ex:{en:'800 is over the limit of 500, so the function returns “refer”. The agent cannot talk it out of that.',zh:'800 超过了 500 的上限，所以函数返回 “refer”。智能体没法跟它讲价。'},hint:{en:'Is 800 ≤ 500?',zh:'800 ≤ 500 吗？'}});

 game($('g2'),[
  {en:'A second agent re-checks the first one’s answer on its own',zh:'第二个智能体独立复查第一个的答案',a:'y',ex:{en:'An independent check is a good reason.',zh:'独立检查是个好理由。'},hint:{en:'Is it independent?',zh:'它独立吗？'}},
  {en:'A cheaper model handles the easy claims',zh:'便宜的模型处理简单的理赔',a:'y',ex:{en:'A cheaper model for easy work saves cost.',zh:'简单活用便宜模型能省钱。'},hint:{en:'Think cost.',zh:'想想成本。'}},
  {en:'The diagram looks better with five boxes',zh:'画五个框图好看一点',a:'n',ex:{en:'Looks are not a reason. Each agent needs one from the list.',zh:'好看不是理由。每个智能体都要有清单里的一个理由。'},hint:{en:'Is there a measurable gain?',zh:'有可衡量的收益吗？'}},
  {en:'A human team has a “reviewer”, so the agents get one too',zh:'人的团队有“审核员”，所以智能体也设一个',a:'n',ex:{en:'That copies people. Add a checker only if it is independent and improves the numbers.',zh:'这是照搬人。只有独立且数字改善时才加检查者。'},hint:{en:'Is it copying a human org chart?',zh:'是不是在照搬人的架构？'}}],[{k:'y',en:'Good reason',zh:'好理由'},{k:'n',en:'Not a reason',zh:'不是理由'}],{en:'Idea',zh:'想法'});
});
