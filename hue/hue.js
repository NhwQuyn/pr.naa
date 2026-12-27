"use strict";

/* =========================
   HÌNH ẢNH MẶC ĐỊNH
========================= */

const images = {
  daiNoi: "https://cdn.upanhlaylink.com/i/wa6mv1nc.jpeg",
  thienMu: "https://cdn.upanhlaylink.com/i/WMX88hhv.jpeg",
  lang: "https://cdn.upanhlaylink.com/i/JdMsrJKc.jpeg",
  river: "https://cdn.upanhlaylink.com/i/uM52PuoW.jpeg"
};

/* =========================
   DATA ĐỊA ĐIỂM HUẾ
========================= */

const places = [
{
id:"dai-noi",type:"heritage",name:"Đại Nội Huế",subtitle:"Trái tim của cố đô",category:"DI SẢN HOÀNG CUNG",theme:"Di sản văn hóa",experience:"Lịch sử · Kiến trúc",location:"Đường 23 Tháng 8, khu vực Hoàng thành, phường Phú Xuân, thành phố Huế",desc:"Quần thể kiến trúc cung đình gắn liền với lịch sử triều Nguyễn, nổi bật với Hoàng thành và Tử Cấm Thành.",lat:16.4698,lng:107.5786,image:images.daiNoi
},
{
id:"thien-mu",type:"heritage",name:"Chùa Thiên Mụ",subtitle:"Ngôi chùa bên dòng Hương",category:"DI SẢN TÂM LINH",theme:"Tôn giáo · Lịch sử",experience:"Kiến trúc · Ngắm cảnh",location:"Đồi Hà Khê, đường Nguyễn Phúc Nguyên, phường Kim Long, Huế",desc:"Ngôi chùa cổ nổi tiếng bên bờ sông Hương, gắn với cảnh quan thơ mộng và lịch sử văn hóa vùng cố đô.",lat:16.4538,lng:107.5449,image:images.thienMu
},
{
id:"khai-dinh",type:"heritage",name:"Lăng Khải Định",subtitle:"Nghệ thuật giao thoa Đông Tây",category:"KIẾN TRÚC LĂNG TẨM",theme:"Kiến trúc · Nghệ thuật",experience:"Tham quan · Nhiếp ảnh",location:"Xã Thủy Bằng cũ, khu vực lăng Khải Định, thành phố Huế",desc:"Công trình lăng tẩm độc đáo, nổi bật với sự kết hợp giữa phong cách Việt Nam và ảnh hưởng kiến trúc châu Âu.",lat:16.3971,lng:107.5908,image:images.lang
},
{
id:"minh-mang",type:"heritage",name:"Lăng Minh Mạng",subtitle:"Cân đối giữa thiên nhiên",category:"DI SẢN LĂNG TẨM",theme:"Lịch sử · Cảnh quan",experience:"Tham quan · Đi bộ",location:"Khu vực Hương Thọ, thành phố Huế",desc:"Quần thể lăng tẩm hài hòa với thiên nhiên, nổi bật bởi trục kiến trúc cân đối, hồ nước và không gian xanh.",lat:16.3836,lng:107.5684,image:images.lang
},
{
id:"tu-duc",type:"heritage",name:"Lăng Tự Đức",subtitle:"Một miền thơ giữa rừng thông",category:"DI SẢN LĂNG TẨM",theme:"Lịch sử · Thiên nhiên",experience:"Tham quan · Nghỉ ngơi",location:"Khu vực Thủy Xuân, thành phố Huế",desc:"Không gian lăng tẩm trầm mặc với hồ nước, rừng cây và những công trình gắn với tâm hồn thi sĩ của vua Tự Đức.",lat:16.4345,lng:107.5652,image:images.lang
},
{
id:"song-huong",type:"heritage",name:"Sông Hương",subtitle:"Dòng sông của thi ca",category:"THIÊN NHIÊN HUẾ",theme:"Thiên nhiên · Văn hóa",experience:"Ngắm cảnh · Du thuyền",location:"Dọc sông Hương, đoạn trung tâm thành phố Huế",desc:"Dòng sông thơ mộng chảy qua lòng Huế, gắn với cảnh quan, âm nhạc, thi ca và nhịp sống thanh bình.",lat:16.4674,lng:107.5794,image:images.river
},
{
id:"truong-tien",type:"heritage",name:"Cầu Trường Tiền",subtitle:"Biểu tượng thành phố Huế",category:"CÔNG TRÌNH BIỂU TƯỢNG",theme:"Kiến trúc · Đô thị",experience:"Ngắm cảnh · Nhiếp ảnh",location:"Bắc qua sông Hương, khu vực trung tâm Huế",desc:"Cây cầu nổi tiếng bắc qua sông Hương, gắn bó với diện mạo đô thị và đời sống người dân Huế qua nhiều thời kỳ.",lat:16.4678,lng:107.5906,image:images.river
},
{
id:"dong-ba",type:"heritage",name:"Chợ Đông Ba",subtitle:"Nhịp sống và hương vị xứ Huế",category:"VĂN HÓA ĐỜI SỐNG",theme:"Ẩm thực · Đời sống",experience:"Mua sắm · Khám phá",location:"02 Trần Hưng Đạo, khu vực chợ Đông Ba, thành phố Huế",desc:"Khu chợ truyền thống sôi động, nơi khám phá đặc sản địa phương, hàng thủ công và nhịp sống người Huế.",lat:16.4718,lng:107.5896,image:images.daiNoi
},

{
id:"dai-hoc-hue",type:"school",name:"Đại học Huế",subtitle:"Hệ thống giáo dục đại học",category:"ĐẠI HỌC · GIÁO DỤC",theme:"Giáo dục · Nghiên cứu",experience:"Tìm hiểu · Đào tạo",location:"03 Lê Lợi, phường Thuận Hóa, thành phố Huế",desc:"Đại học Huế là hệ thống đại học đa ngành với các trường thành viên và đơn vị đào tạo, nghiên cứu trong nhiều lĩnh vực.",lat:16.4635,lng:107.5907,image:images.daiNoi,website:"https://hueuni.edu.vn"
},
{
id:"y-duoc",type:"school",name:"Đại học Y - Dược Huế",subtitle:"Đào tạo y khoa và sức khỏe",category:"ĐẠI HỌC · Y KHOA",theme:"Y học · Sức khỏe",experience:"Giáo dục · Nghiên cứu",location:"06 Ngô Quyền, thành phố Huế",desc:"Cơ sở đào tạo và nghiên cứu thuộc lĩnh vực y học, dược học và chăm sóc sức khỏe.",lat:16.4630,lng:107.5920,image:images.daiNoi,website:"https://huemed-univ.edu.vn"
},
{
id:"khoa-hoc",type:"school",name:"Đại học Khoa học Huế",subtitle:"Khoa học tự nhiên và xã hội",category:"ĐẠI HỌC · KHOA HỌC",theme:"Khoa học · Công nghệ",experience:"Đào tạo · Nghiên cứu",location:"77 Nguyễn Huệ, thành phố Huế",desc:"Trường đào tạo nhiều lĩnh vực khoa học tự nhiên, khoa học xã hội và các ngành chuyên môn liên quan.",lat:16.4638,lng:107.5905,image:images.daiNoi,website:"https://husc.edu.vn"
},
{
id:"su-pham",type:"school",name:"Đại học Sư phạm Huế",subtitle:"Nơi đào tạo những người làm giáo dục",category:"ĐẠI HỌC · SƯ PHẠM",theme:"Giáo dục · Sư phạm",experience:"Đào tạo · Học tập",location:"32–34 Lê Lợi, thành phố Huế",desc:"Cơ sở đào tạo giáo viên và phát triển chuyên môn giáo dục thuộc hệ thống Đại học Huế.",lat:16.4650,lng:107.5900,image:images.daiNoi,website:"https://dhsphue.edu.vn"
},
{
id:"ngoai-ngu",type:"school",name:"Đại học Ngoại ngữ Huế",subtitle:"Ngôn ngữ và giao lưu quốc tế",category:"ĐẠI HỌC · NGOẠI NGỮ",theme:"Ngôn ngữ · Quốc tế",experience:"Đào tạo · Giao tiếp",location:"57 Nguyễn Khoa Chiêm, thành phố Huế",desc:"Trường đào tạo các ngành ngôn ngữ và lĩnh vực liên quan đến giao tiếp, văn hóa và hợp tác quốc tế.",lat:16.4510,lng:107.5910,image:images.daiNoi,website:"https://huflis.edu.vn"
},
{
id:"nghe-thuat",type:"school",name:"Đại học Nghệ thuật Huế",subtitle:"Mỹ thuật và sáng tạo",category:"ĐẠI HỌC · NGHỆ THUẬT",theme:"Mỹ thuật · Sáng tạo",experience:"Học tập · Nghệ thuật",location:"10 Tô Ngọc Vân, thành phố Huế",desc:"Cơ sở đào tạo nghệ thuật, mỹ thuật và sáng tạo, góp phần phát triển đời sống nghệ thuật của vùng đất cố đô.",lat:16.4620,lng:107.5900,image:images.daiNoi,website:"https://nghethuahue.edu.vn"
},
{
id:"kinh-te",type:"school",name:"Đại học Kinh tế Huế",subtitle:"Kinh doanh và phát triển",category:"ĐẠI HỌC · KINH TẾ",theme:"Kinh tế · Quản trị",experience:"Đào tạo · Nghiên cứu",location:"101 Phùng Hưng, thành phố Huế",desc:"Trường đào tạo và nghiên cứu các lĩnh vực kinh tế, quản trị, kinh doanh và phát triển.",lat:16.4500,lng:107.6000,image:images.daiNoi,website:"https://hce.edu.vn"
},
{
id:"nong-lam",type:"school",name:"Đại học Nông Lâm Huế",subtitle:"Nông nghiệp và môi trường",category:"ĐẠI HỌC · NÔNG LÂM",theme:"Nông nghiệp · Sinh thái",experience:"Đào tạo · Ứng dụng",location:"102 Phùng Hưng, thành phố Huế",desc:"Cơ sở đào tạo và nghiên cứu về nông nghiệp, lâm nghiệp, thủy sản, tài nguyên và môi trường.",lat:16.4500,lng:107.5900,image:images.daiNoi,website:"https://huaf.edu.vn"
},
{
id:"luat-hue",type:"school",name:"Đại học Luật Huế",subtitle:"Pháp luật và quản trị",category:"ĐẠI HỌC · LUẬT",theme:"Pháp luật · Xã hội",experience:"Đào tạo · Nghiên cứu",location:"Đường Võ Văn Kiệt, thành phố Huế",desc:"Cơ sở đào tạo và nghiên cứu các lĩnh vực pháp luật, chính sách và quản lý xã hội.",lat:16.4500,lng:107.5900,image:images.daiNoi,website:"https://hul.edu.vn"
},

{
id:"me-keo",type:"food",name:"Bún bò Mệ Kéo",subtitle:"Hương vị bún bò kiểu xưa",category:"ẨM THỰC · BÚN BÒ",theme:"Ẩm thực truyền thống",experience:"Thưởng thức · Ăn sáng",location:"20 Bạch Đằng, phường Phú Xuân, thành phố Huế",desc:"Địa chỉ gợi ý để thưởng thức bún bò Huế theo phong vị truyền thống. Quán thường phục vụ buổi sáng; nên kiểm tra giờ bán trước khi đến.",lat:16.4770,lng:107.5840,image:images.daiNoi
},
{
id:"hoa-dong",type:"food",name:"Cơm hến Hoa Đông",subtitle:"Đặc sản Cồn Hến",category:"ẨM THỰC · CƠM HẾN",theme:"Ẩm thực địa phương",experience:"Cơm hến · Bún hến",location:"64/7 Ưng Bình, phường Vỹ Dạ, thành phố Huế",desc:"Địa chỉ gợi ý thưởng thức các món từ hến như cơm hến, bún hến, mì hến và hến xào.",lat:16.4480,lng:107.6010,image:images.river
},
{
id:"tai-phu",type:"food",name:"Quán ăn Tài Phú",subtitle:"Nem lụi và bánh khoái",category:"ẨM THỰC · MÓN HUẾ",theme:"Đặc sản Huế",experience:"Nem lụi · Bánh khoái",location:"02 Điện Biên Phủ, thành phố Huế",desc:"Gợi ý thưởng thức các món nem lụi, bánh khoái và những hương vị đặc trưng của ẩm thực Huế.",lat:16.4560,lng:107.5840,image:images.daiNoi
},
{
id:"lac-thien",type:"food",name:"Bánh khoái Lạc Thiện",subtitle:"Bánh khoái truyền thống",category:"ẨM THỰC · BÁNH KHOÁI",theme:"Món ăn dân gian",experience:"Bánh khoái · Nem lụi",location:"06 Đinh Tiên Hoàng, khu vực cửa Thượng Tứ, Huế",desc:"Địa chỉ gợi ý thưởng thức bánh khoái truyền thống gần khu vực cửa Thượng Tứ.",lat:16.4730,lng:107.5820,image:images.daiNoi
},
{
id:"ba-do",type:"food",name:"Bánh Bà Đỏ",subtitle:"Bèo · Nậm · Lọc",category:"ẨM THỰC · BÁNH HUẾ",theme:"Ẩm thực dân gian",experience:"Bánh bèo · Bánh nậm · Bánh lọc",location:"Khu vực thành phố Huế; cần xác nhận địa chỉ quán trước khi đến",desc:"Địa chỉ gợi ý để thưởng thức các loại bánh truyền thống nổi tiếng của Huế như bánh bèo, bánh nậm và bánh lọc.",lat:16.4770,lng:107.5900,image:images.river
},
{
id:"dong-ba-food",type:"food",name:"Đặc sản Chợ Đông Ba",subtitle:"Thế giới hương vị cố đô",category:"ẨM THỰC · CHỢ TRUYỀN THỐNG",theme:"Ẩm thực · Đời sống",experience:"Khám phá · Mua đặc sản",location:"02 Trần Hưng Đạo, khu vực chợ Đông Ba, thành phố Huế",desc:"Khu chợ có nhiều quầy hàng đặc sản, bánh Huế, gia vị, đồ khô và quà địa phương. Hãy hỏi giá trước khi mua.",lat:16.4718,lng:107.5896,image:images.daiNoi
},
{
id:"bun-hen-dap-da",type:"food",name:"Bún hến Đập Đá",subtitle:"Hương vị hến dân dã",category:"ẨM THỰC · BÚN HẾN",theme:"Ẩm thực địa phương",experience:"Bún hến · Cơm hến",location:"Khu vực đường Hàn Mặc Tử và cầu Đập Đá, Huế; kiểm tra điểm quán cụ thể trên bản đồ",desc:"Gợi ý địa điểm thưởng thức món bún hến và cơm hến, những món ăn bình dị gắn với đời sống ẩm thực Huế. Kiểm tra giờ mở cửa trước khi đến.",lat:16.4476,lng:107.6010,image:images.river
},
{
id:"com-hen-17",type:"food",name:"Cơm hến 17 Hàn Mặc Tử",subtitle:"Món ngon từ Cồn Hến",category:"ẨM THỰC · CƠM HẾN",theme:"Ẩm thực Huế",experience:"Cơm hến · Bún hến",location:"17 Hàn Mặc Tử, khu vực Vỹ Dạ, Huế; xác nhận địa chỉ quán trước khi đi",desc:"Một địa chỉ được nhắc đến khi khám phá cơm hến Huế. Món ăn thường kết hợp hến, rau thơm, gia vị và phần nước dùng đậm đà.",lat:16.4470,lng:107.6014,image:images.river
},
{
id:"com-hen-lanh",type:"food",name:"Cơm hến Lành",subtitle:"Ẩm thực dân gian xứ Huế",category:"ẨM THỰC · CƠM HẾN",theme:"Ẩm thực địa phương",experience:"Cơm hến · Món dân gian",location:"23 Ngô Gia Tự, thành phố Huế; cần xác nhận thông tin quán trước khi đến",desc:"Địa chỉ gợi ý để khám phá món cơm hến truyền thống. Thông tin hoạt động và món phục vụ có thể thay đổi theo thời gian.",lat:16.4600,lng:107.5900,image:images.river
},

{
id:"tu-tuong-cafe",type:"cafe",name:"Tứ Tượng Coffee",subtitle:"Cà phê bên dòng Hương",category:"CÀ PHÊ · VEN SÔNG",theme:"Cà phê · Cảnh quan",experience:"Thư giãn · Ngắm sông",location:"Khu vực Công viên Tứ Tượng, đường Nguyễn Đình Chiểu, Huế",desc:"Gợi ý điểm dừng chân uống cà phê quanh khu vực ven sông và Công viên Tứ Tượng. Không gian trung tâm thuận tiện kết hợp đi bộ, ngắm cảnh và khám phá thành phố.",lat:16.4660,lng:107.5904,image:images.river
},
{
id:"tu-phuong-vo-su",type:"cafe",name:"Tứ Phương Vô Sự Lầu",subtitle:"Cà phê trong không gian Hoàng thành",category:"CÀ PHÊ · DI SẢN",theme:"Cà phê · Kiến trúc cổ",experience:"Thư giãn · Khám phá di sản",location:"Khu vực Đại Nội Huế, gần cửa Hòa Bình; kiểm tra vị trí hoạt động trước khi đến",desc:"Điểm dừng chân mang không gian gợi nhớ kiến trúc cung đình, phù hợp kết hợp trong hành trình khám phá Hoàng thành. Cần kiểm tra điều kiện vào khu vực và hoạt động quán trước khi ghé.",lat:16.4720,lng:107.5782,image:images.daiNoi
},

{
id:"pho-di-bo-nguyen-dinh-chieu",type:"walking",name:"Phố đi bộ Nguyễn Đình Chiểu",subtitle:"Dạo bước bên dòng sông Hương",category:"PHỐ ĐI BỘ · VEN SÔNG",theme:"Cảnh quan · Đời sống",experience:"Đi bộ · Ngắm cảnh · Chụp ảnh",location:"Đường Nguyễn Đình Chiểu, bờ nam sông Hương, gần cầu Trường Tiền và Công viên Tứ Tượng, Huế",desc:"Tuyến đi bộ ven sông gần cầu Trường Tiền và Công viên Tứ Tượng. Đây là khu vực phù hợp để ngắm sông, thư giãn và khám phá cảnh quan trung tâm Huế.",lat:16.4665,lng:107.5905,image:images.river
},
{
id:"pho-tay-hue",type:"walking",name:"Phố Tây Huế",subtitle:"Nhịp sống đêm của thành phố",category:"PHỐ ĐI BỘ · ĐÔ THỊ",theme:"Đời sống · Ẩm thực · Giải trí",experience:"Dạo phố · Ăn uống · Khám phá",location:"Cụm đường Phạm Ngũ Lão · Chu Văn An · Võ Thị Sáu, khu trung tâm Huế",desc:"Khu phố tập trung nhiều hoạt động ăn uống, dịch vụ và không khí đô thị sôi động. Tuyến phố phù hợp cho hành trình khám phá Huế về chiều và tối.",lat:16.4690,lng:107.5960,image:images.river
},
{
id:"pho-di-bo-hai-ba-trung",type:"walking",name:"Phố đi bộ Hai Bà Trưng",subtitle:"Không gian văn hóa và sinh hoạt",category:"PHỐ ĐI BỘ · TRUNG TÂM",theme:"Văn hóa · Đời sống",experience:"Dạo phố · Sự kiện · Mua sắm",location:"Đường Hai Bà Trưng, đoạn khu vực Nguyễn Huệ đến Ngô Quyền, thành phố Huế",desc:"Không gian đi bộ trung tâm gắn với hoạt động văn hóa, vui chơi và sinh hoạt cộng đồng. Lịch hoạt động có thể thay đổi theo sự kiện và ngày trong tuần.",lat:16.4590,lng:107.5900,image:images.river
},
{
id:"pho-di-bo-hoang-thanh",type:"walking",name:"Phố đi bộ Hoàng Thành",subtitle:"Dạo quanh dấu tích kinh đô",category:"PHỐ ĐI BỘ · DI SẢN",theme:"Di sản · Văn hóa",experience:"Dạo phố · Khám phá lịch sử",location:"Khu vực các đường Lê Huân, Đặng Thái Thân, Đoàn Thị Điểm và 23 Tháng 8, Huế",desc:"Tuyến đi bộ gắn với không gian quanh Hoàng thành, nơi có thể kết hợp khám phá di sản, cảnh quan thành cổ và các hoạt động văn hóa. Thời gian tổ chức cần kiểm tra theo thông báo địa phương.",lat:16.4720,lng:107.5770,image:images.daiNoi
},
{
id:"pho-di-bo-trinh-cong-son",type:"walking",name:"Phố đi bộ Trịnh Công Sơn",subtitle:"Không gian nghệ thuật ven sông",category:"PHỐ ĐI BỘ · VĂN HÓA",theme:"Nghệ thuật · Cảnh quan",experience:"Dạo bộ · Âm nhạc · Ngắm sông",location:"Đường Trịnh Công Sơn, khu vực ven sông Hương, Huế",desc:"Tuyến phố gắn với không gian văn hóa, cảnh quan ven sông và các hoạt động nghệ thuật. Thích hợp kết hợp trong hành trình dạo bộ và thưởng ngoạn Huế.",lat:16.4750,lng:107.5840,image:images.river
}
];

