# NCERT source audit

Verified: 2026-08-30

The canonical archive is `sources/ncert/class-12-biology-ncert.zip`, downloaded as `lebo1dd.zip` from the NCERT textbook distribution. Its SHA-256 is `AC5D6B9C58DDA2BA54954951FFCF706EFDDD8719DA21B79E64F6A37875B0E299`. The archive and the copy in `Downloads` have the same hash. Every extracted chapter PDF contains the `Reprint 2026-27` footer on every extracted page, and its page count matches the chapter manifest.

| Chapter | PDF | Pages | SHA-256 |
| --- | --- | ---: | --- |
| C12B-01 | `lebo101.pdf` | 25 | `039BAD8CF195A93B90FA7857EDA95F39BDD4FD278B3C8BCED235F3B6CD71C25C` |
| C12B-02 | `lebo102.pdf` | 15 | `AF54D04D912114053BEFB30ADF8E56580FE9DDB49C461160DBA150A0D19A07A8` |
| C12B-03 | `lebo103.pdf` | 10 | `EF03CC524D286EB3FFC225A00422CE28F3FE18AB8E622424F0B1C748B45BF9F3` |
| C12B-04 | `lebo104.pdf` | 26 | `D5F14FC2248860C029AB10AEC2687165ED84D54917C10CD44057574F1C4BB456` |
| C12B-05 | `lebo105.pdf` | 31 | `21D77CDAF37C11B26956BBDAE0B9EFF9700D723135AC55C1A2141B1CAEE8F017` |
| C12B-06 | `lebo106.pdf` | 17 | `D2A181994B3D2A060226F4BF1B45AD581C6DA69A8DD2A01E448704D6CE868071` |
| C12B-07 | `lebo107.pdf` | 22 | `AFB1C7C2F7699E0572E09E9EE3279F4E61100BA0B117B3F34B9D1AC10BDEAE75` |
| C12B-08 | `lebo108.pdf` | 12 | `E96D234EAB38ED70616C77101AEDEAF4EFA7D92EA8AECECEB046D383061F63B7` |
| C12B-09 | `lebo109.pdf` | 16 | `C30B908DCA8E7166E9830CA48C376A4F0B21D63A8E05BF601A150DA031C13122` |
| C12B-10 | `lebo110.pdf` | 11 | `4DA2923C699B97A1930AE6B1072BF75FB5B0429D724EAD7BA06510F98730B826` |
| C12B-11 | `lebo111.pdf` | 17 | `5B483A3EE69F88AE67B43DAA8095E5E5BA6278BB1F288FB1CDCD3B02F461276F` |
| C12B-12 | `lebo112.pdf` | 11 | `6D73B01F7AD5492D08A67B695AE8C05230631F20B1B40C791AB7435B39D0E59E` |
| C12B-13 | `lebo113.pdf` | 13 | `D4587F07DD122D19493A66FB2AAE6F11AE02EF9124DEA92634B524F078F20FAA` |

The source extraction includes running headers and footers because the PDFs are scanned/text-layer composites. The note generator strips those markers before writing source facts. A footer-join defect on Biodiversity page 8 was corrected; the source sentence now ends in `fast-` and continues on the next source page rather than displaying `fast-Reprint 2026-27`.
