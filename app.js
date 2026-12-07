var isAdmin=false; try{isAdmin=sessionStorage.getItem('ssm_admin')==='1';}catch(e){}
document.body.classList.toggle('is-admin',isAdmin);
// Smart School Map - THCS Nguyễn Đức Ứng, năm học 2026-2027 (theo sơ đồ PDF chính thức)

// Dữ liệu theo sơ đồ chính thức năm học 2026-2027 (file PDF SƠ_ĐỒ_TRƯỜNG_NĐU_NH_26-27)
const places = [
 {"id": "BACK_GATE", "name": "Cổng sau (phía đường 28/4)", "category": "facility", "area": "Phía Bắc", "description": "Cổng sau của trường, tiếp giáp đường 28/4.", "keywords": "cổng phụ"},
 {"id": "SIDE_GATE", "name": "Cổng sau (phía đường Trần Quốc Toản)", "category": "facility", "area": "Phía Đông", "description": "Cổng sau phía đường Trần Quốc Toản, nằm giữa hai khu phụ huynh đón học sinh.", "keywords": "cổng phụ cổng đông"},
 {"id": "FRONT_GATE", "name": "Cổng trước", "category": "facility", "area": "Phía Nam - đường Tôn Đức Thắng", "description": "Cổng chính của trường, nằm giữa nhà xe giáo viên và phòng bảo vệ.", "keywords": "cổng chính lối vào"},
 {"id": "PICKUP_BACK", "name": "Khu phụ huynh đón học sinh (phía Đông Bắc)", "category": "facility", "area": "Phía Đông - bên trên cổng sau", "description": "Khu vực phụ huynh đón học sinh phía đường Trần Quốc Toản, trên cổng sau.", "keywords": "đón học sinh phụ huynh"},
 {"id": "PICKUP_EAST", "name": "Khu phụ huynh đón học sinh (phía Đông)", "category": "facility", "area": "Phía Đông - bên dưới cổng sau", "description": "Khu vực phụ huynh đón học sinh dọc đường Trần Quốc Toản, cạnh nhà xe học sinh 02.", "keywords": "đón học sinh phụ huynh"},
 {"id": "PICKUP_FRONT_LEFT", "name": "Khu phụ huynh đón học sinh (bên trái cổng trước)", "category": "facility", "area": "Mặt tiền đường Tôn Đức Thắng", "description": "Khu vực phụ huynh đón học sinh phía bên trái cổng trước.", "keywords": "đón học sinh phụ huynh"},
 {"id": "PICKUP_FRONT_RIGHT", "name": "Khu phụ huynh đón học sinh (bên phải cổng trước)", "category": "facility", "area": "Mặt tiền đường Tôn Đức Thắng", "description": "Khu vực phụ huynh đón học sinh phía bên phải cổng trước.", "keywords": "đón học sinh phụ huynh"},
 {"id": "CANTEEN", "name": "Căn tin", "category": "facility", "area": "Phía Tây Bắc", "description": "Khu căn tin phục vụ học sinh và cán bộ, giáo viên.", "keywords": "ăn uống"},
 {"id": "STATIONERY", "name": "Quầy văn phòng phẩm", "category": "facility", "area": "Phía Bắc", "description": "Quầy văn phòng phẩm (VPP).", "keywords": "vpp dụng cụ học tập"},
 {"id": "AUDITORIUM", "name": "Hội trường", "category": "facility", "area": "Phía Bắc", "description": "Hội trường của nhà trường.", "keywords": "sinh hoạt sự kiện"},
 {"id": "SPORTS", "name": "Sân thể dục", "category": "yard", "area": "Phía Tây", "description": "Sân thể dục nằm bên trái khuôn viên.", "keywords": "thể thao vận động"},
 {"id": "TEACHER_PARKING", "name": "Bãi đậu xe giáo viên", "category": "yard", "area": "Phía Tây - phía Nam", "description": "Bãi đậu xe giáo viên, bên trái sân trường lớn.", "keywords": "xe giáo viên"},
 {"id": "TEACHER_SHED", "name": "Nhà xe giáo viên", "category": "yard", "area": "Phía Nam", "description": "Nhà xe giáo viên, nằm phía trước sân trường lớn.", "keywords": "nhà xe giáo viên"},
 {"id": "MAIN_YARD", "name": "Sân trường lớn (phía Nam)", "category": "yard", "area": "Khu giữa và phía Nam", "description": "Sân trường lớn nằm phía trước khối hành chính.", "keywords": "sân chính"},
 {"id": "GUEST_PARKING", "name": "Nhà xe khách", "category": "yard", "area": "Gần cổng trước", "description": "Nhà xe khách, cạnh phòng bảo vệ và nhà xe học sinh 01.", "keywords": "khách"},
 {"id": "STUDENT_PARKING_1", "name": "Nhà xe học sinh 01", "category": "yard", "area": "Phía Đông Nam", "description": "Nhà xe học sinh số 01 gần cổng trước.", "keywords": "nhà xe học sinh"},
 {"id": "STUDENT_PARKING_2", "name": "Nhà xe học sinh 02", "category": "yard", "area": "Phía Đông", "description": "Nhà xe học sinh số 02, cạnh đường Trần Quốc Toản.", "keywords": "nhà xe học sinh"},
 {"id": "GUARD", "name": "Phòng bảo vệ", "category": "facility", "area": "Gần cổng trước", "description": "Phòng bảo vệ tại cổng trước (P. BV).", "keywords": "bảo vệ bv"},
 {"id": "HERBAL", "name": "Vườn thuốc nam", "category": "yard", "area": "Phía Đông khối hành chính", "description": "Vườn thuốc nam của nhà trường.", "keywords": "cây xanh"},
 {"id": "CENTRAL_YARD", "name": "Sân trường trung tâm (cột cờ)", "category": "yard", "area": "Giữa hai dãy phòng học", "description": "Khoảng sân có cột cờ nằm giữa hai dãy phòng học.", "keywords": "sân cột cờ chào cờ"},
 {"id": "TOILETS_L", "name": "Nhà vệ sinh (WC) dãy trái", "category": "facility", "area": "Dãy phòng học bên trái", "description": "Khu vệ sinh ở đầu dãy phòng học (3 ngăn WC).", "keywords": "wc vệ sinh nhà vệ sinh"},
 {"id": "STAIRS_L1", "name": "Cầu thang trên dãy trái", "category": "facility", "area": "Dãy phòng học bên trái", "description": "Cầu thang nối các tầng của dãy phòng học.", "keywords": "cầu thang lên tầng"},
 {"id": "STAIRS_L2", "name": "Cầu thang giữa dãy trái", "category": "facility", "area": "Dãy phòng học bên trái", "description": "Cầu thang nối các tầng của dãy phòng học.", "keywords": "cầu thang lên tầng"},
 {"id": "PGV_L1", "name": "Phòng giáo viên (Tầng 2, dãy trái)", "category": "office", "area": "Dãy phòng học bên trái", "description": "Phòng làm việc của giáo viên.", "keywords": "giáo viên gv", "floor": "Tầng 2"},
 {"id": "PGV_L2", "name": "Phòng giáo viên (Tầng 1, dãy trái)", "category": "office", "area": "Dãy phòng học bên trái", "description": "Phòng làm việc của giáo viên.", "keywords": "giáo viên gv", "floor": "Tầng 1"},
 {"id": "PGV_L3", "name": "Phòng giáo viên (Trệt, dãy trái)", "category": "office", "area": "Dãy phòng học bên trái", "description": "Phòng làm việc của giáo viên.", "keywords": "giáo viên gv", "floor": "Trệt"},
 {"id": "P34", "name": "Phòng Âm nhạc 2 (P.34)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học chức năng.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P33", "name": "Phòng Mỹ thuật 2 (P.33)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học chức năng.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P32", "name": "Phòng Tin học 2 (P.32)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học chức năng.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P31", "name": "Phòng Tin học 1 (P.31)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học chức năng.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P30", "name": "Phòng P.30", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.30, tầng 2 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P23", "name": "Phòng P.23", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.23, tầng 1 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P24", "name": "Phòng P.24", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.24, tầng 1 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P25", "name": "Phòng P.25", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.25, tầng 1 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P26", "name": "Phòng P.26", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.26, tầng 1 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P27", "name": "Phòng P.27", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.27, tầng 1 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P29", "name": "Phòng P.29", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.29, tầng 2 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P28", "name": "Phòng P.28", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học P.28, tầng 1 - dãy phòng học bên trái.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P22", "name": "Phòng thực hành KHTN 2 (P.22)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng thực hành Khoa học tự nhiên 02.", "keywords": "khtn thực hành", "floor": "Trệt"},
 {"id": "P21", "name": "Phòng thực hành KHTN 1 (P.21)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng thực hành Khoa học tự nhiên 01.", "keywords": "khtn thực hành", "floor": "Trệt"},
 {"id": "P20", "name": "Phòng Thiết bị (P.20)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng thiết bị dạy học.", "keywords": "thiết bị", "floor": "Trệt"},
 {"id": "P19", "name": "Phòng Âm nhạc 1 (P.19)", "category": "classroom", "area": "Dãy phòng học bên trái", "description": "Phòng học chức năng Âm nhạc 1.", "keywords": "âm nhạc", "floor": "Trệt"},
 {"id": "TOILETS_R", "name": "Nhà vệ sinh (WC) dãy phải", "category": "facility", "area": "Dãy phòng học bên phải", "description": "Khu vệ sinh ở đầu dãy phòng học (3 ngăn WC).", "keywords": "wc vệ sinh nhà vệ sinh"},
 {"id": "STAIRS_R1", "name": "Cầu thang trên dãy phải", "category": "facility", "area": "Dãy phòng học bên phải", "description": "Cầu thang nối các tầng của dãy phòng học.", "keywords": "cầu thang lên tầng"},
 {"id": "STAIRS_R2", "name": "Cầu thang giữa dãy phải", "category": "facility", "area": "Dãy phòng học bên phải", "description": "Cầu thang nối các tầng của dãy phòng học.", "keywords": "cầu thang lên tầng"},
 {"id": "PGV_R1", "name": "Phòng giáo viên (Trệt, dãy phải)", "category": "office", "area": "Dãy phòng học bên phải", "description": "Phòng làm việc của giáo viên.", "keywords": "giáo viên gv", "floor": "Trệt"},
 {"id": "PGV_R2", "name": "Phòng giáo viên (Tầng 1, dãy phải)", "category": "office", "area": "Dãy phòng học bên phải", "description": "Phòng làm việc của giáo viên.", "keywords": "giáo viên gv", "floor": "Tầng 1"},
 {"id": "PGV_R3", "name": "Phòng giáo viên (Tầng 2, dãy phải)", "category": "office", "area": "Dãy phòng học bên phải", "description": "Phòng làm việc của giáo viên.", "keywords": "giáo viên gv", "floor": "Tầng 2"},
 {"id": "P06", "name": "Phòng P.06", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.06, trệt - dãy phòng học bên phải.", "keywords": "", "floor": "Trệt"},
 {"id": "P07", "name": "Phòng P.07", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.07, tầng 1 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P18", "name": "Phòng P.18", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.18, tầng 2 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P05", "name": "Phòng P.05", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.05, trệt - dãy phòng học bên phải.", "keywords": "", "floor": "Trệt"},
 {"id": "P08", "name": "Phòng P.08", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.08, tầng 1 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P17", "name": "Phòng P.17", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.17, tầng 2 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P04", "name": "Phòng P.04", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.04, trệt - dãy phòng học bên phải.", "keywords": "", "floor": "Trệt"},
 {"id": "P09", "name": "Phòng P.09", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.09, tầng 1 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P16", "name": "Phòng P.16", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.16, tầng 2 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P03", "name": "Phòng P.03", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.03, trệt - dãy phòng học bên phải.", "keywords": "", "floor": "Trệt"},
 {"id": "P10", "name": "Phòng P.10", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.10, tầng 1 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P15", "name": "Phòng P.15", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.15, tầng 2 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P02", "name": "Phòng P.02", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.02, trệt - dãy phòng học bên phải.", "keywords": "", "floor": "Trệt"},
 {"id": "P11", "name": "Phòng P.11", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.11, tầng 1 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P14", "name": "Phòng P.14", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.14, tầng 2 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 2"},
 {"id": "P01", "name": "Phòng P.01", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.01, trệt - dãy phòng học bên phải.", "keywords": "", "floor": "Trệt"},
 {"id": "P12", "name": "Phòng P.12", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.12, tầng 1 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 1"},
 {"id": "P13", "name": "Phòng P.13", "category": "classroom", "area": "Dãy phòng học bên phải", "description": "Phòng học P.13, tầng 2 - dãy phòng học bên phải.", "keywords": "", "floor": "Tầng 2"},
 {"id": "ART1", "name": "Phòng Mỹ thuật 1", "category": "office", "area": "Khối hành chính", "description": "Phòng học chức năng Mỹ thuật 1.", "keywords": "mỹ thuật", "floor": "Tầng 2"},
 {"id": "TRADITION", "name": "Phòng truyền thống", "category": "office", "area": "Khối hành chính", "description": "Phòng truyền thống của nhà trường.", "keywords": "truyền thống", "floor": "Tầng 2"},
 {"id": "RECORDS", "name": "Phòng hồ sơ", "category": "office", "area": "Khối hành chính", "description": "Phòng lưu trữ hồ sơ.", "keywords": "hồ sơ lưu trữ", "floor": "Tầng 2"},
 {"id": "LIBRARY", "name": "Phòng thư viện", "category": "office", "area": "Khối hành chính", "description": "Phòng thư viện của trường.", "keywords": "đọc sách mượn sách", "floor": "Tầng 1"},
 {"id": "PRINCIPAL", "name": "Phòng hiệu trưởng", "category": "office", "area": "Khối hành chính", "description": "Phòng làm việc của hiệu trưởng.", "keywords": "ban giám hiệu", "floor": "Tầng 1"},
 {"id": "VICE_PRINCIPAL_1", "name": "Phòng phó hiệu trưởng 1", "category": "office", "area": "Khối hành chính", "description": "Phòng làm việc của phó hiệu trưởng.", "keywords": "ban giám hiệu phó hiệu trưởng", "floor": "Tầng 1"},
 {"id": "VICE_PRINCIPAL_2", "name": "Phòng phó hiệu trưởng 2", "category": "office", "area": "Khối hành chính", "description": "Phòng làm việc của phó hiệu trưởng.", "keywords": "ban giám hiệu phó hiệu trưởng", "floor": "Tầng 1"},
 {"id": "ADMIN", "name": "Phòng hành chính", "category": "office", "area": "Khối hành chính", "description": "Phòng hành chính, văn thư.", "keywords": "văn thư", "floor": "Trệt"},
 {"id": "UNION", "name": "Phòng tiếp dân", "category": "office", "area": "Khối hành chính", "description": "Phòng tiếp dân.", "keywords": "tiếp dân", "floor": "Trệt"},
 {"id": "YOUTH", "name": "Phòng Đoàn - Đội", "category": "office", "area": "Khối hành chính", "description": "Khu vực hoạt động Đoàn - Đội.", "keywords": "đoàn đội", "floor": "Trệt"},
 {"id": "MEDICAL", "name": "Phòng y tế", "category": "office", "area": "Khối hành chính", "description": "Phòng y tế học đường.", "keywords": "sức khỏe y tế", "floor": "Trệt"},
 {"id": "WATER", "name": "Bàn nước giáo viên", "category": "facility", "area": "Khối hành chính", "description": "Khu vực bàn nước giáo viên.", "keywords": "nước giáo viên"},
 {"id": "STAIRS_ADMIN", "name": "Cầu thang khối hành chính", "category": "facility", "area": "Khối hành chính", "description": "Cầu thang nối các tầng của khối hành chính.", "keywords": "cầu thang lên tầng"}
];

// Lớp sử dụng: chữ đỏ = buổi sáng, chữ xanh = buổi chiều (theo sơ đồ)
const classLabels = {"P30": "Sáng: 7/11", "P23": "Sáng: 7/4 · Chiều: 8/8", "P24": "Sáng: 7/5 · Chiều: 8/9", "P25": "Sáng: 7/6 · Chiều: 8/10", "P26": "Sáng: 7/7 · Chiều: 8/11", "P27": "Sáng: 7/8", "P29": "Sáng: 7/10", "P28": "Sáng: 7/9", "P06": "Sáng: 9/3 · Chiều: 8/6", "P07": "Sáng: 9/4 · Chiều: 8/7", "P18": "Sáng: 9/15 · Chiều: 6/11", "P05": "Sáng: 9/2 · Chiều: 8/5", "P08": "Sáng: 9/5 · Chiều: 6/1", "P17": "Sáng: 9/14 · Chiều: 6/10", "P04": "Sáng: 9/1 · Chiều: 8/4", "P09": "Sáng: 9/6 · Chiều: 6/2", "P16": "Sáng: 9/13 · Chiều: 6/9", "P03": "Sáng: 7/3 · Chiều: 8/3", "P10": "Sáng: 9/7 · Chiều: 6/3", "P15": "Sáng: 9/12 · Chiều: 6/8", "P02": "Sáng: 7/2 · Chiều: 8/2", "P11": "Sáng: 9/8 · Chiều: 6/4", "P14": "Sáng: 9/11 · Chiều: 6/7", "P01": "Sáng: 7/1 · Chiều: 8/1", "P12": "Sáng: 9/9 · Chiều: 6/5", "P13": "Sáng: 9/10 · Chiều: 6/6"};

const $ = id => document.getElementById(id);
const svgNS = "http://www.w3.org/2000/svg";
let placeById = new Map(places.map(p=>[p.id,p]));
let curPlaces=[], curClasses={};   // dữ liệu của năm học đang chọn
let selectedId = null;

function selectPlace(id){
  const p=placeById.get(id); if(!p) return;
  selectedId=id;
  document.querySelectorAll(".map-item").forEach(el=>el.classList.toggle("selected",el.dataset.id===id));
  $("infoName").textContent=p.name;
  $("infoDescription").textContent=p.description;
  $("infoIcon").textContent=p.category==="classroom"?"▦":p.category==="office"?"⌂":p.category==="yard"?"♧":"⌖";
  const extra=curClasses[id]?`<br><b>Lớp sử dụng trên sơ đồ:</b> ${escapeHtml(curClasses[id])}`:"";
  const floor=p.floor?`<br><b>Tầng:</b> ${escapeHtml(p.floor)}`:"";
  const roomCode=p.category==="classroom"?`<br><b>Mã phòng:</b> ${escapeHtml(id.replace("P","P."))}`:"";
  $("infoMeta").innerHTML=`<b>Mã địa điểm:</b> ${escapeHtml(id)}${roomCode}<br><b>Khu vực:</b> ${escapeHtml(p.area)}${floor}${extra}<br><button type="button" class="secondary-button admin-only" onclick="editPlace('${id}')">✏️ Sửa tên / lớp (năm ${escapeHtml(currentYear)})</button> <button type="button" class="secondary-button admin-only" onclick="showQR('${id}')">🔳 Mã QR</button>`;
  $("endPoint").value=id;
  showRoomPhoto(id);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function renderOptions(){
  const start=$("startPoint"), end=$("endPoint");
  start.innerHTML='<option value="FRONT_GATE">Cổng trước</option>'; end.innerHTML='<option value="">Chọn địa điểm</option>';
  const sorted=[...curPlaces].sort((a,b)=>a.name.localeCompare(b.name,"vi"));
  sorted.forEach(p=>{
    const a=document.createElement("option");a.value=p.id;a.textContent=p.name;end.append(a);
    if(p.id!=="FRONT_GATE" && p.id!=="BACK_GATE"){
      const b=document.createElement("option");b.value=p.id;b.textContent=p.name;start.append(b);
    }
  });
}

function search(){
  const q=$("searchInput").value.trim().toLocaleLowerCase("vi");
  const cat=$("categoryFilter").value;
  const matches=curPlaces.filter(p=>{
    const hay=`${p.id} ${p.name} ${p.area} ${p.description} ${p.keywords||""} ${curClasses[p.id]||""}`.toLocaleLowerCase("vi");
    return (!q||hay.includes(q))&&(cat==="all"||p.category===cat);
  });
  document.querySelectorAll(".map-item").forEach(el=>{
    const p=placeById.get(el.dataset.id);
    const ok=p && matches.some(m=>m.id===p.id);
    el.classList.toggle("dimmed",!ok);
  });
  if(matches.length===1) selectPlace(matches[0].id);
  $("routeResult").textContent=q?`Tìm thấy ${matches.length} địa điểm phù hợp.`:"Chọn điểm đến để xem gợi ý lộ trình.";
}
$("searchInput").addEventListener("input",search);
$("categoryFilter").addEventListener("change",search);
$("clearSearch").addEventListener("click",()=>{$("searchInput").value="";$("categoryFilter").value="all";search();});
$("showAll").addEventListener("click",()=>{$("searchInput").value="";$("categoryFilter").value="all";search();});

document.querySelectorAll(".map-item").forEach(el=>el.addEventListener("click",()=>selectPlace(el.dataset.id)));
document.querySelectorAll("[data-quick]").forEach(b=>b.addEventListener("click",()=>selectPlace(b.dataset.quick)));

// Mạng lối đi dựa trên các dải đường nội bộ trong sơ đồ (mô phỏng, cần đối chiếu thực tế).
const graph={"GATE": ["SOUTH_PATH"], "SOUTH_PATH": ["GATE", "YARD_PATH", "W_PATH", "E_PATH"], "YARD_PATH": ["SOUTH_PATH", "ADMIN_PATH", "LEFT_PATH", "RIGHT_PATH"], "W_PATH": ["SOUTH_PATH", "LEFT_PATH", "TOP_PATH"], "E_PATH": ["SOUTH_PATH", "RIGHT_PATH", "NORTH_PATH", "SIDE"], "ADMIN_PATH": ["YARD_PATH", "CENTER_PATH"], "LEFT_PATH": ["YARD_PATH", "CENTER_PATH", "W_PATH"], "RIGHT_PATH": ["YARD_PATH", "CENTER_PATH", "E_PATH"], "CENTER_PATH": ["ADMIN_PATH", "LEFT_PATH", "RIGHT_PATH", "NORTH_PATH"], "NORTH_PATH": ["CENTER_PATH", "TOP_PATH", "E_PATH"], "TOP_PATH": ["W_PATH", "NORTH_PATH", "BACK"], "BACK": ["TOP_PATH"], "SIDE": ["E_PATH"]};
const anchor={"FRONT_GATE": "GATE", "BACK_GATE": "BACK", "SIDE_GATE": "SIDE", "PICKUP_FRONT_LEFT": "GATE", "PICKUP_FRONT_RIGHT": "GATE", "PICKUP_BACK": "SIDE", "PICKUP_EAST": "SIDE", "GUARD": "GATE", "CANTEEN": "TOP_PATH", "STATIONERY": "TOP_PATH", "AUDITORIUM": "NORTH_PATH", "SPORTS": "W_PATH", "TEACHER_PARKING": "W_PATH", "TEACHER_SHED": "SOUTH_PATH", "CENTRAL_YARD": "CENTER_PATH", "MAIN_YARD": "YARD_PATH", "GUEST_PARKING": "SOUTH_PATH", "STUDENT_PARKING_1": "SOUTH_PATH", "STUDENT_PARKING_2": "E_PATH", "HERBAL": "YARD_PATH", "TOILETS_L": "LEFT_PATH", "STAIRS_L1": "LEFT_PATH", "STAIRS_L2": "LEFT_PATH", "PGV_L1": "LEFT_PATH", "PGV_L2": "LEFT_PATH", "PGV_L3": "LEFT_PATH", "P34": "LEFT_PATH", "P33": "LEFT_PATH", "P32": "LEFT_PATH", "P31": "LEFT_PATH", "P30": "LEFT_PATH", "P23": "LEFT_PATH", "P24": "LEFT_PATH", "P25": "LEFT_PATH", "P26": "LEFT_PATH", "P27": "LEFT_PATH", "P29": "LEFT_PATH", "P28": "LEFT_PATH", "P22": "LEFT_PATH", "P21": "LEFT_PATH", "P20": "LEFT_PATH", "P19": "LEFT_PATH", "TOILETS_R": "RIGHT_PATH", "STAIRS_R1": "RIGHT_PATH", "STAIRS_R2": "RIGHT_PATH", "PGV_R1": "RIGHT_PATH", "PGV_R2": "RIGHT_PATH", "PGV_R3": "RIGHT_PATH", "P06": "RIGHT_PATH", "P07": "RIGHT_PATH", "P18": "RIGHT_PATH", "P05": "RIGHT_PATH", "P08": "RIGHT_PATH", "P17": "RIGHT_PATH", "P04": "RIGHT_PATH", "P09": "RIGHT_PATH", "P16": "RIGHT_PATH", "P03": "RIGHT_PATH", "P10": "RIGHT_PATH", "P15": "RIGHT_PATH", "P02": "RIGHT_PATH", "P11": "RIGHT_PATH", "P14": "RIGHT_PATH", "P01": "RIGHT_PATH", "P12": "RIGHT_PATH", "P13": "RIGHT_PATH", "ART1": "ADMIN_PATH", "TRADITION": "ADMIN_PATH", "RECORDS": "ADMIN_PATH", "LIBRARY": "ADMIN_PATH", "PRINCIPAL": "ADMIN_PATH", "VICE_PRINCIPAL_1": "ADMIN_PATH", "VICE_PRINCIPAL_2": "ADMIN_PATH", "ADMIN": "ADMIN_PATH", "UNION": "ADMIN_PATH", "YOUTH": "ADMIN_PATH", "MEDICAL": "ADMIN_PATH", "WATER": "ADMIN_PATH", "STAIRS_ADMIN": "ADMIN_PATH"};

function bfs(start,goal){
  if(start===goal)return [start];
  const queue=[[start]], seen=new Set([start]);
  while(queue.length){
    const path=queue.shift(), node=path[path.length-1];
    for(const next of (graph[node]||[])){
      if(seen.has(next))continue;
      const newPath=[...path,next];
      if(next===goal)return newPath;
      seen.add(next);queue.push(newPath);
    }
  }
  return null;
}
$("routeButton").addEventListener("click",()=>{
  const startId=$("startPoint").value,endId=$("endPoint").value;
  if(!endId){$("routeResult").textContent="Vui lòng chọn địa điểm cần đến.";return;}
  const a=anchor[startId],b=anchor[endId];
  const path=bfs(a,b);
  if(!path){$("routeResult").textContent="Chưa tìm được lộ trình trong dữ liệu minh họa.";return;}
  const names={"GATE": "Cổng trước", "BACK": "Cổng sau (đường 28/4)", "SIDE": "Cổng sau (đường Trần Quốc Toản)", "SOUTH_PATH": "Lối đi phía Nam", "YARD_PATH": "Sân trường lớn", "W_PATH": "Lối đi phía Tây (cạnh sân thể dục)", "E_PATH": "Lối đi phía Đông", "TOP_PATH": "Lối đi phía Bắc", "NORTH_PATH": "Lối đi sau hội trường", "CENTER_PATH": "Lối đi quanh sân cột cờ", "ADMIN_PATH": "Khối hành chính", "LEFT_PATH": "Dãy phòng học bên trái", "RIGHT_PATH": "Dãy phòng học bên phải"};
  const startName=placeById.get(startId)?.name||startId;
  const endName=placeById.get(endId)?.name||endId;
  $("routeResult").innerHTML=`<strong>Lộ trình gợi ý:</strong><br>${escapeHtml(startName)} → ${path.map(x=>escapeHtml(names[x]||x)).join(" → ")} → ${escapeHtml(endName)}<br><small>Đây là đường đi theo mạng lối đi mô phỏng, cần kiểm tra thực tế trước khi sử dụng.</small>`;
  document.querySelectorAll(".map-item").forEach(el=>el.classList.remove("route-stop"));
  const target=document.querySelector(`[data-id="${endId}"]`);if(target)target.classList.add("route-stop");
  selectPlace(endId);
});


/* ================= QUẢN LÝ NĂM HỌC (mỗi năm có dữ liệu sơ đồ tương tác riêng) ================= */
const STORAGE_KEY='smart_school_map_years_v2', PANORAMA='hinhnen.jpg';
// 2026–2027 có sẵn ảnh sơ đồ 2627.webp; năm chưa có ảnh sẽ hiện hinhnen.jpg
const defaultYearsData=()=>({'2025–2026':{mapImage:'',overrides:{}},'2026–2027':{mapImage:'so-do-2026-2027.jpg',overrides:{}}});
function loadYearsData(){
  const norm=s=>{Object.values(s).forEach(v=>{v.overrides=v.overrides||{};if(v.mapImage==='2627.webp')v.mapImage='so-do-2026-2027.jpg';});return s;};
  const pub=window.PUBLISHED_DATA&&window.PUBLISHED_DATA.yearsData;   // dữ liệu đã công bố (file du-lieu.js)
  if(isAdmin){try{const s=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');if(s&&typeof s==='object'&&Object.keys(s).length)return norm(s);}catch(e){console.warn(e);}}
  return norm(pub?JSON.parse(JSON.stringify(pub)):defaultYearsData());
}
function saveYearsData(){
  if(!isAdmin)return;
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(yearsData));}
  catch(e){alert('Dữ liệu hơi lớn nên chưa lưu tự động vào trình duyệt, nhưng vẫn hiển thị trong phiên hiện tại.');}
}
let yearsData=loadYearsData();
let currentYear=yearsData['2026–2027']?'2026–2027':Object.keys(yearsData)[0];
function renderYearSelect() {
    const select = document.getElementById('schoolYearSelect');
    select.innerHTML = '';
    Object.keys(yearsData).forEach((year) => {
        const opt = document.createElement('option');
        opt.value = year;
        opt.textContent = year;
        if (year === currentYear) opt.selected = true;
        select.appendChild(opt);
    });
}

function updateYearUI(){
  $('activeYearBadge').textContent=currentYear; $('mapYearLabel').textContent=currentYear;
  document.querySelectorAll('.yearText').forEach(e=>e.textContent=currentYear);
  const img=yearsData[currentYear].mapImage||'';
  $('yearMapPreview').src=img||PANORAMA;
  $('yearMapCaption').textContent=img?`Sơ đồ khuôn viên năm học ${currentYear}`:`Chưa tải ảnh sơ đồ cho năm học ${currentYear}. Nhấn "Tải ảnh sơ đồ năm này" để kích hoạt sơ đồ tương tác, tìm đường và thông tin phòng.`;
  $('panoramaNote').textContent=`Năm học ${currentYear} chưa có ảnh sơ đồ. Nhấn "Tải ảnh sơ đồ năm này" để kích hoạt Sơ đồ tương tác, Hướng dẫn tìm đường và Thông tin phòng của năm này.`;
}
// Nạp dữ liệu V3 theo năm: có ảnh sơ đồ -> bật đầy đủ chức năng; chưa có -> hiện hinhnen.jpg
function applyYearBase(){
  const y=yearsData[currentYear], ov=y.overrides||{}, active=!!y.mapImage;
  curPlaces=active?places.map(p=>ov[p.id]&&ov[p.id].name?{...p,name:ov[p.id].name}:p):[];
  curClasses={};
  if(active){Object.assign(curClasses,classLabels);Object.entries(ov).forEach(([k,v])=>{if(v.classes!==undefined)curClasses[k]=v.classes;});}
  placeById=new Map(curPlaces.map(p=>[p.id,p]));
  selectedId=null; renderOptions(); showRoomPhoto(null);
  $('searchInput').value=''; $('categoryFilter').value='all'; search();
  $('infoName').textContent='Chưa chọn địa điểm'; $('infoIcon').textContent='⌖'; $('infoMeta').innerHTML='';
  $('infoDescription').textContent='Nhấn vào một phòng hoặc khu vực trên bản đồ để xem thông tin tại đây.';
  document.querySelectorAll('.map-item').forEach(el=>el.classList.remove('selected','route-stop'));
  $('panoramaView').classList.toggle('hidden',active);
  $('v3View').classList.toggle('hidden',!active);
  $('v3Side').classList.toggle('hidden',!active);
}
function changeSchoolYear(){
  currentYear=$('schoolYearSelect').value; updateYearUI(); applyYear(); switchMapView('interactive');
}
function addSchoolYear(){
  const input=$('newYearInput'), name=input.value.trim();
  if(!name){alert('Vui lòng nhập tên năm học, ví dụ: 2027–2028');return;}
  if(!yearsData[name]){yearsData[name]={mapImage:'',overrides:{}};saveYearsData();}
  currentYear=name; input.value='';
  renderYearSelect(); updateYearUI(); applyYear(); switchMapView('interactive');
}
function uploadYearMap(e){
  const f=e.target.files?.[0]; if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{const img=new Image();
    img.onload=()=>{ // thu nhỏ ảnh để lưu được trong trình duyệt
      const s=Math.min(1,1800/Math.max(img.width,img.height)), c=document.createElement('canvas');
      c.width=Math.round(img.width*s); c.height=Math.round(img.height*s);
      const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.drawImage(img,0,0,c.width,c.height);
      yearsData[currentYear].mapImage=c.toDataURL('image/jpeg',.85);
      saveYearsData(); updateYearUI(); applyYear(); switchMapView('interactive');
    };
    img.src=ev.target.result;};
  r.readAsDataURL(f); e.target.value='';
}
function editPlace(id){
  if(isClsRoom(id)){openClassEditor(id);return;}
  const p=placeById.get(id); if(!p)return;
  const name=prompt('Tên hiển thị của địa điểm (năm '+currentYear+'):',p.name); if(name===null)return;
  const cls=prompt('Lớp sử dụng (ví dụ: 7/1 · 8/2). Để trống nếu không có:',curClasses[id]||''); if(cls===null)return;
  yearsData[currentYear].overrides[id]={name:name.trim()||p.name,classes:cls.trim()};
  saveYearsData(); applyYear(); selectPlace(id);
}
function switchMapView(mode) {
    const interactiveView = document.getElementById('interactiveMapView');
    const imageView = document.getElementById('imageMapView');
    const btnInteractive = document.getElementById('btnInteractiveMap');
    const btnImage = document.getElementById('btnImageMap');

    if (mode === 'image') {
        interactiveView.classList.add('hidden');
        imageView.classList.remove('hidden');
        btnImage.classList.add('active');
        btnInteractive.classList.remove('active');
    } else {
        imageView.classList.add('hidden');
        interactiveView.classList.remove('hidden');
        btnInteractive.classList.add('active');
        btnImage.classList.remove('active');
    }
}
function setGallerySize(size) {
    const gallery = document.getElementById('schoolGallery');
    gallery.classList.remove('size-small', 'size-medium', 'size-large');
    gallery.classList.add(`size-${size}`);

    const buttons = document.querySelectorAll('.size-controls .chip');
    buttons.forEach((btn) => {
        btn.classList.remove('active');
        if (
            (size === 'small' && btn.textContent === 'Nhỏ') ||
            (size === 'medium' && btn.textContent === 'Vừa') ||
            (size === 'large' && btn.textContent === 'Lớn')
        ) {
            btn.classList.add('active');
        }
    });
}

renderYearSelect(); updateYearUI(); applyYear(); switchMapView('interactive');

/* ================= ẢNH PHÒNG HỌC (lưu riêng theo năm học, trong IndexedDB) =================
   Ưu tiên ảnh đã tải lên cho năm đang chọn; nếu chưa có thì dùng file phong/<mã>.jpg (vd: phong/P31.jpg) */
let photoDBp=null;
const photoDB=()=>photoDBp||(photoDBp=new Promise(res=>{try{const r=indexedDB.open('smart_school_room_photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null);}catch(e){res(null);}}));
async function photoOp(mode,fn){const db=await photoDB();if(!db)return null;return new Promise(res=>{const tx=db.transaction('p',mode),rq=fn(tx.objectStore('p'));tx.oncomplete=()=>res(rq&&rq.result!==undefined?rq.result:null);tx.onerror=()=>res(null);});}
const photoKey=id=>currentYear+'|'+id;
async function showRoomPhoto(id){
  const box=$('roomPhotoBox');
  if(!id||!placeById.get(id)){box.classList.add('hidden');return;}
  box.classList.remove('hidden');
  const img=$('roomPhotoImg'),empty=$('roomPhotoEmpty');
  const mine=isAdmin?await photoOp('readonly',s=>s.get(photoKey(id))):null, own=mine||((window.PUBLISHED_DATA&&window.PUBLISHED_DATA.photos)||{})[photoKey(id)]||null;
  if(selectedId!==id)return;
  $('roomPhotoDelete').hidden=!mine;
  img.onerror=()=>{img.hidden=true;empty.hidden=false;img.removeAttribute('src');};
  img.onload=()=>{img.hidden=false;empty.hidden=true;};
  img.alt='Ảnh '+placeById.get(id).name;
  img.src=own||('phong/'+id+'.jpg');
}
$('roomPhotoUpload').onclick=()=>{if(isAdmin&&selectedId)$('roomPhotoInput').click();};
$('roomPhotoInput').onchange=e=>{
  const f=e.target.files?.[0]; if(!f||!selectedId||!isAdmin)return;
  const id=selectedId, r=new FileReader();
  r.onload=ev=>{const im=new Image();
    im.onload=async()=>{
      const s=Math.min(1,1000/Math.max(im.width,im.height)), c=document.createElement('canvas');
      c.width=Math.round(im.width*s); c.height=Math.round(im.height*s);
      const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.drawImage(im,0,0,c.width,c.height);
      const ok=await photoOp('readwrite',st=>st.put(c.toDataURL('image/jpeg',.82),photoKey(id)));
      if(ok===null)alert('Trình duyệt không cho lưu ảnh phòng (có thể đang ở chế độ ẩn danh).');
      showRoomPhoto(id);
    };
    im.src=ev.target.result;};
  r.readAsDataURL(f); e.target.value='';
};
$('roomPhotoDelete').onclick=()=>{if(isAdmin&&selectedId)photoOp('readwrite',s=>s.delete(photoKey(selectedId))).then(()=>showRoomPhoto(selectedId));};
$('roomPhotoImg').onclick=()=>{$('lightboxImg').src=$('roomPhotoImg').src;$('lightbox').classList.remove('hidden');};
$('lightbox').onclick=()=>$('lightbox').classList.add('hidden');

/* ================= SAO LƯU / NHẬP / SAO CHÉP NĂM ================= */
function downloadFile(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
async function allPhotos(){const k=await photoOp('readonly',s=>s.getAllKeys())||[],v=await photoOp('readonly',s=>s.getAll())||[];return Object.fromEntries(k.map((key,i)=>[key,v[i]]));}
async function exportBackup(){
  const data={app:'smart-school-map',version:1,exported:new Date().toISOString(),yearsData,photos:await allPhotos()};
  downloadFile('smart-school-map-sao-luu-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(data),'application/json');
}
function importBackup(e){
  const f=e.target.files?.[0]; e.target.value=''; if(!f)return;
  const r=new FileReader();
  r.onload=async ev=>{
    let d; try{d=JSON.parse(ev.target.result);}catch(x){alert('File không đọc được.');return;}
    if(d.app!=='smart-school-map'||!d.yearsData){alert('Đây không phải file sao lưu của Smart School Map.');return;}
    const ys=Object.keys(d.yearsData);
    if(!confirm('Nhập '+ys.length+' năm học ('+ys.join(', ')+')?\nNăm học trùng tên sẽ bị ghi đè bằng dữ liệu trong file.'))return;
    ys.forEach(y=>{const v=d.yearsData[y];v.overrides=v.overrides||{};yearsData[y]=v;});
    await photoOp('readwrite',s=>{Object.entries(d.photos||{}).forEach(([k,v])=>s.put(v,k));});
    if(!yearsData[currentYear])currentYear=Object.keys(yearsData)[0];
    saveYearsData(); renderYearSelect(); updateYearUI(); applyYear(); switchMapView('interactive');
    alert('Đã nhập dữ liệu xong.');
  };
  r.readAsText(f);
}
async function copyFromYear(){
  const others=Object.keys(yearsData).filter(y=>y!==currentYear);
  if(!others.length){alert('Chưa có năm học nào khác để sao chép.');return;}
  const src=prompt('Sao chép tên phòng, tên lớp và ảnh phòng sang năm '+currentYear+' từ năm nào?\n'+others.join('  |  '),others[others.length-1]);
  if(src===null)return;
  if(!yearsData[src]||src===currentYear){alert('Không tìm thấy năm học "'+src+'".');return;}
  yearsData[currentYear].overrides=JSON.parse(JSON.stringify(yearsData[src].overrides||{}));
  yearsData[currentYear].classes=JSON.parse(JSON.stringify(classesOf(src)));
  const ph=await allPhotos();
  await photoOp('readwrite',s=>{Object.entries(ph).forEach(([k,v])=>{if(k.startsWith(src+'|'))s.put(v,currentYear+'|'+k.slice(src.length+1));});});
  saveYearsData(); applyYear();
  alert('Đã sao chép dữ liệu từ năm '+src+' sang '+currentYear+'. Ảnh sơ đồ không được sao chép; hãy tải ảnh sơ đồ của năm này nếu chưa có.');
}

/* ================= MÃ QR CHO TỪNG PHÒNG ================= */
function placeURL(id){return location.href.split(/[?#]/)[0]+'?year='+encodeURIComponent(currentYear)+'&place='+encodeURIComponent(id);}
function qrSVG(text,size){
  const q=new QRLib.QRCode(-1,QRLib.EC.M); q.addData(text); q.make();
  const n=q.getModuleCount(); let d='';
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+='M'+(c+4)+' '+(r+4)+'h1v1h-1z';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+8} ${n+8}" width="${size}" height="${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}"/></svg>`;
}
function showQR(id){
  const p=placeById.get(id); if(!p)return;
  $('qrModal').dataset.id=id; $('qrTitle').textContent=p.name+' · '+currentYear;
  $('qrBox').innerHTML=qrSVG(placeURL(id),240); $('qrUrl').textContent=placeURL(id);
  $('qrWarn').textContent=location.protocol==='file:'?'Bạn đang mở web từ file trên máy. Mã QR chỉ quét được khi web đã được đưa lên hosting (https).':'';
  $('qrModal').classList.remove('hidden');
}
function printQR(ids){
  const cards=ids.map(id=>`<div class="c">${qrSVG(placeURL(id),170)}<b>${escapeHtml(placeById.get(id).name)}</b><small>Năm học ${escapeHtml(currentYear)}</small></div>`).join('');
  const w=window.open('','_blank'); if(!w){alert('Trình duyệt đã chặn cửa sổ in. Hãy cho phép cửa sổ bật lên rồi thử lại.');return;}
  w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>Mã QR phòng học</title><style>body{font-family:Arial,sans-serif;margin:12mm}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:8mm}.c{border:1px dashed #999;padding:6mm;text-align:center;break-inside:avoid}.c b{display:block;margin-top:4px;font-size:14px}.c small{color:#555}</style><div class="g">'+cards+'</div><script>onload=()=>print()<\/script>');
  w.document.close();
}
$('qrClose').onclick=()=>$('qrModal').classList.add('hidden');
$('qrModal').onclick=e=>{if(e.target.id==='qrModal')$('qrModal').classList.add('hidden');};
$('qrPrintOne').onclick=()=>printQR([$('qrModal').dataset.id]);
$('qrPrintAll').onclick=()=>printQR(curPlaces.map(p=>p.id));

/* ================= LIÊN KẾT TRỰC TIẾP (?year=...&place=...) & PWA ================= */
(function(){
  const q=new URLSearchParams(location.search), y=q.get('year'), p=q.get('place');
  if(y&&yearsData[y]&&y!==currentYear){currentYear=y;renderYearSelect();updateYearUI();applyYear();}
  if(p&&placeById.get(p)){switchMapView('interactive');selectPlace(p);$('v3Side').scrollIntoView({behavior:'smooth'});}
})();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ================= TÊN LỚP THEO NĂM (vị trí phòng cố định) ================= */
function isClsRoom(id){return /^P(0[1-9]|1[0-8]|2[3-9]|30)$/.test(id);}
// Tên lớp từng năm lưu ở yearsData[năm].classes = {P23:{am:'7/4',pm:'8/8'},...}; 2026–2027 có sẵn theo sơ đồ PDF
function classesOf(year){
  const y=yearsData[year];
  if(!y.classes){y.classes={};
    if(year==='2026–2027')Object.entries(classLabels).forEach(([id,s])=>{y.classes[id]={am:((s.match(/Sáng:\s*([^·]+)/)||[])[1]||'').trim(),pm:((s.match(/Chiều:\s*(.+)$/)||[])[1]||'').trim()};});
  }
  return y.classes;
}
// Vẽ lại các ô lớp trên sơ đồ theo năm đang chọn
function paintClasses(){
  const cl=classesOf(currentYear);
  document.querySelectorAll('#schoolMap .map-room').forEach(g=>{
    const id=g.dataset.id; if(!isClsRoom(id))return;
    if(!g.dataset.w){const r=g.querySelector('rect');g.dataset.x=r.getAttribute('x');g.dataset.y=r.getAttribute('y');g.dataset.w=r.getAttribute('width');g.dataset.h=r.getAttribute('height');[...g.children].forEach((el,i)=>{if(i>1)el.remove();});}
    g.querySelectorAll('.cls-cell').forEach(e=>e.remove());
    const v=cl[id]||{}, am=v.am||'', pm=v.pm||'', x=+g.dataset.x, w=+g.dataset.w, h=+g.dataset.h, y=+g.dataset.y+h;
    const parts=am&&pm?[[x,w/2,am,'cls-am',7],[x+w/2,w/2,pm,'cls-pm',7]]:am?[[x,w,am,'cls-am',7.5]]:pm?[[x,w,pm,'cls-pm',7.5]]:[[x,w,'','',7]];
    parts.forEach(([px,pw,t,c,fs])=>g.insertAdjacentHTML('beforeend','<rect class="cls-cell" x="'+px+'" y="'+y+'" width="'+pw+'" height="'+h+'"/>'+(t?'<text class="cls-cell '+c+'" x="'+(px+pw/2)+'" y="'+(y+h/2)+'" dy=".35em" style="font-size:'+Math.max(6,Math.min(12,h*.5,pw/(t.length*.6+.5)))+'px">'+escapeHtml(t)+'</text>':'')));
  });
}
function openClassEditor(focusId){
  const cl=classesOf(currentYear), tb=$('classTable').querySelector('tbody');
  $('classTitle').textContent='Tên lớp - năm học '+currentYear; tb.innerHTML='';
  places.filter(p=>isClsRoom(p.id)).sort((a,b)=>a.id.localeCompare(b.id)).forEach(p=>{
    const v=cl[p.id]||{}, tr=document.createElement('tr'); tr.dataset.id=p.id;
    tr.innerHTML='<td><b>'+p.id.replace('P','P.')+'</b></td><td>'+escapeHtml((p.floor||'')+' · '+p.area.replace('Dãy phòng học ',''))+'</td><td><input class="in-am" value="'+escapeHtml(v.am||'')+'"></td><td><input class="in-pm" value="'+escapeHtml(v.pm||'')+'"></td>';
    tb.append(tr);
  });
  $('classModal').classList.remove('hidden');
  const row=focusId&&tb.querySelector('[data-id="'+focusId+'"]');
  if(row){row.scrollIntoView({block:'center'});row.querySelector('.in-am').focus();}
}
$('classEditBtn').onclick=()=>openClassEditor();
$('classClear').onclick=()=>{if(confirm('Xóa tên lớp của tất cả phòng trong bảng?'))$('classTable').querySelectorAll('input').forEach(i=>i.value='');};
$('classCancel').onclick=()=>$('classModal').classList.add('hidden');
$('classModal').onclick=e=>{if(e.target.id==='classModal')$('classModal').classList.add('hidden');};
$('classSave').onclick=()=>{
  if(!isAdmin)return;
  const cl=classesOf(currentYear);
  $('classTable').querySelectorAll('tbody tr').forEach(tr=>{
    const am=tr.querySelector('.in-am').value.trim(), pm=tr.querySelector('.in-pm').value.trim();
    if(am||pm)cl[tr.dataset.id]={am,pm}; else delete cl[tr.dataset.id];
  });
  saveYearsData(); $('classModal').classList.add('hidden'); applyYear();
};

function applyYear(){
  applyYearBase();
  const active=!!yearsData[currentYear].mapImage;
  $('classBar').classList.toggle('hidden',!active);
  curClasses={};
  if(active)Object.entries(classesOf(currentYear)).forEach(([id,v])=>{const s=[v.am&&'Sáng: '+v.am,v.pm&&'Chiều: '+v.pm].filter(Boolean).join(' · ');if(s)curClasses[id]=s;});
  paintClasses(); search();
}
/* ================= QUẢN TRỊ: chỉ admin được chỉnh sửa, người xem chỉ xem =================
   Lưu ý: mật khẩu chạy trên trình duyệt nên chỉ ngăn người xem thông thường. Dữ liệu người xem thấy
   do file du-lieu.js trên hosting quyết định; chỉ người có quyền thay file trên hosting mới công bố được. */
function sha256(m){
  const r=(x,n)=>(x>>>n)|(x<<(32-n)), P=[]; for(let c=2;P.length<64;c++)if(P.every(p=>c%p))P.push(c);
  const fr=x=>Math.floor((x%1)*4294967296), K=P.map(p=>fr(Math.cbrt(p)));
  let H=P.slice(0,8).map(p=>fr(Math.sqrt(p)));
  const b=[...new TextEncoder().encode(m)], l=b.length*8; b.push(128); while(b.length%64!==56)b.push(0);
  for(let i=0;i<4;i++)b.push(0); for(let i=3;i>=0;i--)b.push((l>>>(i*8))&255);
  for(let o=0;o<b.length;o+=64){
    const w=[]; for(let i=0;i<16;i++)w[i]=(b[o+i*4]<<24)|(b[o+i*4+1]<<16)|(b[o+i*4+2]<<8)|b[o+i*4+3];
    for(let i=16;i<64;i++){const s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3),s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
    let [a,bb,c,d,e,f,g,h]=H;
    for(let i=0;i<64;i++){const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])|0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&bb)^(a&c)^(bb&c),t2=(S0+mj)|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0;}
    H=H.map((x,i)=>(x+[a,bb,c,d,e,f,g,h][i])|0);
  }
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
['editPlace','openClassEditor','uploadYearMap','addSchoolYear','copyFromYear','importBackup','exportBackup','showQR','printQR'].forEach(n=>{const f=window[n];window[n]=function(){if(!isAdmin)return;return f.apply(this,arguments);};});
const adminLogin=()=>{if(sha256('ssm|'+$('adminPass').value)===window.ADMIN_HASH){try{sessionStorage.setItem('ssm_admin','1');}catch(e){}location.reload();}else $('adminErr').textContent='Sai mật khẩu.';};
$('adminLogin').onclick=()=>{$('adminErr').textContent='';$('adminPass').value='';$('adminModal').classList.remove('hidden');$('adminPass').focus();};
$('adminOk').onclick=adminLogin; $('adminPass').onkeydown=e=>{if(e.key==='Enter')adminLogin();};
$('adminCancel').onclick=()=>$('adminModal').classList.add('hidden');
$('adminModal').onclick=e=>{if(e.target.id==='adminModal')$('adminModal').classList.add('hidden');};
$('adminLogout').onclick=()=>{try{sessionStorage.removeItem('ssm_admin');}catch(e){}location.reload();};
/* ----- Cập nhật 1 chạm lên GitHub Pages (ghi đè du-lieu.js qua GitHub API) ----- */
const ghCfg=()=>{try{return JSON.parse(localStorage.getItem('ssm_gh')||'null');}catch(e){return null;}};
const b64=s=>{const b=new TextEncoder().encode(s);let o='';for(let i=0;i<b.length;i+=32768)o+=String.fromCharCode.apply(null,b.subarray(i,i+32768));return btoa(o);};
const ghErr=(s)=>s===401?'Token sai hoặc đã hết hạn.':s===403?'Token chưa có quyền ghi (Contents: Read and write) hoặc bị giới hạn.':s===404?'Không tìm thấy kho hoặc nhánh (kiểm tra lại tên), hoặc token không được cấp quyền cho kho này.':(s===409||s===422)?'Xung đột phiên bản, hãy bấm cập nhật lại.':'Lỗi GitHub '+s;
const ghHead=c=>({'Authorization':'Bearer '+c.token,'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'});
async function ghPut(path,text,msg){
  const c=ghCfg(), url='https://api.github.com/repos/'+c.owner+'/'+c.repo+'/contents/'+path, H=ghHead(c);
  let sha; const g=await fetch(url+'?ref='+encodeURIComponent(c.branch),{headers:H});
  if(g.ok)sha=(await g.json()).sha; else if(g.status!==404)throw new Error(ghErr(g.status));
  const p=await fetch(url,{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},H),body:JSON.stringify({message:msg,content:b64(text),branch:c.branch,sha:sha})});
  if(!p.ok)throw new Error(ghErr(p.status));
}
function openGh(){const c=ghCfg()||{};$('ghOwner').value=c.owner||'';$('ghRepo').value=c.repo||'';$('ghBranch').value=c.branch||'main';$('ghToken').value=c.token||'';$('ghModal').classList.remove('hidden');}
$('adminGh').onclick=()=>{if(isAdmin)openGh();};
$('ghCancel').onclick=()=>$('ghModal').classList.add('hidden');
$('ghClear').onclick=()=>{localStorage.removeItem('ssm_gh');$('ghModal').classList.add('hidden');alert('Đã xóa kết nối GitHub trên trình duyệt này.');};
$('ghSave').onclick=async()=>{
  if(!isAdmin)return;
  const c={owner:$('ghOwner').value.trim(),repo:$('ghRepo').value.trim(),branch:$('ghBranch').value.trim()||'main',token:$('ghToken').value.trim()};
  if(!c.owner||!c.repo||!c.token){alert('Hãy nhập đủ tên tài khoản, tên kho và token.');return;}
  try{const r=await fetch('https://api.github.com/repos/'+c.owner+'/'+c.repo,{headers:ghHead(c)});
    if(!r.ok)throw new Error(ghErr(r.status));
    localStorage.setItem('ssm_gh',JSON.stringify(c)); $('ghModal').classList.add('hidden'); alert('✅ Kết nối thành công. Từ giờ chỉ cần bấm "Cập nhật lên web".');
  }catch(e){alert('❌ '+(e.message||'Không kết nối được. Kiểm tra mạng và thông tin.'));}
};
$('adminPublish').onclick=async()=>{
  if(!isAdmin)return;
  const btn=$('adminPublish'), txt0=btn.textContent;
  if(!ghCfg()){
    if(confirm('Chưa kết nối GitHub.\nBấm OK để kết nối (cập nhật 1 chạm).\nBấm Hủy để tải file du-lieu.js về và tự chép lên hosting.'))openGh();
    else allPhotos().then(p=>downloadFile('du-lieu.js','window.PUBLISHED_DATA='+JSON.stringify({yearsData,photos:p})+';','text/javascript'));
    return;
  }
  btn.disabled=true; btn.textContent='⏳ Đang cập nhật...';
  try{
    const txt='window.PUBLISHED_DATA='+JSON.stringify({yearsData,photos:await allPhotos()})+';';
    if(txt.length>40e6)throw new Error('Dữ liệu quá lớn (trên 40 MB). Hãy bớt ảnh phòng.');
    await ghPut('du-lieu.js',txt,'Cập nhật dữ liệu '+new Date().toLocaleString('vi-VN'));
    alert('✅ Đã cập nhật! Người xem sẽ thấy dữ liệu mới sau khoảng 1–2 phút.');
  }catch(e){alert('❌ Không cập nhật được: '+e.message);}
  finally{btn.disabled=false;btn.textContent=txt0;}
};
$('adminChangePass').onclick=async()=>{
  if(!isAdmin)return; const p=prompt('Mật khẩu quản trị mới (tối thiểu 6 ký tự):'); if(!p||p.length<6)return;
  const txt='window.ADMIN_HASH="'+sha256('ssm|'+p)+'";\n';
  if(ghCfg()){try{await ghPut('admin-config.js',txt,'Đổi mật khẩu quản trị');alert('✅ Đã đổi mật khẩu (có hiệu lực sau 1–2 phút).');}catch(e){alert('❌ '+e.message);}}
  else{downloadFile('admin-config.js',txt,'text/javascript');alert('Đã tải file admin-config.js. Hãy chép đè vào thư mục web để đổi mật khẩu.');}
};