/* =========================
   NỘI DUNG GIỚI THIỆU
========================= */

const heritageStories = {
"dai-noi":{
intro:"Đại Nội Huế là trung tâm quyền lực của triều Nguyễn, nơi lưu giữ dấu ấn vàng son của một thời kinh đô.",
history:"Được xây dựng từ đầu thế kỷ XIX dưới triều vua Gia Long, Hoàng thành Huế từng là nơi tổ chức hoạt động chính trị, nghi lễ và sinh hoạt hoàng gia. Quần thể di tích cố đô Huế được UNESCO công nhận Di sản Văn hóa Thế giới năm 1993.",
architecture:"Thành quách, cổng thành, điện thờ và sân vườn được bố trí theo trục kiến trúc truyền thống. Ngọ Môn, điện Thái Hòa và những công trình còn lại tạo nên tổng thể giàu giá trị nghệ thuật.",
experience:"Dạo bước qua Ngọ Môn, khám phá điện Thái Hòa và các khu cung điện. Đây là nơi thích hợp để tìm hiểu lịch sử triều Nguyễn.",
tip:"Gợi ý: Dành khoảng 2–3 giờ tham quan. Buổi sáng thường thuận lợi cho việc khám phá."
},
"thien-mu":{
intro:"Chùa Thiên Mụ nằm trên đồi Hà Khê, bên dòng sông Hương thơ mộng. Ngôi chùa mang vẻ cổ kính và không gian thanh tịnh.",
history:"Chùa được khởi dựng năm 1601 dưới thời chúa Nguyễn Hoàng, gắn liền với lịch sử phát triển vùng Thuận Hóa.",
architecture:"Tháp Phước Duyên, mái ngói cổ, khuôn viên xanh và các công trình thờ tự tạo nên nét hài hòa giữa kiến trúc và thiên nhiên.",
experience:"Tham quan khuôn viên chùa, ngắm sông Hương từ trên đồi và tìm hiểu dấu tích lịch sử.",
tip:"Giữ không gian yên tĩnh, ăn mặc lịch sự và tôn trọng khu vực thờ tự."
},
"khai-dinh":{
intro:"Lăng Khải Định là công trình lăng tẩm đặc biệt, nổi bật bởi sự giao thoa giữa nghệ thuật kiến trúc Á Đông và phương Tây.",
history:"Công trình được xây dựng giai đoạn 1920–1931, là nơi an nghỉ của vua Khải Định.",
architecture:"Lăng có bố cục nhiều tầng, cầu thang đá, tượng quan hầu và chi tiết trang trí công phu. Nội thất điện Khải Thành nổi tiếng với nghệ thuật khảm sành sứ.",
experience:"Khám phá hệ thống sân, bậc thang và điện thờ chính. Đây là địa điểm hấp dẫn với người yêu kiến trúc và nhiếp ảnh.",
tip:"Chuẩn bị giày thuận tiện cho việc đi bộ và leo các bậc thang."
},
"minh-mang":{
intro:"Lăng Minh Mạng mang vẻ đẹp cân đối, trang nghiêm và hòa quyện với thiên nhiên.",
history:"Công trình được xây dựng dưới triều vua Minh Mạng và hoàn thành vào năm 1843.",
architecture:"Trục kiến trúc chính được tổ chức đối xứng qua hồ nước, cầu đá, sân nghi lễ và công trình thờ tự.",
experience:"Đi bộ trong khuôn viên rộng, khám phá kiến trúc và thưởng ngoạn cảnh quan xanh.",
tip:"Dành thời gian đi bộ chậm để cảm nhận bố cục tổng thể."
},
"tu-duc":{
intro:"Lăng Tự Đức mang vẻ đẹp trầm mặc, thơ mộng, phản ánh tâm hồn thi sĩ của vua Tự Đức.",
history:"Công trình được xây dựng trong thế kỷ XIX. Nhà vua từng sử dụng nơi đây để nghỉ ngơi, thưởng ngoạn và sáng tác.",
architecture:"Hồ nước, rừng thông, đình tạ và những công trình cổ tạo nên cảnh quan mềm mại.",
experience:"Tản bộ bên hồ, khám phá các công trình cổ và tận hưởng không khí yên bình.",
tip:"Thong thả khám phá khu vườn và cảnh quan thay vì chỉ ghé các công trình chính."
},
"song-huong":{
intro:"Sông Hương gắn bó sâu sắc với lịch sử, cảnh quan và tâm hồn Huế.",
history:"Dòng sông giữ vai trò quan trọng trong đời sống cư dân, kết nối cảnh quan tự nhiên với các công trình lịch sử và đô thị.",
architecture:"Không gian ven sông nổi bật với cầu Trường Tiền, đường dạo, vườn cây và các công trình nhìn ra mặt nước.",
experience:"Ngắm cảnh ven sông, dạo bộ, thưởng thức không khí chiều tối hoặc trải nghiệm du thuyền.",
tip:"Buổi chiều và lúc hoàng hôn là thời điểm đẹp để thưởng ngoạn cảnh sông."
},
"truong-tien":{
intro:"Cầu Trường Tiền là hình ảnh biểu tượng của Huế, bắc qua dòng sông Hương và kết nối các khu vực trung tâm.",
history:"Cây cầu gắn với quá trình phát triển đô thị Huế từ cuối thế kỷ XIX.",
architecture:"Cầu có kết cấu các nhịp thép mang dấu ấn kiến trúc kỹ thuật phương Tây, nổi bật giữa cảnh quan sông Hương.",
experience:"Tản bộ quanh khu vực cầu, ngắm sông Hương, chụp ảnh và khám phá không gian đô thị.",
tip:"Chú ý giao thông và sử dụng khu vực dành cho người đi bộ."
},
"dong-ba":{
intro:"Chợ Đông Ba là khu chợ truyền thống nổi tiếng, phản ánh nhịp sống thường ngày và văn hóa mua bán của người Huế.",
history:"Chợ hình thành từ cuối thế kỷ XIX và trở thành địa điểm thương mại quan trọng của đô thị Huế.",
architecture:"Không gian gồm nhiều khu hàng hóa, lối đi và gian hàng đặc trưng.",
experience:"Khám phá đặc sản địa phương, bánh Huế, hàng thủ công và quà lưu niệm.",
tip:"Hỏi giá trước khi mua và giữ gìn tư trang."
}
};

