/*
  Learner-visible PYQs from the locally supplied, scanned 2013–2024 book.
  Each item was read from pages 90–92 and its key cross-checked against
  explanation pages 93–94. Items 49–59 have explanations but no visible
  question page in the supplied scan, so they are deliberately excluded.
*/
(function () {
  const option = (id, text) => ({ id, text });
  const pyq = (number, primaryPage, year, stem, choices, correctOptionId, sourcePage, keyPage) => ({
    id: `PW-FLOWER-${String(number).padStart(2, '0')}`,
    kind: 'pyq',
    printedNumber: number,
    primaryPage,
    year,
    stem,
    options: choices.map(([id, text]) => option(id, text)),
    correctOptionId,
    provenance: { book: 'PW 12 Years NEET-UG Biology 2013–2024', sourcePage, keyPage }
  });

  window.NAXRA_FLOWER_PYQS = [
    pyq(1,14,'2023','Large, colourful, fragrant flowers with nectar are typical of:',[['A','wind-pollinated plants'],['B','insect-pollinated plants'],['C','bird-pollinated plants'],['D','bat-pollinated plants']],'B',90,93),
    pyq(2,13,'2023','What is the function of tassels in the corn cob?',[['A','To protect seeds'],['B','To attract insects'],['C','To trap pollen grains'],['D','To disperse pollen grains']],'C',90,93),
    pyq(3,8,'2023 · Manipur','In which set of families do pollen grains remain viable for months?',[['A','Solanaceae, Poaceae and Liliaceae'],['B','Brassicaceae, Liliaceae and Poaceae'],['C','Rosaceae, Liliaceae and Poaceae'],['D','Leguminosae, Solanaceae and Rosaceae']],'D',90,93),
    pyq(4,12,'2023 · Manipur','Transfer of pollen from the anther to the stigma of another flower of the same plant is:',[['A','Geitonogamy'],['B','Xenogamy'],['C','Autogamy'],['D','Cleistogamy']],'A',90,93),
    pyq(5,11,'2023 · Manipur','Choose the correct sequence in formation of the female gametophyte: A. three successive free-nuclear divisions in functional megaspore; B. degeneration of three megaspores; C. meiosis in megaspore mother cell; D. migration of three nuclei towards each pole; E. wall formation giving a seven-celled embryo sac.',[['A','A → B → C → D → E'],['B','C → E → A → D → B'],['C','B → C → A → D → E'],['D','C → B → A → D → E']],'D',90,93),
    pyq(6,17,'2022 Re','For controlled artificial hybridisation, which statements are correct? A. Unisexual female buds need not be bagged. B. No emasculation is needed for a unisexual female parent. C. Emasculated flowers should be bagged immediately after anther removal. D. Emasculated flowers should be bagged after removal of anthers from bisexual flowers showing protogyny. E. Bisexual flowers showing protogyny are never selected for a cross.',[['A','A, D and E only'],['B','A, B and C only'],['C','B, C and D only'],['D','B, C and E only']],'C',90,93),
    pyq(7,11,'2022 Re','In general, the egg apparatus of an angiosperm embryo sac consists of:',[['A','One egg cell, two synergids, two antipodals and two polar nuclei'],['B','One egg cell, two synergids, three antipodals and two polar nuclei'],['C','One egg cell, two synergids, two antipodals and three polar nuclei'],['D','One egg cell, three synergids, two antipodals and two polar nuclei']],'B',90,93),
    pyq(8,12,'2022','Statement I: Cleistogamous flowers are invariably autogamous. Statement II: Cleistogamy is disadvantageous because there is no chance for cross-pollination. Choose the correct evaluation.',[['A','I is incorrect but II is correct'],['B','Both I and II are correct'],['C','Both I and II are incorrect'],['D','I is correct but II is incorrect']],'B',90,93),
    pyq(9,14,'2022','Identify the incorrect statement about pollination.',[['A','Moths and butterflies are the dominant pollinating agents among insects'],['B','Water pollination is quite rare in flowering plants'],['C','Wind pollination is more common among abiotic pollination'],['D','Flowers may produce foul odours to attract flies and beetles']],'A',90,93),
    pyq(10,11,'2021','A typical mature angiosperm embryo sac is:',[['A','7-nucleate and 8-celled'],['B','7-nucleate and 7-celled'],['C','8-nucleate and 8-celled'],['D','8-nucleate and 7-celled']],'D',90,93),
    pyq(11,12,'2021','Transfer of pollen grains from anthers of one plant to stigma of a different plant, bringing genetically different pollen, is:',[['A','Geitonogamy'],['B','Chasmogamy'],['C','Cleistogamy'],['D','Xenogamy']],'D',91,93),
    pyq(12,8,'2021','Which pair of families can retain pollen viability for months after release?',[['A','Poaceae; Leguminosae'],['B','Poaceae; Solanaceae'],['C','Rosaceae; Leguminosae'],['D','Poaceae; Rosaceae']],'C',91,93),
    pyq(13,11,'2020','Which plant parts show two generations, one within the other? 1. Pollen grain inside anther 2. Germinated pollen grain with two male gametes 3. Seed inside fruit 4. Embryo sac inside ovule',[['A','1, 2 and 3'],['B','3 and 4'],['C','1 and 4'],['D','2 and 3']],'C',91,93),
    pyq(14,13,'2020','In water hyacinth and water lily, pollination occurs through:',[['A','water currents only'],['B','wind and water'],['C','insects and water'],['D','insects or wind']],'D',91,93),
    pyq(15,9,'2020','The body of an ovule is fused with the funicle at the:',[['A','micropyle'],['B','nucellus'],['C','chalaza'],['D','hilum']],'D',91,93),
    pyq(16,13,'2020 Covid','Which is incorrect for wind-pollinated plants?',[['A','Many ovules occur in each ovary'],['B','Flowers are small and not brightly coloured'],['C','Pollen grains are light and non-sticky'],['D','Stamens are well exposed']],'A',91,93),
    pyq(17,7,'2018','Which substance has proved helpful in preserving pollen as fossils?',[['A','Pollen kit'],['B','Cellulosic intine'],['C','Oil content'],['D','Sporopollenin']],'D',91,93),
    pyq(18,8,'2018','Pollen grains can be stored for years in liquid nitrogen at:',[['A','−120°C'],['B','−80°C'],['C','−196°C'],['D','−160°C']],'C',91,93),
    pyq(19,10,'2017 Delhi','A functional megaspore in an angiosperm develops into:',[['A','ovule'],['B','endosperm'],['C','embryo sac'],['D','embryo']],'C',91,93),
    pyq(20,15,'2017 Delhi','A dioecious flowering plant prevents both:',[['A','autogamy and xenogamy'],['B','autogamy and geitonogamy'],['C','geitonogamy and xenogamy'],['D','cleistogamy and xenogamy']],'B',91,93),
    pyq(21,13,'2017 Delhi','Flowers with a single ovule per ovary and many flowers in an inflorescence are usually pollinated by:',[['A','water'],['B','bee'],['C','wind'],['D','bat']],'C',91,93),
    pyq(22,14,'2017 Delhi','Attractants and rewards are required for:',[['A','anemophily'],['B','entomophily'],['C','hydrophily'],['D','cleistogamy']],'B',91,93),
    pyq(23,9,'2016 II','The ovule of an angiosperm is technically equivalent to:',[['A','megaspore mother cell'],['B','megaspore'],['C','megasporangium'],['D','megasporophyll']],'C',91,93),
    pyq(24,13,'2016 II','Pollination in water hyacinth and water lily is brought about by:',[['A','birds'],['B','bats'],['C','water'],['D','insects or wind']],'D',91,93),
    pyq(25,10,'2016 II','In the majority of angiosperms:',[['A','reduction division occurs in the megaspore mother cell'],['B','a small central cell is present in the embryo sac'],['C','the egg has a filiform apparatus'],['D','there are numerous antipodal cells']],'A',91,93),
    pyq(26,16,'2016 I','Which statement is not correct?',[['A','Many pollen grains can germinate on a stigma, but only one pollen tube of the same species grows into the style'],['B','Visitors that consume pollen or nectar without effecting pollination are pollen/nectar robbers'],['C','Pollen germination and tube growth are regulated by chemical components of pollen and pistil'],['D','Some reptiles have been reported as pollinators in some plant species']],'A',91,94),
    pyq(27,5,'2016 I','Which statement is not true?',[['A','Tapetum helps in anther dehiscence'],['B','Pollen exine is made of sporopollenin'],['C','Pollen grains of many species can cause severe allergies'],['D','Stored pollen in liquid nitrogen can be used in crop breeding']],'A',91,94),
    pyq(28,5,'2016 I','The proximal end of the filament is attached to the:',[['A','anther'],['B','connective'],['C','placenta'],['D','thalamus or petal']],'D',91,94),
    pyq(29,12,'2015','Which may require pollinators yet is genetically similar to autogamy?',[['A','Apogamy'],['B','Cleistogamy'],['C','Geitonogamy'],['D','Xenogamy']],'C',91,94),
    pyq(30,14,'2015','Which are important floral rewards for animal pollinators?',[['A','Floral fragrance and calcium crystals'],['B','Protein pellicle and stigmatic exudates'],['C','Colour and large flower size'],['D','Nectar and pollen grains']],'D',91,94),
    pyq(31,10,'2015 Re','Microsporogenesis and megasporogenesis respectively:',[['A','form gametes without further divisions'],['B','involve meiosis'],['C','occur in ovule'],['D','occur in anther']],'B',91,94),
    pyq(32,11,'2015 Re','The filiform apparatus is characteristic of:',[['A','nucellar embryo'],['B','aleurone cell'],['C','synergids'],['D','generative cell']],'C',92,94),
    pyq(33,7,'2015 Re','The male gametophyte in angiosperms produces:',[['A','one sperm and a vegetative cell'],['B','one sperm and two vegetative cells'],['C','three sperms'],['D','two sperms and a vegetative cell']],'D',92,94),
    pyq(34,14,'2015 Re','Which statement is not true?',[['A','Flowers pollinated by flies and bats may secrete foul odour'],['B','Honey is made by bees by digesting pollen collected from flowers'],['C','Pollen grains are nutrient-rich and used in tablets or syrups'],['D','Some pollen grains cause respiratory allergy and bronchial afflictions']],'B',92,94),
    pyq(35,8,'2014','Pollen tablets available in the market are used for:',[['A','ex situ conservation'],['B','in vitro fertilisation'],['C','breeding programmes'],['D','supplementing food']],'D',92,94),
    pyq(36,11,'2014','The filiform apparatus functions to:',[['A','guide entry of the pollen tube'],['B','recognise suitable pollen at stigma'],['C','stimulate generative-cell division'],['D','produce nectar']],'A',92,94),
    pyq(37,12,'2014','Geitonogamy involves:',[['A','pollen from a flower of another plant in a distant population'],['B','pollen from another flower of the same plant'],['C','pollen from the same flower'],['D','pollen from another plant in the same population']],'B',92,94),
    pyq(38,5,'2013','Which statement is correct?',[['A','Tapetum nourishes developing pollen'],['B','The hard outer pollen layer is intine'],['C','Sporogenous tissue is haploid'],['D','Endothecium produces microspores']],'A',92,94),
    pyq(39,12,'2013','An advantage of cleistogamy is:',[['A','vivipary'],['B','higher genetic variability'],['C','more vigorous offspring'],['D','no dependence on pollinators']],'D',92,94),
    pyq(40,9,'2013','Megasporangium is equivalent to:',[['A','ovule'],['B','embryo sac'],['C','fruit'],['D','nucellus']],'A',92,94),
    pyq(41,18,'2018','Double fertilisation is:',[['A','fusion of two male gametes with two eggs'],['B','fusion of one male gamete with two polar nuclei'],['C','fusion of two male gametes with one egg'],['D','syngamy and triple fusion']],'D',92,94),
    pyq(42,18,'2023','In a fertilised embryo sac, the haploid, diploid and triploid structures respectively are:',[['A','Synergids, antipodals and polar nuclei'],['B','Synergids, primary endosperm nucleus and zygote'],['C','Antipodals, synergids and primary endosperm nucleus'],['D','Synergids, zygote and primary endosperm nucleus']],'D',92,94),
    pyq(43,20,'2022 Re','The residual persistent part that forms perisperm in beet seed is:',[['A','integument'],['B','calyx'],['C','endosperm'],['D','nucellus']],'D',92,94),
    pyq(44,20,'2022','Which labelled part in the supplied fruit diagram makes it a false fruit?',[['A','D → seed'],['B','A → mesocarp'],['C','B → endocarp'],['D','C → thalamus']],'D',92,94),
    pyq(45,20,'2020 Covid','Fruits in which thalamus contributes to fruit formation are:',[['A','aggregate fruits'],['B','true fruits'],['C','parthenocarpic fruits'],['D','false fruits']],'D',92,94),
    pyq(46,18,'2019','Which post-fertilisation statement is incorrect?',[['A','Ovary develops into fruit'],['B','Zygote develops into embryo'],['C','Central cell develops into endosperm'],['D','Ovules develop into embryo sac']],'D',92,94),
    pyq(47,20,'2019','The residual persistent nucellus in seed is called:',[['A','chalaza'],['B','perisperm'],['C','hilum'],['D','tegmen']],'B',92,94),
    pyq(48,18,'2019','What is the fate of the two male gametes discharged in a synergid?',[['A','One fuses with egg and the other degenerates in the synergid'],['B','Both fuse with the egg'],['C','One fuses with egg and the other with synergid nucleus'],['D','One fuses with egg and the other with central-cell nuclei']],'D',92,94)
  ];
})();

