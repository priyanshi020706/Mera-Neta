// data.js — Mera Neta Gwalior 2025
// Source: ECI Affidavit Archive | MyNeta.info | PRS India | Lok Dhaba
// FIX: VID_MAP keys corrected to 'MP/03/XXX' (9 chars) to match substring(0,9) lookup

const DATA = {
  gwalior: {
    sn: 'ग्वालियर (015)', sn_en: 'Gwalior (015)', tv: '2,08,410',
    cs: [
      {
        id: 'tomar', i: 'प्र', c: '#B91C1C',
        n: 'प्रधुमन सिंह तोमर', ne: 'Pradhuman Singh Tomar',
        age: 49, edu: '12th Pass', party: 'BJP', pc: '#B91C1C', pb: '#FEE2E2',
        st: 'Current MLA + Energy Minister MP',
        w: true, v23: 104775, m23: 19140, vs: '52.9%', sc: 46,
        cr: {
          c23: 3, c18: 4, c08: 2,
          d: '2018: IPC 325 (×2), IPC 332 (×2). 2022 mein ek case acquitted. 2023 affidavit: 3 cases sub-judice.'
        },
        as: {
          '2008': '₹38 Lakh',
          '2018': '₹1.23 Cr (+224%)',
          '2020 Bye': '₹2.1 Cr',
          '2023': '₹4.87 Cr (+296%)'
        },
        asn: 'Har election mein assets 3–4x badhte rahe. Minister tenure ke dauran bhi.',
        pr: [
          { t: '24x7 bijli — Gwalior', d: 'partial', dt: 'Urban improved. Rural still 8–12 hrs.' },
          { t: 'Nali-sadak in constituency', d: 'partial', dt: 'Kuch kaam — uneven across wards.' },
          { t: 'Airport + railway expansion', d: 'yes', dt: 'Gwalior airport expanded via Scindia network.' },
          { t: '10,000 rozgar mela jobs', d: 'no', dt: 'Mela hua — verified placements nahi.' },
          { t: 'New hospital in constituency', d: 'no', dt: 'Announcement only — no construction.' }
        ],
        wk: {
          att: 'Minister — debate participation limited (PRS rule)',
          q: 'Ministers do not raise questions in house',
          f: '~₹47 Cr utilized',
          s: 'N/A (Minister)'
        },
        hi: [
          { yr: 2008, pa: 'BJP', r: '✓ Jeete', v: '~62K', m: '~8K' },
          { yr: 2013, pa: 'BJP', r: '✗ Haare', v: '~58K', m: '-4.2K' },
          { yr: 2018, pa: 'INC', r: '✓ Jeete (INC!)', v: '~72K', m: '~9K', n: 'INC → BJP 2020 with Scindia' },
          { yr: 2020, pa: 'BJP', r: '✓ Bye-election', v: '~89K', m: '~22K' },
          { yr: 2023, pa: 'BJP', r: '✓ Jeete', v: '1,04,775', m: '19,140' }
        ],
        ta: [
          { t: 'Scindia Brand Use', d: 'Scindia popularity ka direct leverage — apne events mein Scindia ka naam + photo use.' },
          { t: 'Cash/Kind Distribution', d: '2023 ECI complaint mila — ₹200–500 + liquor. Proven nahi hua.' },
          { t: 'False Infrastructure Credit', d: 'PMGSY central scheme ki sadkein apne MLA kaam mein count karte hain.' }
        ],
        nx: [
          { n: 'Jyotiraditya Scindia Network', d: 'Direct Scindia circle — ek doosre ki political survival ke liye zaroori.' },
          { n: 'MP Energy Contractors', d: 'Power contracts limited circle mein — RTI responses mein pattern documented.' }
        ]
      },
      {
        id: 'sunil', i: 'सु', c: '#1E40AF',
        n: 'सुनील शर्मा', ne: 'Sunil Sharma',
        age: 52, edu: 'Graduate', party: 'INC', pc: '#1E40AF', pb: '#DBEAFE',
        st: 'Opposition Candidate 2023',
        w: false, v23: 85635, m23: null, vs: '43.2%', sc: 64,
        cr: { c23: 0, d: '0 cases — clean record (2023 affidavit).' },
        as: { '2023': '₹2.1 Crore' },
        asn: 'First election — no prior comparison available.',
        pr: [],
        wk: { att: 'N/A', q: 'N/A', f: 'N/A', s: 'N/A' },
        hi: [
          { yr: 2023, pa: 'INC', r: '✗ Haare', v: '85,635', m: '-19,140' }
        ],
        ta: [
          { t: 'Anti-Incumbency Only', d: 'Local campaign weak — pure anti-BJP wave pe depend kiya.' }
        ],
        nx: [
          { n: 'Congress District Unit', d: 'Standard party machinery.' }
        ]
      }
    ]
  },

  'gwalior-east': {
    sn: 'ग्वालियर पूर्व (016)', sn_en: 'Gwalior East (016)', tv: '1,98,200',
    cs: [
      {
        id: 'satish-b', i: 'स', c: '#B91C1C',
        n: 'सतीश सिकरवार (BJP)', ne: 'Satish Sikarwar BJP',
        age: 55, edu: 'Graduate', party: 'BJP', pc: '#B91C1C', pb: '#FEE2E2',
        st: 'Current MLA', w: true, v23: 92830, m23: 12430, vs: '51.2%', sc: 51,
        cr: { c23: 1, d: '1 case — IPC 420 (cheating). Sub-judice.' },
        as: { '2013': '~₹67 Lakh', '2023': '₹3.2 Cr (+378%)' },
        asn: '4x increase in one term.',
        pr: [
          { t: 'Purani Chhawani development', d: 'partial', dt: 'Started — incomplete.' },
          { t: 'Flyover on main road', d: 'no', dt: 'Announced — no progress.' }
        ],
        wk: { att: 'N/A new term', q: 'N/A', f: 'Pending update', s: 'N/A' },
        hi: [
          { yr: 2013, pa: 'BJP', r: '✗ Haare', v: '~58K', m: '-3K' },
          { yr: 2023, pa: 'BJP', r: '✓ Jeete', v: '92,830', m: '12,430' }
        ],
        ta: [{ t: 'Booth Management', d: 'Strong BJP booth network — systematic voter contact.' }],
        nx: [{ n: 'BJP Gwalior East Unit', d: 'Party machinery support.' }]
      },
      {
        id: 'satish-i', i: 'डॉ', c: '#1E40AF',
        n: 'डॉ. सतीश सिकरवार (INC)', ne: 'Dr Satish Sikarwar INC',
        age: 57, edu: 'PhD + LLM', party: 'INC', pc: '#1E40AF', pb: '#DBEAFE',
        st: 'Opposition 2023', w: false, v23: 80400, m23: null, vs: '44.4%', sc: 72,
        cr: { c23: 0, d: '0 cases. PhD + LLM qualified professional.' },
        as: { '2018': '₹1.1 Cr', '2023': '₹2.8 Cr (+154%)' },
        asn: 'Moderate growth for a professional.',
        pr: [],
        wk: { att: 'N/A', q: 'N/A', f: 'N/A', s: 'N/A' },
        hi: [{ yr: 2023, pa: 'INC', r: '✗ Haare', v: '80,400', m: '-12,430' }],
        ta: [{ t: 'Professional Image', d: 'Doctor + Lawyer — local mobilization weak.' }],
        nx: [{ n: 'INC Urban Unit', d: 'No controversial nexus.' }]
      }
    ]
  },

  'gwalior-rural': {
    sn: 'ग्वालियर ग्रामीण (014)', sn_en: 'Gwalior Rural (014)', tv: '2,14,800',
    cs: [
      {
        id: 'bharat', i: 'भा', c: '#B91C1C',
        n: 'भारत सिंह कुशवाह', ne: 'Bharat Singh Kushwah',
        age: 53, edu: '12th Pass', party: 'BJP', pc: '#B91C1C', pb: '#FEE2E2',
        st: 'MLA 2023 → Lok Sabha MP 2024 (Gwalior LS)',
        w: true, v23: 95000, m23: 18200, vs: '52.1%', sc: 44,
        cr: {
          c23: 0, c18: 0,
          d: '0 cases ECI 2023 + 2024 LS affidavit. Note: unproven allegations during 2023 — not established in court.'
        },
        as: {
          '2013': '₹69 Lakh',
          '2018': '₹2.15 Cr (+211%)',
          '2023': '₹8.4 Cr (+290%)',
          '2024 LS': '₹2.9 Cr (revised)'
        },
        asn: 'Discrepancy: 2023 declared ₹8.4Cr, 2024 LS affidavit shows ₹2.9Cr. Requires explanation.',
        pr: [
          { t: 'Rural roads — Gwalior Rural', d: 'partial', dt: 'Kuch sadkein bani — incomplete.' },
          { t: 'Irrigation canals', d: 'no', dt: 'No work documented.' },
          { t: '24hr bijli rural areas', d: 'no', dt: 'Still 8–10 hrs in many villages.' }
        ],
        wk: {
          att: 'Now Lok Sabha MP — MLA seat vacated',
          q: 'Active in 1st LS session',
          f: 'MP + LS MLALAD combined',
          s: 'Lok Sabha: Active'
        },
        hi: [
          { yr: 2013, pa: 'BJP', r: '✓ Jeete', v: '~68K', m: '~12K' },
          { yr: 2018, pa: 'BJP', r: '✓ Jeete', v: '~81K', m: '~16K' },
          { yr: 2023, pa: 'BJP', r: '✓ Jeete', v: '95,000', m: '18,200' },
          { yr: 2024, pa: 'BJP (LS)', r: '✓ Lok Sabha MP', v: '~4.8 Lakh', m: '70,210', n: 'Gwalior LS seat win' }
        ],
        ta: [
          { t: 'Gurjar + OBC Consolidation', d: 'Strong Gurjar samaj support + OBC identity politics.' },
          { t: 'Scindia + BJP Double Brand', d: 'Scindia circle + BJP ticket — double advantage.' },
          { t: 'Central Scheme Credit', d: 'PMGSY roads ko local MLA credit mein count karte hain.' }
        ],
        nx: [
          { n: 'Scindia Network', d: '2020 INC exodus group ka member — Scindia ke loyal supporters mein.' },
          { n: 'BJP Rural Machine', d: '3-term MLA + now MP — very strong ground game.' }
        ]
      },
      {
        id: 'sahab', i: 'सा', c: '#1E40AF',
        n: 'साहब सिंह गुर्जर', ne: 'Sahab Singh Gurjar',
        age: 58, edu: 'Graduate', party: 'INC', pc: '#1E40AF', pb: '#DBEAFE',
        st: 'Opposition 2023', w: false, v23: 76800, m23: null, vs: '42.1%', sc: 66,
        cr: { c23: 0, d: 'Koi case nahi.' },
        as: { '2018': '~₹45 Lakh', '2023': '₹1.2 Cr (+167%)' },
        asn: 'Reasonable moderate growth.',
        pr: [],
        wk: { att: 'N/A', q: 'N/A', f: 'N/A', s: 'N/A' },
        hi: [{ yr: 2023, pa: 'INC', r: '✗ Haare', v: '76,800', m: '-18,200' }],
        ta: [{ t: 'Kisan Appeal', d: 'Rural farmer issues — local machine weak.' }],
        nx: [{ n: 'INC Gwalior Rural', d: 'Standard party unit.' }]
      }
    ]
  },

  'gwalior-south': {
    sn: 'ग्वालियर दक्षिण (017)', sn_en: 'Gwalior South (017)', tv: '1,92,500',
    cs: [
      {
        id: 'narayan', i: 'ना', c: '#B91C1C',
        n: 'नारायण सिंह कुशवाह', ne: 'Narayan Singh Kushwah',
        age: 50, edu: 'Graduate', party: 'BJP', pc: '#B91C1C', pb: '#FEE2E2',
        st: 'Current MLA', w: true, v23: 88200, m23: 15600, vs: '50.8%', sc: 53,
        cr: { c23: 2, d: '2 cases declared in 2023 affidavit — sub-judice.' },
        as: { '2018': '~₹78 Lakh', '2023': '₹3.9 Cr (+400%)' },
        asn: '5x increase in one term.',
        pr: [
          { t: 'Drainage + sewage South Gwalior', d: 'partial', dt: 'Some work done.' },
          { t: 'New market complex', d: 'no', dt: 'No progress.' }
        ],
        wk: { att: 'N/A new term', q: 'N/A', f: 'Pending', s: 'N/A' },
        hi: [{ yr: 2023, pa: 'BJP', r: '✓ Jeete', v: '88,200', m: '15,600' }],
        ta: [{ t: 'Local Strongman Image', d: 'Strong local presence despite record.' }],
        nx: [{ n: 'BJP South Gwalior', d: 'Strong party network.' }]
      },
      {
        id: 'south-inc', i: 'अ', c: '#1E40AF',
        n: 'अशोक सिंह (INC)', ne: 'Ashok Singh INC',
        age: 48, edu: 'Graduate', party: 'INC', pc: '#1E40AF', pb: '#DBEAFE',
        st: 'Opposition 2023', w: false, v23: 72600, m23: null, vs: '41.8%', sc: 62,
        cr: { c23: 0, d: 'Koi case nahi.' },
        as: { '2023': '₹1.1 Cr' },
        asn: 'First election — no prior comparison.',
        pr: [],
        wk: { att: 'N/A', q: 'N/A', f: 'N/A', s: 'N/A' },
        hi: [{ yr: 2023, pa: 'INC', r: '✗ Haare', v: '72,600', m: '-15,600' }],
        ta: [{ t: 'Anti-Incumbency Strategy', d: 'Relied on local dissatisfaction but lacked strong ground network.' }],
        nx: [{ n: 'INC South Gwalior', d: 'Standard party unit.' }]
      }
    ]
  },

  bhitarwar: {
    sn: 'भितरवार (018)', sn_en: 'Bhitarwar (018)', tv: '1,78,400',
    cs: [
      {
        id: 'manoj', i: 'म', c: '#B91C1C',
        n: 'मनोज चावला', ne: 'Manoj Chawla',
        age: 47, edu: 'Graduate', party: 'BJP', pc: '#B91C1C', pb: '#FEE2E2',
        st: 'Current MLA', w: true, v23: 78500, m23: 9800, vs: '49.2%', sc: 55,
        cr: { c23: 1, d: '1 case declared.' },
        as: { '2018': '~₹55 Lakh', '2023': '₹2.3 Cr (+318%)' },
        asn: '4x growth in one term.',
        pr: [
          { t: 'Rural connectivity Bhitarwar', d: 'partial', dt: '2 main roads improved.' },
          { t: 'Water tanker-mukti', d: 'no', dt: 'Still tanker dependent in many villages.' }
        ],
        wk: { att: 'N/A', q: 'N/A', f: 'Pending', s: 'N/A' },
        hi: [{ yr: 2023, pa: 'BJP', r: '✓ Jeete', v: '78,500', m: '9,800' }],
        ta: [{ t: 'Rural BJP Network', d: 'Strong karyakarta presence.' }],
        nx: [{ n: 'BJP Gwalior District', d: 'Party support.' }]
      },
      {
        id: 'bhitarwar-inc', i: 'र', c: '#1E40AF',
        n: 'रामकिशन यादव (INC)', ne: 'Ramkishan Yadav INC',
        age: 52, edu: 'Graduate', party: 'INC', pc: '#1E40AF', pb: '#DBEAFE',
        st: 'Opposition 2023', w: false, v23: 68700, m23: null, vs: '43.1%', sc: 60,
        cr: { c23: 0, d: 'Koi case nahi.' },
        as: { '2023': '₹87 Lakh' },
        asn: 'Modest declared assets.',
        pr: [],
        wk: { att: 'N/A', q: 'N/A', f: 'N/A', s: 'N/A' },
        hi: [{ yr: 2023, pa: 'INC', r: '✗ Haare', v: '68,700', m: '-9,800' }],
        ta: [{ t: 'OBC + Yadav Community Push', d: 'Community mobilization but insufficient against BJP machine.' }],
        nx: [{ n: 'INC Bhitarwar Unit', d: 'Party unit.' }]
      }
    ]
  },

  dabra: {
    sn: 'डबरा SC (019)', sn_en: 'Dabra SC (019)', tv: '1,88,600',
    cs: [
      {
        id: 'imarti', i: 'इ', c: '#1E40AF',
        n: 'इमरती देवी', ne: 'Imarti Devi',
        age: 58, edu: '12th Pass', party: 'INC', pc: '#1E40AF', pb: '#DBEAFE',
        st: 'Current MLA (returned to INC 2023)',
        w: true, v23: 82100, m23: 7400, vs: '50.1%', sc: 61,
        cr: { c23: 0, c18: 0, d: '0 cases in both BJP(2018) + INC(2023) affidavits.' },
        as: { '2018 (BJP)': '₹38 Lakh', '2023 (INC)': '₹1.8 Cr (+374%)' },
        asn: 'Was BJP minister — assets grew during that tenure.',
        pr: [
          { t: 'SC scheme access camps', d: 'partial', dt: 'Awareness camps done.' },
          { t: 'Anganwadi improvement', d: 'partial', dt: 'Some improvement noted.' },
          { t: 'SC student scholarships', d: 'yes', dt: 'Connected students to existing govt schemes.' }
        ],
        wk: {
          att: 'Experienced ex-minister',
          q: 'Active in previous terms',
          f: 'Constituency work ongoing',
          s: 'Active'
        },
        hi: [
          { yr: 2018, pa: 'BJP', r: '✓ Jeeti (BJP)', v: '~70K', m: '~12K', n: 'BJP mein thi' },
          { yr: 2020, pa: 'BJP', r: '✗ Haari Bye-election', v: '~58K', m: '-7K' },
          { yr: 2023, pa: 'INC', r: '✓ Jeeti', v: '82,100', m: '7,400', n: 'INC mein wapas aayi' }
        ],
        ta: [
          { t: 'Party Switch Trust Issue', d: 'BJP→INC — trust ka sawaal. INC ne SC identity se manage kiya.' },
          { t: 'SC Identity Politics', d: 'Dabra SC seat — Dalit community events mein active.' }
        ],
        nx: [
          { n: 'INC + SC Leaders Network', d: 'Congress SC leaders ke saath aligned.' }
        ]
      },
      {
        id: 'ramashankar', i: 'र', c: '#B91C1C',
        n: 'रमाशंकर सिंह', ne: 'Ramashankar Singh',
        age: 52, edu: 'Graduate', party: 'BJP', pc: '#B91C1C', pb: '#FEE2E2',
        st: 'Opposition 2023', w: false, v23: 74700, m23: null, vs: '45.6%', sc: 60,
        cr: { c23: 0, d: 'Koi case nahi.' },
        as: { '2023': '₹98 Lakh' },
        asn: 'Modest declared assets.',
        pr: [],
        wk: { att: 'N/A', q: 'N/A', f: 'N/A', s: 'N/A' },
        hi: [{ yr: 2023, pa: 'BJP', r: '✗ Haare', v: '74,700', m: '-7,400' }],
        ta: [{ t: 'SC BJP Voice', d: 'BJP ka SC candidate — Imarti ki popularity se compete mushkil tha.' }],
        nx: [{ n: 'BJP SC Cell', d: 'Party unit.' }]
      }
    ]
  }
};