const schoolStory = {
intro:"Một cơ sở giáo dục đại học góp phần vào đời sống học tập, nghiên cứu và phát triển nguồn nhân lực tại Huế.",
history:"Huế là một trung tâm giáo dục lâu đời của miền Trung. Hệ thống trường đại học trong thành phố đào tạo nhiều lĩnh vực chuyên môn và kết nối với hoạt động nghiên cứu.",
architecture:"Không gian trường học gồm các khu giảng đường, khu học tập, thư viện và cơ sở nghiên cứu. Cơ sở cụ thể có thể khác nhau theo từng trường.",
experience:"Tìm hiểu ngành học, chương trình đào tạo, hoạt động sinh viên và thông tin tuyển sinh trên website chính thức của trường.",
tip:"Thông tin cơ sở, tuyển sinh và địa chỉ nên kiểm tra trên website chính thức trước khi đến."
};

const foodStory = {
intro:"Ẩm thực Huế là sự kết hợp giữa món ăn cung đình, món dân gian và hương vị đời thường. Mỗi món có cách chế biến và nêm nếm riêng.",
history:"Ẩm thực Huế phát triển qua nhiều thế hệ, chịu ảnh hưởng từ văn hóa cung đình, đời sống địa phương và nguồn nguyên liệu miền Trung.",
architecture:"Không gian quán ăn Huế có thể từ những hàng quán nhỏ, chợ truyền thống đến nhà hàng. Các món thường gắn với rau thơm, nước chấm và cách nêm nếm đậm đà.",
experience:"Thưởng thức đặc sản, khám phá món ăn địa phương và hỏi quán về thành phần nếu có yêu cầu ăn uống riêng.",
tip:"Giờ bán và món phục vụ có thể thay đổi. Kiểm tra địa chỉ, thời gian hoạt động và giá trước khi ghé."
};

