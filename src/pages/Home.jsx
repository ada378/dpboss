const s = {
  body: { margin:0, fontFamily:'Arial,sans-serif', background:'#111', color:'#fff' },
  container: { maxWidth:1200, margin:'0 auto', padding:'0 8px' },
  header: { background:'#b71c1c', textAlign:'center', padding:'12px 8px', borderBottom:'3px solid #8b0000' },
  headerTitle: { fontSize:22, fontWeight:'bold', color:'#fff', margin:0 },
  headerSub: { fontSize:12, color:'#ffd700', margin:'4px 0 0' },
  section: { background:'#1a1a1a', borderRadius:6, padding:12, margin:'10px 0', border:'1px solid #333' },
  sectionTitle: { color:'#ffd700', fontSize:16, fontWeight:'bold', textAlign:'center', margin:'0 0 10px' },
  goldText: { color:'#ffd700', fontWeight:'bold' },
  redText: { color:'#ff4444', fontWeight:'bold' },
  greenText: { color:'#44ff44' },
  grid3: { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))', gap:8 },
  marketCard: { background:'#222', border:'1px solid #b71c1c', borderRadius:6, padding:'8px 10px', textAlign:'center' },
  marketName: { color:'#ffd700', fontSize:13, fontWeight:'bold', margin:'0 0 4px' },
  marketResult: { color:'#fff', fontSize:18, fontWeight:'bold', margin:'4px 0' },
  marketTime: { color:'#aaa', fontSize:11, margin:'2px 0' },
  linkBtn: { display:'inline-block', background:'#b71c1c', color:'#fff', padding:'2px 8px', borderRadius:3, fontSize:11, textDecoration:'none', margin:'2px', fontWeight:'bold' },
  notice: { background:'#330000', border:'1px solid #b71c1c', borderRadius:6, padding:10, margin:'10px 0', textAlign:'center' },
  whatsappBtn: { display:'inline-block', background:'#25D366', color:'#fff', padding:'10px 24px', borderRadius:6, fontWeight:'bold', textDecoration:'none', fontSize:14 },
  downloadBtn: { display:'inline-block', background:'#b71c1c', color:'#fff', padding:'10px 24px', borderRadius:6, fontWeight:'bold', textDecoration:'none', fontSize:14, margin:'5px' },
  table: { width:'100%', borderCollapse:'collapse', fontSize:12 },
  th: { background:'#b71c1c', color:'#fff', padding:'6px 4px', border:'1px solid #444', textAlign:'center' },
  td: { padding:'4px', border:'1px solid #444', textAlign:'center', color:'#ddd' },
  footer: { background:'#1a1a1a', borderTop:'3px solid #b71c1c', padding:'20px 8px', textAlign:'center', fontSize:12, color:'#888', marginTop:20 },
};

