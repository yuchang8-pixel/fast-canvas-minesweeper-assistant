const {spawnSync}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),source='src/minesweeper-cn-helper.fast.user.js';
const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,source))).digest('hex');
if(hash!=='5a1f6e11efa10ea47dab0accc649c02dac803f9918eb8138ab20d4dc3737423a')throw new Error('Original source changed');
console.log('PASS: original 3.1.0 source hash');
const baseline=fs.readFileSync(path.join(root,'baselines/minesweeper-cn-helper.2.2.0.user.js'),'utf8');
if(crypto.createHash('sha256').update(baseline).digest('hex')!=='43136f4c0b98137f38e0ee1d370cdc5df359a1e1820ffec0bc369de78975091c')throw new Error('Original 2.2.0 baseline changed');
const current=fs.readFileSync(path.join(root,source),'utf8');
for(const [name,end] of [['solve','  // Count visible-board'],['estimateRisks','  function lowestRisk'],['lowestRisk','  function describeRisk']]){
  const start='  function '+name+'(';
  const extract=text=>text.slice(text.indexOf(start),text.indexOf(end,text.indexOf(start))).replace(/\r\n/g,'\n');
  if(extract(baseline)!==extract(current))throw new Error('Baseline reasoning differs: '+name);
}
console.log('PASS: original 2.2.0 baseline hash and matching reasoning/probability functions');
for(const file of ['tests/test-fast.cjs','tests/test-regression.cjs','tests/test-reader.cjs']) {
  const result=spawnSync(process.execPath,[file,source],{cwd:root,stdio:'inherit'});
  if(result.status!==0)process.exit(result.status||1);
}