const cafeStory = {
intro:"Những quán cà phê Huế là nơi nghỉ chân, trò chuyện và thưởng thức nhịp sống chậm của cố đô.",
history:"Văn hóa cà phê hiện đại hòa vào cảnh quan và đời sống Huế, từ những không gian ven sông đến các địa điểm nằm trong khu phố cổ.",
architecture:"Mỗi quán có phong cách riêng, có thể kết hợp sân vườn, kiến trúc truyền thống, góc nhìn sông nước hoặc thiết kế hiện đại.",
experience:"Dừng chân uống cà phê, ngắm cảnh, chụp ảnh và kết hợp tham quan các khu vực lân cận.",
tip:"Kiểm tra giờ hoạt động, vị trí cửa vào và điều kiện tham quan nếu quán nằm trong khu di tích."
};

const walkingStory = {
intro:"Các tuyến phố đi bộ mở ra một góc nhìn gần gũi về Huế: từ cảnh quan sông Hương, dấu tích kinh thành đến nhịp sống đô thị.",
history:"Không gian đi bộ được phát triển để tăng trải nghiệm công cộng, kết nối cảnh quan, văn hóa, dịch vụ và hoạt động cộng đồng.",
architecture:"Mỗi tuyến có đặc trưng riêng: ven sông, phố trung tâm, khu vực thành cổ hoặc không gian nghệ thuật. Marker trên bản đồ chỉ là vị trí đại diện cho tuyến.",
experience:"Tản bộ, ngắm cảnh, thưởng thức ẩm thực, khám phá hoạt động địa phương và chụp ảnh. Có thể kết hợp nhiều tuyến trong cùng hành trình.",
tip:"Thời gian tổ chức, giờ cấm xe và hoạt động sự kiện có thể thay đổi. Kiểm tra thông báo địa phương trước khi đi."
};