const markets1 = [
  { name:'KALYAN MORNING', result:'457', jodi:'62', panel:'679', time1:'11:40 AM', time2:'12:40 PM', href:'kalyan-morning' },
  { name:'MILAN MORNING', result:'248', jodi:'44', panel:'699', time1:'10:30 AM', time2:'11:30 AM', href:'milan-morning' },
  { name:'SRIDEVI', result:'688', jodi:'29', panel:'117', time1:'11:35 AM', time2:'12:35 PM', href:'sridevi' },
  { name:'MAIN BAZAR MORNING', result:'478', jodi:'94', panel:'220', time1:'11:15 AM', time2:'12:15 PM', href:'main-bazar-morning' },
  { name:'MADHURI', result:'257', jodi:'46', panel:'367', time1:'11:45 AM', time2:'12:45 PM', href:'madhuri' },
  { name:'RAJDHANI MORNING [main]', result:'890', jodi:'72', panel:'129', time1:'11:25 AM', time2:'12:55 PM', href:'rajdhani-morning-main' },
  { name:'SRIDEVI MORNING', result:'280', jodi:'05', panel:'249', time1:'10:00 AM', time2:'11:00 AM', href:'sridevi-morning' },
  { name:'MAHARANI', result:'368', jodi:'70', panel:'118', time1:'12:15 PM', time2:'02:15 PM', href:'maharani' },
  { name:'KARNATAKA DAY', result:'360', jodi:'99', panel:'270', time1:'10:00 AM', time2:'11:00 AM', href:'karnataka-day' },
  { name:'TIME BAZAR MORNING', result:'790', jodi:'65', panel:'348', time1:'11:10 AM', time2:'12:10 PM', href:'time-bazar-morning' },
  { name:'MAIN SRIDEVI DAY', result:'190', jodi:'03', panel:'157', time1:'01:05 PM', time2:'02:05 PM', href:'main-sridevi-day' },
  { name:'TIME BAZAR', result:'336', jodi:'23', panel:'300', time1:'01:00 PM', time2:'02:00 PM', href:'time-bazar' },
  { name:'TARA MUMBAI DAY', result:'236', jodi:'10', panel:'299', time1:'01:35 PM', time2:'03:00 PM', href:'tara-mumbai-day' },
  { name:'PRABHAT', result:'259', jodi:'62', panel:'246', time1:'01:25 PM', time2:'03:05 PM', href:'prabhat' },
  { name:'DIAMOND', result:'567', jodi:'88', panel:'279', time1:'01:30 PM', time2:'03:00 PM', href:'diamond' },
  { name:'TIME BAZAR DAY', result:'690', jodi:'58', panel:'350', time1:'02:45 PM', time2:'04:45 PM', href:'time-bazar-day' },
  { name:'MILAN DAY', result:'458-7', jodi:'', panel:'', time1:'03:00 PM', time2:'05:00 PM', href:'milan-day' },
  { name:'MAIN BAZAR DAY', result:'257-4', jodi:'', panel:'', time1:'03:35 PM', time2:'05:35 PM', href:'main-bazar-day' },
  { name:'PUNA BAZAR', result:'370', jodi:'05', panel:'456', time1:'01:30 PM', time2:'03:30 PM', href:'puna-bazar' },
  { name:'NEW TIME BAZAR', result:'128', jodi:'15', panel:'258', time1:'01:00 PM', time2:'02:00 PM', href:'new-time-bazar' },
  { name:'KALYAN', result:'225-9', jodi:'', panel:'', time1:'03:45 PM', time2:'05:45 PM', href:'kalyan' },
  { name:'SRIDEVI NIGHT', result:'126', jodi:'90', panel:'299', time1:'07:15 PM', time2:'08:15 PM', href:'sridevi-night' },
  { name:'DIAMOND NIGHT', result:'170', jodi:'82', panel:'345', time1:'08:00 PM', time2:'09:00 PM', href:'diamond-night' },
  { name:'MADHURI NIGHT', result:'668', jodi:'07', panel:'368', time1:'06:45 PM', time2:'07:45 PM', href:'madhuri-night' },
  { name:'NIGHT TIME BAZAR', result:'227', jodi:'14', panel:'149', time1:'08:57 PM', time2:'10:57 PM', href:'night-time-bazar' },
  { name:'TARA MUMBAI NIGHT', result:'459', jodi:'88', panel:'189', time1:'08:30 PM', time2:'10:30 PM', href:'tara-mumbai-night' },
  { name:'MILAN NIGHT', result:'359', jodi:'77', panel:'269', time1:'09:10 PM', time2:'11:10 PM', href:'milan-night' },
  { name:'RAJDHANI NIGHT', result:'556', jodi:'67', panel:'188', time1:'09:35 PM', time2:'11:45 PM', href:'rajdhani-night' },
  { name:'MAIN BAZAR', result:'588', jodi:'18', panel:'459', time1:'10:00 PM', time2:'12:10 AM', href:'main-bazar' },
  { name:'MAIN SRIDEVI', result:'359', jodi:'76', panel:'240', time1:'11:45 AM', time2:'12:45 PM', href:'main-sridevi' },
  { name:'MAHARANI DAY', result:'568', jodi:'97', panel:'250', time1:'05:15 PM', time2:'07:15 PM', href:'maharani-day' },
  { name:'PAREL DAY', result:'146', jodi:'16', panel:'448', time1:'02:00 PM', time2:'04:00 PM', href:'parel-day' },
  { name:'BOMBAY DAY', result:'389', jodi:'04', panel:'257', time1:'01:50 PM', time2:'02:50 PM', href:'bombay-day' },
  { name:'KALYAN NIGHT', result:'170', jodi:'81', panel:'335', time1:'09:30 PM', time2:'11:30 PM', href:'kalyan-night' },
  { name:'1000 DOLLAR DAY', result:'736', jodi:'69', panel:'397', time1:'01:35 PM', time2:'03:35 PM', href:'1000-dollar-day' },
  { name:'1000 DOLLAR NIGHT', result:'290', jodi:'15', panel:'889', time1:'08:30 PM', time2:'10:30 PM', href:'1000-dollar-night' },
  { name:'MAHAKAL', result:'100', jodi:'17', panel:'700', time1:'12:35 PM', time2:'02:35 PM', href:'mahakal' },
  { name:'SRIDEVI DAY', result:'479', jodi:'04', panel:'248', time1:'01:35 PM', time2:'02:35 PM', href:'sridevi-day' },
  { name:'PRABHAT NIGHT', result:'680', jodi:'45', panel:'799', time1:'08:20 PM', time2:'10:20 PM', href:'prabhat-night' },
  { name:'OLD MAIN MUMBAI', result:'136', jodi:'01', panel:'137', time1:'09:35 PM', time2:'11:35 PM', href:'old-main-mumbai' },
  { name:'MADHUR MORNING', result:'780', jodi:'54', panel:'257', time1:'11:30 AM', time2:'12:30 PM', href:'madhur-morning' },
  { name:'MADHUR DAY', result:'258', jodi:'54', panel:'257', time1:'01:30 PM', time2:'02:30 PM', href:'madhur-day' },
  { name:'MADHUR NIGHT', result:'250', jodi:'72', panel:'156', time1:'08:30 PM', time2:'10:30 PM', href:'madhur-night' },
  { name:'SHRI DAY', result:'290', jodi:'17', panel:'179', time1:'11:15 AM', time2:'12:15 PM', href:'shri-day' },
  { name:'SHRI NIGHT', result:'257', jodi:'41', panel:'489', time1:'07:10 PM', time2:'08:10 PM', href:'shri-night' },
  { name:'RATAN KHATRI', result:'234', jodi:'96', panel:'349', time1:'09:40 PM', time2:'11:40 PM', href:'ratan-khatri' },
  { name:'WORLI MORNING', result:'690', jodi:'56', panel:'259', time1:'12:05 PM', time2:'01:05 PM', href:'worli-morning' },
  { name:'WORLI NIGHT', result:'380', jodi:'16', panel:'457', time1:'08:05 PM', time2:'09:05 PM', href:'worli-night' },
  { name:'MAHARANI NIGHT', result:'370', jodi:'00', panel:'235', time1:'10:15 PM', time2:'12:15 AM', href:'maharani-night' },
  { name:'JAY SHREE DAY', result:'479', jodi:'06', panel:'268', time1:'11:21 AM', time2:'12:21 PM', href:'jay-shree-day' },
  { name:'SRI DHANALAXMI', result:'679', jodi:'29', panel:'568', time1:'12:00 PM', time2:'01:00 PM', href:'sri-dhanalaxmi' },
  { name:'BOMBAY NIGHT', result:'128', jodi:'13', panel:'238', time1:'09:35 PM', time2:'12:05 AM', href:'bombay-night' },
  { name:'SUNDAY BAZAR', result:'579', jodi:'10', panel:'280', time1:'12:30 PM', time2:'02:45 PM', href:'sunday-bazar' },
  { name:'PADMAVATHI', result:'110', jodi:'25', panel:'357', time1:'11:40 AM', time2:'12:40 PM', href:'padmavathi' },
  { name:'PADMAVATHI NIGHT', result:'180', jodi:'94', panel:'130', time1:'07:45 PM', time2:'08:45 PM', href:'padmavathi-night' },
  { name:'LUCKY DAY', result:'157', jodi:'39', panel:'360', time1:'12:45 PM', time2:'02:05 PM', href:'lucky-day' },
  { name:'KALYAN SRIDEVI', result:'124', jodi:'79', panel:'667', time1:'11:30 AM', time2:'12:30 PM', href:'kalyan-sridevi' },
  { name:'KALYAN SRIDEVI NIGHT', result:'800', jodi:'82', panel:'778', time1:'07:30 PM', time2:'08:30 PM', href:'kalyan-sridevi-night' },
  { name:'CENTRAL MUMBAI', result:'227', jodi:'12', panel:'156', time1:'02:00 PM', time2:'03:00 PM', href:'central-mumbai' },
  { name:'SUPER GOA DAY', result:'124', jodi:'73', panel:'256', time1:'02:15 PM', time2:'04:15 PM', href:'super-goa-day' },
  { name:'KUBER MORNING', result:'220', jodi:'44', panel:'590', time1:'11:45 AM', time2:'12:45 PM', href:'kuber-morning' },
  { name:'MUMBAI DAY', result:'147', jodi:'25', panel:'140', time1:'02:05 PM', time2:'03:05 PM', href:'mumbai-day' },
  { name:'MEENA BAZAR DAY', result:'569', jodi:'01', panel:'669', time1:'02:30 PM', time2:'04:30 PM', href:'meena-bazar-day' },
  { name:'STAR TARA MORNING', result:'349', jodi:'67', panel:'269', time1:'10:10 AM', time2:'11:10 AM', href:'star-tara-morning' },
  { name:'STAR TARA DAY', result:'157', jodi:'34', panel:'888', time1:'02:20 PM', time2:'03:20 PM', href:'star-tara-day' },
  { name:'STAR TARA NIGHT', result:'466', jodi:'62', panel:'589', time1:'07:20 PM', time2:'08:20 PM', href:'star-tara-night' },
  { name:'PUNA NIGHT [main]', result:'567', jodi:'82', panel:'228', time1:'11:00 PM', time2:'01:50 AM', href:'puna-night-main' },
  { name:'SUPREME DAY', result:'240-6', jodi:'', panel:'', time1:'03:35 PM', time2:'05:35 PM', href:'supreme-day' },
  { name:'SUPREME NIGHT', result:'114', jodi:'67', panel:'269', time1:'08:45 PM', time2:'10:45 PM', href:'supreme-night' },
  { name:'SITA MORNING', result:'160', jodi:'77', panel:'566', time1:'09:45 AM', time2:'10:45 AM', href:'sita-morning' },
  { name:'SRILAKSHMI', result:'360', jodi:'94', panel:'149', time1:'11:20 AM', time2:'12:20 PM', href:'srilakshmi' },
  { name:'WORLI MUMBAI DAY', result:'150', jodi:'64', panel:'239', time1:'01:30 PM', time2:'02:30 PM', href:'worli-mumbai-day' },
  { name:'MAIN MUMBAI RK', result:'568', jodi:'93', panel:'157', time1:'09:30 PM', time2:'11:50 PM', href:'main-mumbai-rk' },
  { name:'WORLI MUMBAI', result:'370', jodi:'08', panel:'990', time1:'09:15 PM', time2:'11:10 PM', href:'worli-mumbai' },
  { name:'SITA DAY', result:'589', jodi:'29', panel:'379', time1:'01:45 PM', time2:'02:45 PM', href:'sita-day' },
  { name:'COUNTRY BAZAR', result:'336', jodi:'28', panel:'459', time1:'01:20 PM', time2:'02:20 PM', href:'country-bazar' },
  { name:'AMAR BAZAR', result:'367', jodi:'69', panel:'234', time1:'11:15 AM', time2:'12:15 PM', href:'amar-bazar' },
  { name:'ROSE BAZAR DAY', result:'489', jodi:'13', panel:'580', time1:'02:30 PM', time2:'05:45 PM', href:'rose-bazar-day' },
  { name:'ROSE BAZAR NIGHT', result:'367', jodi:'65', panel:'348', time1:'10:00 PM', time2:'12:02 AM', href:'rose-bazar-night' },
  { name:'JANTA MORNING', result:'119', jodi:'19', panel:'360', time1:'01:00 PM', time2:'02:00 PM', href:'janta-morning' },
  { name:'CENTRAL BOMBAY', result:'170', jodi:'89', panel:'289', time1:'03:15 PM', time2:'04:15 PM', href:'central-bombay' },
  { name:'TEEN PATTI', result:'389', jodi:'09', panel:'135', time1:'07:55 PM', time2:'08:55 PM', href:'teen-patti' },
  { name:'DURGA NIGHT', result:'378', jodi:'85', panel:'357', time1:'10:30 PM', time2:'12:30 AM', href:'durga-night' },
  { name:'MAHADEVI', result:'360', jodi:'94', panel:'590', time1:'04:30 PM', time2:'06:30 PM', href:'mahadevi' },
  { name:'SUPER TIME', result:'389', jodi:'08', panel:'378', time1:'12:55 PM', time2:'01:55 PM', href:'super-time' },
  { name:'KAALI', result:'126', jodi:'93', panel:'346', time1:'11:20 PM', time2:'01:35 AM', href:'kaali' },
  { name:'MAIN MUMBAI NIGHT', result:'890', jodi:'70', panel:'550', time1:'09:00 PM', time2:'11:00 PM', href:'main-mumbai-night' },
  { name:'SITA NIGHT', result:'379', jodi:'90', panel:'235', time1:'06:45 PM', time2:'07:45 PM', href:'sita-night' },
  { name:'KAMAL MORNING', result:'577', jodi:'90', panel:'190', time1:'12:10 PM', time2:'01:10 PM', href:'kamal-morning' },
  { name:'KAMAL DAY', result:'120-3', jodi:'', panel:'', time1:'03:40 PM', time2:'05:40 PM', href:'kamal-day' },
  { name:'KAMAL NIGHT', result:'356', jodi:'43', panel:'490', time1:'08:45 PM', time2:'10:45 PM', href:'kamal-night' },
  { name:'KHATRI MORNING', result:'269', jodi:'77', panel:'124', time1:'11:00 AM', time2:'12:00 PM', href:'khatri-morning' },
  { name:'ANDHRA MORNING', result:'350', jodi:'85', panel:'447', time1:'10:40 AM', time2:'11:40 AM', href:'andhra-morning' },
  { name:'ANDHRA DAY', result:'135-9', jodi:'', panel:'', time1:'03:35 PM', time2:'05:35 PM', href:'andhra-day' },
  { name:'ANDHRA NIGHT', result:'377', jodi:'73', panel:'148', time1:'08:45 PM', time2:'10:45 PM', href:'andhra-night' },
  { name:'MAHADEVI MORNING', result:'238', jodi:'37', panel:'890', time1:'11:45 AM', time2:'12:45 PM', href:'mahadevi-morning' },
  { name:'MAHADEVI NIGHT', result:'199', jodi:'94', panel:'158', time1:'07:50 PM', time2:'08:50 PM', href:'mahadevi-night' },
  { name:'DELHI BAZAR', result:'136', jodi:'04', panel:'248', time1:'08:10 PM', time2:'09:10 PM', href:'delhi-bazar' },
  { name:'RATAN DAY', result:'350-8', jodi:'', panel:'', time1:'04:20 PM', time2:'06:20 PM', href:'ratan-day' },
  { name:'WORLI MUMBAI NIGHT', result:'230', jodi:'57', panel:'467', time1:'09:45 PM', time2:'11:45 PM', href:'worli-mumbai-night' },
  { name:'RAJDHANI DAY', result:'224-8', jodi:'', panel:'', time1:'03:15 PM', time2:'05:15 PM', href:'rajdhani-day' },
  { name:'TIME NIGHT', result:'560', jodi:'12', panel:'390', time1:'08:15 PM', time2:'10:15 PM', href:'time-night' },
  { name:'MOHINI', result:'478', jodi:'91', panel:'236', time1:'11:00 AM', time2:'12:30 PM', href:'mohini' },
  { name:'SUPER MATKA', result:'457', jodi:'65', panel:'456', time1:'05:00 PM', time2:'07:00 PM', href:'super-matka' },
  { name:'BOMBAY RAJSHREE DAY', result:'359', jodi:'70', panel:'235', time1:'01:15 PM', time2:'03:15 PM', href:'bombay-rajshree-day' },
  { name:'BOMBAY RAJSHREE NIGHT', result:'348', jodi:'51', panel:'489', time1:'09:00 PM', time2:'11:00 PM', href:'bombay-rajshree-night' },
  { name:'CB', result:'160', jodi:'70', panel:'578', time1:'01:55 PM', time2:'02:55 PM', href:'cb' },
  { name:'CHANDNI MORNING', result:'134', jodi:'87', panel:'890', time1:'11:05 AM', time2:'12:05 PM', href:'chandni-morning' },
  { name:'GUJRAT MORNING', result:'223', jodi:'76', panel:'240', time1:'11:30 AM', time2:'12:30 PM', href:'gujrat-morning' },
  { name:'GUJRAT NIGHT', result:'126', jodi:'90', panel:'299', time1:'07:30 PM', time2:'08:30 PM', href:'gujrat-night' },
  { name:'GOWA', result:'150', jodi:'68', panel:'468', time1:'12:30 PM', time2:'02:20 PM', href:'gowa' },
  { name:'RAKHI MORNING', result:'789', jodi:'46', panel:'259', time1:'11:10 AM', time2:'12:10 PM', href:'rakhi-morning' },
  { name:'RATNA MORNING', result:'466', jodi:'69', panel:'289', time1:'09:35 AM', time2:'10:30 AM', href:'ratna-morning' },
  { name:'GEETA MORNING', result:'789', jodi:'48', panel:'125', time1:'09:55 AM', time2:'10:55 AM', href:'geeta-morning' },
  { name:'RATNA DAY', result:'134', jodi:'86', panel:'268', time1:'01:35 PM', time2:'02:35 PM', href:'ratna-day' },
  { name:'RATNA NIGHT', result:'339', jodi:'51', panel:'579', time1:'07:05 PM', time2:'08:05 PM', href:'ratna-night' },
  { name:'TULSI MORNING', result:'490', jodi:'36', panel:'330', time1:'10:20 AM', time2:'11:20 AM', href:'tulsi-morning' },
  { name:'MEENA MORNING', result:'256', jodi:'33', panel:'599', time1:'11:30 AM', time2:'12:30 PM', href:'meena-morning' },
  { name:'SRILAXMI DAY', result:'356', jodi:'42', panel:'570', time1:'01:45 PM', time2:'02:45 PM', href:'srilaxmi-day' },
  { name:'NTR MORNING', result:'378', jodi:'86', panel:'259', time1:'09:10 AM', time2:'10:10 AM', href:'ntr-morning' },
  { name:'NTR DAY', result:'256-3', jodi:'', panel:'', time1:'05:00 PM', time2:'07:00 PM', href:'ntr-day' },
  { name:'NTR NIGHT', result:'249', jodi:'59', panel:'450', time1:'09:00 PM', time2:'11:00 PM', href:'ntr-night' },
  { name:'MAYA BAZAR', result:'256', jodi:'39', panel:'568', time1:'10:20 AM', time2:'11:20 AM', href:'maya-bazar' },
  { name:'SUPER KING', result:'148-3', jodi:'', panel:'', time1:'03:35 PM', time2:'05:35 PM', href:'super-king' },
  { name:'SUPER KING NIGHT', result:'390', jodi:'23', panel:'148', time1:'08:45 PM', time2:'10:45 PM', href:'super-king-night' },
  { name:'MEENA BAZAR', result:'689', jodi:'32', panel:'200', time1:'09:00 PM', time2:'11:00 PM', href:'meena-bazar' },
  { name:'DAY BOMBAY', result:'499', jodi:'26', panel:'880', time1:'11:35 AM', time2:'12:35 PM', href:'day-bombay' },
  { name:'NIGHT BOMBAY', result:'566', jodi:'75', panel:'348', time1:'07:35 PM', time2:'08:35 PM', href:'night-bombay' },
  { name:'SITARA BAZAR', result:'249', jodi:'52', panel:'778', time1:'10:10 PM', time2:'11:45 PM', href:'sitara-bazar' },
  { name:'MANGAL BAZAR', result:'178', jodi:'69', panel:'667', time1:'10:10 PM', time2:'11:10 PM', href:'mangal-bazar' },
  { name:'MANGAL MORNING', result:'369', jodi:'86', panel:'169', time1:'09:35 AM', time2:'10:35 AM', href:'mangal-morning' },
  { name:'MANGAL DAY', result:'460-0', jodi:'', panel:'', time1:'04:05 PM', time2:'05:05 PM', href:'mangal-day' },
  { name:'MANGAL NIGHT', result:'290', jodi:'14', panel:'789', time1:'08:25 PM', time2:'09:25 PM', href:'mangal-night' },
  { name:'GAMA MORNING', result:'289', jodi:'95', panel:'249', time1:'10:10 AM', time2:'11:10 AM', href:'gama-morning' },
  { name:'GAMA DAY', result:'224', jodi:'80', panel:'118', time1:'02:20 PM', time2:'03:20 PM', href:'gama-day' },
  { name:'GAMA NIGHT', result:'800', jodi:'89', panel:'900', time1:'07:20 PM', time2:'08:20 PM', href:'gama-night' },
  { name:'MILAN BAZAR MORNING', result:'156', jodi:'20', panel:'370', time1:'10:40 AM', time2:'12:40 PM', href:'milan-bazar-morning' },
  { name:'MILAN BAZAR DAY', result:'280', jodi:'06', panel:'123', time1:'01:30 PM', time2:'03:30 PM', href:'milan-bazar-day' },
  { name:'MILAN BAZAR NIGHT', result:'225', jodi:'99', panel:'126', time1:'08:30 PM', time2:'10:30 PM', href:'milan-bazar-night' },
  { name:'ASHA BAZAR', result:'238', jodi:'32', panel:'156', time1:'11:15 AM', time2:'12:15 PM', href:'asha-bazar' },
  { name:'SANGAM', result:'113', jodi:'50', panel:'235', time1:'10:30 AM', time2:'11:30 AM', href:'sangam' },
  { name:'KOHINOOR DAY', result:'244', jodi:'06', panel:'123', time1:'02:35 PM', time2:'04:35 PM', href:'kohinoor-day' },
  { name:'KOHINOOR NIGHT', result:'166', jodi:'33', panel:'111', time1:'08:35 PM', time2:'10:35 PM', href:'kohinoor-night' },
];