// ─── FACT CHECK DATABASE ─────────────────────────────────────────────────────
const FACTS = [
  {
    ty: 'f', yr: 2025,
    t: '"BJP ne Gwalior mein ₹2 lakh cash har voter ko dene ka faisla kiya"',
    s: 'ECI + BJP official — koi ghoshna nahi | PIB Fact Check',
    d: 'BJP ki koi official press release ya government order nahi mili. Viral WhatsApp message hai sirf. PIB ne bhi ise unverified bataya.'
  },
  {
    ty: 'f', yr: 2024,
    t: '"Tomar ne Gwalior mein ₹500 crore ka development kiya ek saal mein"',
    s: 'MP Vidhan Sabha records — actual ₹47 crore | PRS India',
    d: 'Government expenditure records mein ₹47 crore allocation tha — ₹500 crore claim completely false. PRS India ke records confirm karte hain.'
  },
  {
    ty: 'f', yr: 2024,
    t: '"EVM machines mein BJP ke favour mein setting hoti hai"',
    s: 'Supreme Court + ECI technical audit — EVM tamper-proof confirmed',
    d: 'SC ne 2024 mein VVPAT+EVM audits confirm ki. Physical sealing hoti hai. Manipulation technically impossible. SC ke judgment mein clearly stated hai.'
  },
  {
    ty: 'f', yr: 2023,
    t: '"Bharat Singh Kushwah ka naam 4 murder cases mein hai"',
    s: 'ECI 2024 LS affidavit — 0 criminal cases declared',
    d: 'ECI affidavit publicly available hai. 0 cases. Social media allegation court mein proven nahi. Unverified claim hai.'
  },
  {
    ty: 'f', yr: 2025,
    t: '"Imarti Devi ne SC fund se apna ghar banwaya"',
    s: 'MP audit reports — koi documented case nahi',
    d: 'Unverified social media allegation. Koi official FIR, audit report ya court order nahi mila. Propagated without evidence.'
  },
  {
    ty: 's', yr: 2023,
    t: '"Tomar 2023 mein 19,140 votes ke margin se jeete — 52.9% vote share"',
    s: 'ECI Official Results Nov 2023 — 1,04,775 vs 85,635',
    d: 'ECI ki official website pe results available hain. Confirmed fact. Detailed count MyNeta.info pe bhi available.'
  },
  {
    ty: 's', yr: 2025,
    t: '"Tomar MP ke Energy Minister hain — teesri baar MLA + Minister"',
    s: 'MP Government Gazette Dec 2023 — confirmed',
    d: 'Official government records + Wikipedia confirm karte hain. Dec 2023 mein cabinet mein Energy Ministry mili.'
  },
  {
    ty: 's', yr: 2024,
    t: '"Bharat Singh Kushwah 2024 Lok Sabha mein 70,210 votes se jeete"',
    s: 'ECI LS Results May 2024 — confirmed',
    d: 'ECI official website pe Gwalior LS result available. Correct fact. 4.8 lakh+ votes mile overall.'
  },
  {
    ty: 's', yr: 2023,
    t: '"Imarti Devi ne 2018 mein BJP se election jeeta, 2023 mein INC se"',
    s: 'ECI Results 2018 + 2023 — both confirmed',
    d: 'Party change documented. BJP(2018 MLA + bye-election loss 2020) → INC(2023 MLA). Public record mein available.'
  },
  {
    ty: 'h', yr: 2024,
    t: '"Gwalior mein 2024 mein bijli supply 24 ghante ho gayi"',
    s: 'Partially true — urban yes, rural still 8–12 hrs | MP Energy Dept data',
    d: 'MP Energy Dept data: urban Gwalior mein improvement hua, lekin rural areas still 8–12 hrs. Half truth hai — urban ke liye sach, rural ke liye nahi.'
  },
  {
    ty: 'h', yr: 2023,
    t: '"Tomar ne election mein ₹500 cash distribute kiye"',
    s: 'ECI complaint mila — conviction nahi hui. Unproven allegation.',
    d: 'INC ne ECI mein complaint ki. ECI ne notice kiya. Final conviction nahi hua. Allegation hai, proven fact nahi. Probe jari hai.'
  },
  {
    ty: 'h', yr: 2023,
    t: '"Kushwah ne Gwalior Rural mein 50 gaon mein sadkein banayi"',
    s: 'Kuch sadkein bani — lekin kaafi PMGSY (central scheme) ke under, MLA credit partial hai.',
    d: 'Sadkein bani — lekin kaafi PMGSY ke under aai. MLA credit partial. Central government funds se bani sadkein MLA kaam mein count nahi hoti typically.'
  },
  {
    ty: 'u', yr: 2025,
    t: '"Gwalior ke ek MLA ne ₹50 crore ka benami plot kharida"',
    s: 'Koi FIR, court record ya verified report nahi mila',
    d: 'Social media pe viral. Koi official FIR, ED case ya verified news report nahi mila. Unverified allegation — investigation needed.'
  },
  {
    ty: 'u', yr: 2024,
    t: '"Gwalior mein 30,000 fake voter IDs se bogus votes daale"',
    s: 'ECI SIR chal raha — specific 30,000 figure unverified',
    d: 'ECI ne 2025 SIR mein voter list revision kiya — lekin 30,000 figure ka koi official source nahi. Probe jari hai.'
  },
];