/* =========================
   WIKIMEDIA COMMONS
========================= */

const schoolImageQueries = {
"dai-hoc-hue":["Hue University Vietnam campus"],
"y-duoc":["Hue University of Medicine and Pharmacy Vietnam"],
"khoa-hoc":["Hue University College of Sciences Vietnam"],
"su-pham":["Hue University College of Education Vietnam"],
"ngoai-ngu":["Hue University College of Foreign Languages Vietnam"],
"nghe-thuat":["Hue University College of Arts Vietnam"],
"kinh-te":["Hue University College of Economics Vietnam"],
"nong-lam":["Hue University University of Agriculture and Forestry Vietnam"],
"luat-hue":["Hue University School of Law Vietnam"]
};

const imageSearchCache = {};
const imagePromiseCache = {};
const imageByPlace = {};
const fallbackImage = images.daiNoi;

function getGallerySearch(place){
  if(place.type==="school"){
    return schoolImageQueries[place.id] || [place.name+" Hue Vietnam university"];
  }

  if(place.type==="food"){
    return [place.name+" Hue Vietnam food",place.name+" Huế restaurant"];
  }

  if(place.type==="cafe"){
    return [place.name+" Hue Vietnam cafe",place.name+" Huế coffee"];
  }

  if(place.type==="walking"){
    return [place.name+" Hue Vietnam street",place.name+" Huế"];
  }

  return [place.name+" Hue Vietnam",place.name+" Huế"];
}

function cleanCommonsText(value){
  if(!value)return "";

  const temp=document.createElement("div");
  temp.innerHTML=value;

  return (temp.textContent||temp.innerText||"").trim();
}

function getMetadataValue(ext,key){
  if(!ext||!ext[key])return "";
  return cleanCommonsText(ext[key].value||"");
}

function getImageCredit(image){
  const ext=image.extmetadata||{};
  const artist=getMetadataValue(ext,"Artist");
  const license=getMetadataValue(ext,"LicenseShortName");
  const credit=getMetadataValue(ext,"Credit");
  const usage=getMetadataValue(ext,"UsageTerms");

  return {
    artist:artist||credit||"Không có thông tin tác giả",
    license:license||usage||"Xem giấy phép tại Wikimedia Commons",
    page:image.descriptionurl||image.url||"https://commons.wikimedia.org/",
    source:"Wikimedia Commons"
  };
}

async function searchCommonsImages(query){
  if(imageSearchCache[query])return imageSearchCache[query];

  const params=new URLSearchParams({
    action:"query",
    generator:"search",
    gsrsearch:query,
    gsrnamespace:"6",
    gsrlimit:"10",
    prop:"imageinfo",
    iiprop:"url|extmetadata",
    iiurlwidth:"1200",
    format:"json",
    origin:"*"
  });

  try{
    const response=await fetch("https://commons.wikimedia.org/w/api.php?"+params);

    if(!response.ok)throw new Error("Wikimedia API không phản hồi");

    const data=await response.json();

    const results=Object.values(data.query?.pages||{})
      .map(page=>{
        const info=page.imageinfo?.[0];
        if(!info)return null;

        return {
          src:info.thumburl||info.url,
          original:info.url,
          title:page.title
            .replace(/^File:/,"")
            .replace(/\.[^.]+$/,"")
            .replace(/_/g," "),
          page:info.descriptionurl||info.url,
          credit:getImageCredit(info)
        };
      })
      .filter(Boolean)
      .filter(item=>item.src)
      .filter(item=>!/\.(svg|gif)$/i.test(item.src))
      .filter(item=>!item.title.toLowerCase().includes("logo"))
      .slice(0,6);

    imageSearchCache[query]=results;
    return results;

  }catch(error){
    console.warn("Không thể tải ảnh Commons:",query,error);
    return [];
  }
}

function scoreSchoolImage(place,image){
  const title=image.title.toLowerCase();
  let score=0;

  const words=place.name.toLowerCase().split(/\s+/);

  words.forEach(word=>{
    if(word.length>3&&title.includes(word))score+=1;
  });

  if(title.includes("hue")||title.includes("huế"))score+=2;
  if(title.includes("campus")||title.includes("university"))score+=2;
  if(title.includes("logo")||title.includes("emblem"))score-=10;

  return score;
}

async function fetchPlaceImages(place){
  if(imagePromiseCache[place.id])return imagePromiseCache[place.id];

  imagePromiseCache[place.id]=(async()=>{
    const queries=getGallerySearch(place);
    let allResults=[];

    for(const query of queries){
      const results=await searchCommonsImages(query);
      allResults=allResults.concat(results);

      if(allResults.length>=6)break;
    }

    const unique=[];
    const seen=new Set();

    allResults.forEach(item=>{
      if(!item.src||seen.has(item.src))return;
      seen.add(item.src);
      unique.push(item);
    });

    if(place.type==="school"){
      unique.sort((a,b)=>scoreSchoolImage(place,b)-scoreSchoolImage(place,a));
    }

    const finalResults=unique.slice(0,6);

    imageByPlace[place.id]=finalResults;

    if(finalResults.length){
      place.image=finalResults[0].src;
    }

    return finalResults;
  })();

  return imagePromiseCache[place.id];
}

async function updateListImages(){
  const list=document.getElementById("placeList");

  list.querySelectorAll(".place-item").forEach(button=>{
    const place=places.find(p=>p.id===button.dataset.id);
    if(!place)return;

    const img=button.querySelector("img");
    if(!img)return;

    fetchPlaceImages(place).then(results=>{
      if(!results.length||!img.isConnected)return;

      img.src=results[0].src;
      img.alt=place.name+" - "+results[0].title;
    }).catch(()=>{});
  });
}

async function updateDetailImage(place){
  const img=document.getElementById("detailImage");
  const currentId=place.id;

  img.src=place.image||fallbackImage;
  img.alt=place.name;

  const results=await fetchPlaceImages(place);

  if(selectedId!==currentId)return;

  if(results.length){
    img.src=results[0].src;
    img.alt=place.name+" - "+results[0].title;
  }
}

async function updateStoryImage(place){
  const img=document.getElementById("storyImage");
  const currentId=place.id;

  img.src=place.image||fallbackImage;
  img.alt=place.name;

  const results=await fetchPlaceImages(place);

  if(selectedId!==currentId&&document.getElementById("storyTitle").textContent!==place.name)return;

  if(results.length){
    img.src=results[0].src;
    img.alt=place.name+" - "+results[0].title;
  }
}

