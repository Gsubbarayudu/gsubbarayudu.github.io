// This file simulates a JSON database of student records.
const studentDatabase = [
  {
    id: "AR001",
    name: "Avinash Royal",
    course: "Full Stack Development",
    date: "September 15, 2025",
    issuer: "Subbarayudu",
    hasCertificate: true, // true = PDF has been uploaded
  },
  {
    id: "SR002",
    name: "Amit Singh",
    course: "Java Development",
    date: "August 28, 2025",
    issuer: "Anjali Gupta",
    hasCertificate: false,
  },
  {
    id: "SRPYI521",
    name: "B.PAVAN KUMAR",
    course: "Python Development",
    date: "August 20, 2025",
    issuer: "Avinash Royal",
    hasCertificate: true,
  },
  {
    id: "SRFSI501",
    name: "GANDIKOTA SUBBARAYUDU",
    course: "Full Stack Development",
    date: "July 25, 2025",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SRKL111",
    name: "NAME",
    course: "Machine Learning",
    date: "7 April, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26501",
    name: "MARABATHINI MAHITHA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26502",
    name: "M MOULIKA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26503",
    name: "ROOPIKA KONIKI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26504",
    name: "GUNDRAM SAKETH RAM",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26505",
    name: "SAIKUMAR PANCHIREDDI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26506",
    name: "KOMMANA SOMU",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26507",
    name: "MARRI DEVI SRI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26508",
    name: "ESUKAPALLI HARI PRIYA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26509",
    name: "Revuri venkata suresh",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26510",
    name: "PANCHAVATI VIGNESH",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26511",
    name: "Kolar  Santhosh",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26512",
    name: "kuchalla sreekanth",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26513",
    name: "Prudvi sudha",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26514",
    name: "Shaik Thamkin Banu",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26515",
    name: "Shaik Fahim",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26516",
    name: "Munipapaiah Naidu Venkata subramanyam",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26517",
    name: "Challa Vishnu Vardhan Reddy",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26518",
    name: "Reddiprasad",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26519",
    name: "hema",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26520",
    name: "hemanth",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26521",
    name: "KYATHI DURGA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26522",
    name: "ganesh",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26523",
    name: "santhosh",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26524",
    name: "chandra sekhar",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26525",
    name: "sai ram",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26526",
    name: "ruchitha",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26527",
    name: "prabhash",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26528",
    name: "Dileep",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26529",
    name: "sumanth",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26530",
    name: "eswar reddy",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26531",
    name: "manidhar reddy",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26532",
    name: "janardhan reddy",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26533",
    name: "Dhanvanthar",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26534",
    name: "saleem",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26535",
    name: "mahesh",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26536",
    name: "dhanush",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26537",
    name: "Chinatha vedha sree",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26538",
    name: "S.DEENATHAYAALAN",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26539",
    name: "SHAIK SHOUKATH VALLI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26540",
    name: "PASUPULETI GOKUL",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26541",
    name: "GANESH",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26542",
    name: "REDDAMMA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26543",
    name: "TEJA SREE",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26544",
    name: "mallikarjuna",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26545",
    name: "munichenchu reddy",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26546",
    name: "A KARTHIK",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26547",
    name: "JASHWANTH",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26548",
    name: "DEENDALYA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26549",
    name: "M KARTHIK",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26550",
    name: "VARA PRASAD",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26551",
    name: "JYOTHI PRAKASH",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26552",
    name: "VEERA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26553",
    name: "VALLEPU",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26554",
    name: "MANOHAR",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26555",
    name: "SUHAIL",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26556",
    name: "M YUVA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26557",
    name: "DHARSHINI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26558",
    name: "DHARANI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26559",
    name: "SONIA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26560",
    name: "DILLI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26561",
    name: "LAKSHMI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26562",
    name: "TULASIRAM",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26563",
    name: "SAI NADH",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26564",
    name: "AKHILESH",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26565",
    name: "SURYA",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26566",
    name: "SUBHANI",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26567",
    name: "SANDEEP",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26568",
    name: "dhanush",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26569",
    name: "Dharmateja",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26570",
    name: "manohar",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26571",
    name: "sai prasad",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26572",
    name: "Navya",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M01",
    name: "Gnana prasuna Dasarraju",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M02",
    name: "Bhavana Neelam",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M03",
    name: "Maheswari Reddy",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M04",
    name: "Aketi Meghana",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M05",
    name: "Kavya",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M06",
    name: "Harish",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M07",
    name: "Pravalika",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M08",
    name: "Harsha",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M09",
    name: "Thota Kavya",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M10",
    name: "E Swetha",
    course: "Machine Learning with AI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26M10",
    name: "RACHAPALLE THARUN REDDY",
    course: "VLSI",
    date: "31 March, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C05",
    name: "Kambam Vidya lakshmi",
    course: "Artificial intelligence",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C06",
    name: "Tappa Arshad",
    course: "Artificial intelligence",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C07",
    name: "Khajamainuddin S M",
    course: "Artificial intelligence",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SRAI2606",
    name: "Gajjala Vijaya Lakshmi",
    course: "Artificial intelligence",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SRDS2605",
    name: "Yarrajunnugari Sunayana",
    course: "Artificial intelligence",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V01",
    name: "Rachaplle Tharun Reddy",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V02",
    name: "Gangula Nikhil Reddy",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V03",
    name: "kalluru Venkata Naga Sahithi",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V04",
    name: "Angalagutti Nandini",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V05",
    name: "Thaticherla Madhunika",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V06",
    name: "Y Rajasekhar",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V07",
    name: "Busagani Chandra",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V08",
    name: "Dhanikala Praveen Kumar Yadav",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V09",
    name: "Shaik Mohasin Arafath",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V10",
    name: "Komma Sumanth",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V11",
    name: "Kundella Ganesh Yadav",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V12",
    name: "Y V Madhusudhana Reddy",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V13",
    name: "Kamatham Hari Kishore Reddy",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V14",
    name: "C Sai Lakshmi",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V15",
    name: "Durgam Riyaz",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V16",
    name: "Chowdam Nallakondappagari Sai Niranjan",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V17",
    name: "Shaik Ayesha",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V18",
    name: "Shaik Muhammad Khalid",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V19",
    name: "Shaik Zoya",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26V20",
    name: "Korivi Venkata Sai Anish",
    course: "VLSI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C08",
    name: "T SIVA KUMAR REDDY",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C09",
    name: "SOMESULA BHARATH KUMAR",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C10",
    name: "SYED MOHAMMED MATEEN HUSSAIN",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C11",
    name: "YELLANURU SURENDRA",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C12",
    name: "SETTEM SAI SANDEEP",
    course: "PYTHON DSA",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C13",
    name: "Gangareddy Chetan Kumar Reddy",
    course: "ML",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C01",
    name: "Avinash",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C02",
    name: "Achyuth",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C03",
    name: "Indra",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C04",
    name: "Renu sri",
    course: "AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E01",
    name: "Shashank",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E02",
    name: "Gouthami",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E03",
    name: "Divija",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J01",
    name: "BHANU PRIYA",
    course: "Python Development",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J02",
    name: "Manasa",
    course: "Machine Learning with Python",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J03",
    name: "tejasree",
    course: "Machine Learning with AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J04",
    name: "Pavithra",
    course: "Data Analytics",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J05",
    name: "D Priya Dharshini",
    course: "Python Development",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26A01",
    name: "URUTURU KALYAN",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C14",
    name: "ODDU MOUNIKA",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C15",
    name: "KOTRA VENKATA SUBRA NARASESWARA",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C16",
    name: "BANDI JYOTHIREDDY",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C17",
    name: "Kayam Gowri Priya",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J06",
    name: "Ambati naga poojitha",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C18",
    name: "Shaik Fathima Begum",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26C19",
    name: "Madduru Chandana",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J07",
    name: "M INDRA MADESH",
    course: "ML with AI",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J08",
    name: "K JAYA PRAKASH",
    course: "MERN",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J09",
    name: "BHANU B",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J10",
    name: "P BHARATH",
    course: "WEB DEVELOPMENT",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J11",
    name: "AGILI ASHOK RAJU ",
    course: "MERN",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J12",
    name: "T SRIMANNARAYANA",
    course: "MACHINELEARNING",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J13",
    name: "Ethamukala Chandana",
    course: "PYTHON DEVELOPMENT",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J14",
    name: "Seathugari Devayani",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J15",
    name: "Vagathandi Sharmila",
    course: "ARTIFICIAL INTELLIGENCE",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E04",
    name: "AKUMALLA CHITRANJALI",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E05",
    name: "SINGASANI VENKATA SIVA MOHAN REDDY",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E06",
    name: "GONIPATI PREMA SAI",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E07",
    name: "PILLI JAHNAVI REDDY",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E08",
    name: "Ramanaboina Jayanandini ",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E09",
    name: "Madhubaigari Sana Fathima",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E10",
    name: "Kaveti Guruswamy",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26E11",
    name: "PUTTA LAKSHMI NARASIMHA VAR PRASAD",
    course: "EPS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J16",
    name: "NAGATHI VARUN REDDY",
    course: "EMBEDDED SYSTEMS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SR26J17",
    name: "NAGARAM ROOPESH",
    course: "EMBEDDED SYSTEMS",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SRFS2603",
    name: "V LOHI VENKAT",
    course: "FULL STACK WEB DEVELOPMENT",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SRFS2604",
    name: "K JOGENDRA KARTHIKEYA",
    course: "FULL STACK WEB DEVELOPMENT",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
    id: "SRFS2605",
    name: "N MUNVAR BASHA",
    course: "FULL STACK WEB DEVELOPMENT",
    date: "27 June, 2026",
    issuer: "Avinash Royal",
    hasCertificate: true, // false = PDF has NOT been uploaded yet
  },
  {
  id: "SR26J18",
  name: "A DEEKSHITH",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J19",
  name: "Mandla Hareesh",
  course: "PYTHON DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J20",
  name: "Ch. Bhargavi",
  course: "PYTHON DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J21",
  name: "ARAGUNDA KALYAN",
  course: "PYTHON DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J22",
  name: "KONA ANANDESWAR REDDY",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J23",
  name: "JADA DINESH",
  course: "PYTHON DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J24",
  name: "Butra Bhavitha",
  course: "PYTHON DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J25",
  name: "Kuncham Nani",
  course: "PYTHON DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J26",
  name: "Ramavath Iswarya Bai",
  course: "GENERATIVE AI",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J27",
  name: "Naveen Kollagunta",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J28",
  name: "M. Leeladharan",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J29",
  name: "A M Kumaravel",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J30",
  name: "K Kishore",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J31",
  name: "V N Monika",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J32",
  name: "A. Renuka",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J33",
  name: "N. Kanchana",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J34",
  name: "M. Pavithra",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J35",
  name: "V Madhan",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J36",
  name: "BUSIREDDY MEGHANADHA REDDY",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J37",
  name: "E Kehkasha Mehar",
  course: "DATA SCIENCE",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J38",
  name: "Niveditha Pappuru",
  course: "PYTHON DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26E12",
  name: "K VIJAYALAKSHMI",
  course: "EPS",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SRFS2602",
  name: "S MOUNISH REDDY",
  course: "FULL STACK DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SRJ2604",
  name: "T MOHAMMED MUSTHAQ",
  course: "JAVA DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SRJ2603",
  name: "MUJAHID C",
  course: "JAVA DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SRJ2602",
  name: "NAMAKARI MUNIKUMAR REDDY",
  course: "JAVA DEVELOPMENT",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J39",
  name: "SARABU MANOJ KUMAR",
  course: "GEN AI",
  date: "04 July, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J40",
  name: "MANGALI ANITHA",
  course: "GEN AI",
  date: "07 May, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J41",
  name: "B DIMPLE KUMAR",
  course: "DATA SCIENCE",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J42",
  name: "C. SREE GANESH",
  course: "DATA SCIENCE",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J43",
  name: "INERI KUMAR",
  course: "DATA SCIENCE",
  date: "04 July, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J44",
  name: "PATHIREDDY RAKSHITHA",
  course: "DATA SCIENCE",
  date: "04 July, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J45",
  name: "B SAKETH REDDY",
  course: "MACHINE LEARNING",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J46",
  name: "VALLEPU UDAY KUMAR",
  course: "MACHINE LEARNING",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J47",
  name: "JINKA BHANU PRAKASH",
  course: "ARTIFICIAL INTELLIGENCE",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J48",
  name: "KUNCHAM RAVIPRAKASHREDDY",
  course: "ARTIFICIAL INTELLIGENCE",
  date: "04 July, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J49",
  name: "M. PRASHANTH KUMAR",
  course: "ARTIFICIAL INTELLIGENCE",
  date: "04 July, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J50",
  name: "DASARI HARSHITH",
  course: "FULL STACK DEVELOPMENT",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J51",
  name: "GUDI GURUVAMSI",
  course: "FULL STACK DEVELOPMENT",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J52",
  name: "GREESHMA GURAJALA",
  course: "FULL STACK DEVELOPMENT",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J53",
  name: "KAMASANI HARSHAVARDHAN REDDY",
  course: "FULL STACK DEVELOPMENT",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J54",
  name: "SUDDALA DIVYA",
  course: "JAVA",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J55",
  name: "VEMULA DEVA PRANEETHA",
  course: "JAVA",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J56",
  name: "G CHETHAN REDDY",
  course: "PYTHON DEVELOPMENT",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J57",
  name: "M JEEVAN RAJA",
  course: "PYTHON DEVELOPMENT",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J58",
  name: "ALLALA HARSHITHA",
  course: "PYTHON DEVELOPMENT",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J59",
  name: "BODIMANI GANESH KUMAR REDDY",
  course: "CYBER SECURITY",
  date: "30 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J60",
  name: "PELLAKURU SREEKAR",
  course: "CYBER SECURITY",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J61",
  name: "VELURU HIMAJA",
  course: "PYTHON",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26J62",
  name: "ISHWARIYA R",
  course: "PYTHON",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26A63",
  name: "CHOKKU VINEETH KUMAR",
  course: "Artificial Intelligence",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A64",
  name: "SAI LOKESH UPPUSETTY",
  course: "Machine Learning with AI",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A65",
  name: "CHENNURU SAISANDHYA",
  course: "Fullstack Development",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A66",
  name: "CHENNURU SAI KRISHNA",
  course: "Deep Learning",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A67",
  name: "VENKATA KIREETI SAVARALA",
  course: "Artificial Intelligence",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A68",
  name: "N VISHNUVARDHAN REDDY",
  course: "Deep Learning",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A69",
  name: "SAVARALA SUDHARSHAN SAI",
  course: "Fullstack Development",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A70",
  name: "VANAM MADHAVI",
  course: "Machine Learning with AI",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A71",
  name: "MUDDETI CHAITANYA SUPRIYA",
  course: "Artificial Intelligence",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A73",
  name: "NAGGALLA CHANDRIKA",
  course: "Artificial Intelligence",
  date: "27 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26A72",
  name: "DERANGULA JAISANKAR",
  course: "JAVA",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26A74",
  name: "SREE SOWMIKA BUDDE",
  course: "DATA SCIENCE",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26A75",
  name: "NICHANAKOLA RAJU",
  course: "Artificial Intelligence",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26A76",
  name: "GODUGU AJAY",
  course: "Artificial Intelligence",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26A80",
  name: "SHAIK MOHAMMED KAIF",
  course: "VLSI DESIGN",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26E74",
  name: "ASHOK RODDA",
  course: "EMBEDDED SYSTEMS",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N01",
  name: "Dhanyasi Varun kumar",
  course: "ML with AI",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N02",
  name: "SENAPURI SRAVAN KUMAR",
  course: "ML with AI",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N03",
  name: "DASARI SUMAN ",
  course: "ML with AI",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N04",
  name: "BANDELA VAMSI",
  course: "ML with AI",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N05",
  name: "Peddireddy Sumanandini",
  course: "FULL STACK DEVELOPMENT",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N06",
  name: "Pasupuleti Veera Avinash Royal",
  course: "3-Day Workshop on AWS, Microsoft Azure, Google Cloud, 3-Day Seminar on Quantum Technologies",
  date: "10 Nov, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N29",
  name: "PODILI VAMSI KRISHNA",
  course: "VLSI DESIGN",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N30",
  name: "REKKALA VENKATA PRASAD REDDY",
  course: "VLSI DESIGN",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N31",
  name: "NAGENDLA THARUN KUMAR",
  course: "MERN STACK DEVELOPMENT",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N32",
  name: "KANDUKURU AADI NARAYANA",
  course: "DATA ANALYTICS",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N33",
  name: "RELANGI AKHIL GOWD",
  course: "VLSI DESIGN",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N34",
  name: "Ravi.Sailakshman",
  course: "Embedded system",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N35",
  name: "Poola Teja",
  course: "Embedded system",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N36",
  name: "Pelluru Teja",
  course: "Embedded system",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26N37",
  name: "Devanadh Reddy Venati",
  course: "Python development",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D01",
  name: "GANGAREDDY CHETAN KUMAR REDDY",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D02",
  name: "SHAIK FATHIMA BEGUM",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D03",
  name: "MADDURU CHANDANA",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D04",
  name: "CHALLA RENU SRI",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D05",
  name: "GOGU GURU ACHYUTH",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D06",
  name: "CHINTHAKUNTA INDRA KUMAR",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D07",
  name: "PASUPULETI VEERA AVINASH ROYAL",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D08",
  name: "KAYAM GOWRI PRIYA",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D09",
  name: "BANDI JYOTHI REDDY",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D10",
  name: "TAPPA ARSHAD",
  course: "5 DAYS WORKSHOP & SEMINAR",
  date: "29 June, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true, // false = PDF has NOT been uploaded yet
},
{
  id: "SR26D11",
  name: "Chennuru Sai Krishna",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D12",
  name: "Chennuru Saisandya",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D13",
  name: "Chokku Vineeth Kumar",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D14",
  name: "Gangarapu Sowmya",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D15",
  name: "Kothuru Umamaheswari",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D16",
  name: "Nagireddy Gari VishnuVardhan Reddy",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D17",
  name: "Savarala Sudharshan Sai",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D18",
  name: "Venkata Kireeti Savarala",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D19",
  name: "Uppusetty Sai Lokesh",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D20",
  name: "A.Yeswanth",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D21",
  name: "Nagalla Chandrika",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D22",
  name: "Vanam Madhavi",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D23",
  name: "A.Yeswanth Kumar",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D24",
  name: "Muddeti Chaitanya Supriya",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
},
{
  id: "SR26D25",
  name: "Gudur Prathyusha",
  course: "ONE WEEK WORKSHOP & TRAINING PROGRAMME",
  date: "29 December, 2026",
  issuer: "Avinash Royal",
  hasCertificate: true,
}
];