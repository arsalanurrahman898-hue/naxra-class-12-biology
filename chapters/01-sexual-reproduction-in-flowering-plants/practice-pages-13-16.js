/* NCERT-reviewed facts for reader pages 13-16; 50 deterministic questions/page. */
(function(){
const rows={
13:[
['wind-pollen','Wind-pollinated pollen is usually:','light and non-sticky','heavy and sticky',['nectar-coated','always ribbon-like'],'Wind-pollinated pollen is light and non-sticky.'],
['wind-stigma','A common wind-pollination adaptation is a:','large, often feathery stigma','small enclosed stigma',['nectar spur','submerged ovary'],'A large feathery stigma traps airborne pollen.'],
['hydrophily','Water pollination in flowering plants is:','rare and limited to about 30 genera','the commonest mode',['limited to dicots','absent in monocots'],'Hydrophily is rare among angiosperms.'],
['vallisneria','In Vallisneria, the female flower:','reaches the water surface on a long stalk','remains submerged in mud',['is pollinated underground','never has a stigma'],'Vallisneria uses surface water currents for pollination.'],
['seagrass','Many seagrass pollen grains are:','long, ribbon-like and protected from wetting','sticky and wind-borne',['spiny and dry','carried by insects'],'Submerged seagrasses may have ribbon-like, mucilage-protected pollen.']],
14:[
['biotic-agent','The dominant biotic pollinating agents are:','bees','bats',['reptiles','primates'],'Bees are the dominant biotic pollinators.'],
['insect-traits','Most insect-pollinated flowers are:','conspicuous, fragrant and nectar-rich','small, odourless and nectar-free',['always submerged','always closed'],'Insect-pollinated flowers commonly advertise and reward.'],
['foul-odour','Flowers pollinated by flies and beetles may use:','foul odours','feathery stigmas',['water currents','closed petals'],'Some flowers use foul odours to attract flies and beetles.'],
['reward','The usual floral rewards are:','nectar and pollen','ovules and seeds',['sepals and styles','stigma and ovary'],'Nectar and pollen are usual floral rewards.'],
['sticky-pollen','Animal-pollinated pollen is generally:','sticky','ribbon-like',['dissolved in water','non-adherent'],'Sticky pollen coats an animal visitor and is transferred to a stigma.']],
15:[
['yucca','The Yucca relationship is correctly described as:','moth oviposition and pollination are mutually linked','the moth only robs nectar',['wind pollination','water pollination'],'Yucca and its moth depend on each other to complete their life cycles.'],
['robber','A pollen or nectar robber:','takes a reward without bringing about pollination','always contacts anther and stigma',['is a compatible pollen grain','is a pollen tube'],'A floral visitor is a pollinator only if it transfers pollen to a stigma.'],
['inbreeding','Continued self-pollination can cause:','inbreeding depression','xenogamy',['dioecy','hydrophily'],'Continued self-pollination may cause inbreeding depression.'],
['self-incompatibility','Self-incompatibility is a:','genetic mechanism rejecting self-pollen','physical distance only',['pollinator reward','fruit-dispersal mechanism'],'Self-incompatibility blocks self-pollen germination or tube growth.'],
['dioecy','Dioecy prevents:','both autogamy and geitonogamy','only autogamy',['only xenogamy','pollination altogether'],'Separate male and female plants prevent both autogamy and geitonogamy.']],
16:[
['rejection','An incompatible pollen grain is rejected by:','blocking germination or pollen-tube growth','accelerating tube growth',['forming an ovule','opening the anther'],'The pistil can block incompatible pollen germination or tube growth.'],
['dialogue','Pollen recognition depends on:','chemical interaction between pollen and pistil','wind velocity alone',['petal size alone','nectar volume alone'],'Chemical components mediate pollen-pistil recognition.'],
['acceptance','Compatible pollen causes the pistil to:','promote post-pollination events','abort the ovule',['shed the stigma','stop germination'],'The pistil accepts compatible pollen and promotes subsequent events.'],
['germination','Compatible pollen germinates on the:','stigma','ovary wall',['anther locule','nucellus'],'The pollen grain germinates on the stigma.'],
['germ-pore','A pollen tube emerges through a:','germ pore','funicle',['chalaza','synergid nucleus'],'The pollen tube emerges through a germ pore.']]};
const O=(id,text)=>({id,text}), place=(correct,wrong,pos)=>{let rest=[...wrong];return ['A','B','C','D'].map(id=>O(id,id===pos?correct:rest.shift()));};
const built=[],l1=['A','B','C','D','A'],l2=['B','C','D','A','B'],l3=['A','B','C','D','A'];
for(const page of [13,14,15,16]){
 const facts=rows[page];
 facts.forEach((f,i)=>{
  const anchor=`p${page}-${f[0]}`, wrong=[f[3],...f[4]];
  built.push({id:`C12B-01-P${page}-L1-Q0${i+1}`,kind:'practice',primaryPage:page,level:1,format:'direct-fact',sourceAnchorIds:[anchor],stem:f[1],options:place(f[2],wrong,l1[i]),correctOptionId:l1[i],solution:f[5]});
  built.push({id:`C12B-01-P${page}-L2-Q0${i+1}`,kind:'practice',primaryPage:page,level:2,format:'misconception-diagnosis',sourceAnchorIds:[anchor],stem:`A learner selects “${f[3]}”. Which correction follows NCERT?`,options:place(f[2],wrong,l2[i]),correctOptionId:l2[i],solution:f[5]});
  const n=facts[(i+1)%5],t=facts[(i+2)%5];
  built.push({id:`C12B-01-P${page}-L3-Q0${i+1}`,kind:'practice',primaryPage:page,level:3,format:'linked-evidence',sourceAnchorIds:[anchor,`p${page}-${n[0]}`,`p${page}-${t[0]}`],stem:`Which NCERT set is fully correct?`,options:place(`${f[5]} ${n[5]}`, [`${f[3]}; ${n[3]}`,`${n[3]}; ${t[3]}`,`${f[3]}; ${t[3]}`],l3[i]),correctOptionId:l3[i],solution:`Both linked statements are supported on page ${page}.`});
 });
 for(const level of [1,2,3]){const base=built.filter(q=>q.primaryPage===page&&q.level===level),target=level===1?20:15;for(let i=0;i<target-base.length;i++){const q=base[i%5],answer=q.options.find(x=>x.id===q.correctOptionId).text,pos=(level===2?['C','D','A','B']:['B','C','D','A'])[i%4],alts=level===3?built.filter(x=>x.primaryPage===page&&x.level===1).slice(0,3).map(x=>x.stem):base.filter(x=>x!==q).slice(0,3).map(x=>x.stem);built.push({id:`C12B-01-P${page}-L${level}-R${String(i+1).padStart(2,'0')}`,kind:'practice',primaryPage:page,level,format:'retrieval-variation',sourceAnchorIds:q.sourceAnchorIds,derivedFrom:q.id,stem:`Which page-${page} question is answered most directly by “${answer}”?`,options:place(q.stem,alts,pos),correctOptionId:pos,solution:q.solution});}}
}
window.NAXRA_FLOWER_QUESTIONS.push(...built);
})();