/* =========================
   WIKIPEDIA
========================= */

const wikipediaCache = {};

function normalizeWikiText(value){
  return (value||"")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .replace(/đ/g,"d")
    .replace(/[^a-z0-9 ]/g," ")
    .replace(/\s+/g," ")
    .trim();
}

function getWikiSearchTerms(place){
  const terms=[place.name];

  if(place.id==="dai-noi")terms.push("Hoàng thành Huế");
  if(place.id==="thien-mu")terms.push("Chùa Thiên Mụ Huế");
  if(place.id==="khai-dinh")terms.push("Lăng Khải Định");
  if(place.id==="minh-mang")terms.push("Lăng Minh Mạng");
  if(place.id==="tu-duc")terms.push("Lăng Tự Đức");
  if(place.id==="song-huong")terms.push("Sông Hương Huế");
  if(place.id==="truong-tien")terms.push("Cầu Trường Tiền Huế");
  if(place.id==="dong-ba")terms.push("Chợ Đông Ba Huế");

  return [...new Set(terms)];
}

function scoreWikipediaResult(place,title){
  const normalizedTitle=normalizeWikiText(title);
  const normalizedName=normalizeWikiText(place.name);
  const words=normalizedName.split(" ").filter(word=>word.length>2);

  let score=0;

  if(normalizedTitle===normalizedName)score+=12;
  if(normalizedTitle.includes(normalizedName))score+=8;

  words.forEach(word=>{
    if(normalizedTitle.includes(word))score+=2;
  });

  if(normalizedTitle.includes("hue"))score+=1;
  if(normalizedTitle.includes("vietnam"))score+=1;

  if(place.type==="school"&&normalizedTitle.includes("university"))score+=2;
  if(place.type==="food"&&normalizedTitle.includes("restaurant"))score+=1;

  return score;
}

async function fetchWikipediaSummary(place){
  if(wikipediaCache[place.id])return wikipediaCache[place.id];

  wikipediaCache[place.id]=(async()=>{
    const searchTerms=getWikiSearchTerms(place);
    const languages=["vi","en"];

    for(const language of languages){
      for(const searchTerm of searchTerms){
        try{
          const searchParams=new URLSearchParams({
            action:"query",
            list:"search",
            srsearch:searchTerm,
            srlimit:"5",
            format:"json",
            origin:"*"
          });

          const searchResponse=await fetch(
            "https://"+language+".wikipedia.org/w/api.php?"+searchParams
          );

          if(!searchResponse.ok)continue;

          const searchData=await searchResponse.json();
          const results=searchData.query?.search||[];

          if(!results.length)continue;

          const ranked=results
            .map(item=>({...item,score:scoreWikipediaResult(place,item.title)}))
            .sort((a,b)=>b.score-a.score);

          const best=ranked[0];

          if(!best||best.score<5)continue;

          const articleTitle=best.title;

          const summaryURL=
            "https://"+language+".wikipedia.org/api/rest_v1/page/summary/"+
            encodeURIComponent(articleTitle.replace(/ /g,"_"));

          const summaryResponse=await fetch(summaryURL);

          if(!summaryResponse.ok)continue;

          const summary=await summaryResponse.json();

          if(!summary.extract)continue;

          const contentText=normalizeWikiText(
            (summary.title||"")+" "+(summary.description||"")+" "+summary.extract
          );

          const placeText=normalizeWikiText(place.name);
          const placeWords=placeText.split(" ").filter(word=>word.length>2);

          const matchingWords=placeWords.filter(word=>contentText.includes(word)).length;

          if(matchingWords===0&&place.type!=="heritage")continue;

          return {
            title:summary.title||articleTitle,
            description:summary.description||"",
            extract:summary.extract,
            url:summary.content_urls?.desktop?.page||
              "https://"+language+".wikipedia.org/wiki/"+
              encodeURIComponent(articleTitle.replace(/ /g,"_")),
            thumbnail:summary.thumbnail?.source||"",
            language:language,
            source:language==="vi"?"Wikipedia tiếng Việt":"Wikipedia tiếng Anh"
          };

        }catch(error){
          console.warn("Wikipedia lookup error:",error);
        }
      }
    }

    return null;
  })();

  return wikipediaCache[place.id];
}

/* =========================
   BẢN ĐỒ LEAFLET
========================= */

const map=L.map("map",{
  zoomControl:true,
  scrollWheelZoom:true
}).setView([16.455,107.565],12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
  maxZoom:19,
  attribution:"&copy; OpenStreetMap contributors"
}).addTo(map);

const markers={};

let selectedId=places[0].id;
let activeFilter="all";

function iconFor(place){
  let symbol="✦";

  if(place.type==="school")symbol="🎓";
  if(place.type==="food")symbol="🍜";
  if(place.type==="cafe")symbol="☕";
  if(place.type==="walking")symbol="🚶";

  return L.divIcon({
    className:"",
    html:`<div class="gold-marker"><span>${symbol}</span></div>`,
    iconSize:[34,34],
    iconAnchor:[17,34],
    popupAnchor:[0,-32]
  });
}

places.forEach(place=>{
  const marker=L.marker([place.lat,place.lng],{
    icon:iconFor(place)
  }).addTo(map);

  marker.bindPopup(
    `<strong>${place.name}</strong><br>${place.subtitle}<br><small>${place.location}</small>`
  );

  marker.on("click",()=>{
    selectPlace(place.id,false);
  });

  markers[place.id]=marker;
});

/* =========================
   DANH SÁCH ĐỊA ĐIỂM
========================= */

function renderList(filter=""){
  const list=document.getElementById("placeList");

  const filtered=places.filter(p=>{
    const matchesFilter=activeFilter==="all"||p.type===activeFilter;

    const text=(
      p.name+" "+
      p.category+" "+
      p.subtitle+" "+
      p.location+" "+
      p.theme
    ).toLowerCase();

    return matchesFilter&&text.includes(filter.toLowerCase());
  });

  list.innerHTML=filtered.map(p=>`
    <button class="place-item ${p.id===selectedId?"active":""}" data-id="${p.id}">
      <img src="${p.image||fallbackImage}" alt="${p.name}" loading="lazy">
      <span>
        <strong>${p.name}</strong>
        <small>${p.subtitle}</small>
      </span>
      <span class="place-arrow">›</span>
    </button>
  `).join("");

  if(!filtered.length){
    list.innerHTML=
      '<p style="padding:20px;color:#a69aab;font-size:12px">Không tìm thấy địa điểm phù hợp.</p>';
  }

  list.querySelectorAll(".place-item").forEach(button=>{
    button.addEventListener("click",()=>{
      selectPlace(button.dataset.id,true);
    });
  });
}

/* =========================
   THƯ VIỆN ẢNH
========================= */

let galleryRequestId=0;

