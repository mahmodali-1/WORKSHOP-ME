// Weekly shift schedule for the workshop info screen.
// Row format: "Name|Shift|Friday|Remarks|Role"  (Shift/Friday: 1, 2, 3, S1, S2, A/L, V or -)
var SCHED_SECONDS = 30; // seconds per shift-schedule slide
function R(a){return a.map(function(x){return x.split("|")})}
// row format: "Name|Shift|Friday|Remarks|Role"
var SCHEDULE = [
{t:"Electrical Section",ar:"القسم الكهربائي",hi:"इलेक्ट्रिकल सेक्शन",d:"03 – 09 Dec 2026",c:[
 [{h:"",r:R(["Muneer Nooh|1|-","Biju Daniel|1|-","Abdul Jaleel|1|S1|Breakdown","Crisanto|A/L|-|(28-11-26 to 02-01-27)","Aneesh|1|-","Ali Fadhel Abbas|S2|S2","Manjit Kumar|1|S1|Capacitor bank","Barathy Raja|1|S1|Breakdown","Mohammed Abshar|S2|S2","Dixon Davis|1|S1|Breakdown","Amal Ashok|1|S1|Breakdown","Mohammed Jameel|1|-"])}],
 [{h:"",r:R(["Saneej|S2|S2","Aravind Kumar|A/L|-|(02-12-26 to 30-12-26)","Formujang Elix|1|S1|Capacitor bank","Mohamed Abdulla|1|-","Amzad Abul Khair|1|-","Hasan Merza Kareem|1|-","Mansoor Merza Jaffar|1|-","Dante Lapuz|1|-","Abdul Shaheed|1|-","Sayed Maitham|S1|-","Muhammed Ashiq|1|S1|Breakdown","Saurabh Verma|1|-"])}]]},
{t:"Mechanical Section 1/3",ar:"القسم الميكانيكي",hi:"मैकेनिकल सेक्शन",d:"04 – 10 Dec 2026",c:[
 [{h:"Rolling Mills, C/Towers, Cruc. Cranes & Furnaces",r:R(["Biju C. Punnoose|1|-","Joshy Francis|1|-","Lakhvir Singh|1|S1|Breakdown jobs","Avtar Singh|V|-|(09-11-26 to 20-12-26)","Mohammed Ammar|1|-","Ajesh Kumar|1|-","Francis Kelvin|S2|S2","Ajmer Singh|1|-"])}],
 [{h:"Rolling Mills, C/Towers, Cruc. Cranes & Furnaces (cont.)",r:R(["Ali Ismail Mansoor|1|-","Mahesh Chandrakant|1|-","Baljeet Singh|S2|S2","Vivin Kutti|1|S1|Breakdown jobs","Manoj|1|S1|Breakdown jobs","Islam Khan|S2|S2","Palani Muniyan|S1|-"])}]]},
{t:"Mechanical Section 2/3",ar:"القسم الميكانيكي",hi:"मैकेनिकल सेक्शन",d:"04 – 10 Dec 2026",c:[
 [{h:"Wire Drawing & Ovens",r:R(["Abdulla Mohammed|1|-","Khuram|1|-","Alok Kumar Singh|S2|S2","Mithun Madhu|V|-|(31-10-26 to 03-12-26)","Jaswinder Singh|1|-","Chandan Maddesiya|1|-","Jaspreet Singh|1|-||Helper","Shaikh Mohammad|1|S1|Breakdown jobs"])}],
 [{h:"Forklifts / Vehicles",r:R(["Umesh|1|S1|Breakdown jobs","Gurpreet Singh|1|-","Ibrar Ahmad Khan|1|-","Gurmeet Singh|1|S1"])}]]},
{t:"Mechanical Section 3/3",ar:"القسم الميكانيكي",hi:"मैकेनिकल सेक्शन",d:"04 – 10 Dec 2026",c:[
 [{h:"Stranding & Air Compressors",r:R(["Moh'd Nasser|1|-","Nauman Rasheed|1|-","Ali Hasan Ali Salman|1|-","Nachattar Singh|1|-","Jobin K. John|1|S1|Breakdown jobs","Vijay Kumar Gond|S2|S2","Mohamed Fattah|1|-","Sayed Hasan Alawi|1|-","Harwinder Singh|1|S1|Breakdown jobs"])}],
 [{h:"Machining Jobs",r:R(["Nishad S. Balan|S2|S2||Turner","Chandra Kumar Pandey|1|-||Turner","Rajesh Kumar|1|-||Turner"])}]]},
{t:"Fabrication Section",ar:"قسم التصنيع واللحام",hi:"फैब्रिकेशन सेक्शन",d:"04 – 10 Dec 2026",c:[
 [{h:"Welders",r:R(["Hussain Ali|S2|S2","Johnbosco|1|-","Ramadasan|1|S1|Breakdown jobs","Nasser Ali|1|-","Mohammad Yousuf|1|-","Badal Das|V|-","Arshed Sekan|1|S1|Breakdown jobs"])}],
 [{h:"Welders",r:R(["Mohammed Shagar|1|-","Hridyanand Ram|1|S1|Breakdown jobs","Lovis|1|-","Ratheesan Chalil|1|-","Amith Pasawan|S2|-","Anil Kumar Sah|1|-","Shamsuddin|1|-"])}]]},
{t:"Maintenance Staff – Mechanical",ar:"موظفو الصيانة – ميكانيكي",hi:"मेंटेनेंस स्टाफ – मैकेनिकल",d:"04 – 10 Dec 2026",c:[
 [{h:"",r:R(["Moh'd Saeed|1|-||Sr. Supvr-ME","Ajayakumar|1|S1|Breakdown jobs|Sr. Supvr-ME","Ronald|1|-||Sr. Draughtsman","Rahul Bharathan|1|-||Coordinator","Mohammed Abdulla|1|-||Spare Parts Specialist","Sukhdev Singh|1|-||Supvr-ME","Bernard|1|-||C-Hand Casting","Ramachandran P.|1|S1|Breakdown jobs|C-Hand Fabrication","Qasim Yusuf|1|-||C-Hand Welder","Biju N.|1|S1|(06-12-26 to 14-01-27)|C-Hand Turner","Baljinder Singh|1|S1|Breakdown jobs|C-Hand Drawing","Jacob James|1|-||C-Hand Stranding","Hussain Ali|1|S1|Breakdown jobs|C-Hand Auto-Mech."])}]]},
{t:"Electrical Staff & General Services",ar:"طاقم الكهرباء والخدمات العامة",hi:"इलेक्ट्रिकल स्टाफ और जनरल सर्विसेज़",d:"04 – 10 Dec 2026",c:[
 [{h:"Electrical Staff",r:R(["Abdulla Jaffar|1|-||Supvr-EE","Garner Ericson|1|-||C-Hand EE","Jawad Hassan|1|-||C-Hand EE"])},
  {h:"General Services",r:R(["Sayaras|1|-||Supervisor","Jaffar Juma Alfardan|1|-||Ch-Hand","Mannan Saleh Ahmed|1|S1|External loading area trench cutting|Plumber","Alam Selamot|1|S1|Niehoff-9 trench, Main lab AC drain pipe line|Carpenter","Raja Muhammad|S1|S1|Niehoff-9 trench, Main lab AC drain pipe line|Helper","Jasweer Singh|S1|S1|Niehoff-9 trench, Main lab AC drain pipe line|Mason"])}]]}
];