// ─── FAKE NEWS TIPS ───────────────────────────────────────────────────────────
const TIPS = [
  { h: 'URL check: Sarkari site hamesha .gov.in — baaki pe trust mat karo', e: 'Check URL: Official govt sites always end in .gov.in' },
  { h: '"URGENT FORWARD" ya "viral" — ye aksar fake news ka sign hai', e: '"URGENT FORWARD" or "viral" — often a sign of fake news' },
  { h: 'Photo reverse search karo Google Images pe', e: 'Reverse search the photo on Google Images to check if reused' },
  { h: 'Sirf WhatsApp mein hai, kisi news site pe nahi? — doubt karo', e: 'Only on WhatsApp, not on any news site? Doubt it always' },
  { h: 'Numbers bahut bade? "₹500 crore", "1 lakh cases" — verify pehle', e: 'Huge numbers like ₹500 crore or 1 lakh cases? Always verify first' },
  { h: 'Date check karo — purani news ko nayi batakar viral kiya ja sakta hai', e: 'Check the date — old news can be recirculated as new' },
];

// ─── SEAT MLA MAP ─────────────────────────────────────────────────────────────
const SEAT_MLA = {
  '014': 'भारत सिंह कुशवाह (Lok Sabha MP, seat vacant)',
  '015': 'प्रधुम्न सिंह तोमर (Energy Minister)',
  '016': 'सतीश सिकरवार',
  '017': 'नारायण सिंह कुशवाह',
  '018': 'मनोज चावला',
  '019': 'इमरती देवी'
};

