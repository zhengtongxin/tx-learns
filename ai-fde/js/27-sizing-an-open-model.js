document.addEventListener('DOMContentLoaded',function(){
 var $=TX2.$,game=TX2.game,predict=TX2.predict;TX2.init();

 game($('g1'),[
  {en:'All 35B parameters must be loaded',zh:'35B 个参数都要装进内存',a:'t',ex:{en:'Any expert might be picked for the next token, so all of them wait in memory.',zh:'下一个 token 可能选中任何一位专家，所以全部都得放在内存里。'},hint:{en:'What must be ready before any token arrives?',zh:'任何 token 到来之前，什么必须准备好？'}},
  {en:'Only 3B parameters work on each token',zh:'每个 token 只有 3B 个参数在计算',a:'a',ex:{en:'That is the “3B active” in the name.',zh:'这就是名字里的“3B active”。'},hint:{en:'Which number does the work per token?',zh:'每个 token 的计算靠哪个数？'}},
  {en:'Decides whether the model loads at all',zh:'决定模型能不能加载',a:'t',ex:{en:'If the weights do not fit, nothing else matters.',zh:'权重装不下，其他都白搭。'},hint:{en:'Think of fitting a suitcase in a locker.',zh:'想想行李箱塞不塞得进储物柜。'}},
  {en:'Sets how fast the model is likely to answer',zh:'大致决定回答有多快',a:'a',ex:{en:'Less work per token means a faster answer.',zh:'每个 token 的计算越少，回答越快。'},hint:{en:'Speed follows the work done per token.',zh:'速度跟每个 token 的计算量走。'}}],[{k:'t',en:'Total parameters',zh:'总参数'},{k:'a',en:'Active parameters',zh:'激活参数'}],{en:'Statement',zh:'说法'});

 predict($('p2'),{q:{en:'A 12B model at 4-bit is 6 GB. An 8 GB laptop keeps 1.5 GB for context. At 8-bit the model is 12 GB. Which version fits?',zh:'12B 模型 4-bit 是 6 GB。8 GB 的笔记本要给上下文留 1.5 GB。8-bit 时模型是 12 GB。哪个版本装得下？'},opts:[{k:'a',en:'Only 4-bit (6 + 1.5 = 7.5 GB)',zh:'只有 4-bit（6 + 1.5 = 7.5 GB）'},{k:'b',en:'Only 8-bit',zh:'只有 8-bit'},{k:'c',en:'Both',zh:'两个都行'}],a:'a',ex:{en:'7.5 GB is under 8 GB. The 8-bit model alone is 12 GB, already over.',zh:'7.5 GB 小于 8 GB。8-bit 光模型就 12 GB，已经超了。'},hint:{en:'Add the context room to each size.',zh:'给每个大小都加上上下文的空间。'}});

});
