/* Face emblems. Original drawings built from a few shared parts, lit from the left. They are signs for each person, not likenesses, and no photograph was used.
   Tokens: s1-s5 skin, head wear, hair, beard, marks, clothes; c#=cloth, h#=head wear colour, k#=hair colour. */
const FACE={
'Gargi Vachaknavi':'s3 fem longh bun mala drape c#d8783a','Mahavira':'@hand','Gautama Buddha':'@wheel','Panini':'s3 bald tuft brows3 beard k#e9e4da drape c#e9d9b8 ash',
'Chandragupta Maurya':'s4 longh diadem up ear neck bare','Chanakya':'s3 bald tuft tilak stern thread bare','Ashoka':'s4 turbanm up ear neck bare h#c8372f','Gautamiputra Satakarni':'s4 turbanm h#e2a23b thick ear neck bare','Kanishka':'s2 point full h#b9803a coat c#7d3f2a','Avvaiyar':'s4 fem longh k#e6e1d8 ash staff drape c#dcd3c2','Thiruvalluvar':'s4 bunhi full ash drape c#e8dcc0','Nagarjuna':'s3 bald long0 drape c#a5342a',
'Samudragupta':'s3 crown thin ear neck bare','Prabhavatigupta':'s3 fem longh diadem bindi ear neck sari c#1f7a6a','Kalidasa':'s3 longh diadem2 thin ear mala drape c#e6b64a','Aryabhata':'s4 bunhi short tilak drape c#e9d2a0',
'Harsha':'s3 crown thick ear neck bare','Pulakeshin II':'s4 crown up ear neck bare h#d99b2b','Brahmagupta':'s3 turbanm h#efe6d2 beard k#d9d2c5 drape c#b5562b','Andal':'s4 fem sidebun flowers tilak ear neck sari c#c8372f','Adi Shankara':'s3 bald ash drape c#e8772e mala','Amoghavarsha I':'s3 crown short ear neck bare',
'Rajaraja I':'s4 tall up ear neck bare tilak3','Rajendra I':'s4 tall thick ear neck bare ash','Ramanuja':'s3 bald tilaky drape c#e98a2e tuft','Bhaskara II':'s3 turbanm h#d9b36a short tilak drape c#efe3cc','Basava':'s3 turbanm h#f0e8d8 thick ash neck2 coat c#c98a2e','Akka Mahadevi':'s3 fem longh2 ash','Prithviraj Chauhan':'s3 rajput up ear neck coat h#d8472f c#3b4a7a','Rudramadevi':'s4 fem tall longh bindi ear neck armour c#8a5a2a',
'Raziya Sultan':'s2 fem longh mughal2 ear neck coat h#2c7a78 c#a23a4a','Amir Khusrau':'s2 capt short coat h#2f7f6a c#d9a441','Alauddin Khalji':'s2 mughal up coat h#7a2f3a c#2f3f5a','Madhava of Sangamagrama':'s4 sidebunm ash short0 bare thread','Kabir':'s4 topi beard k#e8e2d6 mala bare h#e8dcc0','Guru Nanak':'@ik','Mirabai':'s3 fem veil tilak mala h#e8892e c#e8892e','Krishnadevaraya':'s4 kulla up ear neck bare tilak',
'Mahmud Gawan':'s1 mughal full coat h#efe6d2 c#2f6a5a','Chand Bibi':'s2 fem veil diadem ear neck h#2f6fa0 c#2f6fa0','Muhammad Quli Qutb Shah':'s2 mughal short neck coat h#d9a03a c#3a7f5a','Malik Ambar':'s5 mughal short neck coat h#efe6d2 c#8f3a30',
'Babur':'s1 mughal short thin coat h#efe6d2 c#3a7a5a point0','Sher Shah Sur':'s2 mughal full coat h#c9a24a c#4a3a6a','Akbar':'s2 mughal thick ear neck coat h#d8602f c#e6c25a','Maharana Pratap':'s2 rajput up2 ear armour h#c8372f c#7d8894','Tulsidas':'s3 longh k#f0ece2 beard tilak mala drape c#ea8f3a','Nur Jahan':'s1 fem longh mughal2 ear neck sari h#c9486a c#c9486a','Shah Jahan':'s1 mughal full k#2a1c16 neck ear coat h#e9d9b0 c#b8586a halo','Lachit Borphukan':'s2 flat thin armour h#3a3f4a c#b5452f','Aurangzeb':'s1 mughal beard k#dcd6ca coat h#f2ecde c#e6e0d2',
'Shivaji':'s2 maratha full0 up ear neck coat tilak h#e07a2a c#e9dcc0','Guru Gobind Singh':'@khanda','Tarabai':'s2 fem veil bindi2 ear neck nose h#8a3f9a c#8a3f9a','Sawai Jai Singh II':'s2 rajput thick ear neck coat tilak h#d95a86 c#e6dcc6','Ahilyabai Holkar':'s2 fem veil ear neck2 ash h#f2ede2 c#f2ede2','Tipu Sultan':'s2 mughal thin ear neck coat h#3a8f6a c#d9a441','Ranjit Singh':'s2 sikh beard k#d9d3c8 ear neck coat h#e6b93a c#8f2f3a',
'Rammohun Roy':'s3 capr thin longh coat h#efe6d2 c#5a4636','Velu Nachiyar':'s4 fem bunhi diadem bindi ear neck sari c#b8323a','Savitribai Phule':'s3 fem parted veil bindi2 neck2 h#a83a5a c#a83a5a','Jotirao Phule':'s3 maratha thick full0 coat h#c8372f c#ece4d4','Lakshmibai of Jhansi':'s2 fem parted flat2 bindi ear neck coat h#c8372f c#d9952e','Mirza Ghalib':'s1 topit beard k#ece7dc coat h#2a2422 c#6a4a3a',
'Birsa Munda':'s5 wrap h#f0e8d8 bare young','Rabindranath Tagore':'s2 longh k#f0ece4 long k2 coat c#6a5a4c','Mohandas K. Gandhi':'s4 bald round thick k#d9d5cc drape c#f4efe4','Sarojini Naidu':'s3 fem parted bunlow bindi ear neck2 sari c#a8386a','Srinivasa Ramanujan':'s4 short1 tilaky young suit c#4a4a52','C. V. Raman':'s4 turbanm h#f2ece0 suit tie c#3f4a5c',
'Jawaharlal Nehru':'s1 gandhi rose coat h#f6f2ea c#d8cdb8','Vallabhbhai Patel':'s3 bald thin0 drape c#f0e8d8 stern','Maulana Abul Kalam Azad':'s1 karakul goatee k#d9d3c8 round coat h#3a3230 c#3a3a40','Khan Abdul Ghaffar Khan':'s2 grey1 short k#c9c4ba coat c#8a5a4a','Muhammad Ali Jinnah':'s1 karakul stern suit tie h#2a2624 c#c9c2b2 thinface','B. R. Ambedkar':'s3 back round suit tie c#2f5a9a','Subhas Chandra Bose':'s2 garrison round suit h#8a7a4a c#8a7a4a','Bhagat Singh':'s2 fedora up open h#4a3a30 c#cfc3a8 young','Rani Gaidinliu':'s2 fem fringe neck2 sari c#c8372f band',
'Homi J. Bhabha':'s1 side suit tie c#4a4a5a','Vikram Sarabhai':'s2 side coat c#f0e8d8','M. S. Subbulakshmi':'s3 fem parted sidebun flowers bindi2 ear nose neck2 sari c#2f7fb0','Satyajit Ray':'s3 side k#4a4240 open c#e6dcc8 stern','Indira Gandhi':'s1 fem streak sari c#c98a3a','M. S. Swaminathan':'s4 back k#e0dbd0 round suit c#5a6a5a','A. P. J. Abdul Kalam':'s4 kalam k#d6d1c8 suit c#3a5a86'};
const face=(name,z)=>{const T=(FACE[name]||'s3 side open c#ccc').split(' '),h=k=>T.includes(k),v=(p,d)=>{const t=T.find(x=>x.startsWith(p+'#'));return t?t.slice(1):d;};
const skin={s1:'#f0c49c',s2:'#dea677',s3:'#c78a59',s4:'#a96d42',s5:'#7d4c30'}[T[0]],K=v('k','#1d1412'),C=v('c','#e6dcc8'),H=v('h','#e0a63a'),G='#f3c451',D='#1d1412',W='#f6efe2';
const P=(d,f,x='')=>`<path d="${d}" fill="${f}"${x}/>`,L=(d,c,w=1.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,O=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${e}/>`;
const wrapS=o=>`<svg viewBox="0 0 100 100" aria-hidden="true">${o}</svg>`;
if(T[0]==='@wheel')return wrapS(O(50,50,27,'none',` stroke="${G}" stroke-width="6"`)+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,x=Math.cos(a),y=Math.sin(a);return L(`M${50+x*8} ${50+y*8}L${50+x*25} ${50+y*25}`,G,3.6)+O(50+x*33,50+y*33,3,G);}).join('')+O(50,50,7.5,G)+O(50,50,2.6,'#0006')+P('M50 0H100V100H50Z','#000',' opacity=".17"'));
if(T[0]==='@hand')return wrapS(P('M33 84V52C28 47 23 44 25 40 27 37 32 39 36 43V25C36 20 43 20 43 25V20C43 15 50 15 50 20V19C50 14 57 14 57 19V24C57 19 64 19 64 24V60C64 70 62 76 62 84Z',G)+[43,50,57].map(x=>L(`M${x} 25V43`,'#0005',1.4)).join('')+O(49,60,9.5,'none',' stroke="#5a2a12" stroke-width="2.6"')+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return L(`M${49+Math.cos(a)*3} ${60+Math.sin(a)*3}L${49+Math.cos(a)*8} ${60+Math.sin(a)*8}`,'#5a2a12',1.7);}).join('')+P('M50 0H100V100H50Z','#000',' opacity=".17"'));
if(T[0]==='@khanda')return wrapS(P('M50 12L55 23 53.5 66H46.5L45 23Z',G)+L('M50 66V84',G,4)+O(50,87,3.4,G)+L('M42 72H58',G,3.6)+O(50,43,16,'none',` stroke="${G}" stroke-width="4.4"`)+L('M31 22C15 40 20 64 46 75',G,5.4)+L('M69 22C85 40 80 64 54 75',G,5.4)+L('M40 79L45 73M60 79L55 73',G,3.6)+P('M50 0H100V100H50Z','#000',' opacity=".17"'));
if(T[0]==="@ik")return wrapS([0,1,2].map(i=>L(`M50 78C${50-(16+i*9)} ${76-i*3} ${50-(24+i*8)} ${60-i*8} ${50-(25+i*7)} ${50-i*7}`,G,4)+L(`M50 78C${50+(16+i*9)} ${76-i*3} ${50+(24+i*8)} ${60-i*8} ${50+(25+i*7)} ${50-i*7}`,G,4)).join('')+P('M50 14C56 25 63 33 63 44A13 13 0 1 1 37 44C37 33 44 25 50 14Z',G)+P('M50 31C53 37 56 41 56 46A6 6 0 1 1 44 46C44 41 47 37 50 31Z','#fff6d8')+P('M50 0H100V100H50Z','#000',' opacity=".17"'));
const fem=h('fem');let o='';
/* behind the head */
if(h('halo'))o+=O(50,42,33,G,' opacity=".85"')+O(50,42,29,'#0003');
if(h('longh')||h('longh2'))o+=P(h('longh2')?'M50 20C28 20 28 44 27 62 25 80 20 90 24 100H76C80 90 75 80 73 62 72 44 72 20 50 20Z':'M50 21C30 21 30 42 30 56 30 68 27 74 31 79H69C73 74 70 68 70 56 70 42 70 21 50 21Z',K);
if(h('kalam'))o+=P('M50 20C31 20 29 40 28 52 27 62 27 66 32 69L38 60H62L68 69C73 66 73 62 72 52 71 40 69 20 50 20Z',K);
if(h('streak'))o+=P('M50 17C30 17 29 38 31 56 33 61 37 60 37 60H63C63 60 67 61 69 56 71 38 70 17 50 17Z','#241a18');
if(h('bunlow')||h('sidebun'))o+=O(h('sidebun')?68:66,h('sidebun')?50:58,9,D);if(h('sidebunm'))o+=O(66,23,8.5,D);
if(h('bun'))o+=O(50,17,8.5,D);
if(h('veil'))o+=P('M50 14C25 14 26 42 24 62 22 78 14 84 11 100H89C86 84 78 78 76 62 74 42 75 14 50 14Z',H);
/* body */
const sk='M8 100C10 84 22 79 39 76L50 82 61 76C78 79 90 84 92 100Z';
o+=P(sk,h('bare')?skin:C);o+=P('M41 60H59V78C56 84 44 84 41 78Z',skin)+P('M41 66C45 73 55 73 59 66V71C55 78 45 78 41 71Z','#000',' opacity=".2"');
if(h('drape'))o+=P('M8 100C10 84 22 79 39 76L44 80C52 88 66 92 74 100Z',C)+P('M61 76C78 79 90 84 92 100H74C68 92 60 88 54 82Z',skin)+L('M31 80C42 88 56 92 63 100','#0003',1.6);
if(h('sari'))o+=P('M39 76L50 86 61 76 66 78C60 86 54 92 50 100H8C10 84 22 79 39 76Z',C)+L('M41 78L50 87 60 77',G,2)+P('M62 77C78 79 90 84 92 100H60C58 92 58 84 62 77Z',C)+P('M62 77C70 84 74 92 75 100H60C58 92 58 84 62 77Z','#0002');
if(h('coat'))o+=P('M39 76L50 86 61 76 64 78 51 100H49L36 78Z','#fff',' opacity=".2"')+L('M50 87V100','#0005',1.4)+L('M39 76L50 86 61 76',G,2);
if(h('open'))o+=P('M40 76L50 92 60 76 50 81Z',skin)+L('M39 76L50 93 61 76','#0003',1.8);
if(h('suit'))o+=P('M39 76L50 100 61 76 50 81Z',W)+P('M39 76L34 80 48 100H50ZM61 76L66 80 52 100H50Z','#0004')+(h('tie')?P('M47.5 82H52.5L51.6 87 54 100H46L48.4 87Z','#a8323a'):'');
if(h('armour'))o+=[84,90,96].map(y=>L(`M${20-(y-84)*.6} ${y}C40 ${y+4} 60 ${y+4} ${80+(y-84)*.6} ${y}`,'#0004',2)).join('')+L('M38 77C44 84 56 84 62 77',G,2.4);
if(h('thread'))o+=L('M30 80C40 90 52 96 62 100',W,1.7);
if(h('mala'))o+=[-3,-2,-1,0,1,2,3].map(i=>O(50+i*5,89-i*i*1.05,2.3,'#6a3320')).join('');
if(h('neck'))o+=[-3,-2,-1,0,1,2,3].map(i=>O(50+i*4.3,83-i*i*.75,1.9,'#fff3da')).join('')+O(50,88.5,3,G);
if(h('neck2'))o+=L('M41 76C44 84 56 84 59 76',G,1.8)+O(50,83,2,G);if(h('band'))o+=[88,94].map(y=>L(`M14 ${y}H86`,'#fff8',1.6)).join('');
if(h('rose'))o+=O(60,91,4.4,'#d92f3f')+L('M60 95V100','#2f7a3a',2);if(h('nose')===2)o+='';
/* head */
o+=O(34.6,49,4,skin)+O(65.4,49,4,skin);
const jaw=fem||h('thinface')?'M35.5 42C35.5 25 64.5 25 64.5 42L64 51C63 61 56.5 69.5 50 69.5 43.5 69.5 37 61 36 51Z':'M35 42C35 25 65 25 65 42L64.6 53C64 63 57.5 70 50 70 42.5 70 36 63 35.4 53Z';o+=P(jaw,skin);
/* beards */
const long=h('long')||h('beard'),full=h('full');
if(h('long'))o+=P('M34.8 46C33 62 36 84 50 93 64 84 67 62 65.2 46L62 54C60 58 55 57 50 57 45 57 40 58 38 54Z',K);
else if(long)o+=P('M34.8 46C33.5 62 38 80 50 84 62 80 66.5 62 65.2 46L62 54C60 58 55 57 50 57 45 57 40 58 38 54Z',K);
else if(full)o+=P('M34.8 46C34.2 60 40 76 50 76.5 60 76 65.8 60 65.2 46L62 54C60 58 55 57 50 57 45 57 40 58 38 54Z',K);
else if(h('full0'))o+=P('M35 47C35 60 41 72 50 77 59 72 65 60 65 47L62.6 56C60 62 58 59 50 59 42 59 40 62 37.4 56Z',K);
else if(h('short'))o+=P('M35 48C35.4 60 41 71.5 50 71.5 59 71.5 64.6 60 65 48L63 55C61 60 57 63.5 50 63.5 43 63.5 39 60 37 55Z',K);
else if(h('goatee'))o+=P('M43.5 63C45 74 48 76 50 76 52 76 55 74 56.5 63 54 65.5 46 65.5 43.5 63Z',K)+P('M50 57.5C46 56 43 58 41.5 60.5 45 61 48 60.6 50 59.6 52 60.6 55 61 58.5 60.5 57 58 54 56 50 57.5Z',K);
const bd=long||full;
o+=L(bd?'M46.5 62.2H53.5':fem?'M46 62C48 63.6 52 63.6 54 62':h('stern')?'M46 62.4H54':'M45.6 61.8C48 63.2 52 63.2 54.4 61.8',bd?'#c9705a':fem?'#a8323f':'#0008',fem?2.5:1.9);
const ms='M50 57.3C46 55.3 41.5 57.6 39.4 61 44 61.8 48 61.2 50 59.8 52 61.2 56 61.8 60.6 61 58.5 57.6 54 55.3 50 57.3Z';
if(h('thick')||bd)o+=P(ms,K);if(h('up'))o+=P('M50 57.3C46 55.3 43 58 40.5 58.3 38.4 58.3 37.6 56.4 38 54.4 35 57 37 61.4 41.2 61.4 45 61.6 48 61 50 59.8 52 61 55 61.6 58.8 61.4 63 61.4 65 57 62 54.4 62.4 56.4 61.6 58.3 59.5 58.3 57 58 54 55.3 50 57.3Z',K);
if(h('up2'))o+=P('M50 57C46 55 42 58 38.5 57.4 35.6 56.6 35.4 53.6 36.6 51.4 32 54 33 61.6 40 62 45 62.4 48 61.6 50 60 52 61.6 55 62.4 60 62 67 61.6 68 54 63.4 51.4 64.6 53.6 64.4 56.6 61.5 57.4 58 58 54 55 50 57Z',K);
if(h('thin')||h('thin0'))o+=L('M42.5 59.6C45 57.8 48 57.6 50 58.6 52 57.6 55 57.8 57.5 59.6',K,1.9);
/* eyes and brows */
const by=h('stern')?1:0,bc=K==='#1d1412'||!bd&&!h('brows3')?D:K;o+=L(`M39 ${43.6-by*.4}C41.5 ${41.8+by*.4} 44.5 ${42+by} 46.4 ${43.6+by}M61 ${43.6-by*.4}C58.5 ${41.8+by*.4} 55.5 ${42+by} 53.6 ${43.6+by}`,bc,fem?1.4:2)+P('M39.4 48.3C41 46.3 44.6 46.3 46.2 48.3 44.6 50 41 50 39.4 48.3ZM60.6 48.3C59 46.3 55.4 46.3 53.8 48.3 55.4 50 59 50 60.6 48.3Z','#fff8ee')+O(43,48.1,1.65,D)+O(57,48.1,1.65,D)+L('M39 48.2C41 45.9 44.6 45.9 46.4 48M61 48.2C59 45.9 55.4 45.9 53.6 48',D,fem?1.5:1.1);
if(h('round'))o+=O(42.8,48.4,5.7,'#fff2',` stroke="${D}" stroke-width="1.5"`)+O(57.2,48.4,5.7,'#fff2',` stroke="${D}" stroke-width="1.5"`)+L('M48.5 48C49.4 47.2 50.6 47.2 51.5 48M37 47.6L34.6 47M63 47.6L65.4 47',D,1.4);
if(h('ash'))o+=[34.6,37,39.4].map(y=>L(`M43 ${y}H57`,'#fff6e6',1.35)).join('');if(h('tilak3'))o+=L('M44 37H56','#fff6e6',1.8)+O(50,37,1.7,'#d92f2f');
if(h('tilak'))o+=L('M50 33V41','#d9352a',2.4);if(h('tilaky'))o+=L('M46.6 31.5V39C47 42 53 42 53.4 39V31.5','#fff6e6',1.8)+L('M50 32V39.5','#d9352a',1.8);if(h('bindi'))o+=O(50,40,1.9,'#d92f2f');if(h('bindi2'))o+=O(50,40,2.4,'#d92f2f');
/* hair */
const cap='M34.4 45C32 24 42 20 50 20 58 20 68 24 65.6 45L63.6 38C60 33 56 32.4 50 32.4 44 32.4 40 33 36.4 38Z';
if(h('longh')||h('longh2')||h('parted')||h('sidebun')||h('bun'))o+=P(fem?'M50 21C36 20 33 30 34 48 36 40 42 34 50 28 58 34 64 40 66 48 67 30 64 20 50 21Z':cap,K);
if(h('bunhi'))o+=O(50,16.5,7.5,K)+P(cap,K)+L('M44 21.6H56',G,1.8);if(h('sidebunm'))o+=P(cap,K);
if(h('side')||h('short1'))o+=P(h('side')?'M34.6 46C31 27 40 19.5 51 19.5 62 19.5 68.5 26 65.4 46L63.6 39C62 34 58 32.6 53 31.6 48 34 40 34 37 38Z':'M34.6 46C31 26 40 21 50 21 60 21 69 26 65.4 46L63.4 37.6C58 33 42 33 36.6 37.6Z',K);
if(h('back'))o+=P('M34.6 48C30.6 26 40 19 50 19 60 19 69.4 26 65.4 48L63.6 38C60 30 56 29 50 29 44 29 40 30 36.4 38Z',K)+L('M42 28C42 24 43 22 45 21M50 28V20.6M58 28C58 24 57 22 55 21','#fff3',1);
if(h('grey1'))o+=P('M34.8 47C31 28 40 22 50 22 60 22 69 28 65.2 47L63.8 37C58 31.5 42 31.5 36.2 37Z',K);
if(h('kalam'))o+=P('M50 21C36 19 30 32 32 52 33 57 36 57 36.4 53 36 42 40 34 50 30 60 34 64 42 63.6 53 64 57 67 57 68 52 70 32 64 19 50 21Z',K)+L('M50 30V21','#0003',1.2);
if(h('streak'))o+=P('M50 18C35 18 31 32 34 50 36 40 40 35 47 31 56 33 63 38 66 50 69 32 65 18 50 18Z','#241a18')+P('M47 31C44 25 46 20 52 18 60 19 63 25 64.5 34 60 27 54 26 47 31Z','#efe9df');
if(h('fringe'))o+=P('M34 52C30 24 40 19 50 19 60 19 70 24 66 52L64 37H36Z',K)+L('M35 37H65','#e9c25a',2.6);
if(h('tuft'))o+=P('M61 24C70 20 74 28 70 36 69 31 66 29 62 29Z',h('brows3')?K:D);if(h('bald'))o+=P('M41 27C45 24.5 51 24.6 55 26','#fff0')+L('M41 31C43 28.6 46 27.8 49 27.8','#fff6',1.8);if(h('bald')&&h('round'))o+=P('M34.6 46C33 41 33.6 38 35.4 36L36 45ZM65.4 46C67 41 66.4 38 64.6 36L64 45Z',K);
if(h('flowers'))o+=[[60,24],[65,29],[68,35],[69.5,41]].map(p=>O(p[0],p[1],3,'#fff8ec')).join('');
/* head wear */
const jew=(x,y)=>O(x,y,2.9,G)+O(x,y,1.4,'#d92f3f'),plume=(x,y)=>L(`M${x} ${y}C${x-1} ${y-9} ${x+3} ${y-14} ${x+9} ${y-13}`,W,2.6)+O(x+9,y-12.4,1.8,G);
if(h('diadem')||h('diadem2'))o+=P('M35 37C40 31.4 60 31.4 65 37L64.6 33C60 27.4 40 27.4 35.4 33Z',G)+(h('diadem')?P('M45 30L50 20.5 55 30Z',G)+O(50,28,1.9,'#d92f3f'):'');
if(h('crown'))o+=P('M34 37C40 32 60 32 66 37L68 20 59 27 50 12 41 27 32 20Z',H)+[[32,20],[50,12],[68,20]].map(p=>O(p[0],p[1],2.4,'#fff3da')).join('')+O(50,29,2.6,'#d92f3f')+O(41,31,1.6,'#2f8f7a')+O(59,31,1.6,'#2f8f7a');
if(h('tall'))o+=P('M34 38C40 32.6 60 32.6 66 38L63 22C61 13 55 6 50 4 45 6 39 13 37 22Z',H)+[30,22.6,15.8].map((y,i)=>L(`M${37+i*2.6} ${y}C45 ${y-3} 55 ${y-3} ${63-i*2.6} ${y}`,'#8a4a14',1.7)).join('')+O(50,28,2.8,'#d92f3f');
if(h('kulla'))o+=P('M35 37C40 32 60 32 65 37L61 10C58 5 42 5 39 10Z','#c8372f')+[31,24,17,11].map(y=>L(`M${36.6+(31-y)*.13} ${y}C44 ${y-3} 56 ${y-3} ${63.4-(31-y)*.13} ${y}`,G,2)).join('');
if(h('turbanm'))o+=P('M33 38C32 24 40 16 51 16 62 16 69 24 67 38 60 32 40 32 33 38Z',H)+L('M34 34C42 25 54 20 65 25M35 28C42 21 50 18 58 18.4','#0003',1.7)+O(58,17,6.6,H)+L('M54 20C56 16 60 15 63 17','#0003',1.5)+(h('ear')?jew(50,29.5):'');
if(h('mughal')||h('mughal2'))o+=P('M31.5 37C30 27 37 19 50 18 63 17 70 27 68.5 37 60 31.5 40 31.5 31.5 37Z',H)+L('M32 33C42 24 56 21 67 26M36 26C46 19.6 56 19.6 62 21.6M33 36C44 29.6 56 29 68 34','#0003',1.7)+jew(50,28)+(h('short0')?'':plume(50,25));
if(h('point'))o+=P('M34 38C40 33 60 33 66 38L55 7C53 4 48 4 46 7Z',H)+P('M33.6 38C40 32.6 60 32.6 66.4 38L65.4 33C60 28.6 40 28.6 34.6 33Z','#5a3018')+[44,50,56].map(x=>O(x,31.5,1.5,G)).join('');
if(h('rajput'))o+=P('M32 38C29 24 36 12 50 12 66 12 71 24 68 38 60 31.4 40 31.4 32 38Z',H)+L('M32 33C40 22 52 17 66 22M33 26C40 17 50 13.6 60 15.6M34 37C44 28.6 58 27 68 32',G,1.5)+jew(50,27)+plume(50,24);
if(h('sikh'))o+=P('M32 39C28 24 37 13 50 13 63 13 72 24 68 39L50 27.4Z',H)+L('M50 27C42 28 36 32 33 37M50 23.6C42 23.6 35 27 31.6 32M50 20C43 19.4 37 21 33.4 25M50 27C58 28 64 32 67 37M50 23.6C58 23.6 65 27 68.4 32M50 20C57 19.4 63 21 66.6 25','#0003',1.5)+jew(50,24)+plume(50,20);
if(h('maratha'))o+=P('M32 37C31 25 38 17 50 16 60 15 74 19 73 29 72.4 34 69 36 67.6 37.6 58 31 42 31 32 37Z',H)+L('M32.6 33C44 24 58 21 72 26M36 25C46 18.6 58 17.6 68 20.6',G,1.6)+(h('neck')?L('M61 22C64 14 70 11 76 12',W,2.4)+[[70,30],[72,36],[73,42]].map(p=>O(p[0],p[1],1.8,'#fff3da')).join('')+jew(50,28):'');
if(h('flat')||h('flat2'))o+=P('M31 37C30 26 39 20 50 20 61 20 70 26 69 37 60 32 40 32 31 37Z',H)+L('M32 33C44 27 56 27 68 33',G,2)+(h('flat2')?jew(50,27)+plume(50,24):'');
if(h('topi'))o+=P('M34.6 36C36 24 43 16 50 14 57 16 64 24 65.4 36 58 32 42 32 34.6 36Z',H)+L('M35 33.6C43 29.6 57 29.6 65 33.6','#0004',1.8);
if(h('topit'))o+=P('M35 36L38.4 12C44 9.6 56 9.6 61.6 12L65 36C58 32 42 32 35 36Z',H)+L('M38.6 13.6C44 16 56 16 61.4 13.6','#fff4',1.4);
if(h('capt'))o+=P('M32 38C30 28 38 22 50 22 62 22 70 28 68 38 60 32 40 32 32 38Z',W)+P('M40 25C41 15 46 9 50 7 54 9 59 15 60 25 54 22 46 22 40 25Z',H)+L('M33 34C42 27 56 25 67 31','#0003',1.6);
if(h('capr'))o+=P('M32.6 36C33 30 34 24 36 20 42 15 58 15 64 20 66 24 67 30 67.4 36 58 31.6 42 31.6 32.6 36Z',H)+L('M34 30C43 24 57 24 66 30M35.6 24C44 19 56 19 64.4 24','#0003',1.7);
if(h('wrap'))o+=P(cap,K)+P('M33.4 36C38 28 62 28 66.6 36L66 29.6C60 23 40 23 34 29.6Z',H)+P('M65 30L76 26 73 33 78 38 66 35Z',H);
if(h('gandhi'))o+=P('M36 40C35 37 35 33 35.4 31H64.6C65 33 65 37 64 40L63 35H37Z','#b9b3a8')+P('M33.6 33.4C36 22 43 15.6 52 15 60 15.4 65 23 66.4 33.4 58 30 42 30 33.6 33.4Z',H)+L('M36.6 26.6C44 21 56 20.6 64 25','#0003',1.5);
if(h('karakul'))o+=P('M34 35L36.4 18.6C44 14 56 14 63.6 18.6L66 35C58 31.4 42 31.4 34 35Z',H)+[[41,22],[47,20],[53,20],[59,22],[39.6,28],[45,26],[50,25.4],[55,26],[60.4,28]].map(p=>O(p[0],p[1],1.9,'none',' stroke="#fff3" stroke-width="1"')).join('');
if(h('garrison'))o+=P('M36 38L36.6 31H63.4L64 38 62.4 34H37.6Z',D)+P('M33 33.6L37 18.6C45 15.6 57 13.6 64 16L67 33.6C58 29.6 42 29.6 33 33.6Z',H)+L('M34.4 28.6C44 24 56 23 66 27','#0004',1.7)+O(45,23.4,2,G);
if(h('fedora'))o+=P('M35.6 44C35 38 36 34 37 33H63C64 34 65 38 64.4 44L62.6 36H37.4Z',D)+P('M37 32C36.4 22 39 14.6 44 14 47 14 48 16.6 50 16.6 52 16.6 53 14 56 14 61 14.6 63.6 22 63 32Z',H)+P('M37 32V27.4C45 25 55 25 63 27.4V32C55 30 45 30 37 32Z','#1d1412')+P('M23 34C30 29.6 40 31 50 31 60 31 70 29.6 77 34 70 37.6 60 34.6 50 34.6 40 34.6 30 37.6 23 34Z',H);
if(h('veil'))o+=P('M50 17C31 16 28 34 29.6 56 30 66 28 72 24 80L37 77C33 66 33 40 50 27 67 40 67 66 63 77L76 80C72 72 70 66 70.4 56 72 34 69 16 50 17Z',H)+L('M37 77C33 66 33 40 50 27 67 40 67 66 63 77',G,1.7)+(h('diadem')?P('M45 31L50 21.5 55 31Z',G)+O(50,28.6,1.9,'#d92f3f'):'');
if(h('ear')){o+=fem?O(34.4,55.4,2.6,G)+O(65.6,55.4,2.6,G)+O(34.4,59.4,1.5,'#fff3da')+O(65.6,59.4,1.5,'#fff3da'):O(34,54.4,2.3,G)+O(66,54.4,2.3,G);}if(h('nose'))o+=O(46.6,55,1.3,G);
o+=P('M51 0V44L47.6 55.6C47.8 57 49.6 57.2 51 57V100H100V0Z','#14060a',' opacity=".2"');return wrapS(o);};