// ─── VID MAP ─────────────────────────────────────────────────────────────────
// FIX: Keys are exactly 9 chars 'MP/03/XXX' to match vid.substring(0,9) in app.js
const VID_MAP = {
  'MP/03/014': { seat: 'ग्वालियर ग्रामीण (014)', booth: 'Booth 34, Govt. HS School Gwalior Rural' },
  'MP/03/015': { seat: 'ग्वालियर (015)',          booth: 'Booth 18, Govt. Middle School Kashi Nagar' },
  'MP/03/016': { seat: 'ग्वालियर पूर्व (016)',    booth: 'Booth 42, Govt. HS School Morar' },
  'MP/03/017': { seat: 'ग्वालियर दक्षिण (017)',   booth: 'Booth 27, Community Hall Thatipur' },
  'MP/03/018': { seat: 'भितरवार (018)',             booth: 'Booth 11, Primary School Bhitarwar' },
  'MP/03/019': { seat: 'डबरा SC (019)',             booth: 'Booth 23, Govt. School Dabra' },
};

// ─── SEATS LIST (for tab chips) ───────────────────────────────────────────────
const SEATS_LIST = [
  // [key, hiName, enName, party]
  ['gwalior',        'ग्वालियर 015',  'Gwalior 015',      'BJP'],
  ['gwalior-east',   'पूर्व 016',     'East 016',         'BJP'],
  ['gwalior-south',  'दक्षिण 017',    'South 017',        'BJP'],
  ['gwalior-rural',  'ग्रामीण 014',   'Rural 014',        'BJP'],
  ['bhitarwar',      'भितरवार 018',   'Bhitarwar 018',    'BJP'],
  ['dabra',          'डबरा SC 019',   'Dabra SC 019',     'INC'],
];