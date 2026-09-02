/* NCERT-reviewed Human Reproduction practice: pages 1-4. */
(function(){
const R={1:[
['viviparous','Humans are sexually reproducing and:','viviparous','oviparous',['asexual','parthenocarpic'],'Humans give birth to young ones and are viviparous.'],
['sequence','Which event immediately follows fertilisation in the chapter sequence?','zygote formation followed by blastocyst development','parturition',['puberty','lactation before gestation'],'Fertilisation makes a zygote; cleavage produces a blastocyst before implantation.'],
['implantation','Implantation is the attachment of the:','blastocyst to the uterine wall','sperm to the testis',['ovum to ovary','placenta to oviduct'],'The blastocyst attaches to the uterine wall during implantation.'],
['parturition','Delivery of the baby is called:','parturition','gestation',['gametogenesis','insemination'],'Parturition is childbirth.'],
['male-system','The male reproductive system includes:','testes, accessory ducts, glands and external genitalia','ovaries, oviducts and uterus',['only testes','only penis and urethra'],'NCERT lists paired testes plus accessory ducts, glands and external genitalia.']],
2:[
['scrotum','The scrotum keeps testes approximately:','2–2.5°C below internal body temperature','2–2.5°C above body temperature',['at exactly 0°C','at liver temperature'],'Lower testicular temperature is necessary for spermatogenesis.'],
['lobules','Each testis has about:','250 testicular lobules','25 lobules',['2,500 ovaries','one seminiferous tubule total'],'An adult testis contains about 250 lobules.'],
['seminiferous','Sperms are produced in the:','seminiferous tubules','vas deferens',['prostate','urethra'],'One to three coiled seminiferous tubules occur in each lobule.'],
['sertoli','Sertoli cells mainly:','provide nutrition to germ cells','secrete androgens',['form seminal plasma','carry sperm outside'],'Sertoli cells nourish developing male germ cells.'],
['leydig','Leydig cells synthesise:','androgens','ova',['fructose only','milk'],'Interstitial Leydig cells secrete testicular androgens.']],
3:[
['glans','The enlarged end of the penis is the:','glans penis','epididymis',['scrotum','prostate'],'The glans is covered by the foreskin.'],
['glands','Male accessory glands include:','seminal vesicles, prostate and bulbourethral glands','testes and epididymis only',['thyroid and adrenal','ovary and uterus'],'Their secretions contribute to seminal plasma.'],
['plasma','Seminal plasma is rich in:','fructose, calcium and certain enzymes','only sodium chloride',['haemoglobin','bile pigments'],'Accessory-gland secretions form nutrient-rich seminal plasma.'],
['bulbourethral','Bulbourethral secretion helps in:','lubrication of the penis','sperm meiosis',['ovulation','implantation'],'Bulbourethral glands contribute lubricating secretion.'],
['ovary','Ovaries produce:','ova and ovarian steroid hormones','sperms and androgens only',['seminal plasma','milk only'],'Ovaries are primary female sex organs producing gametes and hormones.']],
4:[
['tube-length','Each fallopian tube is approximately:','10–12 cm long','1–2 cm long',['40–50 cm long','2–4 mm long'],'The oviduct extends roughly 10–12 cm from ovary toward uterus.'],
['infundibulum','The funnel-shaped oviduct part near the ovary is the:','infundibulum','isthmus',['cervix','endometrium'],'The infundibulum lies close to the ovary.'],
['fimbriae','Fimbriae help to:','collect the ovum after ovulation','produce the ovum',['secrete progesterone','implant the blastocyst'],'Finger-like fimbriae sweep the released ovum toward the oviduct.'],
['accessory','Female accessory ducts include:','oviducts, uterus and vagina','ovaries only',['mammary glands only','external genitalia only'],'NCERT groups oviducts, uterus and vagina as accessory ducts.'],
['path','The correct initial ovum pathway is:','ovary → fimbriae → infundibulum','uterus → ovary → vagina',['cervix → ovary','vagina → fimbriae'],'Fimbriae at the infundibulum collect the ovulated oocyte.']]};
const O=(id,text)=>({id,text}),put=(c,w,p)=>{let a=[...w];return ['A','B','C','D'].map(id=>O(id,id===p?c:a.shift()));},out=[],P1=['A','B','C','D','A'],P2=['B','C','D','A','B'],P3=['A','B','C','D','A'];
for(const p of [1,2,3,4]){const f=R[p];f.forEach((x,i)=>{const a=`hr-p${p}-${x[0]}`,w=[x[3],...x[4]],n=f[(i+1)%5];out.push({id:`C12B-02-P${String(p).padStart(2,'0')}-L1-Q0${i+1}`,primaryPage:p,level:1,sourceAnchorIds:[a],stem:x[1],options:put(x[2],w,P1[i]),correctOptionId:P1[i],solution:x[5]});out.push({id:`C12B-02-P${String(p).padStart(2,'0')}-L2-Q0${i+1}`,primaryPage:p,level:2,sourceAnchorIds:[a],stem:`A learner selects “${x[3]}”. Which correction matches NCERT?`,options:put(x[2],w,P2[i]),correctOptionId:P2[i],solution:x[5]});out.push({id:`C12B-02-P${String(p).padStart(2,'0')}-L3-Q0${i+1}`,primaryPage:p,level:3,sourceAnchorIds:[a,`hr-p${p}-${n[0]}`],stem:`Which linked pair about “${x[1]}” is fully correct?`,options:put(`${x[5]} ${n[5]}`,[`${x[3]}; ${n[3]}`,`${x[3]}; ${n[2]}`,`${x[2]}; ${n[3]}`],P3[i]),correctOptionId:P3[i],solution:`Both statements follow NCERT page ${p}.`});});for(const l of [1,2,3]){const b=out.filter(q=>q.primaryPage===p&&q.level===l),target=l===1?20:15;for(let i=0;i<target-b.length;i++){const q=b[i%5],ans=q.options.find(o=>o.id===q.correctOptionId).text,pos=(l===2?['C','D','A','B']:['B','C','D','A'])[i%4];out.push({id:`C12B-02-P${String(p).padStart(2,'0')}-L${l}-R${String(i+1).padStart(2,'0')}`,primaryPage:p,level:l,derivedFrom:q.id,sourceAnchorIds:q.sourceAnchorIds,stem:`Which page-${p} question is answered most directly by “${ans}”?`,options:put(q.stem,b.filter(y=>y!==q).slice(0,3).map(y=>y.stem),pos),correctOptionId:pos,solution:q.solution});}}}
window.NAXRA_HUMAN_QUESTIONS=out;
})();
