/* Saved SQL results from B03_Biotech_RD_Runway.ipynb (see section numbers). Units: $ millions unless noted. */
window.DATA = {
  // 5.1.1 (10-K filers) + 5.1.2 (totals, $M, annual) + 5.1.5 (median years covered) + 5.1.3 (combined cash, see issue log)
  annual: [
    {y:2016,filers:67, rd:7109.4, rdN:67, rdAvg:106.1, uc:8342.4, ucN:67, ucAvg:124.5, tc:5420.0, tcN:47, tcAvg:115.3, rc:135.7,rcN:38,rcAvg:3.6, med:0.93,under:53.0,runN:66, comb:13898.0},
    {y:2017,filers:81, rd:8719.7, rdN:81, rdAvg:107.7, uc:11394.8,ucN:81, ucAvg:140.7, tc:10195.6,tcN:65, tcAvg:156.9, rc:145.5,rcN:47,rcAvg:3.1, med:1.34,under:39.5,runN:81, comb:21735.9},
    {y:2018,filers:95, rd:11285.5,rdN:95, rdAvg:118.8, uc:12146.3,ucN:95, ucAvg:127.9, tc:10969.4,tcN:72, tcAvg:152.4, rc:180.3,rcN:59,rcAvg:3.1, med:0.99,under:51.6,runN:95, comb:23295.9},
    {y:2019,filers:104,rd:14903.5,rdN:104,rdAvg:143.3, uc:19271.4,ucN:102,ucAvg:188.9, tc:17170.0,tcN:76, tcAvg:225.9, rc:244.0,rcN:65,rcAvg:3.8, med:1.11,under:44.1,runN:102,comb:36685.5},
    {y:2020,filers:125,rd:19660.8,rdN:124,rdAvg:158.6, uc:32179.0,ucN:123,ucAvg:261.6, tc:29414.2,tcN:93, tcAvg:316.3, rc:299.1,rcN:80,rcAvg:3.7, med:2.01,under:23.0,runN:122,comb:61892.3},
    {y:2021,filers:145,rd:23007.9,rdN:142,rdAvg:162.0, uc:39849.9,ucN:143,ucAvg:278.7, tc:38726.9,tcN:104,tcAvg:372.4, rc:321.3,rcN:93,rcAvg:3.5, med:1.67,under:21.4,runN:140,comb:78898.1},
    {y:2022,filers:141,rd:22394.4,rdN:141,rdAvg:158.8, uc:30460.6,ucN:139,ucAvg:219.1, tc:31516.3,tcN:104,tcAvg:303.0, rc:349.5,rcN:93,rcAvg:3.8, med:0.96,under:50.7,runN:138,comb:62326.4},
    {y:2023,filers:122,rd:24353.8,rdN:122,rdAvg:199.6, uc:27650.5,ucN:120,ucAvg:230.4, tc:26438.2,tcN:90, tcAvg:293.8, rc:392.8,rcN:79,rcAvg:5.0, med:0.97,under:52.1,runN:119,comb:54481.6},
    {y:2024,filers:115,rd:22883.8,rdN:115,rdAvg:199.0, uc:20130.1,ucN:113,ucAvg:178.1, tc:20927.5,tcN:89, tcAvg:235.1, rc:343.8,rcN:75,rcAvg:4.6, med:0.84,under:58.0,runN:112,comb:41401.4},
    {y:2025,filers:102,rd:21902.3,rdN:101,rdAvg:216.9, uc:22091.9,ucN:99, ucAvg:223.2, tc:22579.3,tcN:73, tcAvg:309.3, rc:277.7,rcN:62,rcAvg:4.5, med:0.95,under:51.0,runN:98, comb:44948.8}
  ],
  // 5.1.6 annual runway by size, pooled 2016-2025 (company-years)
  runwayBySize: [
    {s:"Large",cy:101,med:1.13,under:44.6},{s:"Mid",cy:359,med:1.18,under:43.2},{s:"Small",cy:535,med:1.08,under:46.2},
    {s:"No data",cy:75,med:2.01,under:25.3},{s:"None",cy:3,med:3.31,under:0.0}
  ],
  // 5.3 cash holdings: company-level median balance across all 10-K/10-Q period-ends, then avg/median across companies ($M)
  flagshipCash: {
    "Unrestricted Cash":{F:{n:17,p:273,avg:193.93,med:81.77},N:{n:224,p:3306,avg:135.77,med:63.94}},
    "Restricted Cash":  {F:{n:8, p:49, avg:3.16,  med:1.29}, N:{n:82, p:729, avg:5.72,  med:1.21}},
    "Total Cash":       {F:{n:14,p:229,avg:229.05,med:96.22},N:{n:172,p:1978,avg:171.33,med:79.59}}
  },
  // 5.4 quarterly funding capacity: median of (unrestricted cash / quarterly R&D) over company-periods
  flagshipRunway: {F:{n:17,p:285,q:4.08},N:{n:219,p:3448,q:4.83}},
  // 5.5 latest size category per company (public float)
  sizeDist: {F:{Large:2,Mid:1,Small:11},N:{Large:16,Mid:67,Small:126}},
  // 5.6 quarterly R&D ($M per quarter) by size and group
  rdBySize: {
    Large:{F:{n:3,avg:278.73,med:77.99},N:{n:27,avg:103.43,med:66.53}},
    Mid:  {F:{n:10,avg:26.53,med:22.96},N:{n:117,avg:25.43,med:20.91}},
    Small:{F:{n:11,avg:18.81,med:18.08},N:{n:159,avg:11.88,med:9.70}}
  },
  // 5.2.2 status by years in sample (% of companies), n = companies reaching that year
  journey: [
    {t:1,n:170,cz:11.76,F:43.53,rz:3.53,S:41.18},{t:2,n:170,cz:3.53,F:47.65,rz:1.76,S:47.06},
    {t:3,n:170,cz:0,F:28.24,rz:1.18,S:70.59},{t:4,n:167,cz:11.38,F:26.95,rz:0,S:61.68},
    {t:5,n:145,cz:14.48,F:33.10,rz:0.69,S:51.72},{t:6,n:123,cz:26.83,F:30.89,rz:0.81,S:41.46},
    {t:7,n:88,cz:19.32,F:25.00,rz:1.14,S:54.55},{t:8,n:63,cz:22.22,F:20.63,rz:1.59,S:55.56},
    {t:9,n:50,cz:34.00,F:14.00,rz:2.00,S:50.00},{t:10,n:35,cz:91.43,F:5.71,rz:0,S:2.86}
  ],
  // 5.2.3 year-over-year co-movement (company-years)
  comove: {upUp:299,upDown:222,downUp:120,downDown:176},
  // 5.1.8 Moderna annual R&D ($M) and rank among MA biotechs
  moderna: [
    {y:2018,rank:4,rd:454.1},{y:2019,rank:7,rd:496.3},{y:2020,rank:3,rd:1370.3},{y:2021,rank:3,rd:1991.0},
    {y:2022,rank:1,rd:3295.0},{y:2023,rank:1,rd:4845.0},{y:2024,rank:1,rd:4543.0},{y:2025,rank:2,rd:3132.0}
  ],
  // 5.4 validation query: Flagship IPO roster vs. final_master_table
  roster: [
    ["Acceleron Pharma",1280600,2013,2021,"FOUND",18,"2017-03-31","2021-09-30"],
    ["Agios Pharmaceuticals",1439222,2013,null,"FOUND",37,"2017-03-31","2026-06-30"],
    ["Axcella Health",1633070,2019,2023,"FOUND",16,"2019-03-31","2023-06-30"],
    ["BIND Therapeutics",1385228,2013,2016,"FOUND",2,"2016-03-31","2016-06-30"],
    ["Codiak BioSciences",1659352,2020,2023,"FOUND",8,"2020-12-31","2022-09-30"],
    ["Denali Therapeutics",1714899,2017,null,"MISSING",null,null,null],
    ["Editas Medicine",1650664,2016,null,"FOUND",36,"2017-03-31","2026-06-30"],
    ["Evelo Biosciences",1694665,2018,2023,"FOUND",23,"2018-03-31","2023-09-30"],
    ["Foghorn Therapeutics",1822462,2020,null,"FOUND",24,"2020-09-30","2026-06-30"],
    ["Generate:Biomedicines",2100782,2026,null,"FOUND",2,"2026-03-31","2026-06-30"],
    ["Kaleido Biosciences",1751299,2019,2022,"FOUND",12,"2019-03-31","2021-12-31"],
    ["Moderna",1682852,2018,null,"FOUND",30,"2018-12-31","2026-06-30"],
    ["Omega Therapeutics",1850838,2021,2025,"FOUND",14,"2021-06-30","2024-09-30"],
    ["Quanterix",1503274,2017,null,"MISSING",null,null,null],
    ["Rubius Therapeutics",1709401,2018,2023,"FOUND",19,"2018-06-30","2022-12-31"],
    ["Sana Biotechnology",1770121,2021,null,"MISSING",null,null,null],
    ["Selecta Biosciences",1453687,2016,null,"FOUND",28,"2017-03-31","2024-03-31"],
    ["Seres Therapeutics",1609809,2015,null,"FOUND",37,"2017-03-31","2026-06-30"],
    ["Sigilon Therapeutics",1821323,2020,2023,"FOUND",10,"2021-03-31","2023-06-30"],
    ["Syros Pharmaceuticals",1556263,2016,2025,"FOUND",30,"2017-03-31","2024-09-30"]
  ],
  // 5.1.7 top R&D spenders: ONLY the rows visible in the saved (truncated) output
  topPartial: [
    {y:2016,rank:1,name:"Biogen Inc.",size:"Large",rd:1973.3},{y:2016,rank:2,name:"Vertex Pharmaceuticals",size:"Large",rd:1047.7},
    {y:2016,rank:3,name:"Alnylam Pharmaceuticals",size:"Large",rd:382.4},{y:2016,rank:4,name:"Tesaro, Inc.",size:"Large",rd:235.1},
    {y:2016,rank:5,name:"Agios Pharmaceuticals",size:"Mid",rd:220.2},
    {y:2025,rank:6,name:"Beam Therapeutics",size:"Mid",rd:409.6},{y:2025,rank:7,name:"Dyne Therapeutics",size:"Mid",rd:398.3},
    {y:2025,rank:8,name:"Agios Pharmaceuticals",size:"Mid",rd:339.5},{y:2025,rank:9,name:"Viridian Therapeutics",size:"Mid",rd:338.9},
    {y:2025,rank:10,name:"Vor Biopharma",size:"Small",rd:321.5}
  ]
};
