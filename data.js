/* ข้อมูลต้นไม้: แก้ข้อความที่นี่ที่เดียว
 n ชื่อ, s ชื่อวิทยาศาสตร์, c ชื่อสามัญ, use ประโยชน์, src แหล่งข้อมูล, ph เครดิตรูป, chk=1 รอทีมยืนยันชนิด
 at = ตำแหน่งบนป้ายผังสวนของโรงเรียน (พิกเซลของรูปป้าย) */
const BOOK='https://online.fliphtml5.com/educurama9book/njqo/#p=1';
const P={
tako:{n:'ตะโก',s:'Diospyros rhodocalyx Kurz',c:'Ebony',use:['ผลสุกรับประทานได้','เนื้อไม้ใช้ประโยชน์ เช่น ทำเครื่องมือ เครื่องเรือน','นิยมปลูกเป็นไม้ประดับและให้ร่มเงา'],at:[450,375]},
mamuang:{n:'มะม่วง',s:'Mangifera indica L.',c:'Mango',use:['ผลดิบและผลสุกใช้รับประทาน และแปรรูปเป็นอาหารได้','ใบอ่อนนำมาประกอบอาหารได้'],at:[740,385]},
makham:{n:'มะขาม',s:'Tamarindus indica L.',c:'Tamarind',use:['ฝักรับประทานได้','ยอดอ่อนและดอกใช้เป็นผัก ให้รสเปรี้ยวในแกง'],src:['JIRCAS ฐานข้อมูลผักพื้นบ้านไทย','https://www.jircas.go.jp/en/database/thaivege/098'],ph:['Tauʻolunga','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Tamarindus_indica,_leaves,_pod.jpg','http://creativecommons.org/licenses/by-sa/3.0/'],at:[965,385]},
kaew:{n:'แก้ว',s:'Murraya paniculata (L.) Jack',c:'Orange Jasmine',use:['นิยมปลูกเป็นไม้ประดับ ดอกสีขาวมีกลิ่นหอม','สามารถตัดแต่งเป็นพุ่ม และปลูกเป็นแนวรั้วได้'],at:[455,490]},
phutkhao:{n:'พุดขาว',s:'Gardenia jasminoides J.Ellis',c:'Cape Jasmine',use:['ปลูกเป็นไม้ประดับในสวนหรือในกระถาง','ดอกสีขาวมีกลิ่นหอม','ช่วยดึงดูดผีเสื้อ'],src:['NParks สิงคโปร์','https://www.nparks.gov.sg/florafaunaweb/flora/2/0/2026'],ph:['Mokkie','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Cape_Jasmine_(Gardenia_jasminoides)_1.jpg','https://creativecommons.org/licenses/by-sa/3.0'],chk:1,at:[465,580]},
phaengphuai:{n:'แพงพวย',s:'Catharanthus roseus (L.) G.Don',c:'Madagascar Periwinkle',use:['ปลูกเป็นไม้ประดับ ในแปลงหรือในกระถาง','ทนแล้ง','มีสารที่ใช้ในทางการแพทย์ แต่ไม่ควรเก็บมากินเอง'],src:['NParks สิงคโปร์','https://www.nparks.gov.sg/florafaunaweb/flora/1/7/1791'],ph:['Nirajan pant','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Catharanthus_roseus,_pink_periwinkle_flower.jpg','https://creativecommons.org/licenses/by-sa/4.0'],at:[460,662]},
daoruang:{n:'ดาวเรือง',s:'Tagetes erecta L.',c:'African Marigold',use:['ปลูกเป็นไม้ประดับ นิยมตัดดอกจำหน่าย ร้อยพวงมาลัย','ใช้ตกแต่งสถานที่ในงานพิธีต่าง ๆ'],at:[460,742]},
faek:{n:'หญ้าแฝก',s:'Chrysopogon zizanioides (L.) Roberty',c:'Vetiver',use:['ช่วยป้องกันการกัดเซาะของดิน และช่วยรักษาน้ำในดิน','รากหยั่งลึกลงดินได้ 2–4 เมตร'],src:['Wikipedia','https://en.wikipedia.org/wiki/Chrysopogon_zizanioides'],ph:['treesftf','CC BY 2.0','https://commons.wikimedia.org/wiki/File:Ethiopia_2008_vetiver_grass.jpg','https://creativecommons.org/licenses/by/2.0'],at:[685,738]},
khoi:{n:'ข่อย',s:'Streblus asper Lour.',c:'Toothbrush Tree, Siamese Rough Bush',use:['กิ่งใช้ทำไม้สีฟัน','เปลือกและเนื้อไม้ใช้ทำกระดาษ','นิยมปลูกเป็นไม้ประดับ'],at:[1075,510]},
mok:{n:'โมก',s:'Wrightia religiosa (Teijsm. & Binn.) Benth. ex Kurz',c:'Water Jasmine',use:['ปลูกเป็นไม้ประดับ ดอกสีขาวมีกลิ่นหอม','ใช้ตกแต่งสวนและปลูกเป็นแนวรั้ว'],at:[1055,620]},
khem:{n:'เข็มขาว',s:'Ixora finlaysoniana',c:'Siamese White Ixora',use:['ปลูกเป็นไม้ประดับ ดอกมีกลิ่นหอม','ช่วยดึงดูดผีเสื้อ'],src:['NParks สิงคโปร์','https://www.nparks.gov.sg/florafaunaweb/flora/2/1/2133'],ph:['Dinesh Valke from Thane, India','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Ixora_finlaysoniana_(2093739918).jpg','https://creativecommons.org/licenses/by-sa/2.0'],chk:1,at:[985,722]},
yangna:{n:'ยางนา',s:'Dipterocarpus alatus Roxb. ex G. Don',c:'Yang',out:1,use:['เนื้อไม้ใช้ในงานก่อสร้างและทำเครื่องเรือน','น้ำมันยางใช้ทาไม้และยาแนวเรือ','เป็นไม้ใหญ่ที่ให้ร่มเงา'],at:[620,862]}};
/* ป้ายหลักพอเพียงในสวน */
const SEP=[['พอประมาณ','ใช้ต้นไม้ที่มีอยู่แล้ว'],['มีเหตุผล','สำรวจก่อนออกแบบ'],['มีภูมิคุ้มกัน','ขยายพันธุ์ไม้ มีรายได้ดูแลสวน']];
const IDEA='แหล่งเรียนรู้พรรณไม้และการจัดภูมิทัศน์ตามหลักเศรษฐกิจพอเพียง เพื่อส่งเสริมการเรียนรู้ การอนุรักษ์ และการใช้ประโยชน์จากพรรณไม้ในโรงเรียน';
/* ชื่อเล่นใต้ตัวละคร เรียงตามหน้าเลือกตัวละคร เด็กใช้คำว่า นักเรียน จนกว่าทีมจะยืนยันชื่อเล่น */
const NICK=['นักเรียน','นักเรียน','นักเรียน','นักเรียน','ครูเฟิร์ส'];
