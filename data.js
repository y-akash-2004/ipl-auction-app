const TEAMS = [
  { id: 'csk', name: 'Chennai Super Kings', abbr: 'CSK', color: '#f0c040', bg: '#1a1200', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'mi',  name: 'Mumbai Indians',       abbr: 'MI',  color: '#2196f3', bg: '#001428', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'rcb', name: 'Royal Challengers Bengaluru', abbr: 'RCB', color: '#e53935', bg: '#2a0005', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'kkr', name: 'Kolkata Knight Riders', abbr: 'KKR', color: '#9c27b0', bg: '#1a0028', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'dc',  name: 'Delhi Capitals',        abbr: 'DC',  color: '#1e88e5', bg: '#00112a', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'srh', name: 'Sunrisers Hyderabad',   abbr: 'SRH', color: '#f4511e', bg: '#2a0a00', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'rr',  name: 'Rajasthan Royals',      abbr: 'RR',  color: '#e91e8c', bg: '#280018', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'pbks',name: 'Punjab Kings',          abbr: 'PBKS',color: '#e53935', bg: '#280005', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'lsg', name: 'Lucknow Super Giants',  abbr: 'LSG', color: '#8bc34a', bg: '#111a00', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
  { id: 'gt',  name: 'Gujarat Titans',        abbr: 'GT',  color: '#5c6bc0', bg: '#060a14', purse: 12000, maxSquad: 25, maxOverseas: 8, squad: [], overseasCount: 0 },
];

// Amounts in lakhs. 100 = ₹1Cr, 12000 = ₹120Cr
const PLAYERS = [
  // =========================
  // BATTERS
  // =========================
  { id:'p1',  name:'Rohit Sharma', country:'India', role:'BAT', overseas:false, base:200, status:'available' },
  { id:'p2',  name:'Virat Kohli', country:'India', role:'BAT', overseas:false, base:200, status:'available' },
  { id:'p3',  name:'Shubman Gill', country:'India', role:'BAT', overseas:false, base:200, status:'available' },
  { id:'p4',  name:'KL Rahul', country:'India', role:'BAT', overseas:false, base:200, status:'available' },
  { id:'p5',  name:'Ruturaj Gaikwad', country:'India', role:'BAT', overseas:false, base:150, status:'available' },
  { id:'p6',  name:'Yashasvi Jaiswal', country:'India', role:'BAT', overseas:false, base:200, status:'available' },
  { id:'p7',  name:'Suryakumar Yadav', country:'India', role:'BAT', overseas:false, base:200, status:'available' },
  { id:'p8',  name:'Tilak Varma', country:'India', role:'BAT', overseas:false, base:150, status:'available' },
  { id:'p9',  name:'Rinku Singh', country:'India', role:'BAT', overseas:false, base:150, status:'available' },
  { id:'p10', name:'Abhishek Sharma', country:'India', role:'BAT', overseas:false, base:150, status:'available' },
  { id:'p11', name:'Sai Sudharsan', country:'India', role:'BAT', overseas:false, base:100, status:'available' },
  { id:'p12', name:'Rahul Tripathi', country:'India', role:'BAT', overseas:false, base:100, status:'available' },
  { id:'p13', name:'Nitish Rana', country:'India', role:'BAT', overseas:false, base:100, status:'available' },
  { id:'p14', name:'Devdutt Padikkal', country:'India', role:'BAT', overseas:false, base:75, status:'available' },
  { id:'p15', name:'Sarfaraz Khan', country:'India', role:'BAT', overseas:false, base:50, status:'available' },
  { id:'p16', name:'Prithvi Shaw', country:'India', role:'BAT', overseas:false, base:75, status:'available' },
  { id:'p17', name:'Mayank Agarwal', country:'India', role:'BAT', overseas:false, base:100, status:'available' },
  { id:'p18', name:'Shreyas Iyer', country:'India', role:'BAT', overseas:false, base:200, status:'available' },
  { id:'p19', name:'Ajinkya Rahane', country:'India', role:'BAT', overseas:false, base:75, status:'available' },
  { id:'p20', name:'Rajat Patidar', country:'India', role:'BAT', overseas:false, base:100, status:'available' },
  { id:'p21', name:'Ramandeep Singh', country:'India', role:'BAT', overseas:false, base:50, status:'available' },
  { id:'p22', name:'Angkrish Raghuvanshi', country:'India', role:'BAT', overseas:false, base:50, status:'available' },
  { id:'p23', name:'Nehal Wadhera', country:'India', role:'BAT', overseas:false, base:50, status:'available' },
  { id:'p24', name:'Ashutosh Sharma', country:'India', role:'BAT', overseas:false, base:50, status:'available' },
  { id:'p25', name:'Ayush Badoni', country:'India', role:'BAT', overseas:false, base:50, status:'available' },

  { id:'p26', name:'Travis Head', country:'Australia', role:'BAT', overseas:true, base:200, status:'available' },
  { id:'p27', name:'David Warner', country:'Australia', role:'BAT', overseas:true, base:150, status:'available' },
  { id:'p28', name:'Faf du Plessis', country:'South Africa', role:'BAT', overseas:true, base:150, status:'available' },
  { id:'p29', name:'David Miller', country:'South Africa', role:'BAT', overseas:true, base:150, status:'available' },
  { id:'p30', name:'Aiden Markram', country:'South Africa', role:'BAT', overseas:true, base:150, status:'available' },
  { id:'p31', name:'Rassie van der Dussen', country:'South Africa', role:'BAT', overseas:true, base:100, status:'available' },
  { id:'p32', name:'Harry Brook', country:'England', role:'BAT', overseas:true, base:200, status:'available' },
  { id:'p33', name:'Dawid Malan', country:'England', role:'BAT', overseas:true, base:100, status:'available' },
  { id:'p34', name:'Steve Smith', country:'Australia', role:'BAT', overseas:true, base:150, status:'available' },
  { id:'p35', name:'Devon Conway', country:'New Zealand', role:'BAT', overseas:true, base:150, status:'available' },

  // =========================
  // WICKETKEEPERS
  // =========================
  { id:'p36', name:'MS Dhoni', country:'India', role:'WK', overseas:false, base:150, status:'available' },
  { id:'p37', name:'Rishabh Pant', country:'India', role:'WK', overseas:false, base:200, status:'available' },
  { id:'p38', name:'Sanju Samson', country:'India', role:'WK', overseas:false, base:200, status:'available' },
  { id:'p39', name:'Ishan Kishan', country:'India', role:'WK', overseas:false, base:150, status:'available' },
  { id:'p40', name:'Dinesh Karthik', country:'India', role:'WK', overseas:false, base:50, status:'available' },
  { id:'p41', name:'Jitesh Sharma', country:'India', role:'WK', overseas:false, base:75, status:'available' },
  { id:'p42', name:'Dhruv Jurel', country:'India', role:'WK', overseas:false, base:100, status:'available' },
  { id:'p43', name:'KS Bharat', country:'India', role:'WK', overseas:false, base:50, status:'available' },
  { id:'p44', name:'Prabhsimran Singh', country:'India', role:'WK', overseas:false, base:75, status:'available' },
  { id:'p45', name:'Anuj Rawat', country:'India', role:'WK', overseas:false, base:50, status:'available' },

  { id:'p46', name:'Jos Buttler', country:'England', role:'WK', overseas:true, base:200, status:'available' },
  { id:'p47', name:'Quinton de Kock', country:'South Africa', role:'WK', overseas:true, base:150, status:'available' },
  { id:'p48', name:'Heinrich Klaasen', country:'South Africa', role:'WK', overseas:true, base:150, status:'available' },
  { id:'p49', name:'Nicholas Pooran', country:'West Indies', role:'WK', overseas:true, base:200, status:'available' },
  { id:'p50', name:'Phil Salt', country:'England', role:'WK', overseas:true, base:100, status:'available' },
  { id:'p51', name:'Rahmanullah Gurbaz', country:'Afghanistan', role:'WK', overseas:true, base:100, status:'available' },
  { id:'p52', name:'Tim Seifert', country:'New Zealand', role:'WK', overseas:true, base:75, status:'available' },
  { id:'p53', name:'Jonny Bairstow', country:'England', role:'WK', overseas:true, base:150, status:'available' },

  // =========================
  // ALL-ROUNDERS
  // =========================
  { id:'p54', name:'Hardik Pandya', country:'India', role:'AR', overseas:false, base:200, status:'available' },
  { id:'p55', name:'Ravindra Jadeja', country:'India', role:'AR', overseas:false, base:200, status:'available' },
  { id:'p56', name:'Axar Patel', country:'India', role:'AR', overseas:false, base:150, status:'available' },
  { id:'p57', name:'Washington Sundar', country:'India', role:'AR', overseas:false, base:100, status:'available' },
  { id:'p58', name:'Shardul Thakur', country:'India', role:'AR', overseas:false, base:75, status:'available' },
  { id:'p59', name:'Deepak Hooda', country:'India', role:'AR', overseas:false, base:75, status:'available' },
  { id:'p60', name:'Shivam Dube', country:'India', role:'AR', overseas:false, base:100, status:'available' },
  { id:'p61', name:'Venkatesh Iyer', country:'India', role:'AR', overseas:false, base:150, status:'available' },
  { id:'p62', name:'Nitish Kumar Reddy', country:'India', role:'AR', overseas:false, base:100, status:'available' },
  { id:'p63', name:'Krunal Pandya', country:'India', role:'AR', overseas:false, base:100, status:'available' },
  { id:'p64', name:'Rahul Tewatia', country:'India', role:'AR', overseas:false, base:75, status:'available' },
  { id:'p65', name:'Abdul Samad', country:'India', role:'AR', overseas:false, base:50, status:'available' },
  { id:'p66', name:'Riyan Parag', country:'India', role:'AR', overseas:false, base:100, status:'available' },
  { id:'p67', name:'Sameer Rizvi', country:'India', role:'AR', overseas:false, base:50, status:'available' },

  { id:'p68', name:'Andre Russell', country:'West Indies', role:'AR', overseas:true, base:200, status:'available' },
  { id:'p69', name:'Glenn Maxwell', country:'Australia', role:'AR', overseas:true, base:200, status:'available' },
  { id:'p70', name:'Sunil Narine', country:'West Indies', role:'AR', overseas:true, base:150, status:'available' },
  { id:'p71', name:'Marcus Stoinis', country:'Australia', role:'AR', overseas:true, base:150, status:'available' },
  { id:'p72', name:'Liam Livingstone', country:'England', role:'AR', overseas:true, base:150, status:'available' },
  { id:'p73', name:'Sam Curran', country:'England', role:'AR', overseas:true, base:200, status:'available' },
  { id:'p74', name:'Rashid Khan', country:'Afghanistan', role:'AR', overseas:true, base:200, status:'available' },
  { id:'p75', name:'Wanindu Hasaranga', country:'Sri Lanka', role:'AR', overseas:true, base:150, status:'available' },
  { id:'p76', name:'Mitchell Marsh', country:'Australia', role:'AR', overseas:true, base:150, status:'available' },
  { id:'p77', name:'Mohammad Nabi', country:'Afghanistan', role:'AR', overseas:true, base:75, status:'available' },
  { id:'p78', name:'Moeen Ali', country:'England', role:'AR', overseas:true, base:100, status:'available' },
  { id:'p79', name:'Cameron Green', country:'Australia', role:'AR', overseas:true, base:200, status:'available' },
  { id:'p80', name:'Romario Shepherd', country:'West Indies', role:'AR', overseas:true, base:75, status:'available' },
  { id:'p81', name:'Dasun Shanaka', country:'Sri Lanka', role:'AR', overseas:true, base:75, status:'available' },

  // =========================
  // BOWLERS
  // =========================
  { id:'p82', name:'Jasprit Bumrah', country:'India', role:'BOWL', overseas:false, base:200, status:'available' },
  { id:'p83', name:'Mohammed Shami', country:'India', role:'BOWL', overseas:false, base:200, status:'available' },
  { id:'p84', name:'Mohammed Siraj', country:'India', role:'BOWL', overseas:false, base:150, status:'available' },
  { id:'p85', name:'Arshdeep Singh', country:'India', role:'BOWL', overseas:false, base:150, status:'available' },
  { id:'p86', name:'Kuldeep Yadav', country:'India', role:'BOWL', overseas:false, base:150, status:'available' },
  { id:'p87', name:'Yuzvendra Chahal', country:'India', role:'BOWL', overseas:false, base:150, status:'available' },
  { id:'p88', name:'Ravichandran Ashwin', country:'India', role:'BOWL', overseas:false, base:150, status:'available' },
  { id:'p89', name:'Bhuvneshwar Kumar', country:'India', role:'BOWL', overseas:false, base:100, status:'available' },
  { id:'p90', name:'T Natarajan', country:'India', role:'BOWL', overseas:false, base:100, status:'available' },
  { id:'p91', name:'Avesh Khan', country:'India', role:'BOWL', overseas:false, base:100, status:'available' },
  { id:'p92', name:'Prasidh Krishna', country:'India', role:'BOWL', overseas:false, base:100, status:'available' },
  { id:'p93', name:'Harshal Patel', country:'India', role:'BOWL', overseas:false, base:100, status:'available' },
  { id:'p94', name:'Mukesh Kumar', country:'India', role:'BOWL', overseas:false, base:75, status:'available' },
  { id:'p95', name:'Khaleel Ahmed', country:'India', role:'BOWL', overseas:false, base:75, status:'available' },
  { id:'p96', name:'Sandeep Sharma', country:'India', role:'BOWL', overseas:false, base:50, status:'available' },
  { id:'p97', name:'Mayank Yadav', country:'India', role:'BOWL', overseas:false, base:75, status:'available' },
  { id:'p98', name:'Umran Malik', country:'India', role:'BOWL', overseas:false, base:75, status:'available' },
  { id:'p99', name:'Varun Chakravarthy', country:'India', role:'BOWL', overseas:false, base:100, status:'available' },
  { id:'p100', name:'Ravi Bishnoi', country:'India', role:'BOWL', overseas:false, base:100, status:'available' },

  { id:'p101', name:'Pat Cummins', country:'Australia', role:'BOWL', overseas:true, base:200, status:'available' },
  { id:'p102', name:'Mitchell Starc', country:'Australia', role:'BOWL', overseas:true, base:200, status:'available' },
  { id:'p103', name:'Kagiso Rabada', country:'South Africa', role:'BOWL', overseas:true, base:200, status:'available' },
  { id:'p104', name:'Jofra Archer', country:'England', role:'BOWL', overseas:true, base:200, status:'available' },
  { id:'p105', name:'Trent Boult', country:'New Zealand', role:'BOWL', overseas:true, base:150, status:'available' },
  { id:'p106', name:'Anrich Nortje', country:'South Africa', role:'BOWL', overseas:true, base:150, status:'available' },
  { id:'p107', name:'Mark Wood', country:'England', role:'BOWL', overseas:true, base:150, status:'available' },
  { id:'p108', name:'Josh Hazlewood', country:'Australia', role:'BOWL', overseas:true, base:150, status:'available' },
  { id:'p109', name:'Alzarri Joseph', country:'West Indies', role:'BOWL', overseas:true, base:100, status:'available' },
  { id:'p110', name:'Mujeeb ur Rahman', country:'Afghanistan', role:'BOWL', overseas:true, base:75, status:'available' },
  { id:'p111', name:'Tim Southee', country:'New Zealand', role:'BOWL', overseas:true, base:100, status:'available' },
  { id:'p112', name:'Nandre Burger', country:'South Africa', role:'BOWL', overseas:true, base:50, status:'available' },
  { id:'p113', name:'Maheesh Theekshana', country:'Sri Lanka', role:'BOWL', overseas:true, base:100, status:'available' },
  { id:'p114', name:'Matheesha Pathirana', country:'Sri Lanka', role:'BOWL', overseas:true, base:150, status:'available' },
  { id:'p115', name:'Noor Ahmad', country:'Afghanistan', role:'BOWL', overseas:true, base:100, status:'available' },
  { id:'p116', name:'Reece Topley', country:'England', role:'BOWL', overseas:true, base:75, status:'available' },
  { id:'p117', name:'Lockie Ferguson', country:'New Zealand', role:'BOWL', overseas:true, base:100, status:'available' },
  { id:'p118', name:'Gerald Coetzee', country:'South Africa', role:'BOWL', overseas:true, base:100, status:'available' },
  { id:'p119', name:'Spencer Johnson', country:'Australia', role:'BOWL', overseas:true, base:75, status:'available' },
  { id:'p120', name:'Dilshan Madushanka', country:'Sri Lanka', role:'BOWL', overseas:true, base:75, status:'available' },
];
function getNextBidIncrement(currentBid) {
  if (currentBid < 100) return 10;
  if (currentBid < 500) return 25;
  return 50;
}

function formatLakhs(val) {
  if (val >= 100) return `₹${(val / 100).toFixed(2)}Cr`;
  return `₹${val}L`;
}

module.exports = { TEAMS, PLAYERS, getNextBidIncrement, formatLakhs };