async function renderPlaceGallery(place){
  const grid=document.getElementById("galleryGrid");
  const title=document.getElementById("galleryTitle");
  const description=document.getElementById("galleryDescription");
  const status=document.getElementById("galleryStatus");

  const requestId=++galleryRequestId;

  title.innerHTML=`${place.name} <span class="gold">qua hình ảnh</span>`;

  if(place.type==="school"){
    description.textContent="Hình ảnh trường học, cơ sở đào tạo và không gian giáo dục.";
  }else if(place.type==="food"){
    description.textContent="Hình ảnh món ăn, quán ăn và hương vị đặc trưng.";
  }else if(place.type==="cafe"){
    description.textContent="Hình ảnh quán cà phê, không gian thư giãn và cảnh quan.";
  }else if(place.type==="walking"){
    description.textContent="Hình ảnh tuyến phố, cảnh quan đô thị và không gian đi bộ.";
  }else{
    description.textContent="Hình ảnh kiến trúc, cảnh quan và những góc nhìn của địa danh.";
  }

  grid.innerHTML=
    '<div class="gallery-loading">Đang tìm hình ảnh về '+place.name+'...</div>';

  status.textContent="Đang kết nối thư viện ảnh trực tuyến.";

  const results=await fetchPlaceImages(place);

  if(requestId!==galleryRequestId)return;

  if(!results.length){
    grid.innerHTML=
      '<div class="gallery-empty">Không tìm thấy ảnh trực tuyến. Ảnh dự phòng vẫn được sử dụng ở phần giới thiệu.</div>';

    status.textContent="Không tìm thấy ảnh phù hợp trong lần tìm kiếm này.";
    return;
  }

  grid.innerHTML=results.map((img,index)=>`
    <div class="gallery-card" data-index="${index}">
      <img src="${img.src}" alt="${place.name} - ${img.title}" loading="lazy">
      <span>${img.title||place.name}</span>
      <span class="photo-credit">${img.credit.license} · Wikimedia</span>
    </div>
  `).join("");

  grid.querySelectorAll(".gallery-card").forEach(card=>{
    card.addEventListener("click",()=>{
      const image=results[Number(card.dataset.index)];
      openPhotoViewer(image.src,place.name,image);
    });
  });

  status.innerHTML=
    `Đã tìm thấy ${results.length} ảnh. `+
    `<a href="https://commons.wikimedia.org/" target="_blank" rel="noopener" style="color:var(--gold)">Nguồn: Wikimedia Commons ↗</a>. `+
    `Ảnh tìm theo từ khóa có thể không hoàn toàn trùng địa điểm; hãy mở trang nguồn để kiểm tra tác giả, nội dung và giấy phép.`;
}

/* =========================
   XEM ẢNH TOÀN MÀN HÌNH
========================= */

function openPhotoViewer(src,alt,imageInfo){
  document.getElementById("photoViewerImage").src=src;
  document.getElementById("photoViewerImage").alt=alt;

  const caption=document.getElementById("viewerCaption");
  caption.innerHTML="";

  if(imageInfo){
    caption.textContent=
      `${imageInfo.title||alt} · ${imageInfo.credit.artist} · ${imageInfo.credit.license}`;

    const link=document.createElement("a");

    link.href=imageInfo.page;
    link.target="_blank";
    link.rel="noopener";
    link.textContent=" Xem trang ảnh gốc ↗";
    link.style.color="var(--gold)";

    caption.appendChild(link);
  }else{
    caption.textContent=alt;
  }

  document.getElementById("photoViewer").classList.add("show");
}

function closePhotoViewer(){
  document.getElementById("photoViewer").classList.remove("show");
}

document.getElementById("photoViewerClose").addEventListener("click",closePhotoViewer);

document.getElementById("photoViewer").addEventListener("click",e=>{
  if(e.target.id==="photoViewer")closePhotoViewer();
});

/* =========================
   CHỌN ĐỊA ĐIỂM
========================= */

function selectPlace(id,moveMap=true){
  const place=places.find(p=>p.id===id);

  if(!place)return;

  selectedId=id;

  renderList(document.getElementById("searchInput").value);
  updateListImages();
  updateDetailImage(place);

  document.getElementById("detailCategory").textContent=place.category;
  document.getElementById("detailName").textContent=place.name;
  document.getElementById("detailSubtitle").textContent=place.subtitle;
  document.getElementById("detailDescription").textContent=place.desc;
  document.getElementById("detailLocation").textContent=place.location;
  document.getElementById("detailTheme").textContent=place.theme;
  document.getElementById("detailExperience").textContent=place.experience;

  const mapURL=
    "https://www.google.com/maps/search/?api=1&query="+
    encodeURIComponent(place.name+" "+place.location);

  document.getElementById("googleMaps").href=mapURL;

  document.getElementById("moreInfo").onclick=function(e){
    e.preventDefault();
    openDestinationStory(place.id);
  };

  document.getElementById("viewImage").href=place.image||fallbackImage;

  renderPlaceGallery(place);

  if(moveMap){
    map.flyTo([place.lat,place.lng],15,{duration:1.2});
    markers[id].openPopup();
  }
}

/* =========================
   MODAL WIKIPEDIA
========================= */

function setWikiStatus(message,type="loading"){
  const status=document.getElementById("wikimediaStatus");

  status.className="wikimedia-status "+type;

  document.getElementById("wikimediaStatusText").textContent=message;
}

function renderWikiExtract(text){
  const container=document.getElementById("wikimediaExtract");

  container.innerHTML="";

  if(!text){
    container.innerHTML="<p>Không có phần tóm tắt từ Wikipedia cho địa điểm này.</p>";
    return;
  }

  const sentences=text.split(/(?<=[.!?])\s+/);

  let current="";
  const paragraphs=[];

  sentences.forEach(sentence=>{
    current+=(current?" ":"")+sentence;

    if(current.length>380){
      paragraphs.push(current);
      current="";
    }
  });

  if(current)paragraphs.push(current);

  paragraphs.forEach(paragraph=>{
    const p=document.createElement("p");
    p.textContent=paragraph;
    container.appendChild(p);
  });
}

