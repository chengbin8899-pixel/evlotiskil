(()=>{
const menu=document.querySelector('#ev-world details'),summary=menu.querySelector('summary'),links=[...menu.querySelectorAll('a')];
const url=new URL(location.href),key='ev-silk-language';
let lang=url.searchParams.get('lang');
try{lang=lang||localStorage.getItem(key)}catch{}
const chosen=links.find(a=>a.lang===lang)||links[0];
lang=chosen.lang;
try{localStorage.setItem(key,lang)}catch{}
for(const a of links){
 const target=new URL(url);target.searchParams.set('lang',a.lang);a.href=target.href;
 if(a===chosen)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
}
summary.lastChild.nodeValue=chosen.textContent+' ▾';
summary.setAttribute('aria-label','Language / '+chosen.textContent);
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;summary.focus()}});
const form=document.querySelector('#brief-form');
const rows={
en:'Collection|Private Label|Buyer Guides|Blog|About|Build a brief|Home|Silk Scarves|Silk Sleep Mask|Silk Shawl|Custom silk accessories|for your brand.|Explore the collection|Request sample or quote|Quote|Email|Call|Build a project brief|Product|Choose a product|Estimated quantity|Destination market|Project requirements|Generate brief|Your brief|Copy text|Download .txt|Email this brief|Private-label & wholesale|Silk accessories|Style code|Reference size|Fabric to discuss|Build option|Custom details|Photo source|Reference photos',
de:'Kollektion|Eigenmarke|Einkaufsratgeber|Blog|Über uns|Anfrage erstellen|Startseite|Seidentücher|Seidenschlafmaske|Seidenschal|Seidenaccessoires|für Ihre Marke.|Kollektion ansehen|Muster oder Angebot anfragen|Anfrage|E-Mail|Anrufen|Projektanfrage erstellen|Produkt|Produkt wählen|Geschätzte Menge|Zielmarkt|Anforderungen|Anfrage generieren|Ihre Anfrage|Text kopieren|.txt herunterladen|Per E-Mail senden|Eigenmarken & Großhandel|Seidenaccessoires|Modellnummer|Referenzgröße|Stoffauswahl|Ausführung|Anpassungen|Bildquelle|Beispielbilder',
es:'Colección|Marca propia|Guías de compra|Blog|Nosotros|Crear solicitud|Inicio|Pañuelos de seda|Antifaz de seda|Chal de seda|Accesorios de seda|para su marca.|Ver colección|Solicitar muestra o presupuesto|Cotizar|Correo|Llamar|Crear una solicitud|Producto|Elija un producto|Cantidad estimada|Mercado de destino|Requisitos|Generar solicitud|Su solicitud|Copiar texto|Descargar .txt|Enviar por correo|Marca propia y venta al por mayor|Accesorios de seda|Código|Tamaño de referencia|Tejido a consultar|Confección|Personalización|Fuente de la foto|Fotos de referencia',
'pt-br': 'Coleção|Marca própria|Guias de compra|Blog|Sobre nós|Criar pedido|Início|Lenços de seda|Máscara de dormir de seda|Xale de seda|Acessórios de seda|para sua marca.|Ver coleção|Solicitar amostra ou orçamento|Cotação|E-mail|Ligar|Criar uma solicitação|Produto|Escolha um produto|Quantidade estimada|Mercado de destino|Requisitos|Gerar solicitação|Sua solicitação|Copiar texto|Baixar .txt|Enviar por e-mail|Marca própria e atacado|Acessórios de seda|Código|Tamanho de referência|Tecido a definir|Confecção|Personalização|Fonte da foto|Fotos de referência',
fr:'Collection|Marque propre|Guides d’achat|Blog|À propos|Créer une demande|Accueil|Foulards en soie|Masque de nuit en soie|Châle en soie|Accessoires en soie|pour votre marque.|Voir la collection|Demander un échantillon ou un devis|Devis|E-mail|Appeler|Préparer une demande|Produit|Choisir un produit|Quantité estimée|Marché cible|Exigences|Générer la demande|Votre demande|Copier le texte|Télécharger .txt|Envoyer par e-mail|Marque propre et vente en gros|Accessoires en soie|Référence|Dimensions indicatives|Tissu à définir|Confection|Personnalisation|Source photo|Photos indicatives',
it:'Collezione|Marchio privato|Guide agli acquisti|Blog|Chi siamo|Crea richiesta|Home|Foulard di seta|Mascherina da notte in seta|Scialle di seta|Accessori in seta|per il tuo marchio.|Scopri la collezione|Richiedi campione o preventivo|Preventivo|E-mail|Chiama|Crea una richiesta|Prodotto|Scegli un prodotto|Quantità stimata|Mercato di destinazione|Requisiti|Genera richiesta|La tua richiesta|Copia testo|Scarica .txt|Invia per e-mail|Marchio privato e ingrosso|Accessori in seta|Codice|Misure indicative|Tessuto da definire|Lavorazione|Personalizzazione|Fonte foto|Foto indicative',
ro:'Colecție|Marcă proprie|Ghiduri de achiziție|Blog|Despre noi|Creează cerere|Acasă|Eșarfe din mătase|Mască de somn din mătase|Șal din mătase|Accesorii din mătase|pentru marca dvs.|Vezi colecția|Solicită mostră sau ofertă|Ofertă|E-mail|Sună|Creează o cerere|Produs|Alege un produs|Cantitate estimată|Piață de destinație|Cerințe|Generează cererea|Cererea ta|Copiază textul|Descarcă .txt|Trimite prin e-mail|Marcă proprie și comerț en gros|Accesorii din mătase|Cod|Dimensiuni orientative|Material de stabilit|Execuție|Personalizare|Sursa foto|Fotografii orientative',
tr:'Koleksiyon|Özel marka|Satın alma rehberleri|Blog|Hakkımızda|Talep oluştur|Ana sayfa|İpek eşarplar|İpek uyku maskesi|İpek şal|İpek aksesuarlar|markanıza özel.|Koleksiyonu incele|Numune veya teklif iste|Teklif|E-posta|Ara|Proje talebi oluştur|Ürün|Ürün seçin|Tahmini miktar|Hedef pazar|Gereksinimler|Talep oluştur|Talebiniz|Metni kopyala|.txt indir|E-posta gönder|Özel marka ve toptan satış|İpek aksesuarlar|Model kodu|Referans ölçü|Kumaş seçimi|Üretim seçeneği|Özelleştirme|Fotoğraf kaynağı|Referans fotoğraflar',
nl:'Collectie|Eigen merk|Koopgidsen|Blog|Over ons|Aanvraag maken|Home|Zijden sjaals|Zijden slaapmasker|Zijden omslagdoek|Zijden accessoires|voor uw merk.|Bekijk de collectie|Vraag een monster of offerte aan|Offerte|E-mail|Bel|Projectaanvraag maken|Product|Kies een product|Geschat aantal|Doelmarkt|Vereisten|Aanvraag opstellen|Uw aanvraag|Tekst kopiëren|.txt downloaden|Per e-mail versturen|Eigen merk en groothandel|Zijden accessoires|Modelcode|Referentiemaat|Stofkeuze|Uitvoering|Maatwerk|Fotobron|Voorbeeldfoto’s',
ru:'Коллекция|Своя марка|Гиды по закупкам|Блог|О нас|Создать запрос|Главная|Шёлковые платки|Шёлковая маска для сна|Шёлковая шаль|Шёлковые аксессуары|для вашего бренда.|Смотреть коллекцию|Запросить образец или цену|Запрос|Почта|Звонок|Составить заявку|Товар|Выберите товар|Примерное количество|Целевой рынок|Требования|Создать заявку|Ваша заявка|Копировать|Скачать .txt|Отправить по почте|Своя марка и опт|Шёлковые аксессуары|Артикул|Ориентировочный размер|Выбор ткани|Исполнение|Персонализация|Источник фото|Примеры',
pl:'Kolekcja|Marka własna|Poradniki zakupowe|Blog|O nas|Utwórz zapytanie|Start|Jedwabne apaszki|Jedwabna maska do spania|Jedwabny szal|Jedwabne dodatki|dla Twojej marki.|Zobacz kolekcję|Poproś o próbkę lub wycenę|Wycena|E-mail|Zadzwoń|Utwórz zapytanie|Produkt|Wybierz produkt|Szacowana ilość|Rynek docelowy|Wymagania|Generuj zapytanie|Twoje zapytanie|Kopiuj tekst|Pobierz .txt|Wyślij e-mailem|Marka własna i hurt|Jedwabne dodatki|Kod modelu|Rozmiar orientacyjny|Wybór tkaniny|Wykonanie|Personalizacja|Źródło zdjęcia|Zdjęcia poglądowe',
ja:'製品一覧|OEM|購入ガイド|ブログ|会社概要|見積依頼|ホーム|シルクスカーフ|シルクアイマスク|シルクショール|オーダーメイドのシルク小物|貴社ブランド向けに。|製品を見る|サンプル・見積依頼|見積り|メール|電話|お問い合わせ内容の作成|製品|製品を選択|予定数量|販売先市場|ご要望|依頼書を作成|依頼内容|コピー|.txtを保存|メールで送信|OEM・卸売|シルク小物|品番|参考サイズ|生地のご相談|仕立て|カスタマイズ|写真提供元|参考写真',
ko:'제품 목록|자체 브랜드|구매 가이드|블로그|회사 소개|견적 문의|홈|실크 스카프|실크 수면 안대|실크 숄|맞춤 실크 액세서리|귀사 브랜드를 위해.|제품 보기|샘플 또는 견적 요청|견적|이메일|전화|문의서 작성|제품|제품 선택|예상 수량|목표 시장|요구 사항|문의서 생성|문의 내용|복사|.txt 다운로드|이메일 보내기|자체 브랜드 및 도매|실크 액세서리|모델 코드|참고 크기|원단 협의|제작 방식|맞춤 사양|사진 출처|참고 사진',
ar:'المجموعة|علامة خاصة|أدلة الشراء|المدونة|من نحن|إنشاء طلب|الرئيسية|أوشحة حريرية|قناع نوم حريري|شال حريري|إكسسوارات حريرية مخصصة|لعلامتك التجارية.|استكشف المجموعة|اطلب عينة أو عرض سعر|عرض سعر|البريد|اتصال|إعداد طلب مشروع|المنتج|اختر منتجًا|الكمية المتوقعة|السوق المستهدف|المتطلبات|إنشاء الطلب|طلبك|نسخ النص|تنزيل .txt|إرسال بالبريد|علامة خاصة وبيع بالجملة|إكسسوارات حريرية|رمز الطراز|المقاس المرجعي|اختيار القماش|طريقة التصنيع|التخصيص|مصدر الصورة|صور مرجعية'
};
const fabricNames=['Silk Fabrics','Seidenstoffe','Tejidos de seda','Tecidos de seda','Tissus en soie','Tessuti di seta','Țesături de mătase','İpek kumaşlar','Zijden stoffen','Шёлковые ткани','Tkaniny jedwabne','シルク生地','실크 원단','أقمشة حريرية'];
Object.keys(rows).forEach((code,i)=>{
 const cells=rows[code].split('|');
 cells[10]=i===0?'Silk fabrics & accessories':fabricNames[i]+' · '+cells[29];
 rows[code]=cells.concat(fabricNames[i]).join('|');
});
const keys=rows.en.split('|');
const nodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
 const n=walker.currentNode,el=n.parentElement;
 if(el.closest('[translate=no],script,style,textarea,option'))continue;
 const i=keys.findIndex(x=>x.toLowerCase()===n.data.trim().toLowerCase());
 if(i<0)continue;
 nodes.push([n,i,n.data]);
 el.classList.add('notranslate');
}
function apply(code){
 const values=rows[code].split('|');
 document.documentElement.lang=code;
 document.documentElement.dir=code==='ar'?'rtl':'ltr';
 for(const [n,i,original] of nodes)n.data=original.replace(original.trim(),code==='en'?original.trim():values[i]);
}
apply(lang);
if(form){
 for(const a of links)a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();history.replaceState(null,'',a.href);
 try{localStorage.setItem(key,a.lang)}catch{}
 apply(a.lang);menu.open=false;
 for(const b of links)b.removeAttribute('aria-current');
 a.setAttribute('aria-current','true');summary.lastChild.nodeValue=a.textContent+' ▾';summary.setAttribute('aria-label','Language / '+a.textContent);summary.focus();
 });
 return;
}
if(lang==='en')return;
const target=lang==='pt-br'?'pt':lang;
const host=document.createElement('div');host.id='ev-translation';host.hidden=true;document.body.append(host);
window.evTranslate=()=>{
 new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:links.slice(1).map(a=>a.lang==='pt-br'?'pt':a.lang).join(','),autoDisplay:false},host.id);
 let attempts=0;
 const timer=setInterval(()=>{
 const select=host.querySelector('select');
 if(select&&[...select.options].some(o=>o.value===target)){
 clearInterval(timer);select.value=target;select.dispatchEvent(new Event('change'));
 }else if(++attempts>60)clearInterval(timer);
 },150);
};
const script=document.createElement('script');script.src='https://translate.google.com/translate_a/element.js?cb=evTranslate';document.head.append(script);
})();