const starlineData = [
  { time:'09:05 AM', result:'467-7' }, { time:'10:05 AM', result:'123-6' },
  { time:'11:05 AM', result:'388-9' }, { time:'12:05 PM', result:'158-4' },
  { time:'01:05 PM', result:'157-3' }, { time:'02:05 PM', result:'147-2' },
  { time:'03:05 PM', result:'245-1' }, { time:'04:05 PM', result:'590-4' },
  { time:'05:05 PM', result:'-' }, { time:'06:05 PM', result:'-' },
  { time:'07:05 PM', result:'-' }, { time:'08:05 PM', result:'-' },
];

const rajshreeData = [
  { time:'09:30 AM', result:'660-2' }, { time:'10:30 AM', result:'367-6' },
  { time:'11:30 AM', result:'270-9' }, { time:'12:30 PM', result:'699-4' },
  { time:'01:30 PM', result:'258-5' }, { time:'02:30 PM', result:'247-3' },
  { time:'03:30 PM', result:'127-0' }, { time:'04:30 PM', result:'279-8' },
  { time:'05:30 PM', result:'-' }, { time:'06:30 PM', result:'-' },
  { time:'07:30 PM', result:'-' }, { time:'08:30 PM', result:'-' },
];

const bombay36Data = [
  '580-3','478-9','140-5','890-7','235-0','588-1','247-3','230-5',
  '690-5','126-9','378-8','349-6','467-7','670-3','248-4','890-7',
  '259-6','345-2','370-0','459-8','338-4','680-4','556-6','260-8',
];

