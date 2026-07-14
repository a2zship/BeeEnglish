/* Dữ liệu nội dung cho Ứng dụng học tiếng Anh 4 kỹ năng.
   Để thêm bài học mới: chỉ cần thêm object mới vào mảng tương ứng trong NOIDUNG.baiHoc.
   Xem hướng dẫn chi tiết trong README.md. */

const NOIDUNG = {
  phienBan: 2,

  // Khung trình độ tham chiếu theo cấu trúc chính thức của Cambridge:
  // Cambridge Primary (Stage 1-6, ~lớp 1-6) và Cambridge Lower Secondary (Stage 7-9, ~lớp 7-9),
  // gắn với mốc thi Cambridge Young Learners (Starters/Movers/Flyers) quen thuộc tại Việt Nam.
  // Đây là khung trình độ tham chiếu tự xây dựng, KHÔNG phải giáo trình/bài thi chính thức của Cambridge
  // và không đại diện cho Cambridge Assessment English hay Cambridge University Press.
  capDo: [
    { id: 'khoiDong', ten: 'Cambridge Primary · Giai đoạn 1–3', khoiLop: 'Lớp 1–3', mucTieu: 'Hướng tới Cambridge YLE Starters', mucDo: 1 },
    { id: 'nenTang', ten: 'Cambridge Primary · Giai đoạn 4–6', khoiLop: 'Lớp 4–6', mucTieu: 'Hướng tới Cambridge YLE Movers/Flyers', mucDo: 2 },
    { id: 'nangCao', ten: 'Cambridge Lower Secondary · Giai đoạn 7–9', khoiLop: 'Lớp 7–9', mucTieu: 'Hướng tới Cambridge KET/PET for Schools', mucDo: 3 }
  ],

  // ===================================================================================
  // NGUỒN THAM CHIẾU CHO NỘI DUNG BÀI HỌC (data.baiHoc):
  // Cambridge Primary/Lower Secondary English as a Second Language Curriculum Framework
  // tổ chức nội dung theo 5 mạch (strand) xuyên suốt mọi Stage: Reading, Writing,
  // Use of English, Listening, Speaking — và KHÔNG kèm danh mục chủ đề bắt buộc (chủ đề do
  // giáo viên tự chọn). Cambridge công bố công khai rằng tiến trình năng lực của khung này
  // được ánh xạ theo thang CEFR (A1 → B1 qua các Stage). Mỗi Stage dưới đây được gắn 1 trọng
  // tâm ngữ pháp/kỹ năng phù hợp với tiến trình CEFR đó (Stage 1 ≈ Pre-A1 → Stage 9 ≈ B1),
  // do em tự biên soạn nội dung/câu chữ gốc — KHÔNG sao chép nguyên văn mục tiêu học tập hay
  // bài đọc/bài tập từ tài liệu có bản quyền của Cambridge Assessment/Cambridge University Press.
  // Mỗi bài học dưới đây gắn với đúng 1 Stage (1–9) để dễ đối chiếu tiến độ thật của học viên.
  // ===================================================================================

  // Khảo sát đầu vào: 18 câu (2 câu/Stage, Stage 1–9), mỗi câu gắn mucDo (1=Giai đoạn 1–3,
  // 2=Giai đoạn 4–6, 3=Giai đoạn 7–9). Điểm mỗi câu đúng = mucDo. Tổng điểm tối đa = 36.
  // Xem tinhCapDoDeXuat() trong app (tính theo % điểm tối đa, không phụ thuộc số câu).
  khaoSat: [
    { id: 'ks1', mucDo: 1, stage: 1, hoi: 'What color is the sun?', luaChon: ['Red', 'Yellow', 'Blue'], dapAnDung: 1 },
    { id: 'ks2', mucDo: 1, stage: 1, hoi: "Choose the correct greeting: '____, how are you?'", luaChon: ['Hello', 'Goodbye', 'Sorry'], dapAnDung: 0 },
    { id: 'ks3', mucDo: 1, stage: 2, hoi: 'There ___ two books on the table.', luaChon: ['is', 'are', 'am'], dapAnDung: 1 },
    { id: 'ks4', mucDo: 1, stage: 2, hoi: 'My mother is a ____. She teaches students.', luaChon: ['doctor', 'teacher', 'driver'], dapAnDung: 1 },
    { id: 'ks5', mucDo: 1, stage: 3, hoi: 'Look! It ___ raining now.', luaChon: ['is', 'are', 'do'], dapAnDung: 0 },
    { id: 'ks6', mucDo: 1, stage: 3, hoi: '___ you swim? — Yes, I can.', luaChon: ['Do', 'Can', 'Are'], dapAnDung: 1 },
    { id: 'ks7', mucDo: 2, stage: 4, hoi: 'Yesterday, we ___ the zoo.', luaChon: ['visit', 'visited', 'visits'], dapAnDung: 1 },
    { id: 'ks8', mucDo: 2, stage: 4, hoi: "This is my sister ___ bag.", luaChon: ['is', "'s", 's'], dapAnDung: 1 },
    { id: 'ks9', mucDo: 2, stage: 5, hoi: 'This mountain is ___ than that one.', luaChon: ['tall', 'taller', 'tallest'], dapAnDung: 1 },
    { id: 'ks10', mucDo: 2, stage: 5, hoi: 'Next summer, we ___ visit Da Lat.', luaChon: ['are going to', 'went', 'go'], dapAnDung: 0 },
    { id: 'ks11', mucDo: 2, stage: 6, hoi: 'I ___ already finished my homework.', luaChon: ['have', 'has', 'am'], dapAnDung: 0 },
    { id: 'ks12', mucDo: 2, stage: 6, hoi: 'You ___ practice every day to improve.', luaChon: ['should', 'was', 'did'], dapAnDung: 0 },
    { id: 'ks13', mucDo: 3, stage: 7, hoi: 'Paper ___ from trees.', luaChon: ['makes', 'is made', 'made'], dapAnDung: 1 },
    { id: 'ks14', mucDo: 3, stage: 7, hoi: "If it rains, we ___ stay at home.", luaChon: ['will', 'would', 'are'], dapAnDung: 0 },
    { id: 'ks15', mucDo: 3, stage: 8, hoi: 'If I ___ more time, I would learn French.', luaChon: ['have', 'had', 'has'], dapAnDung: 1 },
    { id: 'ks16', mucDo: 3, stage: 8, hoi: 'She said she ___ been studying all week.', luaChon: ['has', 'had', 'have'], dapAnDung: 1 },
    { id: 'ks17', mucDo: 3, stage: 9, hoi: 'This book is ___ than that one.', luaChon: ['interesting', 'more interesting', 'most interesting'], dapAnDung: 1 },
    { id: 'ks18', mucDo: 3, stage: 9, hoi: '___ it was raining, they still went out.', luaChon: ['Because', 'Although', 'So'], dapAnDung: 1 }
  ],

  baiHoc: {
    khoiDong: {
      nghe: [
        {
          id: 'st1-n1', tieuDe: 'My Colorful Toys — Stage 1', stage: 1,
          vanBan: "Look at my toys! This is a red car. This is a blue ball. I have a yellow kite. I like my toys very much.",
          cauHoi: [
            { hoi: 'What color is the car?', luaChon: ['Red', 'Blue', 'Yellow'], dapAnDung: 0 },
            { hoi: 'What color is the ball?', luaChon: ['Red', 'Blue', 'Yellow'], dapAnDung: 1 },
            { hoi: 'What does the child have?', luaChon: ['A car', 'A ball', 'A kite'], dapAnDung: 2 }
          ]
        },
        {
          id: 'st2-n1', tieuDe: 'In My School Bag — Stage 2', stage: 2,
          vanBan: "I have a bag. There are two books in my bag. There is a pen on the book. There is a ruler under the book. I go to school every day.",
          cauHoi: [
            { hoi: 'How many books are in the bag?', luaChon: ['One', 'Two', 'Three'], dapAnDung: 1 },
            { hoi: 'Where is the pen?', luaChon: ['On the book', 'Under the book', 'In the bag only'], dapAnDung: 0 },
            { hoi: 'Where is the ruler?', luaChon: ['On the book', 'Under the book', 'Next to the bag'], dapAnDung: 1 }
          ]
        },
        {
          id: 'st3-n1', tieuDe: 'What Is Happening Now? — Stage 3', stage: 3,
          vanBan: "Look outside! It is raining now. The children are playing inside. Tom is reading a book. Lucy is drawing a picture. They can't go outside today.",
          cauHoi: [
            { hoi: 'What is the weather like?', luaChon: ['Sunny', 'Raining', 'Snowing'], dapAnDung: 1 },
            { hoi: 'What is Tom doing?', luaChon: ['Reading a book', 'Drawing a picture', 'Playing outside'], dapAnDung: 0 },
            { hoi: "Why can't they go outside?", luaChon: ['They are tired', 'It is raining', 'It is too hot'], dapAnDung: 1 }
          ]
        }
      ],
      noi: [
        {
          id: 'st1-s1', tieuDe: 'Meeting a New Friend — Stage 1', stage: 1,
          hoiThoai: [
            { nguoiNoi: 'A', cau: "Hi! My name is Bi. What's your name?" },
            { nguoiNoi: 'B', cau: 'My name is An.' },
            { nguoiNoi: 'A', cau: 'How old are you?' },
            { nguoiNoi: 'B', cau: 'I am seven. Nice to meet you!' }
          ],
          goiY: 'Luyện nói câu "My name is ... / I am ... years old." với tên và tuổi thật của em. Ghi âm và tự nghe lại.'
        },
        {
          id: 'st2-s1', tieuDe: 'Talking About Pets — Stage 2', stage: 2,
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'Do you have a pet?' },
            { nguoiNoi: 'B', cau: 'Yes, I have a cat.' },
            { nguoiNoi: 'A', cau: 'Where does your cat sleep?' },
            { nguoiNoi: 'B', cau: 'It sleeps under my bed.' }
          ],
          goiY: 'Luyện hỏi-đáp với "Do you have...?" và trả lời "Yes, I have.../ No, I don\'t have..."'
        },
        {
          id: 'st3-s1', tieuDe: 'What Can You Do? — Stage 3', stage: 3,
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'Can you swim?' },
            { nguoiNoi: 'B', cau: 'Yes, I can swim very well. Can you ride a bike?' },
            { nguoiNoi: 'A', cau: "No, I can't ride a bike yet, but I can run fast." }
          ],
          goiY: 'Luyện nói về khả năng của em: "I can .../ I can\'t ... yet." Kể ra 3 việc em làm được và 1 việc chưa làm được.'
        }
      ],
      doc: [
        {
          id: 'st1-d1', tieuDe: "Hello, I'm Mai — Stage 1", stage: 1,
          doanVan: "Hello! My name is Mai. I am six years old. I have one brother. His name is Nam. We live in Hanoi.",
          tuVung: [{ tu: 'brother', nghia: 'anh/em trai' }, { tu: 'live', nghia: 'sống, sinh sống' }, { tu: 'name', nghia: 'tên' }],
          cauHoi: [
            { hoi: 'How old is Mai?', luaChon: ['Five', 'Six', 'Seven'], dapAnDung: 1 },
            { hoi: "What is her brother's name?", luaChon: ['Nam', 'Mai', 'Bi'], dapAnDung: 0 }
          ]
        },
        {
          id: 'st2-d1', tieuDe: 'My School Day — Stage 2', stage: 2,
          doanVan: "I go to school every day. I have four lessons. I like Art and Music. I eat lunch with my friends. After school, I play in the playground.",
          tuVung: [{ tu: 'lesson', nghia: 'tiết học' }, { tu: 'lunch', nghia: 'bữa trưa' }, { tu: 'playground', nghia: 'sân chơi' }],
          cauHoi: [
            { hoi: 'How many lessons does the child have?', luaChon: ['Three', 'Four', 'Five'], dapAnDung: 1 },
            { hoi: 'What does the child do after school?', luaChon: ['Eat lunch', 'Play in the playground', 'Go home immediately'], dapAnDung: 1 }
          ]
        },
        {
          id: 'st3-d1', tieuDe: 'A Rainy Day — Stage 3', stage: 3,
          doanVan: "Today is a rainy day. There are dark clouds in the sky. I can hear the rain on the window. My brother is watching TV, and I am drawing a rainbow. I can't play outside, but I am happy inside.",
          tuVung: [{ tu: 'cloud', nghia: 'đám mây' }, { tu: 'rainbow', nghia: 'cầu vồng' }, { tu: 'window', nghia: 'cửa sổ' }],
          cauHoi: [
            { hoi: 'What is the child drawing?', luaChon: ['A cloud', 'A rainbow', 'A window'], dapAnDung: 1 },
            { hoi: 'What is the brother doing?', luaChon: ['Watching TV', 'Playing outside', 'Reading a book'], dapAnDung: 0 }
          ]
        }
      ],
      viet: [
        {
          id: 'st1-w1', tieuDe: 'Giới thiệu bản thân — Stage 1', stage: 1,
          deBai: 'Viết 2–3 câu giới thiệu tên và tuổi của em.',
          goiY: 'Dùng mẫu câu: My name is .../ I am ... years old./ I like ...',
          soTuMucTieu: 10,
          baiMau: "My name is Lan. I am six years old. I like cats."
        },
        {
          id: 'st2-w1', tieuDe: 'Đồ vật trong cặp sách — Stage 2', stage: 2,
          deBai: 'Viết 2–3 câu về đồ vật trong cặp sách của em.',
          goiY: 'Dùng mẫu câu: There is/There are .../ It is in/on/under my bag.',
          soTuMucTieu: 15,
          baiMau: "There are three books in my bag. There is a pen in my pencil case. There is a ruler under my books."
        },
        {
          id: 'st3-w1', tieuDe: 'Hôm nay trời thế nào — Stage 3', stage: 3,
          deBai: 'Viết 2–3 câu tả thời tiết hôm nay và em đang làm gì.',
          goiY: 'Dùng thì hiện tại tiếp diễn: Today it is .../ I am ... now.',
          soTuMucTieu: 15,
          baiMau: "Today it is sunny. The sun is shining. I am playing in the garden with my dog."
        }
      ]
    },

    nenTang: {
      nghe: [
        {
          id: 'st4-n1', tieuDe: 'Yesterday at the Zoo — Stage 4', stage: 4,
          vanBan: "Yesterday, my class visited the zoo. First, we watched the elephants. Then, we saw the monkeys. After that, we had a picnic near the lake. It was a great day.",
          cauHoi: [
            { hoi: 'What did they do first?', luaChon: ['Watched the elephants', 'Saw the monkeys', 'Had a picnic'], dapAnDung: 0 },
            { hoi: 'What did they do after seeing the monkeys?', luaChon: ['Went home', 'Had a picnic', 'Watched the elephants'], dapAnDung: 1 },
            { hoi: 'Where did they have the picnic?', luaChon: ['Near the lake', 'In the classroom', 'At the entrance'], dapAnDung: 0 }
          ]
        },
        {
          id: 'st5-n1', tieuDe: 'Our Summer Plans — Stage 5', stage: 5,
          vanBan: "This summer, my family is going to visit Da Lat. We are going to stay in a small hotel near the lake. I am going to try many new foods. My sister is going to take a lot of pictures. It will be a wonderful trip.",
          cauHoi: [
            { hoi: 'Where is the family going to visit?', luaChon: ['Da Lat', 'Hanoi', 'Hue'], dapAnDung: 0 },
            { hoi: 'Where are they going to stay?', luaChon: ['A small hotel near the lake', 'A big hotel in the city', "Their grandmother's house"], dapAnDung: 0 },
            { hoi: 'What is the sister going to do?', luaChon: ['Cook food', 'Take pictures', 'Read books'], dapAnDung: 1 }
          ]
        },
        {
          id: 'st6-n1', tieuDe: 'A New Hobby — Stage 6', stage: 6,
          vanBan: "I have just started a new hobby: painting. I have already finished three paintings. I have never painted a portrait, but I want to try. My teacher says I should practice every day because practice makes progress.",
          cauHoi: [
            { hoi: 'What hobby has the speaker just started?', luaChon: ['Painting', 'Singing', 'Dancing'], dapAnDung: 0 },
            { hoi: 'What has the speaker never painted?', luaChon: ['A landscape', 'A portrait', 'An animal'], dapAnDung: 1 },
            { hoi: 'What does the teacher say the speaker should do?', luaChon: ['Practice every day', 'Buy new paint', 'Stop painting'], dapAnDung: 0 }
          ]
        }
      ],
      noi: [
        {
          id: 'st4-s1', tieuDe: 'Talking About Yesterday — Stage 4', stage: 4,
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'What did you do yesterday?' },
            { nguoiNoi: 'B', cau: "I visited my grandmother's house." },
            { nguoiNoi: 'A', cau: 'What did you do there?' },
            { nguoiNoi: 'B', cau: 'I helped her in the garden and ate dinner with her family.' }
          ],
          goiY: 'Luyện kể lại 1 việc em đã làm hôm qua bằng thì quá khứ đơn (visited, helped, ate...).'
        },
        {
          id: 'st5-s1', tieuDe: 'Comparing Two Cities — Stage 5', stage: 5,
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'Which city is bigger, Hanoi or Hue?' },
            { nguoiNoi: 'B', cau: 'I think Hanoi is bigger than Hue.' },
            { nguoiNoi: 'A', cau: 'Which city do you like more?' },
            { nguoiNoi: 'B', cau: 'I like Hue more because it is quieter and more peaceful.' }
          ],
          goiY: 'Luyện so sánh 2 địa điểm bằng tính từ so sánh hơn: bigger, quieter, more beautiful...'
        },
        {
          id: 'st6-s1', tieuDe: 'Giving Advice — Stage 6', stage: 6,
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'I feel very tired these days. What should I do?' },
            { nguoiNoi: 'B', cau: 'You should sleep earlier and drink more water.' },
            { nguoiNoi: 'A', cau: 'Should I stop playing video games?' },
            { nguoiNoi: 'B', cau: 'Yes, you should play less and study more.' }
          ],
          goiY: 'Luyện đưa lời khuyên bằng "should/shouldn\'t" cho một vấn đề của bạn.'
        }
      ],
      doc: [
        {
          id: 'st4-d1', tieuDe: "Linh's Birthday Party — Stage 4", stage: 4,
          doanVan: "Last Sunday was Linh's birthday. Her mother made a big cake. Her friends came to her house. They played games and sang songs. Linh's father took a lot of photos. Everyone enjoyed the party.",
          tuVung: [{ tu: 'birthday', nghia: 'sinh nhật' }, { tu: 'enjoy', nghia: 'tận hưởng, thích thú' }, { tu: 'photo', nghia: 'ảnh chụp' }],
          cauHoi: [
            { hoi: 'Who made the cake?', luaChon: ["Linh's mother", "Linh's father", 'Linh'], dapAnDung: 0 },
            { hoi: "What did Linh's father do?", luaChon: ['Sang songs', 'Took photos', 'Made the cake'], dapAnDung: 1 }
          ]
        },
        {
          id: 'st5-d1', tieuDe: 'The Tallest Mountain — Stage 5', stage: 5,
          doanVan: "Mount Fansipan is the tallest mountain in Vietnam. It is taller than any other mountain in the country. Many tourists visit it every year. Climbing Fansipan is more difficult than climbing smaller hills, but the view from the top is more beautiful than anywhere else.",
          tuVung: [{ tu: 'tallest', nghia: 'cao nhất' }, { tu: 'tourist', nghia: 'khách du lịch' }, { tu: 'view', nghia: 'tầm nhìn, cảnh' }],
          cauHoi: [
            { hoi: 'What is special about Mount Fansipan?', luaChon: ['It is the tallest mountain in Vietnam', 'It is the smallest hill', 'It has no tourists'], dapAnDung: 0 },
            { hoi: 'What does the passage say about the view from the top?', luaChon: ['It is not very nice', 'It is more beautiful than anywhere else', 'You cannot see anything'], dapAnDung: 1 }
          ]
        },
        {
          id: 'st6-d1', tieuDe: 'Why We Should Recycle — Stage 6', stage: 6,
          doanVan: "Many people have started recycling paper, plastic, and glass. We should recycle because it protects the environment. If we don't recycle, more waste will go to landfills. Schools must teach students about recycling so children understand its importance early.",
          tuVung: [{ tu: 'recycle', nghia: 'tái chế' }, { tu: 'landfill', nghia: 'bãi rác' }, { tu: 'environment', nghia: 'môi trường' }],
          cauHoi: [
            { hoi: 'Why should we recycle, according to the passage?', luaChon: ['To make more waste', 'To protect the environment', 'To save money only'], dapAnDung: 1 },
            { hoi: 'What must schools do?', luaChon: ['Stop teaching English', 'Teach students about recycling', 'Build more landfills'], dapAnDung: 1 }
          ]
        }
      ],
      viet: [
        {
          id: 'st4-w1', tieuDe: 'Một ngày đáng nhớ — Stage 4', stage: 4,
          deBai: 'Viết 3–4 câu kể về một hoạt động em đã làm cuối tuần trước.',
          goiY: 'Dùng thì quá khứ đơn và từ nối trình tự: first, then, after that.',
          soTuMucTieu: 25,
          baiMau: "Last weekend, I visited my cousin's house. First, we played football in the yard. Then, we watched a movie together. After that, we had ice cream. I had a wonderful weekend."
        },
        {
          id: 'st5-w1', tieuDe: 'Kế hoạch cuối tuần — Stage 5', stage: 5,
          deBai: 'Viết 3–4 câu về kế hoạch em sẽ làm vào cuối tuần này.',
          goiY: 'Dùng "going to": I am going to .../ We are going to ...',
          soTuMucTieu: 25,
          baiMau: "This weekend, I am going to visit my grandparents. We are going to cook a special meal together. I am going to help my grandmother in the garden. I think it is going to be a fun weekend."
        },
        {
          id: 'st6-w1', tieuDe: 'Vì sao nên đọc sách — Stage 6', stage: 6,
          deBai: 'Viết 4–5 câu giải thích vì sao học sinh nên đọc sách.',
          goiY: 'Dùng "should" và liên từ "because/so".',
          soTuMucTieu: 35,
          baiMau: "Students should read books every day. Reading helps us learn new words, so our English improves quickly. Books also give us new ideas because they show different ways of thinking. I have read five books this year, and I feel more confident now."
        }
      ]
    },

    nangCao: {
      nghe: [
        {
          id: 'st7-n1', tieuDe: 'How Paper Is Made — Stage 7', stage: 7,
          vanBan: "Paper is made from trees. First, trees are cut down and taken to the factory. Then, the wood is turned into small pieces. After that, the pieces are mixed with water to make a paste. Finally, the paste is dried and pressed into paper.",
          cauHoi: [
            { hoi: 'What is paper made from?', luaChon: ['Trees', 'Plastic', 'Cotton'], dapAnDung: 0 },
            { hoi: 'What happens to the wood at the factory?', luaChon: ['It is painted', 'It is turned into small pieces', 'It is burned'], dapAnDung: 1 },
            { hoi: 'What is the last step?', luaChon: ['Cutting the trees', 'Mixing with water', 'Drying and pressing into paper'], dapAnDung: 2 }
          ]
        },
        {
          id: 'st8-n1', tieuDe: 'A Strange Noise — Stage 8', stage: 8,
          vanBan: "Linh has been hearing a strange noise from the kitchen for an hour. She thinks it might be a mouse, but it could also be the old refrigerator. Her mother said she was cooking dinner when she first heard it. If Linh had more time, she would check it herself, but she has been studying for her exam.",
          cauHoi: [
            { hoi: 'How long has Linh been hearing the noise?', luaChon: ['For a minute', 'For an hour', 'All day'], dapAnDung: 1 },
            { hoi: 'What does Linh think the noise might be?', luaChon: ['A mouse', 'A cat', 'Her mother'], dapAnDung: 0 },
            { hoi: 'What has Linh been doing?', luaChon: ['Cooking dinner', 'Studying for her exam', 'Fixing the refrigerator'], dapAnDung: 1 }
          ]
        },
        {
          id: 'st9-n1', tieuDe: 'The Impact of Social Media — Stage 9', stage: 9,
          vanBan: "Social media has changed the way young people communicate. Some studies have shown that teenagers who spend too much time online often feel more stressed. However, if used carefully, social media can also help students learn new skills and connect with people around the world. Experts suggest that a balance should be found between online and offline activities.",
          cauHoi: [
            { hoi: 'What have some studies shown about teenagers online?', luaChon: ['They feel happier', 'They often feel more stressed', 'They study better'], dapAnDung: 1 },
            { hoi: 'What can social media help students do, if used carefully?', luaChon: ['Learn new skills', 'Sleep better', 'Avoid exams'], dapAnDung: 0 },
            { hoi: 'What do experts suggest?', luaChon: ['Stop using social media completely', 'Use it all day', 'Find a balance between online and offline activities'], dapAnDung: 2 }
          ]
        }
      ],
      noi: [
        {
          id: 'st7-s1', tieuDe: 'Talking About Consequences — Stage 7', stage: 7,
          hoiThoai: [
            { nguoiNoi: 'A', cau: "What will happen if we don't protect the ocean?" },
            { nguoiNoi: 'B', cau: "If we don't protect it, many sea animals will die." },
            { nguoiNoi: 'A', cau: 'What can we do to help?' },
            { nguoiNoi: 'B', cau: 'If everyone reduces plastic, the ocean will become cleaner.' }
          ],
          goiY: 'Luyện câu điều kiện loại 1 ("If ..., ... will ...") để nói về hậu quả của một vấn đề môi trường.'
        },
        {
          id: 'st8-s1', tieuDe: 'Guessing and Imagining — Stage 8', stage: 8,
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'If you could travel anywhere, where would you go?' },
            { nguoiNoi: 'B', cau: 'If I could travel anywhere, I would go to Japan.' },
            { nguoiNoi: 'A', cau: 'Why Japan?' },
            { nguoiNoi: 'B', cau: 'Because I have been learning about Japanese culture, and it must be a beautiful country.' }
          ],
          goiY: 'Luyện câu điều kiện loại 2 ("If I could..., I would...") để nói về một điều tưởng tượng.'
        },
        {
          id: 'st9-s1', tieuDe: 'Discussing a Global Issue — Stage 9', stage: 9,
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'In my opinion, climate change is the biggest challenge of our generation.' },
            { nguoiNoi: 'B', cau: "I agree, although some people still don't believe it is serious." },
            { nguoiNoi: 'A', cau: 'If governments had acted sooner, the situation might not be so severe today.' },
            { nguoiNoi: 'B', cau: "That's true, but it's not too late to make a difference now." }
          ],
          goiY: 'Luyện thảo luận một vấn đề toàn cầu, dùng liên từ nâng cao (although/however) và câu điều kiện loại 3.'
        }
      ],
      doc: [
        {
          id: 'st7-d1', tieuDe: 'The Girl Who Loves Robots — Stage 7', stage: 7,
          doanVan: "Mai is a student who loves building robots. If she has free time, she builds a new robot with her father. Last year, she built a robot which can pick up small objects. If more students learn about robotics, technology in Vietnam will develop faster.",
          tuVung: [{ tu: 'robot', nghia: 'người máy' }, { tu: 'object', nghia: 'vật thể' }, { tu: 'develop', nghia: 'phát triển' }],
          cauHoi: [
            { hoi: 'What does the robot Mai built last year do?', luaChon: ['Cook food', 'Pick up small objects', 'Clean the house'], dapAnDung: 1 },
            { hoi: 'What will happen if more students learn robotics, according to the passage?', luaChon: ['Nothing will change', 'Technology will develop faster', 'Schools will close'], dapAnDung: 1 }
          ]
        },
        {
          id: 'st8-d1', tieuDe: 'If I Won the Lottery — Stage 8', stage: 8,
          doanVan: "My friend Duc said that if he won the lottery, he would build a school in his hometown. He told me he had been thinking about this idea for years. He said poor children must have a chance to study. I think his dream is wonderful, and I hope it might come true one day.",
          tuVung: [{ tu: 'lottery', nghia: 'xổ số' }, { tu: 'hometown', nghia: 'quê hương' }, { tu: 'dream', nghia: 'ước mơ' }],
          cauHoi: [
            { hoi: 'What did Duc say he would do if he won the lottery?', luaChon: ['Buy a car', 'Build a school in his hometown', 'Travel around the world'], dapAnDung: 1 },
            { hoi: 'What did Duc say about poor children?', luaChon: ['They must have a chance to study', 'They should work instead of studying', 'They do not need school'], dapAnDung: 0 }
          ]
        },
        {
          id: 'st9-d1', tieuDe: 'Learning From Mistakes — Stage 9', stage: 9,
          doanVan: "Many successful people have said that their biggest achievements came after their biggest failures. If Thomas Edison had given up after his first hundred failed experiments, the light bulb might never have been invented. Although making mistakes can be uncomfortable, it is often the fastest way to learn. Students should not be afraid of failure; instead, they should see it as a valuable part of learning.",
          tuVung: [{ tu: 'achievement', nghia: 'thành tựu' }, { tu: 'failure', nghia: 'thất bại' }, { tu: 'valuable', nghia: 'có giá trị' }],
          cauHoi: [
            { hoi: 'What does the passage say about Thomas Edison?', luaChon: ['He gave up quickly', 'He kept trying despite many failed experiments', 'He never made mistakes'], dapAnDung: 1 },
            { hoi: 'How should students see failure, according to the passage?', luaChon: ['As something to be afraid of', 'As a valuable part of learning', 'As a reason to stop studying'], dapAnDung: 1 }
          ]
        }
      ],
      viet: [
        {
          id: 'st7-w1', tieuDe: 'Nếu em là hiệu trưởng — Stage 7', stage: 7,
          deBai: 'Viết 4–5 câu về những điều em sẽ làm nếu em là hiệu trưởng.',
          goiY: 'Dùng câu điều kiện loại 1: If ..., I will ...',
          soTuMucTieu: 40,
          baiMau: "If I am the principal, I will build a bigger library. If students read more books, they will learn faster. I will also organize a sports day every month because exercise keeps students healthy. If teachers need help, I will listen to their ideas carefully."
        },
        {
          id: 'st8-w1', tieuDe: 'Nếu em có thể thay đổi một điều — Stage 8', stage: 8,
          deBai: 'Viết 5–6 câu về một điều em muốn thay đổi trên thế giới nếu có thể.',
          goiY: 'Dùng câu điều kiện loại 2: If I could..., I would...',
          soTuMucTieu: 45,
          baiMau: "If I could change one thing in the world, I would stop plastic pollution. I have been reading about ocean animals dying because of plastic waste, and it makes me sad. If everyone used less plastic, the ocean would become cleaner. I would also teach children about recycling because they must understand this problem early. I believe small actions could make a big difference."
        },
        {
          id: 'st9-w1', tieuDe: 'Bài luận ý kiến: Công nghệ trong giáo dục — Stage 9', stage: 9,
          deBai: 'Viết đoạn văn ý kiến (khoảng 90–100 từ) về việc công nghệ có nên được sử dụng nhiều hơn trong trường học không.',
          goiY: 'Cấu trúc: Mở đoạn nêu chủ đề → Thân đoạn nêu lý do ủng hộ/phản đối → Kết đoạn nêu ý kiến cá nhân. Dùng: Although/However/In my opinion/I believe.',
          soTuMucTieu: 90,
          baiMau: "Technology has become an important part of education. In my opinion, schools should use more technology because it makes learning more interesting and interactive. For example, students can watch videos and use apps to practice English at their own pace. However, some people believe technology can be distracting if it is not used carefully. Although this is a valid concern, I believe that with good guidance from teachers, technology can help students learn faster and more effectively. Overall, I think a balanced use of technology will benefit students in the future."
        }
      ]
    }
  },

  // Ngân hàng câu hỏi kiểm tra tuần: mỗi cấp độ là 1 mảng câu hỏi (16 câu/cấp độ, phủ đều
  // 3 Stage trong cấp độ đó). App chọn ngẫu nhiên 10 câu mỗi tuần (xem batDauKiemTraTuan()).
  kiemTraTuan: {
    khoiDong: (() => {
      const doanVan = "Tom has a small dog. The dog is white and brown. Tom plays with his dog every afternoon in the garden.";
      return [
        { hoi: "What color is Tom's dog?", luaChon: ['Black', 'White and brown', 'Yellow'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: 'Where does Tom play with his dog?', luaChon: ['At school', 'In the garden', 'At the park'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: "'Apple' nghĩa là gì?", luaChon: ['Quả táo', 'Quả cam', 'Quả chuối'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: "'Friend' nghĩa là gì?", luaChon: ['Gia đình', 'Bạn bè', 'Giáo viên'], dapAnDung: 1, phan: 'Từ vựng' },
        { hoi: "'Ruler' nghĩa là gì?", luaChon: ['Cây thước', 'Cây bút', 'Quyển vở'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: 'I ___ a student.', luaChon: ['is', 'am', 'are'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'They ___ happy.', luaChon: ['is', 'am', 'are'], dapAnDung: 2, phan: 'Ngữ pháp' },
        { hoi: 'There ___ a pen on the table.', luaChon: ['is', 'are', 'am'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: "Từ trái nghĩa với 'big' là?", luaChon: ['small', 'tall', 'fast'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: "'Seven' là số mấy?", luaChon: ['5', '7', '9'], dapAnDung: 1, phan: 'Từ vựng' },
        { hoi: 'The sky is ___.', luaChon: ['green', 'blue', 'red'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'This is ___ dog.', luaChon: ['my', 'I', 'me'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: 'Look! She ___ a picture now.', luaChon: ['draw', 'draws', 'is drawing'], dapAnDung: 2, phan: 'Ngữ pháp' },
        { hoi: '___ you swim? — Yes, I can.', luaChon: ['Do', 'Can', 'Are'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: "'Rainbow' nghĩa là gì?", luaChon: ['Cầu vồng', 'Đám mây', 'Cơn mưa'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: 'The pen is ___ the book.', luaChon: ['on', 'is', 'am'], dapAnDung: 0, phan: 'Ngữ pháp' }
      ];
    })(),
    nenTang: (() => {
      const doanVan = "Every Saturday, Lan and her family go to the countryside to visit her grandparents. They usually have lunch together and Lan helps her grandmother in the garden. In the afternoon, she plays badminton with her cousins.";
      return [
        { hoi: 'When does Lan visit her grandparents?', luaChon: ['Every Sunday', 'Every Saturday', 'Every day'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: 'What does Lan do in the garden?', luaChon: ['She reads books', 'She helps her grandmother', 'She sleeps'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: 'What sport does Lan play?', luaChon: ['Football', 'Badminton', 'Swimming'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: "'Countryside' nghĩa là gì?", luaChon: ['Thành phố', 'Nông thôn', 'Trường học'], dapAnDung: 1, phan: 'Từ vựng' },
        { hoi: "'Usually' nghĩa là gì?", luaChon: ['Thường xuyên', 'Hiếm khi', 'Không bao giờ'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: "'Achievement' gần nghĩa nhất với?", luaChon: ['Thành tựu', 'Thất bại', 'Sai lầm'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: 'He ___ football every weekend.', luaChon: ['play', 'plays', 'playing'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'What time ___ you get up?', luaChon: ['do', 'does', 'is'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: 'There ___ many books on the shelf.', luaChon: ['is', 'are', 'be'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: "Từ trái nghĩa với 'early' là?", luaChon: ['late', 'fast', 'soon'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: 'She is good ___ maths.', luaChon: ['at', 'in', 'on'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: 'Last year, we ___ to Da Nang.', luaChon: ['travel', 'travelled', 'travels'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'This book is ___ than that one.', luaChon: ['interesting', 'more interesting', 'interestinger'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'I ___ finished my homework already.', luaChon: ['have', 'has', 'am'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: 'You ___ drink more water every day.', luaChon: ['should', 'was', 'did'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: "'Recycle' nghĩa là gì?", luaChon: ['Tái chế', 'Vứt bỏ', 'Đốt cháy'], dapAnDung: 0, phan: 'Từ vựng' }
      ];
    })(),
    nangCao: (() => {
      const doanVan = "Plastic pollution is becoming a serious problem around the world. Every year, millions of tonnes of plastic waste end up in the ocean, harming sea animals and damaging ecosystems. Many countries are now encouraging people to reduce, reuse, and recycle plastic products to protect the environment.";
      return [
        { hoi: 'What is becoming a serious problem?', luaChon: ['Air pollution', 'Plastic pollution', 'Noise pollution'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: 'What happens to plastic waste?', luaChon: ['It disappears', 'It ends up in the ocean', 'It turns into food'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: 'What are countries encouraging people to do?', luaChon: ['Buy more plastic', 'Reduce, reuse, recycle', 'Stop swimming'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: "'Pollution' nghĩa là gì?", luaChon: ['Ô nhiễm', 'Bảo vệ', 'Tái chế'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: "'Ecosystem' nghĩa là gì?", luaChon: ['Hệ sinh thái', 'Hệ thống giao thông', 'Hệ thống giáo dục'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: "'Valuable' gần nghĩa nhất với?", luaChon: ['Có giá trị', 'Vô giá trị', 'Nguy hiểm'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: 'If it rains, we ___ stay at home.', luaChon: ['will', 'would', 'are'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: 'She is the ___ student in her class.', luaChon: ['good', 'better', 'best'], dapAnDung: 2, phan: 'Ngữ pháp' },
        { hoi: 'This problem is ___ than I thought.', luaChon: ['serious', 'more serious', 'most serious'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'By next year, I ___ finish this course.', luaChon: ['will have', 'have', 'had'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: "'Reduce' nghĩa là gì?", luaChon: ['Giảm bớt', 'Tăng thêm', 'Giữ nguyên'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: 'Paper ___ from trees.', luaChon: ['makes', 'is made', 'made'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'If I ___ more time, I would learn French.', luaChon: ['have', 'had', 'has'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'She said she ___ been studying all week.', luaChon: ['has', 'had', 'have'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: '___ it was raining, they still went out.', luaChon: ['Because', 'Although', 'So'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'This is the robot ___ can pick up objects.', luaChon: ['who', 'which', 'whose'], dapAnDung: 1, phan: 'Ngữ pháp' }
      ];
    })()
  }
};