/* Page-locked, NCERT-facing revision notes for the verified PYQ groups. */
window.NAXRA_FLOWER_PYQ_NOTES = {
  5:['Tapetum is the innermost nutritive layer; do not confuse it with the outer layers that help dehiscence.','Filament attaches proximally to thalamus or petal.'],
  7:['Exine contains sporopollenin; the resistant exine explains fossil preservation.','Male gametophyte is the pollen grain; the generative cell ultimately forms two male gametes.'],
  8:['Pollen viability varies: rice and wheat can lose it very quickly, while some families retain it for months.','Liquid nitrogen at −196°C preserves pollen for pollen banks.'],
  9:['Ovule is the megasporangium; funicle meets ovule body at the hilum.'],
  10:['Megaspore mother cell undergoes reduction division; the functional megaspore develops into embryo sac.'],
  11:['A mature embryo sac is 8-nucleate, 7-celled.','Filiform apparatus is a synergid feature that guides pollen-tube entry.'],
  12:['Geitonogamy uses pollen from another flower of the same plant: functionally cross, genetically self.','Cleistogamous flowers are invariably autogamous and assure seed set without a pollinator.'],
  13:['Wind-pollinated flowers use light, non-sticky pollen, exposed stamens and feathery stigma.','Water hyacinth and water lily are usually pollinated by insects or wind, not water.'],
  14:['Animal-pollinated flowers commonly use rewards such as nectar and pollen; colour/fragrance attract visitors.'],
  15:['Dioecy prevents both autogamy and geitonogamy; pollen-pistil recognition still decides compatibility.'],
  16:['Wrong pollen can be rejected by blocking germination or tube growth; pollen-pistil interaction is chemical recognition.'],
  17:['Emasculation and bagging protect parentage during artificial hybridisation.'],
  18:['Double fertilisation = syngamy + triple fusion.','Zygote becomes embryo; central cell becomes endosperm after triple fusion.'],
  20:['Persistent nucellus is perisperm; thalamus contribution makes a false fruit.','Post-fertilisation: ovule → seed, ovary → fruit, zygote → embryo, central cell → endosperm.']
};