const fatfatData = [
  { time:'9:15 AM', result:'166-3' }, { time:'9:30 AM', result:'130-4' },
  { time:'9:45 AM', result:'569-0' }, { time:'10:00 AM', result:'550-0' },
  { time:'10:15 AM', result:'157-3' }, { time:'10:30 AM', result:'488-0' },
  { time:'10:45 AM', result:'230-5' }, { time:'11:00 AM', result:'168-5' },
  { time:'11:15 AM', result:'170-8' }, { time:'11:30 AM', result:'289-9' },
  { time:'11:45 AM', result:'890-7' }, { time:'12:00 PM', result:'233-8' },
  { time:'12:15 PM', result:'138-2' }, { time:'12:30 PM', result:'146-1' },
  { time:'12:45 PM', result:'260-8' }, { time:'1:00 PM', result:'190-0' },
  { time:'1:15 PM', result:'478-9' }, { time:'1:30 PM', result:'248-4' },
  { time:'1:45 PM', result:'557-7' }, { time:'2:00 PM', result:'458-7' },
  { time:'2:15 PM', result:'137-1' }, { time:'2:30 PM', result:'156-2' },
  { time:'2:45 PM', result:'578-0' }, { time:'3:00 PM', result:'234-9' },
  { time:'3:15 PM', result:'570-2' }, { time:'3:30 PM', result:'789-4' },
  { time:'3:45 PM', result:'223-7' }, { time:'4:00 PM', result:'249-5' },
  { time:'4:15 PM', result:'799-5' }, { time:'4:30 PM', result:'667-9' },
  { time:'4:45 PM', result:'677-0' },
];

