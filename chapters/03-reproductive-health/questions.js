/* NCERT-grounded practice generator: five reviewed facts per page, expanded into 20/15/15. */
(function(){
  const letters=['A','B','C','D'];
  const pages=[
    [
      ['the WHO definition of reproductive health','total well-being in physical, emotional, behavioural and social aspects of reproduction',['only absence of reproductive disease','only the ability to produce children','only physical fitness'],'rh-who'],
      ['a reproductively healthy society','people have physically and functionally normal reproductive organs with normal emotional and behavioural interactions',['people avoid all discussion of reproduction','all couples have exactly two children','only hospitals decide family size'],'rh-healthy-society'],
      ['India’s national reproductive-health initiative','action plans were initiated among the first countries at national level, with family planning beginning in 1951',['family planning began only after 2011','India had no national reproductive programme','the programme focused only on infertility'],'rh-india-first'],
      ['the wider meaning of reproductive health','it includes emotional and social aspects in addition to physical and functional health',['it excludes behaviour and emotions','it means only contraception','it applies only during pregnancy'],'rh-broad-meaning'],
      ['the question guiding this chapter','why reproductive health matters and which methods help achieve and maintain it',['why reproduction should never be discussed','why every pregnancy must be terminated','why only surgical methods are used'],'rh-chapter-aim']
    ],
    [
      ['the main tasks of RCH programmes','creating awareness and providing facilities and support for a reproductively healthy society',['providing only contraceptive advertisements','replacing all family decisions','testing only newborn blood'],'rh-rch-tasks'],
      ['sex education in schools','it should provide correct information, discourage myths and explain safe hygienic practices and STIs',['it should encourage misconceptions','it should discuss only anatomy without health','it should replace medical advice'],'rh-sex-ed'],
      ['support needed to implement reproductive-health plans','strong infrastructure, professional expertise and material support',['only posters and social media','only family planning slogans','only laboratory microscopes'],'rh-infrastructure'],
      ['the statutory amniocentesis measure described by NCERT','a ban on sex determination to legally check increasing female foeticide',['a programme to select a child’s sex','a routine contraceptive method','a replacement for immunisation'],'rh-amnio-ban'],
      ['Saheli','a non-steroidal oral contraceptive developed by scientists at CDRI in Lucknow',['a copper IUD developed by a hospital in Delhi','a surgical sterilisation procedure','a vaccine developed for STIs'],'rh-saheli-origin']
    ],
    [
      ['the population increase described for the world','about 2 billion in 1900, about 6 billion by 2000 and 7.2 billion in 2011',['about 7.2 billion in 1900 and 2 billion in 2011','a fall from 6 billion to 2 billion','no major change after 1900'],'rh-world-pop'],
      ['the probable causes of population explosion','a rapid decline in death rate, MMR and IMR plus more people in the reproductive age group',['a rise in infant mortality and death rate','a decline in health facilities','fewer people in reproductive age'],'rh-pop-causes'],
      ['the ideal contraceptive','user-friendly, easily available, effective, reversible and with least side-effects without interfering with sexual drive or act',['always irreversible and difficult to use','effective only when it causes illness','a method that interferes with sexual activity'],'rh-ideal-contraceptive'],
      ['the broad contraceptive groups listed','natural/traditional, barrier, IUDs, oral, injectables, implants and surgical methods',['only barrier and surgical methods','only oral medicines and vaccines','only natural methods'],'rh-groups'],
      ['the population-control measures named','promoting smaller families, raising marriageable age and giving incentives to couples with small families',['lowering marriageable age','removing all contraceptive choices','encouraging uncontrolled growth'],'rh-pop-measures']
    ],
    [
      ['periodic abstinence','avoiding coitus from day 10 to 17 when ovulation may be expected because it is the fertile period',['avoiding coitus only during menstruation','using an IUD from day 10 to 17','taking a pill only after ovulation'],'rh-periodic-abstinence'],
      ['withdrawal or coitus interruptus','the male withdraws the penis from the vagina just before ejaculation to avoid insemination',['the female blocks the cervix with an IUD','ejaculation is delayed for seven days','sperms are destroyed by copper ions'],'rh-withdrawal'],
      ['lactational amenorrhoea','ovulation and the cycle do not occur during intense lactation, with effectiveness reported up to six months after parturition',['it remains fully effective for life','it works by killing sperm with copper','it requires daily pills'],'rh-lactational'],
      ['condoms','thin rubber or latex sheaths covering the penis, or the vagina and cervix, preventing semen from entering the female tract',['hormone implants placed under skin','permanent removal of gonads','devices that increase sperm motility'],'rh-condoms'],
      ['the additional benefit of condoms','they help protect users from contracting STIs and AIDS and are disposable and self-inserted',['they guarantee pregnancy','they permanently stop gamete formation','they treat all existing STIs'],'rh-condom-benefit']
    ],
    [
      ['diaphragms, cervical caps and vaults','reusable rubber barriers inserted in the female tract to cover the cervix and block sperm entry',['oral medicines taken for 21 days','copper devices inserted by doctors','surgical removal of the vas deferens'],'rh-barrier-female'],
      ['copper-releasing IUDs','CuT, Cu7 and Multiload 375, which release copper ions that suppress sperm motility and fertilising capacity',['Lippes loop and LNG-20 only','Progestasert and LNG-20 only','condoms and diaphragms'],'rh-copper-iud'],
      ['hormone-releasing IUDs','Progestasert and LNG-20, which make the uterus unsuitable for implantation and the cervix hostile to sperm',['CuT and Cu7','Lippes loop and Multiload 375','condoms and vaults'],'rh-hormone-iud'],
      ['oral contraceptive pills','small doses of progestogens or progestogen-estrogen combinations taken for 21 days followed by a seven-day gap',['a single yearly injection only','daily pills that promote ovulation','a permanent surgical method'],'rh-pills'],
      ['emergency contraception in the NCERT passage','progestogens, progestogen-estrogen combinations or IUDs used within 72 hours of coitus',['antibiotics used after six months','only withdrawal after implantation','a vasectomy performed within 72 hours'],'rh-emergency']
    ],
    [
      ['vasectomy','removing or tying a small part of the vas deferens through a small scrotal incision',['removing the fallopian tube','removing the uterus','blocking sperm formation in testes'],'rh-vasectomy'],
      ['tubectomy','removing or tying a small part of a fallopian tube through an abdominal or vaginal incision',['removing the vas deferens in the scrotum','removing both ovaries','blocking the cervix with a condom'],'rh-tubectomy'],
      ['medical termination of pregnancy (MTP)','intentional or voluntary termination of pregnancy before full term, also called induced abortion',['natural birth after full term','a method that prevents all future ovulation','a routine STI treatment'],'rh-mtp-definition'],
      ['the safety window emphasised for MTP','MTPs are relatively safer during the first trimester, up to 12 weeks; second-trimester abortions are riskier',['all abortions are equally safe at any time','only the third trimester is safest','MTP is safe without qualified care'],'rh-mtp-safety'],
      ['the concern about illegal abortions','unqualified providers may make them unsafe or fatal, and amniocentesis must not be misused for sex selection',['unqualified providers make them more reversible','sex selection is encouraged by law','illegal care removes all risk'],'rh-illegal-mtp']
    ],
    [
      ['the MTP time limit described in the Act sidebar','within the first 12 weeks on the opinion of one registered medical practitioner, and 12–24 weeks with two practitioners under stated grounds',['every pregnancy can be terminated without conditions','only after 40 weeks','only by an unregistered provider'],'rh-mtp-act'],
      ['one ground for termination in the Act sidebar','continuation could risk the pregnant woman’s life or cause grave physical or mental injury',['the couple wants a particular sex','the pregnancy is inconvenient for a neighbour','the foetus has normal development'],'rh-mtp-ground-risk'],
      ['another ground for termination','substantial risk that the child would suffer serious physical or mental abnormalities or be severely handicapped',['a preference for a smaller family alone','normal foetal growth','a desire to avoid all medical care'],'rh-mtp-ground-abnormality'],
      ['the responsible-care message after MTP discussion','counselling, avoiding unprotected coitus and better healthcare facilities can reverse unhealthy trends',['avoiding all healthcare facilities','using amniocentesis for sex selection','relying on quacks for advice'],'rh-mtp-counselling'],
      ['the danger of sex-selective MTP','misusing amniocentesis to determine sex and then terminating a female foetus is illegal and dangerous',['it is a recommended contraceptive choice','it is harmless when unqualified people perform it','it is required for every pregnancy'],'rh-sex-selection']
    ],
    [
      ['sexually transmitted infections (STIs)','infections transmitted through sexual intercourse, also called venereal diseases or reproductive tract infections',['infections transmitted only through food','normal menstrual changes','genetic disorders inherited at birth'],'rh-sti-definition'],
      ['examples of STIs named by NCERT','gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, hepatitis-B and HIV/AIDS',['malaria, dengue and influenza only','diabetes and hypertension only','all infections caused by pollen'],'rh-sti-examples'],
      ['non-sexual routes noted for hepatitis-B and HIV','sharing infected needles or surgical instruments, transfusion of infected blood, and infected mother to foetus',['only sharing food','only casual conversation','only inheritance from grandparents'],'rh-sti-routes'],
      ['curability of STIs in the passage','except hepatitis-B, genital herpes and HIV, other listed diseases are completely curable if detected early and treated properly',['all STIs are incurable','none can be treated','only HIV is completely curable'],'rh-sti-curability'],
      ['simple STI-prevention principles','avoid unknown or multiple partners, use condoms and seek a qualified doctor early for complete treatment',['avoid all diagnosis','use unsterile needles','delay treatment until symptoms disappear'],'rh-sti-prevention']
    ],
    [
      ['infertility','the inability of a couple to produce children despite unprotected sexual cohabitation; NCERT summary uses two years',['the inability caused always by the female','a normal result of every contraceptive','the ability to conceive within one month'],'rh-infertility'],
      ['possible causes of infertility','physical, congenital, disease-related, drug-related, immunological or psychological factors',['only female anatomy','only lack of contraception','only social preference'],'rh-infertility-causes'],
      ['in vitro fertilisation followed by embryo transfer','ova and sperm are collected and induced to form a zygote under simulated laboratory conditions, then an embryo is transferred',['fertilisation occurs only in the uterus without transfer','only sperm are transferred to the ovary','a contraceptive is implanted'],'rh-ivf-et'],
      ['ZIFT and IUT','a zygote or early embryo up to 8 blastomeres may go to the fallopian tube (ZIFT), while embryos with more than 8 blastomeres go to the uterus (IUT)',['both stages always go to the vagina','early embryos always go to the uterus','late embryos always go to the fallopian tube'],'rh-zift-iut'],
      ['GIFT, ICSI and AI','GIFT transfers a donor ovum to a fallopian tube; ICSI injects a sperm into an ovum; AI/IUI introduces semen into vagina or uterus',['all three are surgical removal procedures','ICSI means inserting an IUD','AI means avoiding insemination'],'rh-art-methods']
    ],
    [
      ['the summary definition of reproductive health','total physical, emotional, behavioural and social well-being in all aspects of reproduction',['only freedom from infection','only successful pregnancy','only physical development'],'rh-summary-definition'],
      ['the summary list of contraceptive options','natural/traditional, barrier, IUDs, pills, injectables, implants and surgical methods',['only pills and surgery','only condoms and vaccines','only natural methods'],'rh-summary-contraception'],
      ['the summary message about STIs','early detection facilitates better cure; avoiding unknown or multiple partners and using condoms help prevent infection',['STIs are harmless without treatment','only inheritance prevents STIs','condoms cause STIs'],'rh-summary-sti'],
      ['the summary message about infertility','assisted methods including IVF followed by transfer into the female genital tract can help some couples',['infertility is always the female partner’s fault','ART is a contraceptive','adoption is illegal'],'rh-summary-infertility'],
      ['the NCERT exercise focus','it asks learners to reason about reproductive health, population growth, contraception, MTP, STDs and infertility',['it asks only for memorised dates','it excludes contraception and health','it asks for unrelated plant anatomy'],'rh-exercises']
    ]
  ];
  const l1=['Which statement best describes ','Which option correctly identifies ','A learner selects the correct statement about ','Choose the accurate description of '];
  const l2=['A learner is revising {{topic}}. Which conclusion is scientifically correct?','Which pairing of {{topic}} with its biological outcome is correct?','Which situation is most consistent with {{topic}}?'];
  const l3=['Which option applies {{topic}} correctly in a new situation?','A student links {{topic}} to the following claim. Which link is correct?','Which high-yield conclusion follows from {{topic}}?'];
  const questions=[];
  function add(page,level,fact,variant,factIndex){
    const topic=fact[0],answer=fact[1],wrong=fact[2],anchor=fact[3];
    const templates=level===1?l1:level===2?l2:l3;
    let stem=templates[variant].replace('{{topic}}',topic);
    if(level===1) stem+=topic+'?';
    const options=[answer,...wrong],stride=level===1?4:3,shift=(page*7+level*3+variant+factIndex*stride)%4,rotated=options.map((_,i)=>options[(i+shift)%4]);
    questions.push({id:`C12B-03-P${String(page).padStart(2,'0')}-L${level}-Q${String(variant+1).padStart(2,'0')}-${anchor}`,primaryPage:page,level,format:'single-correct',neetSyllabusUnit:'Class 12 Biology · Reproductive Health',reviewStatus:'NAXRA_REVIEWED',origin:'naxra-curated',sourceAnchorIds:[anchor],stem,options:rotated.map((text,i)=>({id:letters[i],text})),correctOptionId:letters[rotated.indexOf(answer)],solution:answer,derivedFrom:variant>0?'naxra-reviewed-fact-variant':undefined});
  }
  pages.forEach((facts,pageIndex)=>{const page=pageIndex+1;facts.forEach((f,factIndex)=>{for(let i=0;i<4;i++)add(page,1,f,i,factIndex);for(let i=0;i<3;i++)add(page,2,f,i,factIndex);for(let i=0;i<3;i++)add(page,3,f,i,factIndex);});});
  window.NAXRA_REPRODUCTIVE_HEALTH_QUESTIONS=questions;
})();