/* Exact phrase boxes extracted from the printed NCERT PDF. Values are [colour, top%, left%, width%, height%, phrase]. */
window.NAXRA_FLOWER_PYQ_HIGHLIGHTS = {
  5:[['mint',72.40,24.54,37.93,1.29,'It nourishes the developing pollen grains.']],
  7:[['mint',40.58,10.62,11.36,1.27,'sporopollenin']],
  8:[['amber',54.22,51.96,27.30,1.29,'lose viability within 30 minutes'],['blue',63.19,33.79,20.28,1.33,'liquid nitrogen (-196°C)'],['mint',80.06,82.17,14.85,1.31,'landing platform']],
  9:[['mint',67.13,29.01,30.53,1.31,'junction between ovule and funicle']],
  10:[['blue',61.63,57.23,18.69,1.17,'megaspore mother cell']],
  11:[['amber',48.22,26.31,20.28,1.00,'8-nucleate is 7-celled'],['mint',40.58,29.14,15.93,1.30,'filiform apparatus']],
  12:[['blue',45.05,57.70,12.13,1.23,'Geitonogamy'],['amber',31.26,67.47,20.14,1.29,'invariably autogamous']],
  13:[['rose',63.39,17.71,25.54,1.29,'water hyacinth and water lily']],
  14:[['mint',45.99,70.36,11.30,0.98,'rich in nectar'],['amber',76.57,42.58,30.29,1.31,'sticky in animal pollinated flowers']],
  15:[['rose',43.69,54.39,18.72,1.29,'inbreeding depression'],['blue',57.87,56.25,16.86,1.32,'self-incompatibility']],
  17:[['blue',61.63,27.77,11.98,0.98,'emasculation'],['amber',73.18,10.59,23.43,1.32,'process is called bagging']],
  18:[['blue',75.77,43.77,18.09,1.00,'double fertilisation'],['mint',20.22,65.27,31.72,1.29,'triploid primary endosperm nucleus']],
  20:[['mint',46.54,33.80,9.48,1.27,'perisperm'],['rose',84.35,53.84,10.23,1.01,'false fruits']]
};