const finalAnk = [
  { name:'KALYAN MORNING', val:'6' }, { name:'MILAN MORNING', val:'6' },
  { name:'SRIDEVI', val:'2' }, { name:'MAIN BAZAR MORNING', val:'6' },
  { name:'MADHURI', val:'0' }, { name:'SRIDEVI MORNING', val:'0' },
  { name:'KARNATAKA DAY', val:'6' }, { name:'TIME BAZAR', val:'0' },
  { name:'MILAN DAY', val:'6' }, { name:'NEW TIME BAZAR', val:'2' },
  { name:'KALYAN', val:'6' }, { name:'SRIDEVI NIGHT', val:'8' },
  { name:'MADHURI NIGHT', val:'4' }, { name:'MILAN NIGHT', val:'8' },
  { name:'RAJDHANI NIGHT', val:'6' }, { name:'MAIN BAZAR', val:'8' },
  { name:'BOMBAY DAY', val:'8' }, { name:'KALYAN NIGHT', val:'8' },
  { name:'OLD MAIN MUMBAI', val:'2' }, { name:'MADHUR DAY', val:'8' },
  { name:'MADHUR NIGHT', val:'8' }, { name:'SUNDAY BAZAR', val:'2' },
];

export default function Home() {
  return (
    <div style={s.body}>
      <div style={s.container}>
        {/* Header */}
        <div style={s.header}>
          <p style={s.headerTitle}>DPBOSS | SATTA MATKA | KALYAN MATKA | MATKA RESULT | MATKA | SATTA</p>
          <p style={s.headerSub}>!! Welcome to dpboss international !! Satta Matka Fast Result</p>
        </div>

        {/* Welcome */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>Satta Matka Dpboss.net Kalyan Matka Result</h2>
          <p style={{color:'#ccc',fontSize:12,textAlign:'center'}}>
            Dpboss boston is the No. 1 Matka Sites welcomes you full-heartedly. Here below you can find the perfect guess by the top guesser along with the Fast Matka Result too. Aaj Ka Satta Kalyan Fix Single Jodi free update here you find top Matka Market of India Kalyan Main Milan Rajdhani* *kalyan Matka Tips *fast Matka Result *kalyan Main Rajdhani Matka Chart *Matka Guessing by DPBOSS By App Best Matka Site By DPBOSS 22
          </p>
        </div>

        {/* Today Lucky Number & Golden Ank */}
        <div style={{...s.section, textAlign:'center'}}>
          <h2 style={s.sectionTitle}>Today Lucky Number</h2>
          <p style={{color:'#ffd700',fontSize:28,fontWeight:'bold',margin:'10px 0'}}>Golden Ank</p>
          <p style={{color:'#ff4444',fontSize:36,fontWeight:'bold',margin:'10px 0',letterSpacing:8}}>3-8-1-6</p>
          <p style={{color:'#ffd700',fontSize:18,fontWeight:'bold',margin:'15px 0 5px'}}>Final Ank</p>
          <div style={s.grid3}>
            {finalAnk.map(f => (
              <div key={f.name} style={s.marketCard}>
                <div style={s.marketName}>{f.name}</div>
                <div style={s.marketResult}>{f.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Notice */}
        <div style={s.notice}>
          <p style={{color:'#ffd700',fontSize:13,fontWeight:'bold',margin:0}}>
            ☆ NOTICE ☆ 📱 Number: <span style={{color:'#fff'}}>88781750XX</span> ❌ Not DPBOSS / यह DPBOSS का नंबर नहीं है 🚫 Fake claim alert
          </p>
        </div>

        {/* Live Result */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>☔LIVE RESULT☔</h2>
          <p style={{color:'#ffd700',textAlign:'center',fontSize:13}}>Sabse Tezz Live Result Yahi Milega MILAN DAY 458-7 <span style={{color:'#44ff44'}}>Refresh</span></p>
          <p style={{color:'#0f0',textAlign:'center',fontSize:12}}>मिलन डे फ्री अंक से ओपन 7 पास</p>
          <p style={{color:'#ccc',textAlign:'center',fontSize:12}}>MANGAL DAY 460-0 <span style={{color:'#44ff44'}}>Refresh</span> NTR DAY 256-3 <span style={{color:'#44ff44'}}>Refresh</span> SUPER MATKA Loading... <span style={{color:'#44ff44'}}>Refresh</span></p>
          <p style={{color:'#aaa',textAlign:'center',fontSize:11,marginTop:10}}>
            कल्याण मॉर्निंग,श्रीदेवी मॉर्निंग,टाइम बाज़ार मॉर्निंग,रतन खत्री,मैन बाज़ार डे,मैन फटाफट,बॉम्बे राजश्री डे,नाइट टाइम बाज़ार,बॉम्बे राजश्री स्टारलाइन के ऑफलाइन व्यापार,बुकी लोग खाईवाल कटिंग के लिए मैसेज करो डायरेक्ट ऑफिस
          </p>
          <div style={{textAlign:'center',margin:'10px 0'}}>
            <a href="https://whatsapp.com/channel/0029VbCH7KEGpLHN8giIeL2F" style={s.whatsappBtn}>📲 Join On Whatsapp</a>
          </div>
          <div style={{textAlign:'center'}}>
            <p style={{color:'#ffd700',fontSize:12,margin:0}}>🌍 Matka Guessing का असली मंच यहाँ है</p>
            <p style={{color:'#ffd700',fontSize:12,margin:'2px 0'}}>🏆 Guess करो और बनो No.1</p>
            <p style={{color:'#ffd700',fontSize:12,margin:'2px 0 8px'}}>📲 Download DPBoss Forum App Today</p>
            <a href="https://pub-ded7f16a3f0c4c098118d639178c8bbd.r2.dev/user-app-1771992441627.apk" style={s.downloadBtn}>📥 Download App</a>
          </div>
        </div>

        {/* Notice 2 */}
        <div style={s.notice}>
          <p style={{color:'#ffd700',fontSize:12,margin:0}}>
            ☆ NOTICE ☆ अपना बाजार dpbossss.boston वेबसाइट में डलवाने के लिए आज ही हमें ईमेल करे
          </p>
          <p style={{color:'#ff4444',fontSize:12,margin:'4px 0 0'}}>
            Email : support@dpbossss.boston | शर्ते लागु
          </p>
        </div>

        {/* Tagline */}
        <div style={{...s.section, textAlign:'center'}}>
          <p style={{color:'#ffd700',fontSize:13,fontWeight:'bold',margin:0}}>
            KALYAN MATKA | MATKA RESULT | KALYAN MATKA TIPS | SATTA MATKA | MATKA.COM | MATKA PANA JODI TODAY | BATTA SATKA | MATKA PATTI JODI NUMBER | MATKA RESULTS | MATKA CHART | MATKA JODI | SATTA COM | FULL RATE GAME | MATKA GAME | MATKA WAPKA | ALL MATKA RESULT LIVE ONLINE | MATKA RESULT | KALYAN MATKA RESULT | DPBOSS MATKA 143 | MAIN MATKA
          </p>
          <p style={{color:'#ffd700',fontSize:16,fontWeight:'bold',margin:'12px 0 0'}}>
            WORLD ME SABSE FAST SATTA MATKA RESULT
          </p>
        </div>

        {/* Markets Grid */}
        <div style={s.grid3}>
          {markets1.map(m => (
            <div key={m.name} style={s.marketCard}>
              <div style={s.marketName}>{m.name}</div>
              <div style={s.marketResult}>{m.result}{m.jodi ? '-'+m.jodi : ''} {m.panel ? m.panel : ''}</div>
              <div style={s.marketTime}>{m.time1} &nbsp; {m.time2}</div>
              <div>
                <a href={`jodi-chart-record/${m.href}.php`} style={s.linkBtn}>Jodi</a>
                <a href={`panel-chart-record/${m.href}.php`} style={s.linkBtn}>Panel</a>
              </div>
            </div>
          ))}
          {/* Ad Game */}
          <div style={s.marketCard}>
            <div style={s.marketName}>Ad Game WhatsApp Us</div>
            <div style={{color:'#ffd700',fontSize:14,fontWeight:'bold'}}>+447575431222</div>
            <div style={s.marketTime}>03:00 PM &nbsp; 04:00 PM</div>
            <div>
              <a href="jodi-chart-record/ad-game-whatsapp-us.php" style={s.linkBtn}>Jodi</a>
              <a href="panel-chart-record/ad-game-whatsapp-us.php" style={s.linkBtn}>Panel</a>
            </div>
          </div>
          {/* FOR MARKET ADD EMAIL */}
          <div style={s.marketCard}>
            <div style={s.marketName}>FOR MARKET ADD EMAIL US</div>
            <div style={{color:'#ffd700',fontSize:11,fontWeight:'bold'}}>support@dpboss.net</div>
            <div style={s.marketTime}>05:30 AM &nbsp; 05:30 AM</div>
            <div>
              <a href="#" style={s.linkBtn}>Jodi</a>
              <a href="#" style={s.linkBtn}>Panel</a>
            </div>
          </div>
          {/* Add Your Game */}
          <div style={s.marketCard}>
            <div style={s.marketName}>Add Your Game Whatsaap Us</div>
            <div style={{color:'#ffd700',fontSize:14,fontWeight:'bold'}}>+447575431222</div>
            <div style={s.marketTime}>05:30 AM &nbsp; 05:30 AM</div>
            <div>
              <a href="#" style={s.linkBtn}>Jodi</a>
              <a href="#" style={s.linkBtn}>Panel</a>
            </div>
          </div>
        </div>

        {/* Main Starline */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>MAIN STARLINE</h2>
          <div style={{overflowX:'auto'}}>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                </tr>
              </thead>
              <tbody>
                {starlineData.filter((_,i)=>i%2===0).map((row,i) => (
                  <tr key={i}>
                    <td style={s.td}>{row.time}</td>
                    <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{row.result}</td>
                    <td style={s.td}>{starlineData[i*2+1]?.time||'-'}</td>
                    <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{starlineData[i*2+1]?.result||'-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mumbai Rajshree Star Line */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>Mumbai Rajshree Star Line Result</h2>
          <div style={{overflowX:'auto'}}>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                </tr>
              </thead>
              <tbody>
                {rajshreeData.filter((_,i)=>i%2===0).map((row,i) => (
                  <tr key={i}>
                    <td style={s.td}>{row.time}</td>
                    <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{row.result}</td>
                    <td style={s.td}>{rajshreeData[i*2+1]?.time||'-'}</td>
                    <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{rajshreeData[i*2+1]?.result||'-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Main Bombay 36 Bazar */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>MAIN BOMBAY 36 BAZAR <a href="main-bombay-36-bazar-chart.php" style={{...s.linkBtn,fontSize:11}}>Chart</a></h2>
          <div style={{overflowX:'auto'}}>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const times = ['11:00 AM','11:15 AM','11:30 AM','11:45 AM','12:00 PM','12:15 PM','12:30 PM','12:45 PM','01:00 PM','01:15 PM','01:30 PM','01:45 PM','02:00 PM','02:15 PM','02:30 PM','02:45 PM','03:00 PM','03:15 PM','03:30 PM','03:45 PM','04:00 PM','04:15 PM','04:30 PM','04:45 PM'];
                  const rows = [];
                  for (let i = 0; i < times.length; i += 2) {
                    rows.push(
                      <tr key={i}>
                        <td style={s.td}>{times[i]}</td>
                        <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{bombay36Data[i]||'-'}</td>
                        <td style={s.td}>{times[i+1]||'-'}</td>
                        <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{bombay36Data[i+1]||'-'}</td>
                      </tr>
                    );
                  }
                  return rows;
                })()}
              </tbody>
            </table>
          </div>
        </div>

        {/* Main Fata-Fat 15 Minutes */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>MAIN FATA-FAT 15 MINUTES</h2>
          <p style={{textAlign:'center',fontSize:11,color:'#aaa'}}>Last Draw (4:45 PM) 677-0 <a href="hs-online-bb-15-minutes-chart.php" style={s.linkBtn}>Chart</a></p>
          <div style={{overflowX:'auto'}}>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                  <th style={s.th}>Time</th>
                  <th style={s.th}>Result</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const rows = [];
                  for (let i = 0; i < fatfatData.length; i += 4) {
                    rows.push(
                      <tr key={i}>
                        <td style={s.td}>{fatfatData[i]?.time||'-'}</td>
                        <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{fatfatData[i]?.result||'-'}</td>
                        <td style={s.td}>{fatfatData[i+1]?.time||'-'}</td>
                        <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{fatfatData[i+1]?.result||'-'}</td>
                        <td style={s.td}>{fatfatData[i+2]?.time||'-'}</td>
                        <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{fatfatData[i+2]?.result||'-'}</td>
                        <td style={s.td}>{fatfatData[i+3]?.time||'-'}</td>
                        <td style={{...s.td,color:'#0f0',fontWeight:'bold'}}>{fatfatData[i+3]?.result||'-'}</td>
                      </tr>
                    );
                  }
                  return rows;
                })()}
              </tbody>
            </table>
          </div>
        </div>

        {/* API Section */}
        <div style={{...s.section, textAlign:'center'}}>
          <h2 style={s.sectionTitle}>DPBOSS API - World's Fastest Satta Matka Result API</h2>
          <div style={{margin:'8px 0'}}>
            <a href="https://dpbossss.boston/dpboss-result-api.php" style={s.downloadBtn}>🚀 Check Api Pricing 🚀</a>
          </div>
          <p style={{color:'#aaa',fontSize:11}}>Realtime Update, 100% Trusted Legacy, 10X faster & 24/7 Support & Uptime</p>
        </div>

        {/* Special Game Zone */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>Dpboss Special Game Zone</h2>
          <div style={{display:'flex',flexWrap:'wrap',gap:6,justifyContent:'center'}}>
            {[
              ['Dpboss Guessing Forum','https://net.dpbossss.boston/matka-guessing-forum'],
              ['Dpboss Expert Forum','https://net.dpbossss.boston/expert-forum'],
              ['Dpboss Kalyan Trick Forum','https://net.dpbossss.boston/kalyan-trick-forum'],
              ['All market free fix game','https://dpbossss.boston/matka-free-open.php'],
              ['Ratan Khatri Fix Panel Chart','https://dpbossss.boston/khatris-favourite-panna-chart.php'],
              ['Matka Final Number Trick Chart','https://dpbossss.boston/matka-final-number-chart.php'],
              ['EverGreen Trick Zone And Matka Tricks By DpBoss','https://dpbossss.boston/ever-green-tricks/satta-matka-tricks-zone.php'],
            ].map(([name,url]) => (
              <a key={name} href={url} style={{...s.linkBtn,padding:'6px 12px',fontSize:12}}>{name}</a>
            ))}
          </div>
        </div>

        {/* Matka Jodi List */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>Matka Jodi List</h2>
          <div style={{display:'flex',flexWrap:'wrap',gap:6,justifyContent:'center'}}>
            {[
              ['Matka Jodi Count Chart','https://dpbossss.boston/matka-jodi-count-chart.php'],
              ['Dhanvarsha Daily Fix Open To Close','https://dpbossss.boston/fix-open-to-close-by-date.php'],
              ['Matka Jodi Family Chart','https://dpbossss.boston/jodi-chart-family-matka.php'],
              ['Penal Count Chart','https://dpbossss.boston/penal-count-chart.php'],
              ['Penal Total Chart','https://dpbossss.boston/penal-total-chart.php'],
              ['All 220 Card List','https://dpbossss.boston/All-22-Card-Panna-Penal-Patti-Chart.php'],
            ].map(([name,url]) => (
              <a key={name} href={url} style={{...s.linkBtn,padding:'6px 12px',fontSize:12}}>{name}</a>
            ))}
          </div>
        </div>

        {/* Aaj Kya Pass Hua */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>AAJ KYA PASS HUA Date :- 10-06-2026</h2>
          <p style={{color:'#0f0',textAlign:'center',fontSize:13}}>
            KALYAN MORNING =&gt; Close Ank 2 Pass.<br />
            SRIDEVI MORNING =&gt; Open Ank 0 Pass, Close Ank 5 Pass.<br />
            TIME BAZAR MORNING =&gt; Open Ank 6 Pass.
          </p>
        </div>

        {/* Weekly Charts */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>Weekly Patti Or Penal Chart 08-06-2026 To 14-06-2026</h2>
          <p style={{color:'#ccc',fontSize:12,textAlign:'center'}}>
            1=&gt;119-560-489-146 &nbsp; 2=&gt;570-589-147-110 &nbsp; 3=&gt;346-148-670-139<br />
            4=&gt;590-789-112-239 &nbsp; 5=&gt;456-168-159-230 &nbsp; 6=&gt;268-123-457-114<br />
            7=&gt;368-890-557-124 &nbsp; 8=&gt;350-189-990-440 &nbsp; 9=&gt;126-568-289-469<br />
            0=&gt;578-118-280-569
          </p>
        </div>

        <div style={s.section}>
          <h2 style={s.sectionTitle}>Weekly Line Open Or Close 08-06-2026 To 14-06-2026</h2>
          <p style={{color:'#ccc',fontSize:12,textAlign:'center'}}>
            Mon. 1-6-3-8 &nbsp; Tue. 4-9-2-7 &nbsp; Wed. 3-8-4-9 &nbsp; Thu. 1-6-5-0<br />
            Fri. 3-8-4-9 &nbsp; Sat. 1-6-4-8 &nbsp; Sun. 3-8-5-0
          </p>
        </div>

        <div style={s.section}>
          <h2 style={s.sectionTitle}>Weekly Jodi Chart 08-06-2026 To 14-06-2026</h2>
          <p style={{color:'#ccc',fontSize:12,textAlign:'center'}}>
            24 29 74 79 &nbsp; 43 48 93 98 &nbsp; 22 27 72 77 &nbsp; 12 17 62 67 &nbsp; 23 28 73 78 &nbsp; 30 35 80 85
          </p>
        </div>

        {/* Free Game Zone */}
        <div style={s.section}>
          <h2 style={s.sectionTitle}>FREE GAME ZONE OPEN-CLOSE</h2>
          <p style={{textAlign:'center',color:'#ffd700',fontSize:12}}>✔DATE:↬ : 10/06/2026 ↫</p>
          <p style={{textAlign:'center',color:'#ffd700',fontSize:14,fontWeight:'bold'}}>FREE GUESSING DAILY</p>

          <div style={{background:'#222',borderRadius:6,padding:12,marginBottom:8}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ MILAN MORNING</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>1-6-4-9</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>236-367-178-149-199</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>14-19-64-69-41-46-91-96</p>
          </div>

          <div style={{background:'#222',borderRadius:6,padding:12,marginBottom:8}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ KALYAN MORNING</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>4-1-5-2</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>149-227-159-246-147</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>88-44-13-43-55-29-27-72</p>
          </div>

          <div style={{background:'#222',borderRadius:6,padding:12,marginBottom:8}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ TIME BAZAR</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>1-6-3-8</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>245-358-114-300-800</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>13-18-63-68-31-36-81-86</p>
          </div>

          <div style={{background:'#222',borderRadius:6,padding:12,marginBottom:8}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ MILAN DAY</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>2-7-3-8</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>157-179-115-346-468</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>23-28-73-78-32-37-82-87</p>
          </div>

          <div style={{background:'#222',borderRadius:6,padding:12,marginBottom:8}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ KALYAN</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>3-8-1-6</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>346-468-189-227-358</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>31-36-81-86-13-17-63-68</p>
          </div>

          <div style={{background:'#222',borderRadius:6,padding:12,marginBottom:8}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ PUNA BAZAR</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>1-5-9</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>128-245-159-258-135-289</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>13-18-53-58-93-98</p>
          </div>

          <div style={{background:'#222',borderRadius:6,padding:12,marginBottom:8}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ SRIDEVI NIGHT</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>1-4-5-9</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>489-356-456-126</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>14-19-44-49-54-59-94-99</p>
          </div>

          <div style={{background:'#222',borderRadius:6,padding:12}}>
            <p style={{color:'#ffd700',fontWeight:'bold',fontSize:13,margin:'0 0 4px'}}>↪ MAIN BAZAR MORNING</p>
            <p style={{color:'#fff',fontSize:13,margin:0}}>2-7-5-0</p>
            <p style={{color:'#0f0',fontSize:12,margin:'2px 0'}}>250-200-570-140-190</p>
            <p style={{color:'#ff4444',fontSize:12,margin:0}}>25-20-75-70-52-57-02-07</p>
          </div>
        </div>

        {/* Footer */}
        <div style={s.footer}>
          <p style={{margin:'0 0 8px',color:'#ffd700'}}>Email for any inquiries Or Support: support@dpboss.net</p>
          <p style={{margin:0}}>© 2026 Dpboss Boston. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
}