async function loadWikipediaInfo(place){
  const requestId=++wikiRequestId;

  setWikiStatus("Đang tìm bài viết phù hợp trên Wikipedia...","loading");
  renderWikiExtract("Đang tải thông tin...");

  const source=document.getElementById("storySource");

  source.innerHTML="";

  try{
    const result=await fetchWikipediaSummary(place);

    if(requestId!==wikiRequestId)return;

    if(!result){
      setWikiStatus(
        "Không tìm thấy bài Wikipedia phù hợp. Đang hiển thị phần giới thiệu dự phòng.",
        "error"
      );

      renderWikiExtract(place.desc);

      document.getElementById("wikiIntroHeading").textContent="Giới thiệu địa điểm";

      document.getElementById("storyHistoryHeading").textContent="Thông tin tham khảo";

      document.getElementById("storyHistory").textContent=
        "Địa điểm này có thể chưa có bài viết riêng trên Wikipedia. Nội dung giới thiệu dưới đây được cung cấp từ dữ liệu mô tả của website.";

      document.getElementById("storyArchitectureHeading").textContent="Không gian & nét đặc trưng";

      document.getElementById("storyArchitecture").textContent=
        place.theme+" · "+place.experience;

      document.getElementById("storyExperienceHeading").textContent="Lưu ý khi khám phá";

      document.getElementById("storyExperience").textContent=
        "Thông tin địa chỉ, hoạt động và giờ mở cửa có thể thay đổi. Hãy kiểm tra lại trước khi đến.";

      source.innerHTML=
        "Không tìm thấy trang Wikipedia riêng cho địa điểm này. "+
        "Bạn có thể thử <a href='https://vi.wikipedia.org/wiki/Đặc_biệt:Tìm_kiếm?search="+
        encodeURIComponent(place.name)+
        "' target='_blank' rel='noopener'>tìm kiếm trực tiếp trên Wikipedia ↗</a>";

      return;
    }

    setWikiStatus("Đã tìm thấy bài viết: "+result.title+" · "+result.source,"");

    document.getElementById("wikiIntroHeading").textContent="Tóm tắt từ Wikipedia";

    renderWikiExtract(result.extract);

    document.getElementById("storyHistoryHeading").textContent="Thông tin bài viết";

    document.getElementById("storyHistory").textContent=
      result.description||"Wikipedia cung cấp phần tóm tắt thông tin về địa điểm này.";

    document.getElementById("storyArchitectureHeading").textContent=
      "Thông tin địa điểm trên website";

    document.getElementById("storyArchitecture").textContent=place.desc;

    document.getElementById("storyExperienceHeading").textContent=
      "Khám phá & trải nghiệm";

    document.getElementById("storyExperience").textContent=
      place.experience+". Bạn có thể mở Google Maps để xem vị trí và lên kế hoạch tham quan.";

    source.innerHTML=
      "Thông tin tham khảo từ <a href='"+result.url+"' target='_blank' rel='noopener'>"+
      result.source+": "+result.title+" ↗</a>. "+
      "Nội dung hiển thị là phần tóm tắt; hãy mở bài gốc để đọc đầy đủ và kiểm tra thông tin.";

  }catch(error){
    if(requestId!==wikiRequestId)return;

    console.warn("Không tải được thông tin Wikipedia:",error);

    setWikiStatus(
      "Không thể kết nối Wikipedia. Đang hiển thị thông tin dự phòng.",
      "error"
    );

    renderWikiExtract(place.desc);

    document.getElementById("wikiIntroHeading").textContent="Giới thiệu địa điểm";

    document.getElementById("storyHistoryHeading").textContent="Thông tin tham khảo";

    document.getElementById("storyHistory").textContent=
      "Website không thể tải dữ liệu Wikipedia trong lần này. Bạn có thể thử lại sau hoặc mở Wikipedia để tìm kiếm.";

    document.getElementById("storyArchitectureHeading").textContent=
      "Không gian & nét đặc trưng";

    document.getElementById("storyArchitecture").textContent=
      place.theme+" · "+place.experience;

    document.getElementById("storyExperienceHeading").textContent=
      "Lưu ý khi khám phá";

    document.getElementById("storyExperience").textContent=
      "Kiểm tra thông tin địa điểm, giờ hoạt động và điều kiện tham quan trước khi đến.";

    source.innerHTML=
      "<a href='https://vi.wikipedia.org/wiki/Đặc_biệt:Tìm_kiếm?search="+
      encodeURIComponent(place.name)+
      "' target='_blank' rel='noopener'>Mở tìm kiếm Wikipedia ↗</a>";
  }
}

let wikiRequestId=0;

function openDestinationStory(id){
  const place=places.find(p=>p.id===id);

  if(!place)return;

  let story=heritageStories[id];

  if(!story){
    if(place.type==="school")story=schoolStory;
    else if(place.type==="food")story=foodStory;
    else if(place.type==="cafe")story=cafeStory;
    else if(place.type==="walking")story=walkingStory;
    else story=foodStory;
  }

  updateStoryImage(place);

  document.getElementById("storyCategory").textContent=place.category;
  document.getElementById("storyTitle").textContent=place.name;
  document.getElementById("storySubtitle").textContent=place.subtitle;

  document.getElementById("storyHistory").textContent=story.history;
  document.getElementById("storyArchitecture").textContent=story.architecture;
  document.getElementById("storyExperience").textContent=story.experience;
  document.getElementById("storyTip").textContent=story.tip;

  document.getElementById("wikiIntroHeading").textContent="Tóm tắt từ Wikipedia";

  renderWikiExtract("Đang tải thông tin từ Wikimedia...");

  const mapURL=
    "https://www.google.com/maps/search/?api=1&query="+
    encodeURIComponent(place.name+" "+place.location);

  document.getElementById("storyGoogleMaps").href=mapURL;

  const website=document.getElementById("storyWebsite");

  if(place.website){
    website.href=place.website;
    website.style.display="inline-flex";
  }else{
    website.style.display="none";
  }

  setWikiStatus("Đang tìm thông tin trên Wikipedia...","loading");

  document.getElementById("storySource").textContent=
    "Thông tin sẽ được lấy từ Wikipedia nếu tìm thấy bài viết phù hợp. Ảnh minh họa được tìm từ Wikimedia Commons.";

  document.getElementById("storyModal").classList.add("show");

  document.body.style.overflow="hidden";

  loadWikipediaInfo(place);
}

function closeDestinationStory(){
  document.getElementById("storyModal").classList.remove("show");
  document.body.style.overflow="";
}

window.selectMapPlace=function(id){
  selectPlace(id,true);

  document.getElementById("map-section").scrollIntoView({
    behavior:"smooth"
  });
};

window.showPlaceStory=openDestinationStory;

document.getElementById("storyClose").addEventListener("click",closeDestinationStory);

document.getElementById("storyModal").addEventListener("click",function(e){
  if(e.target===this)closeDestinationStory();
});

document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    closeDestinationStory();
    closePhotoViewer();
  }
});

/* =========================
   TÌM KIẾM
========================= */

document.getElementById("searchInput").addEventListener("input",e=>{
  renderList(e.target.value);
  updateListImages();
});

/* =========================
   LỌC DANH MỤC
========================= */

document.querySelectorAll(".filter-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".filter-btn").forEach(b=>{
      b.classList.remove("active");
    });

    btn.classList.add("active");

    activeFilter=btn.dataset.filter;

    renderList(document.getElementById("searchInput").value);
    updateListImages();

    const filtered=places.filter(p=>
      activeFilter==="all"||p.type===activeFilter
    );

    if(filtered.length){
      const bounds=L.latLngBounds(filtered.map(p=>[p.lat,p.lng]));

      map.fitBounds(bounds,{
        padding:[40,40],
        maxZoom:14
      });
    }
  });
});

/* =========================
   ĐIỀU KHIỂN BẢN ĐỒ
========================= */

document.getElementById("resetMap").addEventListener("click",()=>{
  map.flyTo([16.455,107.565],12,{duration:1.2});
});

document.getElementById("zoomToSelected").addEventListener("click",()=>{
  const place=places.find(p=>p.id===selectedId);

  if(place){
    map.flyTo([place.lat,place.lng],15,{duration:1.2});
    markers[selectedId].openPopup();
  }
});

/* =========================
   MENU MOBILE
========================= */

document.getElementById("menuBtn").addEventListener("click",()=>{
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(a=>{
  a.addEventListener("click",()=>{
    document.getElementById("nav").classList.remove("open");
  });
});

/* =========================
   MENU CHUYÊN MỤC
========================= */

document.querySelectorAll("[data-map-filter]").forEach(link=>{
  link.addEventListener("click",()=>{
    const filter=link.dataset.mapFilter;

    activeFilter=filter;

    document.querySelectorAll(".filter-btn").forEach(btn=>{
      btn.classList.toggle("active",btn.dataset.filter===filter);
    });

    renderList(document.getElementById("searchInput").value);
    updateListImages();

    const filteredPlaces=places.filter(p=>p.type===filter);

    if(filteredPlaces.length){
      const bounds=L.latLngBounds(filteredPlaces.map(p=>[p.lat,p.lng]));

      map.fitBounds(bounds,{
        padding:[40,40],
        maxZoom:14
      });
    }

    document.getElementById("map-section").scrollIntoView({
      behavior:"smooth"
    });
  });
});

/* =========================
   KHỞI TẠO WEBSITE
========================= */

renderList();
selectPlace(selectedId,false);
updateListImages();

/* LEAFLET FIX CHO GRID VÀ MOBILE */

setTimeout(()=>{
  map.invalidateSize();
},300);

window.addEventListener("resize",()=>{
  map.invalidateSize();
});