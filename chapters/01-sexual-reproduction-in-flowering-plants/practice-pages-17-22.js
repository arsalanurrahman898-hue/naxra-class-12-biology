/* NCERT-reviewed facts for reader pages 17-22; 50 deterministic questions/page. */
(function(){
const R={
17:[
['two-cell','In pollen shed at the two-celled stage, two male gametes form when:','the generative cell divides during pollen-tube growth','the vegetative cell divides in the anther',['the egg divides','the synergid divides'],'The generative cell divides during tube growth to form two male gametes.'],
['tube-entry','The pollen tube normally enters the ovule through the:','micropyle','chalaza',['funicle','hilum'],'The pollen tube enters through the micropyle and then a synergid.'],
['filiform','The pollen tube enters a synergid through the:','filiform apparatus','polar nuclei',['egg nucleus','antipodals'],'The micropylar filiform apparatus guides pollen-tube entry.'],
['emasculation','Emasculation means:','removing anthers before dehiscence from a bisexual female parent','removing the stigma after pollination',['covering the flower','removing sepals'],'Emasculation prevents unwanted self-pollen in a bisexual female parent.'],
['bagging','Bagging protects the stigma from:','unwanted pollen contamination','desired pollen',['water uptake','fruit formation'],'The flower is bagged, deliberately pollinated when receptive, and rebagged.']],
18:[
['syngamy','Syngamy produces a:','diploid zygote','triploid endosperm nucleus',['haploid embryo','diploid polar nucleus'],'One male gamete fuses with the egg to form a diploid zygote.'],
['triple','Triple fusion involves one male gamete and:','two polar nuclei','two synergids',['egg and synergid','three antipodals'],'Three haploid nuclei fuse to form the triploid primary endosperm nucleus.'],
['double','Double fertilisation consists of:','syngamy and triple fusion','two syngamies',['two triple fusions','pollination and germination'],'Syngamy plus triple fusion constitutes double fertilisation.'],
['pec','The primary endosperm cell develops into:','endosperm','embryo',['seed coat','pericarp'],'After triple fusion, the central cell becomes the PEC and forms endosperm.'],
['post','Post-fertilisation includes development of:','embryo, endosperm, seed and fruit','pollen and stigma only',['anther wall only','pollen coat only'],'Ovule-to-seed and ovary-to-fruit changes are post-fertilisation events.']],
19:[
['endosperm-first','Endosperm usually develops before the embryo because it:','provides assured nutrition','forms the seed coat',['creates pollen','becomes the radicle'],'Endosperm development precedes embryo development and nourishes it.'],
['free-nuclear','Free-nuclear endosperm initially has:','repeated nuclear divisions without cell walls','only meiotic cells',['no nuclei','a seed coat'],'Walls form later around the initially free nuclei.'],
['coconut','Tender coconut water represents:','free-nuclear endosperm','cellular embryo',['perisperm','pericarp'],'Coconut water is free-nuclear endosperm; white kernel is cellular endosperm.'],
['persistent','Endosperm persists in mature seeds such as:','castor and coconut','pea and groundnut',['bean and pea','groundnut and bean'],'Castor and coconut retain endosperm; pea and groundnut consume it.'],
['dicot-axis','In a dicot embryo, the epicotyl terminates in the:','plumule','radicle',['root cap','scutellum'],'Epicotyl ends in plumule; hypocotyl ends in radicle.']],
20:[
['scutellum','The single grass cotyledon is the:','scutellum','coleoptile',['coleorrhiza','perisperm'],'The grass embryo has one lateral cotyledon called scutellum.'],
['coleorrhiza','Coleorrhiza encloses the:','radicle and root cap','shoot apex',['cotyledon','endosperm'],'Coleorrhiza protects the radicle and root cap.'],
['coleoptile','Coleoptile encloses the:','shoot apex and leaf primordia','radicle and root cap',['seed coat','pericarp'],'Coleoptile is the hollow foliar sheath around the young shoot.'],
['seed-product','A seed is commonly described as a:','fertilised ovule','fertilised ovary',['mature anther','diploid pollen grain'],'The fertilised ovule matures into a seed.'],
['albuminous','An albuminous seed retains:','some endosperm','no endosperm',['no embryo','only nucellus'],'Wheat, maize, barley and castor retain residual endosperm.']],
21:[
['perisperm','Persistent residual nucellus is called:','perisperm','pericarp',['endosperm','testa'],'Black pepper and beet may retain nucellus as perisperm.'],
['micropyle','The seed-coat micropyle permits entry of:','water and oxygen during germination','pollen during fruit ripening',['endosperm','seed coat'],'The micropyle remains as a small pore aiding germination.'],
['pericarp','The ovary wall develops into the:','pericarp','seed coat',['cotyledon','endosperm'],'The ovary becomes fruit and its wall becomes pericarp.'],
['false-fruit','A false fruit additionally receives contribution from the:','thalamus','pollen tube',['nucellus only','integument only'],'Apple, strawberry and cashew include thalamus tissue in the fruit.'],
['parthenocarpy','Fruit development without fertilisation is:','parthenocarpy','apomixis',['polyembryony','syngamy'],'Banana is a parthenocarpic, commonly seedless fruit.']],
22:[
['seed-value','Seed formation is dependable partly because pollination and fertilisation are:','independent of external water','dependent on standing water',['asexual only','always wind-driven'],'Angiosperm reproduction does not require external water for gamete transfer.'],
['dormancy','Seed dormancy and dehydration are valuable because they permit:','storage and later sowing','immediate compulsory germination',['loss of viability','loss of embryo'],'Dry dormant seeds can be stored as food or for the next crop.'],
['variation','Seeds produced sexually generate:','new genetic combinations','genetically identical clones only',['no embryos','only haploid plants'],'Sexual reproduction produces genetic variation.'],
['apomixis','Apomixis is:','seed formation without fertilisation','fruit formation without fertilisation',['many embryos per seed only','double fertilisation'],'Apomixis is asexual seed formation that mimics sexual reproduction.'],
['capacity','Orchid fruits are noted for:','thousands of tiny seeds','one giant seed',['no seeds','only two seeds'],'Orchid fruits illustrate enormous reproductive capacity.']]};
const O=(id,text)=>({id,text}),put=(correct,others,pos)=>{let a=[...others];return ['A','B','C','D'].map(id=>O(id,id===pos?correct:a.shift()));},out=[],P1=['A','B','C','D','A'],P2=['B','C','D','A','B'],P3=['A','B','C','D','A'];
for(const p of [17,18,19,20,21,22]){const f=R[p];f.forEach((x,i)=>{const anchor=`p${p}-${x[0]}`,wrong=[x[3],...x[4]];out.push({id:`C12B-01-P${p}-L1-Q0${i+1}`,kind:'practice',primaryPage:p,level:1,format:'direct-fact',sourceAnchorIds:[anchor],stem:x[1],options:put(x[2],wrong,P1[i]),correctOptionId:P1[i],solution:x[5]});out.push({id:`C12B-01-P${p}-L2-Q0${i+1}`,kind:'practice',primaryPage:p,level:2,format:'misconception-diagnosis',sourceAnchorIds:[anchor],stem:`A learner selects “${x[3]}”. Which correction follows NCERT?`,options:put(x[2],wrong,P2[i]),correctOptionId:P2[i],solution:x[5]});const n=f[(i+1)%5];out.push({id:`C12B-01-P${p}-L3-Q0${i+1}`,kind:'practice',primaryPage:p,level:3,format:'linked-evidence',sourceAnchorIds:[anchor,`p${p}-${n[0]}`],stem:`Which linked NCERT pair about ${x[1]} is completely correct?`,options:put(`${x[5]} ${n[5]}`,[`${x[3]}; ${n[3]}`,`${x[3]}; ${n[2]}`,`${x[2]}; ${n[3]}`],P3[i]),correctOptionId:P3[i],solution:`Both statements are supported on page ${p}.`});});for(const l of [1,2,3]){const b=out.filter(q=>q.primaryPage===p&&q.level===l),target=l===1?20:15;for(let i=0;i<target-b.length;i++){const q=b[i%5],a=q.options.find(o=>o.id===q.correctOptionId).text,pos=(l===2?['C','D','A','B']:['B','C','D','A'])[i%4];out.push({id:`C12B-01-P${p}-L${l}-R${String(i+1).padStart(2,'0')}`,kind:'practice',primaryPage:p,level:l,format:'retrieval-variation',sourceAnchorIds:q.sourceAnchorIds,derivedFrom:q.id,stem:`Which page-${p} question is answered most directly by “${a}”?`,options:put(q.stem,b.filter(y=>y!==q).slice(0,3).map(y=>y.stem),pos),correctOptionId:pos,solution:q.solution});}}}
window.NAXRA_FLOWER_QUESTIONS.push(...out);
})();
