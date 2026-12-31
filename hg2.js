/* Hollandse glorie v2 (Laura 31-12): zoek-en-tik, kies-er-één-uit-vier, koppelpuzzel, nieuwe meesterwerken, Zichtbaar/Lezing/Zekerheid, moeilijker */
(function(){ try{
const X=(z,l,k)=>`<b>Zichtbaar:</b> ${z}<br><b>Lezing:</b> ${l}<br><b>Zekerheid:</b> ${k}`;
const V='?v=2', RM='Rijksmuseum, Amsterdam';
const NEW={hg_jesse:['De boom van Jesse','Geertgen tot Sint Jans (toegeschreven)','ca. 1500'],hg_alk:['De zeven werken van barmhartigheid','Meester van Alkmaar','1504'],hg_kalf:['De dans om het gouden kalf','Lucas van Leyden','ca. 1530'],
 hg_bicker:['De compagnie van kapitein Roelof Bicker','Bartholomeus van der Helst','ca. 1640–1643'],hg_thomas:['De ongelovige Thomas','Hendrick ter Brugghen','ca. 1622'],hg_prins:['Prinsjesdag','Jan Steen','ca. 1665'],
 hg_singel:['De Singelbrug bij de Paleisstraat in Amsterdam','George Hendrik Breitner','1898'],hg_gaanb:['De aanbidding van de koningen','Geertgen tot Sint Jans','ca. 1480–1485'],hg_oost:['De aanbidding van de koningen (drieluik)','Jacob Cornelisz van Oostsanen','1517'],
 hg_heem:['Portret van een echtpaar, waarschijnlijk Pieter Bicker en Anna Codde','Maarten van Heemskerck','1529'],hg_honth:['Een vrolijke vioolspeler','Gerard van Honthorst','1623'],hg_maris:['Koe bij een sloot','Willem Maris','ca. 1885–1895'],
 hg_vgdorp:['Boerendorp in de avond','Vincent van Gogh','1884'],hg_vgzelf:['Zelfportret','Vincent van Gogh','1887'],hg_vgkoren:['Korenveld','Vincent van Gogh','1888']};
const IM={}; Object.keys(NEW).forEach(k=>{ IM[k]='img/rf/'+k+'.jpg'+V; KH_META[k]={t:NEW[k][0],a:NEW[k][1],y:NEW[k][2],where:RM,s:''}; });
window.IMGO=Object.assign(window.IMGO||{},IM);
const FILL={wm_claesz:['Stilleven met een schedel en een schrijfveer','Pieter Claesz','1628'],ix_clichy:['Vissen in de lente, de Pont de Clichy','Vincent van Gogh','1887'],ki_farm:['Boerderij bij Duivendrecht','Piet Mondriaan','ca. 1916']};
Object.keys(FILL).forEach(k=>{ if(!KH_META[k]||!KH_META[k].t) KH_META[k]={t:FILL[k][0],a:FILL[k][1],y:FILL[k][2],where:'',s:''}; });
const IN=(img,t,a,y,where)=>({img,t,a,y,where:where||RM,s:''});
const NI=k=>IN(k,NEW[k][0],NEW[k][1],NEW[k][2]);
const Q=(inn,name,question,opts,c,exp,more)=>Object.assign({icon:null,name,in:inn,question,opts,c,exp,also:[]},more||{});
const PAIR=(inn,ids,R,P,exp)=>({icon:null,name:'Koppel',in:inn,question:'Koppel elk werk aan wat erbij hoort.',opts:['Alles goed gekoppeld','Niet goed gekoppeld'],c:0,pairIds:ids,pairR:R,pairP:P||'Welke omschrijving hoort bij welk werk? Tik eerst op een werk en daarna op de omschrijving.',exp,also:[]});
const CMP=(inn,name,p,oth,opts,c,exp)=>Object.assign(Q(inn,name,p.replace(/<[^>]+>/g,''),opts,c,exp),{cmpP:p+' <span class="muted">Tik op ⤢ om te vergroten.</span>',cmpOther:oth});
const D=(d,q,opts,c,e)=>({d,q,opts,c,e});

const R=[];
/* ===== Les 1 — Middeleeuwen ===== */
R[0]={q:[
 Q(IN('ha1','Getijdenboek van Catharina van Kleef','Meester van Catharina van Kleef','ca. 1440','Morgan Library, New York'),'De muil van de hel',
  'Links op deze bladzijden van een gebedenboek: een reusachtige kop met vlammende muil en daarin kleine mensjes achter tralies. Wat zie je?',
  ['De hellemond: de ingang van de hel','De walvis die Jona heeft opgeslokt','De draak die Sint-Joris verslaat'],0,
  X('een vurig monster met opengesperde muil, met een burcht en gevangen zieltjes erin, naast een bladzijde met gebedstekst.','In de middeleeuwen werd de hel voorgesteld als een <b>verslindend beest</b>: de hellemond. Deze bladzijde hoort bij het gebed voor de doden. Wie bad, hielp zielen uit het vagevuur. Een <b>getijdenboek</b> is een boek met gebeden voor de vaste uren van de dag.','Zeker: de hellemond is een vaste beeldvorm, en het boek, rond 1440 in Utrecht gemaakt voor Catharina van Kleef, is goed onderzocht.')),
 Q(IN('ha2','Johannes de Doper in de wildernis','Geertgen tot Sint Jans','ca. 1490','Gemäldegalerie, Berlijn'),'Een piekerende heilige',
  'Johannes de Doper preekt hier niet. Hij zit te piekeren en wrijft zijn voeten tegen elkaar, in een groen landschap. Wat is daar nieuw aan rond 1490?',
  ['Een heilige als peinzend mens in een echt landschap','Een heilige zonder stralenkrans of attribuut','Een landschap dat naar een landkaart is gemaakt'],0,
  X('een man in een kameelharen kleed met het hoofd in de hand; naast hem een lammetje; achter hem bomen, heuvels en water.','Geertgen maakt van de heilige een <b>mens met gevoelens</b>: het hoofd in de hand is het gebaar van melancholie. Het landschap is geen gouden achtergrond meer, maar een echte ruimte. Het lam is zijn attribuut: hij noemde Christus “het Lam Gods”.','Zeker voor het lam en het gebaar; dat het landschap Hollands aanvoelt, is een lezing van kunsthistorici.')),
 Q(NI('hg_alk'),'Zeven werken',
  'Zeven panelen uit 1504: brood, drank, kleren, onderdak en een begrafenis. Waar komt dit rijtje goede daden vandaan?',
  ['Uit de woorden van Christus over het Laatste Oordeel','Uit de kloosterregel van Sint-Benedictus','Uit de wetten van de stad Alkmaar'],0,
  X('zeven taferelen naast elkaar; in het vierde zakt een kist in een graf. In elk paneel staat ergens Christus tussen de armen.','Dit zijn de <b>zeven werken van barmhartigheid</b>, uit Mattheüs 25: “Wat je voor de minsten hebt gedaan, heb je voor mij gedaan.” Daarom staat Christus zelf tussen de armen. Het werk hing in de Sint-Laurenskerk in Alkmaar, bij het altaar voor de armenzorg.','Zeker voor het onderwerp en de kerk. De naam van de schilder kennen we niet: daarom heet hij de <b>Meester van Alkmaar</b>.')),
 Q(IN('ha4','De Sint-Elisabethsvloed','Meester van de Sint-Elisabethpanelen','ca. 1490–1495'),'Land onder',
  'Doorgebroken dijken, verdronken dorpen en vluchtend vee. Welke vloed maakte van de Grote Waard de Biesbosch?',
  ['De Sint-Felixvloed van 1530','De Allerheiligenvloed van 1570','De Sint-Elisabethsvloed van 1421'],2,
  X('een stad met torens, water dat het land overspoelt, en vooraan mensen die met karren en zakken vluchten.','In de nacht van 18 op 19 november 1421 brak bij Dordrecht een dijk door. Tientallen dorpen verdwenen; zo ontstond de <b>Biesbosch</b>. De panelen hingen in de Grote Kerk van Dordrecht, als herinnering en als gebed.','Zeker voor de ramp. Dat er “72 dorpen” verdronken, is een latere overdrijving: historici houden het op zo’n twintig.')),
 Q(IN('ha5','De opwekking van Lazarus','Albert van Ouwater','ca. 1445–1455','Gemäldegalerie, Berlijn'),'Een Haarlemse grondlegger',
  'Dit is het enige werk dat zeker van Albert van Ouwater is. Wie schreef in 1604 vol lof over hem, toen er al bijna niets meer van hem over was?',
  ['Arnold Houbraken, in zijn Groote Schouburgh','Karel van Mander, in zijn Schilder-boeck','Constantijn Huygens, in zijn autobiografie'],1,
  X('een gotische kerk met zuilen; Lazarus zit naakt op zijn graf, links de leerlingen, rechts deftige burgers, achter een hek nieuwsgierige toeschouwers.','<b>Karel van Mander</b> schreef in 1604 het eerste grote boek over Nederlandse schilders, het <i>Schilder-boeck</i>. Hij noemde Ouwater een van de grondleggers van de <b>Haarlemse school</b>, waar Geertgen tot Sint Jans uit voortkwam. Houbraken schreef pas in 1718, Huygens rond 1630.','Zeker voor Van Mander. Dat Geertgen leerling van Ouwater was, staat alleen bij Van Mander en is dus niet helemaal zeker.')),
 CMP(NI('hg_gaanb'),'Nog middeleeuws?','Welk van deze vier werken is nog <b>middeleeuws</b>, van vóór 1500?',['hg_heem','md_mostaert','wa4'],
  ['Geertgens aanbidding, rond 1480','Een echtpaar van Heemskerck, 1529','Een schuttersmaaltijd uit 1583'],0,
  X('Geertgen tot Sint Jans: slanke, wat stijve figuren, kostbare brokaatstoffen en een landschap dat als een decor omhoog loopt.','De andere drie zijn later. Heemskerck en Mostaert (rond 1525–1530) schilderen al portretten met Italiaans aandoend volume en licht. Cornelis van Haarlem (1583) schildert een feestend schutterskorps: een onderwerp dat in de middeleeuwen nog niet bestond.','Zeker: alle vier zijn gedateerd.')),
 PAIR(IN('ha1','','','',''),[0,2,3,4],{0:'Gebeden voor elk uur van de dag',2:'Naastenliefde in zeven taferelen',3:'Een dijkdoorbraak bij Dordrecht',4:'Een wonder voor Haarlemse burgers'},null,
  '<b>Getijdenboek</b>: gebeden voor de uren. <b>Meester van Alkmaar</b>: de zeven werken van barmhartigheid. <b>Sint-Elisabethsvloed</b>: de dijkdoorbraak van 1421. <b>Ouwater</b>: Lazarus voor Haarlemse burgers.')
],
big:{img:'hg_jesse',t:NEW.hg_jesse[0],a:NEW.hg_jesse[1],y:NEW.hg_jesse[2],where:RM,s:'',
 intro:'Haarlem, rond 1500: een stamboom vol koningen, die uitloopt op Maria en het Kind. Lees hem van onder naar boven. Tik op het schilderij om het groter te zien.',
 story:'<p>Deze <b>boom van Jesse</b> wordt toegeschreven aan Geertgen tot Sint Jans of zijn directe omgeving, in Haarlem rond 1500.</p><p>In de middeleeuwen was bijna alle kunst <b>kerkelijk</b>: altaarstukken, gebedenboeken en beelden voor kerk en klooster. In de volgende les verandert dat: met de renaissance komt Italië naar Holland, en met de Beeldenstorm verdwijnen de beelden uit de kerken.</p>',
 details:[
 D('Onderaan ligt een oude man te slapen. Uit zijn zij groeit een boom omhoog.','Wie is de slapende man?',['Jesse, de vader van koning David','Abraham, de vader van Isaak','Noach, na de zondvloed'],0,
  X('een slapende grijsaard in een roze mantel; de stam groeit uit zijn lichaam.','De profeet Jesaja voorspelde: “Uit de tronk van Isaï zal een twijg voortkomen.” Isaï is <b>Jesse</b>, de vader van koning David. Christenen lazen dat als de <b>stamboom van Christus</b>.','Zeker: de boom van Jesse is een vaste voorstelling in de middeleeuwen.')),
 D('In de takken zitten koningen met kronen en scepters. Eén van hen speelt muziek.','Wie is de koning met de harp?',['Koning Salomo, die de tempel bouwde','Koning David, die de psalmen dichtte','Koning Saul, die David wilde doden'],1,
  X('een koning met een bontmantel die op een harp tokkelt.','<b>David</b> is de bekendste voorvader van Christus. Hij speelde harp voor koning Saul en zou de <b>psalmen</b> hebben gedicht. Zijn harp is zijn attribuut.','Zeker: David met harp is een van de vaste herkenningstekens in de kunst.')),
 D('Helemaal bovenin, in de top van de boom, zit Maria met het Kind.','Waarom zit zij juist in de top?',['Maria was de oudste van de familie','De stamboom loopt uit op Christus','Zo is zij het dichtst bij de engelen'],1,
  X('Maria met een kroon, met het naakte Kind op schoot, tussen engelen.','De hele boom is een <b>stamboom</b>: van Jesse via David en de koningen naar Maria. Zij is de twijg, Christus de bloem. Wie het werk zag, begreep: God had dit al eeuwen voorbereid.','Zeker: Maria met Kind is altijd de top van een boom van Jesse.')),
 D('Rechts staat een pauw met een lange, gespikkelde staart.','Waar staat de pauw hier voor?',['Trots en ijdelheid van de koningen','Rijkdom van de opdrachtgever','Onsterfelijkheid en opstanding'],2,
  X('een pauw op een muurtje, met zijn staart naar beneden.','Men geloofde dat het vlees van de pauw <b>niet vergaat</b>. Daarom werd hij een teken van <b>onsterfelijkheid</b> en opstanding: passend bij een schilderij over de komst van Christus.','Waarschijnlijk. Elders kan een pauw ook voor hoogmoed staan; hier maakt de religieuze context de positieve lezing het meest aannemelijk.')),
 D('De koningen dragen gestreepte hozen, bontkragen en hoge hoeden: de mode van rond 1500.','Waarom kleedt de schilder Bijbelse koningen zo?',['Zo voelde het verhaal als iets van nu','De kerk schreef die kleding precies voor','Zo kon hij zijn eigen kleren gebruiken'],0,
  X('gestreepte kousen, pofmouwen, tulbanden en bont, zoals rijke Haarlemmers ze droegen.','Middeleeuwse schilders zetten Bijbelse figuren in de <b>kleding van hun eigen tijd</b>. Zo werd het verhaal herkenbaar en dichtbij. Historische kostuums kwamen pas veel later in de mode.','Zeker: dat was gewoonte in de 15e en vroege 16e eeuw.'))]},
fmt:{q:['abc','tf','tap','tf','abc','cmp','pair'],b:['tf','tap','abc','abc','tf'],
 qtap:{2:{x:50,y:55,r:7,boxes:[[44,5,57,95]],p:'In één van de zeven panelen wordt een dode <b>begraven</b>. Tik op dat paneel.'}},
 btap:{1:{x:42,y:58,r:8,boxes:[[28,44,56,76]],p:'Eén koning herken je aan zijn <b>muziekinstrument</b>. Tik op hem.'}}},
pins:{0:{x:62,y:82,l:''},1:{x:42,y:58,l:''},2:{x:47,y:10,l:''},3:{x:70,y:60,l:''},4:{x:20,y:30,l:''}}};

/* ===== Les 2 — Renaissance en Opstand ===== */
R[1]={q:[
 Q(IN('hb1','Vogelvluchtkaart van Amsterdam','Cornelis Anthonisz','1538','Amsterdam Museum'),'Een stad vol schepen',
  'Amsterdam in 1538, alsof je erboven vliegt, met honderden schepen in het IJ. Waar kwam de rijkdom van de stad toen vooral vandaan?',
  ['De specerijenhandel met Azië','De graan- en houthandel op de Oostzee','De suikerhandel met Brazilië'],1,
  X('een stad binnen een muur, met de Oude en de Nieuwe Kerk, en een haven vol schepen.','Amsterdam haalde <b>graan en hout</b> uit de Oostzeelanden: de “moedernegotie”, de moeder van alle handel. De specerijen uit Azië en de suiker uit Brazilië kwamen pas na 1595. De grachtengordel bestond nog niet.','Zeker: dit is de oudste kaart van Amsterdam, en de Oostzeehandel is goed gedocumenteerd.')),
 Q(IN('hb2','Maria Magdalena','Jan van Scorel','ca. 1530'),'Italië in Utrecht',
  'Een elegante vrouw met een zalfpotje, voor een Italiaans aandoend landschap. De schilder werkte in Rome voor een paus uit Utrecht. Wie was die paus?',
  ['Julius II','Pius II','Adrianus VI'],2,
  X('een vrouw in kostbare stoffen met een zalfpot, rotsen en een weids landschap.','<b>Adrianus VI</b> (Adriaan Boeyens uit Utrecht) werd in 1522 paus: de enige Nederlandse paus ooit. Scorel beheerde in Rome zijn antieke kunst en bracht de <b>renaissance</b> mee naar Utrecht. De zalfpot is het attribuut van Maria Magdalena: zij zalfde de voeten van Christus.','Zeker voor de paus en het attribuut.')),
 Q(IN('hb3','De eierdans','Pieter Aertsen','1552'),'Volk in de hoofdrol',
  'In een herberg probeert een man met zijn voet een ei uit een krijtkring te rollen, terwijl anderen drinken en vrijen. Wat maakt dit werk uit 1552 bijzonder?',
  ['Het gewone volk wordt zelf het hoofdonderwerp','Het is een verkapt verhaal over de verloren zoon','Het was een bestelling van de Amsterdamse schutters'],0,
  X('een volle herberg, eieren, prei en bloemen op de vloer, een man die drinkt en een stel dat vrijt.','Pieter Aertsen maakt van het <b>dagelijks leven</b> een groot hoofdonderwerp: een voorloper van Jan Steen. De eieren en de prei hebben vaak een <b>schunnige</b> ondertoon. Tegelijk werd kerkelijke kunst minder gevraagd.','Zeker voor het volksspel. De erotische lading is een gangbare lezing van zulke voorwerpen.')),
 Q(IN('hb4','Beeldenstorm in een kerk','Dirck van Delen','1630'),'Weg met de beelden',
  'In een grote kerk trekken mannen beelden van hun sokkel en slaan altaren kapot. Welke gebeurtenis uit 1566 is dit?',
  ['De komst van Alva','De Beeldenstorm','De Pacificatie van Gent'],1,
  X('een man op een ladder bij een heiligenbeeld, mannen met touwen en stokken, kapotte altaarstukken op de vloer.','In augustus 1566 vernielden <b>calvinisten</b> in korte tijd honderden kerken: beelden waren voor hen <b>afgoderij</b>. Filips II stuurde daarna Alva om orde op zaken te stellen: het begin van de Tachtigjarige Oorlog.','Zeker voor het onderwerp. Let op: Van Delen schilderde dit pas in 1630, ruim zestig jaar later, en de kerk is verzonnen.')),
 Q(IN('hb5','Portret van Willem I, prins van Oranje','Adriaen Thomasz Key','ca. 1579'),'De Zwijger',
  'Willem van Oranje leidde de Opstand en werd in 1584 in Delft vermoord. Hij kreeg de bijnaam ‘de Zwijger’. Waarom?',
  ['Hij sprak bijna geen woord Nederlands','Hij weigerde te spreken in de Raad van State','Hij hield zijn plannen slim voor zich'],2,
  X('een man in zwart met een witte plooikraag en een ernstige, wat vermoeide blik.','Volgens het verhaal hoorde Willem als jonge man van de Franse koning dat de protestanten zouden worden uitgeroeid, en <b>verraadde hij met geen woord</b> wat hij wist. Hij gold als slim en voorzichtig. Hij werd begraven in de Nieuwe Kerk in Delft: de Vader des Vaderlands.','Zeker voor de moord in 1584. De oorsprong van de bijnaam is een overlevering, geen bewezen feit.')),
 CMP(NI('hg_oost'),'Voor of na 1566?','Welk van deze vier werken is geschilderd <b>vóór de Beeldenstorm</b> van 1566?',['ca3','wb4','wa4'],
  ['Een drieluik van Oostsanen, 1517','Een aanbidding van Wtewael, 1598','Een Hercules van Goltzius, 1613'],0,
  X('een altaarstuk met zijluiken, gotische bogen en schenkers die knielen.','Jacob Cornelisz van Oostsanen maakte in 1517 een <b>altaarstuk</b>: precies het soort werk dat in 1566 werd vernield. De andere drie zijn van na de Beeldenstorm: Wtewael en Goltzius schilderen in het <b>maniërisme</b>, met gedraaide, gespierde lichamen. Let op: ook Wtewaels aanbidding is religieus, maar bedoeld voor een verzamelaar, niet voor een kerk.','Zeker: alle vier zijn gedateerd.')),
 PAIR(IN('hb1','','','',''),[0,1,2,4],{0:'De oudste kaart van de stad',1:'Italië komt naar Utrecht',2:'Het volk als hoofdonderwerp',4:'De Vader des Vaderlands'},null,
  '<b>Anthonisz</b>: de oudste kaart van Amsterdam. <b>Scorel</b>: de renaissance uit Rome. <b>Aertsen</b>: het volk in de hoofdrol. <b>Key</b>: Willem van Oranje.')
],
big:{img:'hg_kalf',t:NEW.hg_kalf[0],a:NEW.hg_kalf[1],y:NEW.hg_kalf[2],where:RM,s:'',
 intro:'Lucas van Leyden, het wonderkind uit Leiden, schilderde dit drieluik rond 1530: een verhaal over een afgod, kort voordat Holland zou scheuren over beelden. Tik op het schilderij om het groter te zien.',
 story:'<p>Lucas van Leyden (1494–1533) maakte al als tiener beroemde gravures. In dit werk zie je hoe de <b>Italiaanse renaissance</b> Holland bereikt: elegante, bewegende lichamen in een weids landschap.</p><p>Na 1566 werd de vraag of beelden in de kerk mochten een strijd op leven en dood. Daaruit groeide de <b>Tachtigjarige Oorlog</b> (1568–1648).</p>',
 details:[
 D('In het midden van het landschap danst een menigte rond een zuil met een klein gouden beeld.','Wat vieren deze mensen?',['Een afgod: het gouden kalf','De oogst in het beloofde land','De kroning van koning Saul'],0,
  X('een kring dansende mensen rond een zuil met een goudkleurig dier erop.','Terwijl Mozes op de berg Sinaï was, liet het volk Israël een <b>gouden kalf</b> gieten en vereerde het als god (Exodus 32). Het is het beroemdste Bijbelse voorbeeld van <b>afgoderij</b>.','Zeker: het onderwerp staat ook in de titel die het werk al eeuwen draagt.')),
 D('In het middenpaneel, linksboven, hangt een donkere rookwolk over een berg. Heel klein lopen daar twee figuren.','Wat gebeurt er op die berg?',['Elia stijgt op naar de hemel','Mozes ontvangt de stenen tafelen','Noach landt met de ark'],1,
  X('een berg in rook en wolken, met twee piepkleine figuren.','Op de berg <b>Sinaï</b> ontvangt Mozes de stenen tafelen met de Tien Geboden, terwijl het volk beneden al het eerste gebod breekt. Lucas laat twee momenten in één beeld zien.','Zeker: zo wordt het verhaal altijd verteld; de rook verwijst naar God die op de berg neerdaalt.')),
 D('Op de voorgrond eten en drinken de mensen uitbundig; een vrouw met een kind kijkt ons aan.','Waarom maakt Lucas juist dit feestmaal zo groot?',['Het volk vergeet God door genot','De doortocht door de zee wordt gevierd','De opdrachtgevers wilden zichzelf zien'],0,
  X('mensen die liggen, drinken uit kruiken en elkaar omarmen.','In de Bijbel staat: “Het volk ging zitten om te eten en te drinken, en stond op om te dansen.” Lucas zet het <b>genot</b> vooraan: zo vergeet je God. De kijker kijkt mee, en wordt gewaarschuwd.','Zeker voor de Bijbeltekst; de waarschuwing aan de kijker is een gangbare lezing.')),
 D('Op beide zijluiken staan tenten tussen groene bomen en bergen.','Wat stellen die tenten voor?',['Een jaarmarkt buiten de stad Leiden','Het legerkamp van de Spaanse troepen','Het kamp van het volk in de woestijn'],2,
  X('tenten en mensen tussen bomen, met hoge bergen erachter.','Het volk Israël trok veertig jaar door de woestijn en woonde in <b>tenten</b>. Maar Lucas schildert geen zand: hij maakt er een groen, Europees landschap van, met Alpenbergen die hij van prenten kende.','Zeker voor het kamp; Lucas is nooit in Italië of de Alpen geweest.')),
 D('Ruim dertig jaar na dit werk zouden calvinisten kerkbeelden vernielen.','Waarom kreeg dit onderwerp daardoor een scherpe lading?',['Calvinisten noemden heiligenbeelden afgoden','Katholieken zagen het als spot op Luther','De stad verbood het om Spanje te sparen'],0,
  X('een volk dat een gemaakt beeld aanbidt.','Voor <b>calvinisten</b> was de verering van heiligenbeelden net zo erg als het gouden kalf. Juist dit verhaal gebruikten zij als argument in de Beeldenstorm.','Die lading is achteraf: rond 1530 was het nog een gewoon Bijbelverhaal. Of Lucas zelf iets met de nieuwe ideeën had, weten we niet.'))]},
fmt:{q:['abc','abc','tf','tap','abc','cmp','pair'],b:['tap','abc','abc','abc','tf'],
 qtap:{3:{x:73,y:45,r:7,boxes:[[66,28,80,66]],p:'Hoog in de kerk wordt een <b>heiligenbeeld</b> van zijn sokkel gehaald. Tik op die plek.'}},
 btap:{0:{x:43,y:52,r:6,boxes:[[37,45,49,60]],p:'Ergens danst het volk om een <b>afgod</b>. Tik op het beeld.'}}},
pins:{0:{x:43,y:52,l:''},1:{x:40,y:38,l:''},2:{x:45.5,y:69,l:''},3:{x:14,y:57,l:''},4:{x:62,y:80,l:''}}};

/* ===== Les 3 — De jonge Republiek ===== */
R[2]={q:[
 Q(NI('hg_bicker'),'Wie betaalt, staat erop',
  'Ruim dertig schutters op één doek van zeven meter breed, elk herkenbaar. Wie betaalde zo’n schuttersstuk?',
  ['Het stadsbestuur, als beloning','De afgebeelde schutters zelf','De stadhouder, voor zijn paleis'],1,
  X('een lange rij mannen met sjerpen, musketten en een vaandel; de kapitein en zijn luitenant vooraan in het licht.','<b>Schutterijen</b> waren burgerwachten: rijke burgers die de stad beschermden. Elk lid betaalde mee aan het groepsportret; wie meer betaalde, stond <b>groter en meer in het licht</b>. Dit doek hing in de Kloveniersdoelen, in dezelfde zaal als de Nachtwacht.','Zeker voor de betaling per persoon en de plek in de Kloveniersdoelen.')),
 Q(NI('hg_thomas'),'Licht uit het donker',
  'Ruwe koppen, fel licht uit het donker, alles dicht op de kijker. Waar leerde Hendrick ter Brugghen zo schilderen?',
  ['In Antwerpen, in het atelier van Rubens','In Haarlem, bij de kring van Frans Hals','In Rome, bij de volgelingen van Caravaggio'],2,
  X('vier mannen dicht opeen; één steekt zijn vinger in de wond in de zij van Christus.','Ter Brugghen, Honthorst en Van Baburen werkten in <b>Rome</b> en namen het harde licht en donker van <b>Caravaggio</b> mee naar huis: de <b>Utrechtse caravaggisten</b>. Utrecht bleef een stad met veel katholieken, en dus met vraag naar zulke Bijbelse taferelen.','Zeker: Ter Brugghen was rond 1604–1614 in Italië.')),
 Q(IN('hc3','Interieur van de Sint-Bavokerk in Haarlem','Pieter Saenredam','1636'),'Een witte kerk',
  'Een enorme, witte, bijna lege kerk met piepkleine mensjes. Waarom zijn de muren zo kaal?',
  ['Na de Reformatie werden de muren gewit','Saenredam liet alle versiering bewust weg','Witte kalk was goedkoper dan verf'],0,
  X('hoge witte pijlers, een orgel met beschilderde luiken, een paar kleine figuren onderaan.','Na de Opstand werden de grote kerken <b>protestants</b>. Altaren en beelden verdwenen en de muren werden gewit: het ging om het <b>woord</b>, niet om beelden. Saenredam mat de kerken precies op en schilderde ze bijna wiskundig.','Zeker voor het witten. Saenredam overdreef wel soms de hoogte, om de ruimte nog plechtiger te maken.')),
 Q(IN('hc4','Meisje in het blauw','Johannes Cornelisz Verspronck','1641'),'Een klein volwassen meisje',
  'Een meisje van een jaar of tien staat kaarsrecht in een kostbare blauwe jurk, met kant en een waaier van struisvogelveren. Wat vertelt dit portret vooral?',
  ['Dat zij al jong verloofd was','De welstand van haar ouders','Dat zij hofdame was bij Oranje'],1,
  X('dure blauwe zijde, kant, parels, een waaier en een rechte houding.','Kinderen uit rijke families werden geschilderd als <b>kleine volwassenen</b>. Elk detail toont de <b>welvaart</b> van de familie. Verspronck was een Haarlemse tijdgenoot van Frans Hals, maar schilderde gladder en ingetogener.','Zeker voor de welstand. Wie het meisje is, weten we niet.')),
 Q(IN('gB','De Nachtwacht','Rembrandt','1642'),'Bijgeknipt',
  'In 1715 werd de Nachtwacht aan alle kanten bijgesneden. Waarom?',
  ['Om brandschade aan de randen weg te halen','Om hem in het stadhuis op de Dam te laten passen','Om een paar ontevreden schutters weg te halen'],1,
  X('een schutterij die uitrukt: musketten, pieken, een vaandel en een bevelend gebaar van kapitein Banninck Cocq.','Toen het doek in 1715 naar het <b>stadhuis op de Dam</b> verhuisde, paste het niet tussen twee deuren. Er werd een strook van het doek afgesneden, links het meest: daar verdwenen drie figuren. Een kopie van Gerrit Lundens laat zien hoe het er eerst uitzag.','Zeker: het afsnijden is gedocumenteerd. De bijnaam “Nachtwacht” kwam pas rond 1800, door het donker geworden vernis.')),
 CMP(NI('hg_honth'),'Utrecht in Rome','Welk van deze vier werken is van een <b>Utrechtse caravaggist</b>?',['h3c','ca3','hm_seren'],
  ['Honthorsts vioolspeler, 1623','Leysters serenade, 1629','Brouwers drinkers, 17e eeuw'],0,
  X('een lachende muzikant, levensgroot en dicht bij de kijker, met een glas in de hand, sterk belicht tegen een donkere achtergrond.','<b>Gerard van Honthorst</b> kwam in 1620 terug uit Rome. Zijn halffiguren in fel licht, die je recht aankijken, komen rechtstreeks van Caravaggio. Leysters muzikant lijkt erop, maar zij werkte in Haarlem in de losse stijl van Hals; Brouwer en Wtewael schilderen klein en verhalend.','Zeker: Honthorst is een van de drie bekendste Utrechtse caravaggisten.')),
 PAIR(IN('gB','','','',''),[0,1,2,4],{0:'Ieder betaalde voor zijn plek',1:'Licht uit het donker, geleerd in Rome',2:'Een gewitte, protestantse kerk',4:'Bijgeknipt voor het stadhuis'},null,
  '<b>Van der Helst</b>: elke schutter betaalde. <b>Ter Brugghen</b>: caravaggisme uit Rome. <b>Saenredam</b>: de gewitte kerk. <b>Rembrandt</b>: in 1715 bijgesneden.')
],
big:null,fmt:{q:['abc','tap','tf','abc','abc','cmp','pair'],b:['abc','tf','abc','tap','abc'],
 qtap:{1:{x:51,y:49,r:7,boxes:[[42,38,61,61]],p:'Thomas wilde pas geloven als hij het met eigen handen voelde. Waar is het <b>bewijs</b>? Tik erop.'}},
 btap:{3:{x:92,y:50,r:7,boxes:[[84,40,100,58]],p:'Waar ligt de stad waar de schepen <b>thuiskomen</b>? Tik erop.'}}},
pins:{0:{x:40,y:50,l:''},1:{x:62,y:54,l:''},2:{x:46,y:10,l:''},3:{x:92,y:50,l:''},4:{x:52,y:88,l:''}},
zek:['Zeker: de reis van Van Neck (1598–1599) is goed gedocumenteerd.','Zeker: saluutschoten waren gebruikelijk bij aankomst.','Zeker voor de Prinsenvlag; de precieze kleuren zijn verbleekt.','Zeker: de VOC werd opgericht op 20 maart 1602.','Zeker voor de feiten; hoe we het beeld nu wegen, is een moderne lezing.']};

/* ===== Les 4 — Vrede, vloot en Rampjaar ===== */
R[3]={q:[
 Q(IN('hd1','Graftombe van Willem van Oranje in de Nieuwe Kerk, Delft','Gerard Houckgeest','1651','Mauritshuis, Den Haag'),'Een vaderlands graf',
  'In 1651, net na de vrede, schilderde Houckgeest bezoekers bij een marmeren grafmonument in Delft. Wie ligt daar begraven?',
  ['Admiraal Michiel de Ruyter','Willem van Oranje','Hugo de Groot'],1,
  X('een lichte kerk met hoge pilaren, een monument van zwart en wit marmer met bronzen beelden, en bezoekers die kijken.','In de Nieuwe Kerk in Delft ligt <b>Willem van Oranje</b>, de Vader des Vaderlands. Na de Vrede van Munster werd zijn graf een plek van <b>nationale trots</b>. Hugo de Groot ligt in dezelfde kerk; De Ruyter in de Nieuwe Kerk in Amsterdam.','Zeker: het monument is van Hendrick de Keyser, voltooid in 1623.')),
 Q(IN('hd2','Het kanonschot','Willem van de Velde de Jonge','ca. 1680'),'Naar de vijand',
  'Een oorlogsschip lost een saluutschot op een spiegelgladde zee. In 1672 vertrok de schilder met zijn vader naar Londen. Voor wie gingen ze daar werken?',
  ['Voor de Franse koning Lodewijk XIV','Voor de Engelse koning Karel II','Voor de Engelse admiraal Cromwell'],1,
  X('een groot schip met de Hollandse vlag, een witte rookwolk, kleine bootjes en een windstille zee.','In het <b>Rampjaar 1672</b> stortte de kunstmarkt in. Vader en zoon Van de Velde gingen naar Engeland, toen nog de vijand, en kregen een jaargeld van <b>Karel II</b>. Zo werden twee Hollanders de vaders van de Engelse zeeschilderkunst.','Zeker: het jaargeld van Karel II uit 1674 is bewaard. Cromwell was in 1658 al gestorven.')),
 Q(IN('hd3','De bocht in de Herengracht','Jan van der Heyden','1671–1672'),'Schilder en uitvinder',
  'Jan van der Heyden schilderde haarscherpe grachten. Wat vond hij daarnaast uit?',
  ['Een brandspuit met slang','De slingerklok voor torens','Een windmolen die hout zaagt'],0,
  X('statige panden aan een rustige gracht, nog zonder bomen, alles tot de laatste baksteen geschilderd.','Van der Heyden verbeterde de <b>brandspuit</b> met een lederen slang en zorgde in 1669 voor <b>straatverlichting</b> in Amsterdam. De slingerklok is van Christiaan Huygens, de houtzaagmolen van Cornelis Corneliszoon.','Zeker: zijn brandspuitenboek uit 1690 bestaat nog.')),
 Q(NI('hg_prins'),'Feest voor de prins',
  'Een herberg vol feest: een oranje lint, geproost en gezongen, en aan de muur een prent van een jonge prins. Wat vieren deze mensen?',
  ['De Vrede van Breda na de Engelse oorlog','De verjaardag van de jonge Willem III','De tocht naar Chatham van De Ruyter'],1,
  X('drinkende en zingende mensen, een oranje lint, een briefje en een prent aan de muur.','<b>Prinsjesdag</b> was oorspronkelijk het feest op de verjaardag van de jonge prins <b>Willem III</b> (14 november). In de jaren zonder stadhouder (1650–1672) was zo’n feest ook politiek: wie het vierde, was voor Oranje.','Waarschijnlijk: de titel is oud, maar komt niet van Steen zelf. De oranjegezinde boodschap is de gangbare lezing.')),
 Q(IN('hd5','Braziliaans landschap','Frans Post','17e eeuw'),'Wat je niet ziet',
  'Frans Post reisde in 1637 met Johan Maurits mee naar Nederlands-Brazilië. Wat laat dit vredige landschap níet zien?',
  ['Het harde werk op de plantages','Een tropische palm op de voorgrond','Een vlakke horizon als in Holland'],0,
  X('een grote palm, een weids groen land met een lage horizon, kleine huisjes en een paar piepkleine figuren op een pad.','Post schilderde Brazilië als een <b>paradijs</b>, met Hollandse lucht en horizon. De suikerplantages draaiden op het werk van <b>tot slaaf gemaakte Afrikanen</b>; dat geweld laat hij weg. Johan Maurits bouwde van de winst het Mauritshuis.','Zeker voor de slavernij in Nederlands-Brazilië; dat Post het bewust wegliet, is een lezing.')),
 CMP(IN('ra5','Het straatje','Johannes Vermeer','ca. 1658'),'Na de vrede','Welk van deze vier werken is geschilderd <b>na de Vrede van Munster</b> (1648)?',['rbB','hm_jong','wb4'],
  ['Vermeers Straatje, ca. 1658','Avercamps ijsgezicht, ca. 1608','Rembrandts zelfportret, ca. 1628'],0,
  X('een stil, rustig huis in Delft, vrouwen aan het werk, zacht daglicht.','Na de vrede kwam de <b>rust</b>: kleine, stille huiselijke taferelen werden geliefd. Avercamp en Goltzius schilderden tijdens de oorlog, Rembrandts jonge zelfportret is van rond 1628. Typisch voor de jaren 1650–1670: de “Delftse school” van Vermeer en De Hooch.','Zeker: alle vier zijn gedateerd.')),
 PAIR(IN('hd1','','','',''),[0,1,2,3],{0:'Het graf van de Vader des Vaderlands',1:'In dienst van de Engelse koning',2:'Brandspuit en straatverlichting',3:'Feest voor de jonge prins'},null,
  '<b>Houckgeest</b>: het graf van Willem van Oranje. <b>Van de Velde</b>: naar Karel II. <b>Van der Heyden</b>: brandspuit en lantaarns. <b>Steen</b>: Prinsjesdag.')
],
big:null,fmt:{q:['tap','abc','tf','abc','abc','cmp','pair'],b:['abc','abc','tap','tf','abc'],
 qtap:{0:{x:66,y:75,r:8,boxes:[[52,57,86,93]],p:'Aan de pilaren hangen zwarte rouwborden van rijke doden. Maar ergens in deze kerk ligt de <b>Vader des Vaderlands</b> begraven. Wie is dat, en waar ligt hij? Tik erop.'}},
 btap:{2:{x:50,y:13,r:7,boxes:[[43,5,57,22]],p:'Iets aan het plafond verraadt dat dit een <b>katholieke</b> stad is. Tik erop.'}}},
pins:null,zek:['Zeker: zo zwoeren protestanten hun eed.','Zeker: Spanje was katholiek; de eed op het kruisbeeld is goed te zien.','Zeker: Münster was een katholiek prinsbisdom.','Zeker: het verdrag ligt nog in het Nationaal Archief.','Zeker: Ter Borch was in Münster; zijn zelfportret tussen de toeschouwers is waarschijnlijk.']};

/* ===== Les 5 — Pruikentijd en Verlichting ===== */
R[4]={q:[
 Q(IN('he1','Loquebantur omnes (uit de NELRI-reeks)','Cornelis Troost','1740','Mauritshuis, Den Haag'),'Steeds luider',
  'Vijf taferelen tonen heren die steeds dronkener worden. Dit is nummer drie: “Loquebantur omnes”, iedereen praat door elkaar. Met welke Engelse kunstenaar wordt Troost vaak vergeleken?',
  ['Thomas Gainsborough','William Hogarth','Joshua Reynolds'],1,
  X('heren met pruiken aan tafel, rood aangelopen, pratend en gebarend tussen glazen en pijpen.','Troost heet de <b>Hollandse Hogarth</b>: net als Hogarth vertelt hij met humor een verhaal in een <b>reeks</b>, met een moraal. De beginletters van de vijf Latijnse onderschriften vormen het woord NELRI.','Zeker voor de reeks; de vergelijking met Hogarth is van latere kunsthistorici.')),
 Q(IN('he2','Stilleven met bloemen','Rachel Ruysch','ca. 1700–1720'),'Een vrouw aan het hof',
  'Rachel Ruysch was een van de best betaalde schilders van haar tijd. Wat maakte haar loopbaan bijzonder?',
  ['Zij was de eerste vrouw in het Haarlemse gilde','Zij werd lid van de Franse academie','Zij werd hofschilder in Düsseldorf'],2,
  X('een boeket vol kronkelende stelen, insecten en een donkere achtergrond.','Ruysch (1664–1750) werd in 1708 <b>hofschilder</b> van de keurvorst in Düsseldorf, en voedde daarnaast tien kinderen op. Ze was de dochter van de anatoom en verzamelaar Frederik Ruysch. De eerste vrouw in het Haarlemse gilde was Judith Leyster.','Zeker: haar benoeming en prijzen zijn gedocumenteerd.')),
 Q(IN('he3','Stilleven met bloemen en vruchten','Jan van Huysum','ca. 1715'),'De duurste schilder',
  'Een overdadig boeket met druiven, perziken en insecten. Jan van Huysum werd er schatrijk mee. Hoe beschermde hij zijn succes?',
  ['Hij liet elk werk door een notaris keuren','Hij hield zijn atelier en techniek geheim','Hij verkocht alleen aan koningen en vorsten'],1,
  X('bloemen uit verschillende seizoenen tegelijk, glanzende vruchten, een tulp bovenin, druppels en insecten.','Van Huysum was in zijn tijd de <b>duurste schilder van Europa</b>. Volgens de verhalen liet hij niemand in zijn atelier, uit angst dat ze zijn geheimen zouden stelen. Bloemen uit alle seizoenen samen konden nooit echt tegelijk bloeien: een samengesteld ideaal.','Het geheimhouden is een overlevering van zijn biograaf Van Gool; zijn prijzen zijn wel gedocumenteerd.')),
 Q(IN('he4','De kunstgalerij van Jan Gildemeester','Adriaan de Lelie','1794–1795'),'Kijken en praten',
  'Heren in pruiken en lange jassen bekijken een zaal vol schilderijen, tot aan het plafond. Wat laat dit werk zien over de late 18e eeuw?',
  ['Dat de eerste openbare musea opengingen','Dat kunst vooral op veilingen werd gekocht','Dat kunst verzamelen een deftige bezigheid werd'],2,
  X('een hoge zaal met schilderijen dicht naast en boven elkaar, heren die kijken, wijzen en praten.','De Amsterdamse koopman <b>Jan Gildemeester</b> had een van de grootste verzamelingen van zijn tijd. Bezoekers kwamen kijken en praten: <b>kennerschap</b> werd een deftige bezigheid. Kort daarna, in 1795, vielen de Fransen binnen.','Zeker: de collectie en de bezoekers zijn bekend, en veel schilderijen aan de wand zijn herkend.')),
 Q(IN('he5','De Ovale Zaal van Teylers Museum','Wybrand Hendriks','ca. 1800–1820','Teylers Museum, Haarlem'),'Kennis voor iedereen',
  'Een lichte, ovale zaal vol vitrines met fossielen, mineralen en instrumenten. Wat is er bijzonder aan dit museum?',
  ['Het eerste natuurmuseum ter wereld','Het oudste museum van Nederland','Het oudste kunstmuseum van Europa'],1,
  X('een ovale zaal met een bovenlicht, vitrines, kasten en een paar bezoekers.','De Haarlemse koopman Pieter Teyler liet geld na voor kunst en wetenschap. In 1784 ging <b>Teylers Museum</b> open: het oudste museum van Nederland. De mix van kunst, natuur en techniek is typisch voor de <b>Verlichting</b>, die geloofde in kennis en rede.','Zeker voor de opening in 1784. Het Kunstkammer-idee was ouder, maar dit was het eerste museumgebouw.')),
 CMP(IN('hm_ruysch','Bloemstilleven op een marmeren tafel','Rachel Ruysch','1716','Mauritshuis, Den Haag'),'Welke eeuw?','Welk van deze vier stillevens is al uit de <b>18e eeuw</b>?',['g5a','rb4','q1'],
  ['Ruysch’ bloemen, 1716','Kalfs citroen, ca. 1663','Claesz’ pastei, 1627'],0,
  X('een los, zwierig boeket met kronkelende stelen en een S-vorm, licht tegen een donkere achtergrond.','In de 18e eeuw worden bloemstukken <b>lichter en zwieriger</b>, met golvende lijnen. Kalf (ca. 1663) maakt een pronkstilleven met glanzend zilver en porselein, Claesz (1627) een sober, bijna grijs banketje, Gysbrechts een vanitas.','Zeker: alle vier zijn gedateerd of goed te dateren.')),
 PAIR(IN('he3','','','',''),[0,1,2,4],{0:'De Hollandse Hogarth',1:'Hofschilder in Düsseldorf',2:'De duurste schilder van Europa',4:'Het oudste museum van Nederland'},null,
  '<b>Troost</b>: de Hollandse Hogarth. <b>Ruysch</b>: hofschilder in Düsseldorf. <b>Van Huysum</b>: de duurste van Europa. <b>Hendriks</b>: Teylers Museum.')
],
big:null,fmt:{q:['abc','abc','tap','tf','abc','cmp','pair'],b:['abc','tf','tap','abc','tf'],
 qtap:{2:{x:32,y:15,r:7,boxes:[[22,5,43,27]],p:'Bovenin staat een bloem die een eeuw eerder een fortuin kostte: de gevlamde <b>tulp</b>. Tik erop.'}},
 btap:{2:{x:94,y:67,r:7,boxes:[[86,52,100,82]],p:'Waar ontvangt de moeder na de bevalling haar <b>kraambezoek</b>? Tik op die kamer.'}}},
pins:null,zek:['Zeker: de kosten en de eigenares zijn gedocumenteerd.','Zeker: het linnen en de kamers zijn uniek bewaard gebleven.','Zeker: de kraamkamer is herkenbaar aan bed en theeservies.','Zeker voor de inrichting; de muurschilderingen zijn van echte schilders.','Zeker: het huis is een van de best bewaarde van zijn soort.']};

/* ===== Les 6 — Koninkrijk en Haagse School ===== */
R[5]={q:[
 Q(IN('hf1','Portret van koning Willem I','Joseph Paelinck','1819'),'Een koning voor twee landen',
  'Een man in uniform met hermelijnen mantel. In 1815 werd hij de eerste koning der Nederlanden. Welk gebied hoorde toen óók bij zijn koninkrijk?',
  ['Het hertogdom Kleef','Het huidige België','Oost-Friesland rond Emden'],1,
  X('een staande man in uniform met een hermelijnen mantel, een kroon en een scepter naast zich.','Na de val van Napoleon werd Willem I koning van het <b>Verenigd Koninkrijk der Nederlanden</b>, mét het huidige België. In 1830 scheurde België zich af. De schilder, Paelinck, kwam zelf uit Gent. De hermelijn toont vorstelijke waardigheid.','Zeker: zo bepaalde het Congres van Wenen in 1815.')),
 Q(IN('hf2','Winterlandschap','Barend Cornelis Koekkoek','1837'),'Terug naar de Gouden Eeuw',
  'Knoestige bomen, een gloeiende lucht en kleine figuurtjes in de sneeuw. Op wie grepen Nederlandse romantische landschapschilders terug?',
  ['Op de Engelse schilder Turner','Op de Franse academie in Parijs','Op Ruisdael en Hobbema'],2,
  X('oude bomen, ijs, een dramatische lucht en piepkleine mensen.','De <b>romantiek</b> zocht gevoel en drama in de natuur. Het jonge koninkrijk zocht ook een eigen identiteit, en vond die in de glorie van de <b>Gouden Eeuw</b>: Koekkoek bouwde voort op Ruisdael en Hobbema, maar maakte alles gladder en theatraler.','Zeker: Koekkoek schreef zelf over zijn bewondering voor de oude meesters.')),
 Q(IN('hf3','Alleen op de wereld','Jozef Israëls','1878'),'Stemming en medeleven',
  'Een man zit verslagen naast een bed in een donkere, armoedige kamer; zijn vrouw is net gestorven. Wat wilde Israëls met zulke taferelen?',
  ['Het harde leven tonen, met medeleven','De deugd van hard werken prijzen','De welvaart van het land laten zien'],0,
  X('een donkere kamer, een bed, een zittende man met gebogen hoofd, alles in grijze tonen.','<b>Jozef Israëls</b>, de bekendste figuurschilder van de Haagse School, schilderde vissers, armen en rouwenden. Geen pronk, maar <b>stemming en medeleven</b>. De jonge Van Gogh keek vol ontzag naar zijn werk.','Zeker voor het onderwerp; de titel is van Israëls zelf.')),
 Q(IN('hf4','Panorama Mesdag','Hendrik Willem Mesdag','1881','Panorama Mesdag, Den Haag'),'Virtual reality van 1881',
  'Je staat midden in een rond schilderij van 120 meter lang en ziet het strand, de zee en het dorp Scheveningen om je heen. Wie hielp Mesdag NIET bij het schilderen?',
  ['Zijn vrouw Sientje Mesdag-van Houten','De jonge George Hendrik Breitner','De jonge Vincent van Gogh'],2,
  X('een rond doek rondom de kijker, met duinen, strand, schepen en het dorp.','Een <b>panorama</b> was de virtual reality van de 19e eeuw. Mesdag schilderde het met zijn vrouw <b>Sientje</b>, Théophile de Bock en de jonge <b>Breitner</b>. Van Gogh woonde toen wel in Den Haag, maar hielp niet mee.','Zeker: het is het oudste panorama ter wereld dat nog op zijn oorspronkelijke plek hangt.')),
 Q(IN('hf5','Ochtendrit langs het strand','Anton Mauve','1876'),'De grijze school',
  'Ruiters op het strand in een zilvergrijze nevel. Waarom heette de Haagse School ook wel de ‘grijze school’?',
  ['Om de grijze Hollandse lucht en het licht','Omdat ze vooral met houtskool werkten','Omdat ze alleen ’s winters buiten werkten'],0,
  X('paarden en ruiters op een breed strand, alles in zachte grijze en zilverige tonen.','De schilders van de <b>Haagse School</b> (ca. 1860–1900), zoals Mauve, Mesdag, de broers Maris en Israëls, werkten buiten, net als de Franse impressionisten, maar in <b>zachte grijstinten</b>. Mauve was familie van Van Gogh en gaf hem zijn eerste schilderlessen.','Zeker voor de bijnaam en de lessen aan Van Gogh.')),
 CMP(NI('hg_maris'),'Haags grijs','Welk van deze vier werken hoort bij de <b>Haagse School</b>?',['oc5','ix_clichy','ob4'],
  ['Willem Maris’ koe, ca. 1890','Cuyps rivier, ca. 1645','Breitners paarden, 1893'],0,
  X('een koe bij een sloot, losse toets, zacht zilverig licht, waterplanten en weerspiegeling.','<b>Willem Maris</b> schilderde bijna alleen koeien en eenden, in licht en lucht: “ik schilder geen koeien, ik schilder licht”, zei hij. Cuyp is 17e-eeuws en gladder, Breitner (1893) Amsterdams en ruwer, Van Gogh (1887) Parijs en fel.','Zeker: Maris is een kernfiguur van de Haagse School.')),
 PAIR(IN('hf4','','','',''),[0,2,3,4],{0:'Koning van Noord en Zuid',2:'Stemming en medeleven',3:'Rondom de kijker geschilderd',4:'Zilvergrijs Hollands licht'},null,
  '<b>Willem I</b>: koning van Noord én Zuid. <b>Israëls</b>: stemming en medeleven. <b>Mesdag</b>: het panorama. <b>Mauve</b>: de grijze school.')
],
big:null,fmt:{q:['abc','tf','abc','abc','tf','cmp','pair'],b:['abc','tap','abc','tf','abc'],qtap:{},
 btap:{1:{x:25,y:67,r:8,boxes:[[16,56,34,78]],p:'De gewonde <b>kroonprins</b> wordt weggedragen. Tik op hem.'}}},
pins:null,zek:['Zeker: Pieneman tekende Wellington naar het leven.','Zeker: het werk werd besteld voor het koningshuis.','Zeker: zo’n adelaar was een symbool van het keizerlijke leger.','Zeker voor de cijfers; de “verzachting” is een lezing.','Zeker: het is het grootste schilderij van het Rijksmuseum.']};

/* ===== Les 7 — Van Gogh en het fin de siècle ===== */
R[6]={q:[
 Q(IN('hg1','Zonnebloemen','Vincent van Gogh','1888','National Gallery, Londen'),'Voor een vriend',
  'Een vaas vol zonnebloemen: bloeiend, verwelkend, vol zaden. Voor wie schilderde Van Gogh deze reeks in Arles?',
  ['Voor een tentoonstelling in Parijs','Voor de kamer van Paul Gauguin','Voor de bruiloft van zijn broer Theo'],1,
  X('gele zonnebloemen in alle stadia, van vol in bloei tot uitgebloeid, in een gele vaas tegen een gele muur.','Van Gogh droomde van een <b>kunstenaarshuis</b> in Arles en schilderde de zonnebloemen om de kamer van <b>Gauguin</b> te versieren. Geel was voor hem de kleur van licht en hoop. De verwelkende bloemen maken er ook een moderne <b>vanitas</b> van.','Zeker voor Gauguin, uit zijn brieven. De vanitas-lezing is een interpretatie.')),
 Q(IN('hgB','De aardappeleters','Vincent van Gogh','1885','Van Gogh Museum, Amsterdam'),'Eerlijk verdiend',
  'Een boerengezin eet aardappels bij een olielamp, met grove handen en ruwe gezichten. Wat wilde Van Gogh volgens zijn brieven laten zien?',
  ['Dat het platteland arm en ongezond was','Dat zij hun eten eerlijk verdiend hadden','Dat de kerk het volk arm hield'],1,
  X('vijf mensen rond een tafel, een schaal aardappels, koffie, een lamp en een prentje aan de muur, alles in donkere bruintinten.','Van Gogh schreef dat hij wilde laten voelen dat deze mensen “met diezelfde handen die zij in de schotel steken, zelf de aarde hebben omgespit”: ze hadden hun eten <b>eerlijk verdiend</b>. Hij schilderde het in 1885 in <b>Nuenen</b>, nog vóór Parijs.','Zeker: het staat letterlijk in zijn brief aan Theo van april 1885.')),
 Q(IN('hg3','De drie bruiden (detail)','Jan Toorop','1893','Kröller-Müller Museum, Otterlo'),'Drie bruiden',
  'Golvende lijnen, slanke figuren met lang haar, een bruid in het wit met een sluier. Bij welke stroming hoort Toorop met dit werk?',
  ['Het symbolisme','Het impressionisme','Het realisme'],0,
  X('lange, golvende lijnen van haar en gewaden, bleke gezichten en een sluier, bijna zonder diepte.','Toorop (1858–1928), geboren op Java, was een hoofdfiguur van het <b>symbolisme</b>: kunst over ideeën en gevoelens, niet over wat je ziet. In het hele werk staat een hemelse bruid tussen een geestelijke en een helse bruid. Zijn lijnen beïnvloedden de <b>art nouveau</b>.','Zeker voor de stroming; de precieze betekenis van elke figuur gaf Toorop zelf maar half prijs.')),
 Q(IN('hg4','De slaapkamer','Vincent van Gogh','1888','Van Gogh Museum, Amsterdam'),'Absolute rust',
  'Een eenvoudige kamer met een bed, twee stoelen en felle kleuren. Wat moest dit schilderij volgens Van Gogh zelf uitdrukken?',
  ['Rust en slaap voor de geest','Zijn eenzaamheid en armoede','Zijn verlangen naar Nuenen'],0,
  X('een geel bed, twee stoelen, blauwe muren, een scheef perspectief en schilderijen aan de wand.','Van Gogh schreef Theo dat de kamer “absolute <b>rust</b>” moest uitdrukken, door de kleuren. Het scheve perspectief en de platte vlakken komen uit <b>Japanse prenten</b>. Aan de muur hangen zijn eigen portretten en landschappen.','Zeker voor de bedoeling, uit zijn brief. Dat de twee stoelen op verlangen naar gezelschap wijzen, is een lezing.')),
 Q(IN('hg5','Avond (De rode boom)','Piet Mondriaan','1908–1910','Kunstmuseum Den Haag'),'Vóór de lijnen',
  'Een boom in vurig rood tegen een diepblauwe lucht. Van wie is dit vroege werk, dat later wereldberoemd werd om heel iets anders?',
  ['Kees van Dongen','Piet Mondriaan','Jan Sluijters'],1,
  X('een kronkelende boom in rood, met takken als vlammen, tegen een blauwe lucht.','Ja, dit is <b>Mondriaan</b>. Rond 1908 schilderde hij bomen, molens en duinen in felle, expressieve kleuren, met rood en blauw al als hoofdkleuren. Daarna vereenvoudigde hij de boom stap voor stap tot alleen lijnen overbleven.','Zeker: het werk is gesigneerd en goed gedocumenteerd.')),
 CMP(NI('hg_vgdorp'),'Nog in Nederland','Welk van deze vier werken schilderde Van Gogh nog <b>in Nederland</b>, vóór hij naar Parijs ging?',['hg_vgzelf','hg_vgkoren','vb1'],
  ['Boerendorp in de avond, 1884','Zelfportret, 1887','Het Gele Huis, 1888'],0,
  X('een donker dorp onder een avondlucht, in bruine en groene tonen.','In <b>Nuenen</b> (1883–1885) schilderde Van Gogh donker, zoals de Haagse School. Pas in <b>Parijs</b> (1886–1888) leerde hij van de impressionisten felle kleuren en losse streepjes. Het zelfportret is uit Parijs, het korenveld en het Gele Huis uit 1888.','Zeker: alle vier zijn gedateerd.')),
 PAIR(IN('hg1','','','',''),[0,1,3,4],{0:'Geel voor de kamer van Gauguin',1:'Eerlijk verdiend eten',3:'Rust door kleur',4:'Mondriaan vóór de abstractie'},null,
  '<b>Zonnebloemen</b>: voor Gauguin. <b>Aardappeleters</b>: eerlijk verdiend. <b>Slaapkamer</b>: rust. <b>Rode boom</b>: de jonge Mondriaan.')
],
big:{img:'hg_singel',t:NEW.hg_singel[0],a:NEW.hg_singel[1],y:NEW.hg_singel[2],where:RM,s:'',
 intro:'Amsterdam, 1898: een winterdag op een brug, vol voorbijgangers. Breitner wilde het moderne stadsleven vangen, alsof hij een foto maakte. Tik op het schilderij om het groter te zien.',
 story:'<p>George Hendrik Breitner (1857–1923) begon in Den Haag, maar trok naar Amsterdam: daar zag hij het <b>moderne leven</b>. Hij fotografeerde zelf veel en gebruikte zijn foto’s als geheugensteun.</p><p>Rond 1900 groeit Amsterdam explosief: trams, winkels, nieuwe wijken. In de laatste les zie je hoe kunstenaars daarna de stap naar de <b>abstractie</b> zetten.</p>',
 details:[
 D('Vooraan loopt een vrouw in een oranje cape van ons weg. Ze is half afgesneden door de rand.','Waar doet die afgesneden compositie aan denken?',['Aan een schets die nooit af is gekomen','Aan een momentopname met een camera','Aan een raam waar je doorheen kijkt'],1,
  X('een grote oranje rug vooraan, alleen half in beeld, en mensen die het beeld in en uit lopen.','Breitner had een eigen <b>camera</b> en fotografeerde de straten van Amsterdam. Zijn schilderijen hebben daardoor iets van een <b>momentopname</b>: figuren worden afgesneden, niemand poseert.','Zeker: honderden van zijn foto’s zijn bewaard, ook van deze plek.')),
 D('Een jonge vrouw in het zwart wandelt met een kind aan de hand de brug over.','Wie schilderde Breitner hier, in plaats van helden of heiligen?',['Gewone Amsterdammers op straat','Leden van het koninklijk huis','Modellen van de kunstacademie'],0,
  X('een vrouw in een lange zwarte jas, een kind met een rode muts, en voorbijgangers met hoeden.','Breitner wilde de <b>schilder van het volk</b> zijn: arbeiders, dienstmeisjes, wandelaars. Geen verhaal, geen moraal, maar het leven zoals het voorbijkomt.','Zeker voor zijn onderwerpen. Wie de vrouw is, weten we niet zeker.')),
 D('Aan de gevel van het hoekpand hangen grote borden met letters.','Wat vertellen die borden over Amsterdam rond 1898?',['De stad stond vol kroegen en cafés','De stad hing vol verkiezingsaffiches','De stad werd een moderne winkelstad'],2,
  X('grote borden met reclameletters aan de gevel.','Rond 1900 werd Amsterdam een <b>moderne stad</b>, met winkels, reclame en drukte. Breitner schildert die nieuwe wereld: geen stille gracht zoals bij Van der Heyden, maar handel en beweging.','Zeker voor de reclameborden; de precieze tekst is niet goed leesbaar.')),
 D('Sneeuw, modder en mensen zijn met brede, snelle streken geschilderd.','Bij welke stroming hoort Breitner?',['De Haagse School','Het Amsterdams impressionisme','Het symbolisme'],1,
  X('losse, brede streken, weinig details, alles in grijs, bruin en oranje.','Breitner is de belangrijkste schilder van het <b>Amsterdams impressionisme</b>, samen met Isaac Israëls. Ze schilderden het drukke stadsleven, met een ruwere toets dan de stille, grijze <b>Haagse School</b>.','Zeker: zo wordt hij in de kunstgeschiedenis ingedeeld.')),
 D('Op de achtergrond staan statige panden aan het Singel, vlak bij het Paleis op de Dam.','Waarom koos Breitner juist zo’n drukke plek?',['Hier zag hij het moderne leven bewegen','Hier woonde zijn belangrijkste opdrachtgever','Hier was het licht het mooist voor portretten'],0,
  X('een brug, een drukke straat en grachtenpanden met besneeuwde daken.','Breitner zocht plekken waar de <b>stad bewoog</b>: bruggen, pleinen, bouwputten. Hij schilderde het weer, de sneeuw en de mensen alsof je er zelf staat.','Zeker voor de plek: de Singelbrug bij de Paleisstraat.'))]},
fmt:{q:['abc','tf','abc','tap','abc','cmp','pair'],b:['abc','tf','tap','abc','tf'],
 qtap:{3:{x:50,y:17,r:7,boxes:[[42,7,57,29],[62,0,80,15],[72,13,87,27]],p:'Van Gogh hing ook <b>eigen werk</b> in zijn kamer. Tik op een schilderij aan de muur.'}},
 btap:{2:{x:51,y:30,r:7,boxes:[[43,22,58,39]],p:'Waar zie je dat dit een moderne <b>winkelstraat</b> is? Tik erop.'}}},
pins:{0:{x:58,y:76,l:''},1:{x:32,y:62,l:''},2:{x:51,y:30,l:''},3:{x:18,y:74,l:''},4:{x:85,y:20,l:''}}};

/* ===== Les 8 — De Stijl en de moderne kunst ===== */
R[7]={q:[
 Q(IN('hh1','De grijze boom','Piet Mondriaan','1911','Kunstmuseum Den Haag'),'De boom verdwijnt',
  'Mondriaan in 1911, net terug van zijn eerste kennismaking met het kubisme. Wat blijft in De grijze boom nog herkenbaar?',
  ['Een volledig rechthoekig raster','De vertakking van stam en takken','De kleuren rood, geel en blauw'],1,
  X('gebogen grijze en zwarte lijnen op een lichte achtergrond, in de vorm van een boom.','De takken zijn nog herkenbaar als <b>gebogen lijnen</b>. Mondriaan zag in Amsterdam werk van Picasso en Braque, het <b>kubisme</b>, en begon de boom te ontleden. Het strakke raster en de primaire kleuren kwamen pas na 1917.','Zeker: het werk is gedateerd 1911.')),
 Q(IN('hh2','Compositie met rood, geel en blauw','Piet Mondriaan','1930','Kunsthaus Zürich'),'Nieuwe beelding',
  'Zwarte lijnen, wit, en vlakken in rood, geel en blauw. Waarom gebruikte Mondriaan alleen deze kleuren en rechte lijnen?',
  ['Als eerbetoon aan glas-in-loodramen','Voor een beeldtaal die overal geldt','Omdat hij de driekleur wilde eren'],1,
  X('een groot rood vlak, kleine vlakken geel en blauw, dikke zwarte lijnen en wit.','Mondriaan noemde dit <b>nieuwe beelding</b> (neoplasticisme): met alleen primaire kleuren en horizontale en verticale lijnen zocht hij een <b>evenwicht</b> dat overal en voor iedereen zou gelden. In 1917 richtte hij met Theo van Doesburg het tijdschrift <i>De Stijl</i> op.','Zeker: Mondriaan schreef er zelf uitvoerig over.')),
 Q(IN('hh3','Contra-compositie V','Theo van Doesburg','1924','Stedelijk Museum, Amsterdam'),'Een ruzie om een lijn',
  'De vlakken staan hier ineens schuin. Waarom leidde dat tot ruzie tussen Van Doesburg en Mondriaan?',
  ['Van Doesburg wilde terug naar figuratie','Mondriaan wilde alleen horizontaal en verticaal','Mondriaan wilde ook grijs en zwart weglaten'],1,
  X('grote kleurvlakken die schuin staan, als een ruit, met zwart en wit.','Van Doesburg bracht rond 1924 de <b>diagonaal</b> in zijn werk, voor meer beweging. Voor Mondriaan was dat verraad aan rust en evenwicht. Hij verliet <i>De Stijl</i>: een ruzie over een lijn.','Zeker voor de breuk; dat het alleen om de diagonaal ging, is een vereenvoudiging: er speelden ook persoonlijke spanningen.')),
 Q(IN('hh4','Compositie nr. 23','Jacoba van Heemskerck','ca. 1915'),'Vergeten en herontdekt',
  'Felle kleurvlakken en zwarte lijnen, als glas-in-lood. De maker exposeerde bij de Berlijnse galerie Der Sturm. Wie was zij?',
  ['Charley Toorop','Lou Loeber','Jacoba van Heemskerck'],2,
  X('scherpe vlakken in rood, blauw en geel, gescheiden door zwarte lijnen.','<b>Jacoba van Heemskerck</b> (1876–1923) was rond 1914 een van de radicaalste kunstenaars van Nederland. Ze exposeerde bij <b>Der Sturm</b> in Berlijn, het centrum van het expressionisme, en ontwierp glas-in-lood. Lang werd ze vergeten, nu wordt ze herontdekt.','Zeker: haar tentoonstellingen bij Der Sturm zijn gedocumenteerd.')),
 Q(IN('hh5','Broadway Boogie Woogie','Piet Mondriaan','1942–1943','Museum of Modern Art, New York'),'Na Mondriaan',
  'Mondriaans New Yorkse werk werd een icoon van modern design. Welke Nederlandse beweging uit 1948 koos juist het tegendeel: spontaan, kinderlijk en wild?',
  ['De Haagse School van Mesdag','CoBrA, met Karel Appel','Het magisch realisme van Willink'],1,
  X('een raster van gele lijnen vol kleine blokjes rood, blauw en grijs, als een stadsplattegrond.','Na de oorlog wilde <b>CoBrA</b> (Kopenhagen, Brussel, Amsterdam) juist vrijheid: felle kleuren, kinderlijke figuren, geen regels. Tegelijk werd Mondriaans stijl een icoon van <b>design</b>, tot een jurk van Yves Saint Laurent (1965) toe.','Zeker: CoBrA werd in november 1948 in Parijs opgericht.')),
 CMP(IN('nkj41','Compositie met rood, geel, blauw en zwart','Piet Mondriaan','1921','Kunstmuseum Den Haag'),'Echt De Stijl','Welk van deze vier werken is echt <b>De Stijl</b>?',['kc5','hg5','ki_farm'],
  ['Compositie met rood, geel, blauw en zwart, 1921','Pier en oceaan, 1915','Boerderij bij Duivendrecht, 1916'],0,
  X('rechte zwarte lijnen, alleen horizontaal en verticaal, en vlakken in primaire kleuren.','Pas vanaf 1917–1921 schilderde Mondriaan zijn bekende <b>De Stijl</b>-composities. <i>Pier en oceaan</i> (1915) bestaat nog uit plusjes en minnetjes, de rode boom en de boerderij zijn figuratief.','Zeker: alle vier zijn gedateerd.')),
 PAIR(IN('hh2','','','',''),[1,2,3,4],{1:'Alleen rechte lijnen en primaire kleuren',2:'Ruzie om de diagonaal',3:'Exposeerde bij Der Sturm',4:'Jazz en lichtjes van New York'},null,
  '<b>Compositie 1930</b>: nieuwe beelding. <b>Van Doesburg</b>: de diagonaal. <b>Van Heemskerck</b>: Der Sturm. <b>Broadway Boogie Woogie</b>: New York.')
],
big:null,fmt:{q:['abc','tf','abc','abc','abc','cmp','pair'],b:['tap','abc','tf','abc','abc'],qtap:{},
 btap:{0:{x:50,y:8,r:7,boxes:[[42,0,58,15]],p:'Het doek hangt niet recht maar op een <b>punt</b>. Tik op de bovenste punt.'}}},
pins:{0:{x:50,y:8,l:''},1:{x:50,y:50,l:''},2:{x:40,y:40,l:''},3:{x:62,y:60,l:''},4:{x:50,y:85,l:''}},
zek:['Zeker: Mondriaan schilderde meer ruitvormige doeken.','Zeker: hij schreef over boogiewoogie en New York.','Zeker: de plakbandstukjes zitten er nog op.','Zeker voor de oorlog; de titel kreeg het werk na zijn dood van vrienden.','Zeker: De Nederlandsche Bank schonk het in 1998 aan de Staat.']};

/* bestaande meesterwerken (les 3–6, 8): uitleg in Zichtbaar/Lezing/Zekerheid */
function zlz(B,zek){ if(!B||!zek) return; B.details.forEach((d,i)=>{ if(/<b>Zichtbaar:<\/b>/.test(d.e||'')) return; const z=String(d.d||'').replace(/\.$/,'').replace(/^./,c=>c.toLowerCase()); d.e=X(z+'.',d.e,zek[i]||'Zeker.'); }); }

/* eindtoets: tien zelfgemaakte, pittige vragen */
function finHG(){ const M=k=>kgcMeta(k), sh=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
 const A=(img,p,o,e)=>{ const good=o[0], s=sh(o.slice()); return {k:'abc',img,meta:M(img),p,o:s,c:s.indexOf(good),e}; };
 const T=(img,p,tr,e)=>({k:'tf',img,meta:M(img),p:'Stelling: '+p,o:['Waar','Niet waar'],c:tr?0:1,e});
 const C=(ok,oth,p,e)=>{ const imgs=sh([{m:M(ok),ok:1},...oth.map(k=>({m:M(k)}))]); return {k:'cmp',imgs,p,c:imgs.findIndex(z=>z.ok),e}; };
 return [
  A('ra_fhfam','Deze stadhouder stierf in 1647, een jaar voor de Vrede van Munster. Zijn weduwe liet daarna een zaal vol schilderijen voor hem maken. Wie is hij?',['Frederik Hendrik','Maurits van Nassau','Willem II'],'Het is <b>Frederik Hendrik</b>, met Amalia van Solms en hun dochters. Na zijn dood liet Amalia de <b>Oranjezaal</b> in Huis ten Bosch beschilderen. Maurits stierf in 1625, Willem II in 1650.'),
  C('hB',['q1','wm_claesz','rb4'],'Welk van deze vier is een <b>pronkstilleven</b>, vol kostbare spullen uit de wereldhandel?','Willem Kalf (1669): <b>Chinees porselein</b>, een Venetiaans glas en een Perzisch tapijt. Pure wereldhandel. De andere drie zijn een vanitas en sobere banketjes.'),
  T('hm_aver','Avercamp schilderde zijn ijsvermaak in een tijd met strengere winters dan nu.',true,'Waar: het begin van de 17e eeuw viel in de <b>Kleine IJstijd</b>. Rivieren en grachten vroren vaak dicht. Avercamp, doofstom, heette “de Stomme van Kampen”.'),
  A('ma2','De schilder van dit vogeltje kwam in 1654 op 32-jarige leeftijd om bij een ramp in Delft. Welke ramp?',['De ontploffing van het kruitmagazijn','Een grote stadsbrand rond de Markt','Een pestepidemie in de binnenstad'],'Carel Fabritius stierf bij de <b>Delftse donderslag</b>: het kruitmagazijn ontplofte en verwoestte een deel van de stad. Het puttertje is een van zijn weinige bewaarde werken.'),
  C('hk_cuyp',['ob4','hm_cuyp','hg_maris'],'Op welk werk zie je de <b>VOC</b> terug?','Aelbert Cuyp schilderde een <b>opperkoopman van de VOC</b> met zijn vrouw, met op de achtergrond de rede van <b>Batavia</b>. Cuyp zelf is nooit in Azië geweest.'),
  A('ra_amalia','Amalia van Solms bouwde na de dood van haar man een paleis met een beroemde koepelzaal. Hoe heet dat paleis?',['Huis ten Bosch','Paleis Het Loo','Paleis Soestdijk'],'<b>Huis ten Bosch</b> in Den Haag, gebouwd vanaf 1645. Het Loo is van Willem III (vanaf 1684), Soestdijk werd pas later een koninklijk paleis.'),
  T('oc5','Breitner schilderde liever het drukke stadsleven dan de stille duinen van de Haagse School.',true,'Waar: Breitner trok in 1886 naar Amsterdam. Hij wilde de <b>schilder van het volk</b> zijn: paarden, arbeiders, bouwputten en drukke straten.'),
  A('nq_rijks','Koning Willem III weigerde het nieuwe Rijksmuseum (1885) te openen. Wat vond hij ervan?',['Het leek te katholiek, als een klooster','Het was te klein voor de Nachtwacht','Het stond buiten de stad, in de polder'],'Architect Pierre Cuypers was <b>katholiek</b> en bouwde in neogotische stijl. Voor de protestantse koning leek het op een <b>klooster</b>: hij zette er naar verluidt nooit een voet in.'),
  C('hm_seren',['h3c','hm_drink','hm_jong'],'Welk werk is van <b>Judith Leyster</b>, de eerste vrouw met een eigen atelier in het Haarlemse gilde?','<b>De serenade</b> (1629). Leyster werkte in de losse stijl van Frans Hals; haar werk werd lang aan hem toegeschreven. Pas in 1893 herkende men haar monogram: JL met een ster.'),
  T('bq_maurits','Het Mauritshuis werd gebouwd voor stadhouder Maurits van Nassau.',false,'Niet waar: het Mauritshuis (1633–1644) werd gebouwd voor <b>Johan Maurits van Nassau-Siegen</b>, gouverneur van Nederlands-Brazilië. Stadhouder Maurits was toen al dood.')
 ]; }
window.HG2FIN=finHG; const _fb=window.finQzBuild||finQzBuild;
window.finQzBuild=finQzBuild=function(t){ if(t==='hg__old'){ try{ return {items:finHG(),i:0,a:null,sc:0}; }catch(e){ console.warn('finHG',e); } } return _fb.apply(this,arguments); };

function apply(){ try{ const T=TRACKS.hg; if(!T) return; FMT_T.hg=FMT_T.hg||{}; window.HG2FMT=window.HG2FMT||{}; window.HG2PINS=window.HG2PINS||{};
 const SRC=(typeof HG_ROUNDS!=='undefined')?HG_ROUNDS:T.rounds;
 R.forEach((N,r)=>{ const O=SRC[r]; if(!O) return;
  O.q=JSON.parse(JSON.stringify(N.q));
  if(N.big) O.big=JSON.parse(JSON.stringify(N.big)); else if(!O.__zlz){ zlz(O.big,N.zek); O.__zlz=1; }
  window.HG2FMT[r]=JSON.parse(JSON.stringify(N.fmt));
  if(N.pins&&O.big) window.HG2PINS[O.big.img]=N.pins; });
 try{ window.hg3Build&&hg3Build(); }catch(e){ console.warn('hg3',e); }
 window._IMGM=null; try{ FMT_SEQ_RESET(); }catch(e){}
}catch(e){ console.warn('hg2',e); } }
apply(); addEventListener('load',()=>setTimeout(apply,1300));
{ const _s=setTrack; setTrack=function(){ const r=_s.apply(this,arguments); apply(); return r; }; window.setTrack=setTrack; }
}catch(e){ console.warn('hg2 init',e); } })();
