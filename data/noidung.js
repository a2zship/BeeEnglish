/* Dữ liệu nội dung cho Ứng dụng học tiếng Anh 4 kỹ năng.
   Để thêm bài học mới: chỉ cần thêm object mới vào mảng tương ứng trong NOIDUNG.baiHoc.
   Xem hướng dẫn chi tiết trong README.md. */

const NOIDUNG = {
  phienBan: 1,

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

  // Khảo sát đầu vào: 12 câu, mỗi câu gắn mucDo (1=Khởi động, 2=Nền tảng, 3=Nâng cao).
  // Điểm mỗi câu đúng = mucDo. Tổng điểm tối đa = 24. Xem tinhCapDoDeXuat() trong app.
  khaoSat: [
    { id: 'ks1', mucDo: 1, hoi: 'What color is the sun?', luaChon: ['Red', 'Yellow', 'Blue'], dapAnDung: 1 },
    { id: 'ks2', mucDo: 1, hoi: "Choose the correct greeting: '____, how are you?'", luaChon: ['Hello', 'Goodbye', 'Sorry'], dapAnDung: 0 },
    { id: 'ks3', mucDo: 1, hoi: "How many is the number 'five'?", luaChon: ['3', '5', '7'], dapAnDung: 1 },
    { id: 'ks4', mucDo: 1, hoi: 'My mother is a ____. She teaches students.', luaChon: ['doctor', 'teacher', 'driver'], dapAnDung: 1 },
    { id: 'ks5', mucDo: 2, hoi: 'I ___ up at 6 o’clock every morning.', luaChon: ['get', 'gets', 'getting'], dapAnDung: 0 },
    { id: 'ks6', mucDo: 2, hoi: 'She likes ___ books in her free time.', luaChon: ['read', 'reads', 'reading'], dapAnDung: 2 },
    { id: 'ks7', mucDo: 2, hoi: "Choose the correct word: 'Turn left, then go ___.'", luaChon: ['straight', 'straightly', 'direct'], dapAnDung: 0 },
    { id: 'ks8', mucDo: 2, hoi: "What is the opposite of 'big'?", luaChon: ['small', 'tall', 'long'], dapAnDung: 0 },
    { id: 'ks9', mucDo: 3, hoi: 'In my opinion, reading books ___ very helpful.', luaChon: ['is', 'are', 'be'], dapAnDung: 0 },
    { id: 'ks10', mucDo: 3, hoi: "If we don't protect the environment, the Earth ___ suffer.", luaChon: ['will', 'would', 'is'], dapAnDung: 0 },
    { id: 'ks11', mucDo: 3, hoi: 'This book is ___ than that one.', luaChon: ['interesting', 'more interesting', 'most interesting'], dapAnDung: 1 },
    { id: 'ks12', mucDo: 3, hoi: 'I ___ be a doctor when I grow up.', luaChon: ['want to', 'wants to', 'wanting'], dapAnDung: 0 }
  ],

  baiHoc: {
    khoiDong: {
      nghe: [
        {
          id: 'kd-n1', tieuDe: 'Colors and Animals',
          vanBan: "Look! I can see a red apple. I have a blue pen. The cat is black and white. My dog is brown.",
          cauHoi: [
            { hoi: 'What color is the apple?', luaChon: ['Red', 'Blue', 'Green'], dapAnDung: 0 },
            { hoi: 'What color is the dog?', luaChon: ['Black', 'White', 'Brown'], dapAnDung: 2 },
            { hoi: 'What color is the pen?', luaChon: ['Blue', 'Red', 'Black'], dapAnDung: 0 }
          ]
        },
        {
          id: 'kd-n2', tieuDe: 'My Family',
          vanBan: "This is my family. I have a mother, a father, and a sister. My mother is a teacher. My father is a doctor. My sister is five years old.",
          cauHoi: [
            { hoi: 'What does the mother do?', luaChon: ['Doctor', 'Teacher', 'Driver'], dapAnDung: 1 },
            { hoi: 'What does the father do?', luaChon: ['Teacher', 'Doctor', 'Cook'], dapAnDung: 1 },
            { hoi: 'How old is the sister?', luaChon: ['Three', 'Four', 'Five'], dapAnDung: 2 }
          ]
        }
      ],
      noi: [
        {
          id: 'kd-s1', tieuDe: 'Greetings',
          hoiThoai: [
            { nguoiNoi: 'A', cau: "Hello! What's your name?" },
            { nguoiNoi: 'B', cau: 'Hi! My name is Linh.' },
            { nguoiNoi: 'A', cau: 'How are you?' },
            { nguoiNoi: 'B', cau: "I'm fine, thank you. And you?" }
          ],
          goiY: 'Luyện đọc to từng câu, đóng vai cả A và B. Ghi âm phần của em rồi nghe lại để tự sửa cách phát âm.'
        },
        {
          id: 'kd-s2', tieuDe: 'Numbers and Colors',
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'This is a red ball.' },
            { nguoiNoi: 'A', cau: 'I have three balls.' },
            { nguoiNoi: 'A', cau: 'One, two, three.' }
          ],
          goiY: 'Đếm từ 1 đến 10 thật to, sau đó nói tên 5 màu sắc em biết bằng tiếng Anh.'
        }
      ],
      doc: [
        {
          id: 'kd-d1', tieuDe: 'My Pet',
          doanVan: "I have a pet cat. Her name is Mimi. Mimi is small and cute. She likes to play with a ball. I love my pet very much.",
          tuVung: [{ tu: 'pet', nghia: 'thú cưng' }, { tu: 'cute', nghia: 'dễ thương' }, { tu: 'play', nghia: 'chơi' }],
          cauHoi: [
            { hoi: "What is the cat's name?", luaChon: ['Kitty', 'Mimi', 'Lily'], dapAnDung: 1 },
            { hoi: 'What does Mimi like to play with?', luaChon: ['A ball', 'A book', 'A car'], dapAnDung: 0 }
          ]
        },
        {
          id: 'kd-d2', tieuDe: 'At the Park',
          doanVan: "On Sunday, I go to the park with my friends. We play football and ride bikes. The park has many trees and flowers. We have a lot of fun.",
          tuVung: [{ tu: 'park', nghia: 'công viên' }, { tu: 'friend', nghia: 'bạn bè' }, { tu: 'fun', nghia: 'vui vẻ' }],
          cauHoi: [
            { hoi: 'When does the child go to the park?', luaChon: ['Monday', 'Sunday', 'Friday'], dapAnDung: 1 },
            { hoi: 'What do they do at the park?', luaChon: ['Swim', 'Play football and ride bikes', 'Sleep'], dapAnDung: 1 }
          ]
        }
      ],
      viet: [
        {
          id: 'kd-w1', tieuDe: 'Về gia đình em',
          deBai: 'Viết 3–4 câu giới thiệu về gia đình em (Ai trong gia đình, làm nghề gì, mấy tuổi).',
          goiY: "Dùng mẫu câu: I have a ... / My mother is a ... / My father is a ... / My ... is ... years old.",
          soTuMucTieu: 15,
          baiMau: "I have a mother, a father, and a brother. My mother is a nurse. My father is a farmer. My brother is seven years old."
        },
        {
          id: 'kd-w2', tieuDe: 'Con vật em yêu thích',
          deBai: 'Viết 3–4 câu về con vật em yêu thích.',
          goiY: 'Dùng mẫu câu: I like ... / It is ... / It can ... / I feed it every day.',
          soTuMucTieu: 15,
          baiMau: "I like dogs. It is small and brown. It can run very fast. I feed it every day."
        }
      ]
    },

    nenTang: {
      nghe: [
        {
          id: 'nt-n1', tieuDe: 'My Daily Routine',
          vanBan: "I get up at six thirty. I brush my teeth and have breakfast. I go to school at seven fifteen. After school, I do my homework and play football with my friends. I go to bed at nine thirty.",
          cauHoi: [
            { hoi: 'What time does the child get up?', luaChon: ['Six thirty', 'Seven fifteen', 'Nine thirty'], dapAnDung: 0 },
            { hoi: 'What does the child do after school?', luaChon: ['Watch TV', 'Homework and football', 'Go shopping'], dapAnDung: 1 },
            { hoi: 'What time does the child go to bed?', luaChon: ['Eight thirty', 'Nine thirty', 'Ten thirty'], dapAnDung: 1 }
          ]
        },
        {
          id: 'nt-n2', tieuDe: 'At the Supermarket',
          vanBan: "Mother: What do we need to buy today? Son: We need some milk, eggs, and bread. Mother: OK, let's find them. Son: Can we also buy some apples? Mother: Sure, apples are good for you.",
          cauHoi: [
            { hoi: 'What do they need to buy?', luaChon: ['Milk, eggs, bread', 'Rice, fish, meat', 'Books and pens'], dapAnDung: 0 },
            { hoi: 'What does the son also want to buy?', luaChon: ['Oranges', 'Apples', 'Bananas'], dapAnDung: 1 }
          ]
        }
      ],
      noi: [
        {
          id: 'nt-s1', tieuDe: 'Talking about Hobbies',
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'What do you like doing in your free time?' },
            { nguoiNoi: 'B', cau: 'I like reading books and playing badminton. What about you?' },
            { nguoiNoi: 'A', cau: 'I like swimming and drawing.' }
          ],
          goiY: 'Luyện nói về sở thích của chính em: I like ... and ... . Cố gắng nói trôi chảy, không dừng quá lâu giữa các từ.'
        },
        {
          id: 'nt-s2', tieuDe: 'Asking for Directions',
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'Excuse me, where is the library?' },
            { nguoiNoi: 'B', cau: 'Go straight, then turn left. It is next to the post office.' },
            { nguoiNoi: 'A', cau: 'Thank you very much!' }
          ],
          goiY: 'Luyện phát âm các từ chỉ đường: straight, turn left, turn right, next to. Đóng vai hỏi và chỉ đường với bạn hoặc người thân.'
        }
      ],
      doc: [
        {
          id: 'nt-d1', tieuDe: 'A Trip to the Zoo',
          doanVan: "Last Saturday, my class went to the zoo. We saw elephants, tigers, and monkeys. The monkeys were very funny. Our teacher told us many interesting facts about the animals. We had a wonderful day.",
          tuVung: [{ tu: 'zoo', nghia: 'sở thú' }, { tu: 'funny', nghia: 'buồn cười' }, { tu: 'wonderful', nghia: 'tuyệt vời' }],
          cauHoi: [
            { hoi: 'Where did the class go?', luaChon: ['The zoo', 'The park', 'The museum'], dapAnDung: 0 },
            { hoi: 'Which animals were very funny?', luaChon: ['Elephants', 'Tigers', 'Monkeys'], dapAnDung: 2 }
          ]
        },
        {
          id: 'nt-d2', tieuDe: 'My School',
          doanVan: "My school has ten classrooms, a library, and a playground. I study Math, English, and Science. My favorite subject is English because my teacher makes it fun and easy to understand.",
          tuVung: [{ tu: 'subject', nghia: 'môn học' }, { tu: 'favorite', nghia: 'yêu thích nhất' }, { tu: 'playground', nghia: 'sân chơi' }],
          cauHoi: [
            { hoi: 'What is the favorite subject?', luaChon: ['Math', 'English', 'Science'], dapAnDung: 1 },
            { hoi: 'Why does the student like it?', luaChon: ['It is easy and fun', 'It has no homework', 'It is short'], dapAnDung: 0 }
          ]
        }
      ],
      viet: [
        {
          id: 'nt-w1', tieuDe: 'Một ngày của em',
          deBai: 'Viết một đoạn văn ngắn (khoảng 40 từ) kể về thói quen hàng ngày của em.',
          goiY: 'Dùng thì hiện tại đơn: I get up at .../ I go to school at .../ After school, I .../ I go to bed at ...',
          soTuMucTieu: 40,
          baiMau: "Every day, I get up at six o'clock. I have breakfast and go to school at seven. After school, I do my homework and play with my friends. In the evening, I have dinner with my family. I go to bed at nine thirty."
        },
        {
          id: 'nt-w2', tieuDe: 'Sở thích của em',
          deBai: 'Viết một đoạn văn ngắn (khoảng 40 từ) về sở thích của em.',
          goiY: 'Dùng mẫu câu: My hobby is .../ I like ... because .../ I usually ... on weekends.',
          soTuMucTieu: 40,
          baiMau: "My hobby is playing badminton. I like it because it makes me healthy and happy. I usually play with my father on weekends. Sometimes we play with my friends too. I also enjoy reading storybooks in my free time."
        }
      ]
    },

    nangCao: {
      nghe: [
        {
          id: 'nc-n1', tieuDe: 'Protecting the Environment',
          vanBan: "Plastic waste is a big problem today. Every year, millions of tonnes of plastic end up in rivers and oceans. We can help by reducing plastic use, reusing bags, and recycling bottles. Small actions can make a big difference.",
          cauHoi: [
            { hoi: 'What is a big problem today?', luaChon: ['Plastic waste', 'Traffic jam', 'Food shortage'], dapAnDung: 0 },
            { hoi: 'What can we do to help?', luaChon: ['Buy more plastic', 'Reduce, reuse, recycle', 'Ignore the problem'], dapAnDung: 1 }
          ]
        },
        {
          id: 'nc-n2', tieuDe: 'Future Plans',
          vanBan: "Interviewer: What do you want to be in the future? Student: I want to be a software engineer. I really enjoy solving problems with computers. Interviewer: That sounds great. What will you do to reach this goal? Student: I will study hard and practice coding every day.",
          cauHoi: [
            { hoi: 'What does the student want to be?', luaChon: ['A doctor', 'A software engineer', 'A teacher'], dapAnDung: 1 },
            { hoi: 'What will the student do to reach this goal?', luaChon: ['Watch more TV', 'Study hard and practice coding', 'Travel abroad'], dapAnDung: 1 }
          ]
        }
      ],
      noi: [
        {
          id: 'nc-s1', tieuDe: 'Discussing Opinions',
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'In my opinion, social media has both good and bad effects.' },
            { nguoiNoi: 'B', cau: 'I agree. It helps us stay connected, but it can also waste a lot of time.' },
            { nguoiNoi: 'A', cau: 'What do you think we should do about it?' },
            { nguoiNoi: 'B', cau: 'I think we should use it wisely and set a time limit.' }
          ],
          goiY: "Luyện dùng các cụm nêu ý kiến: In my opinion .../ I think .../ I agree/disagree because ... Ghi âm và tự nghe lại xem đã nói rõ ràng, tự tin chưa."
        },
        {
          id: 'nc-s2', tieuDe: 'Job Interview Basics',
          hoiThoai: [
            { nguoiNoi: 'A', cau: 'Can you tell me about yourself?' },
            { nguoiNoi: 'B', cau: "Sure. I'm a hard-working student who enjoys learning new things." },
            { nguoiNoi: 'A', cau: 'What are your strengths?' },
            { nguoiNoi: 'B', cau: 'I am good at teamwork and solving problems.' }
          ],
          goiY: 'Luyện trả lời tự tin, mắt nhìn thẳng (nếu tập trước gương). Ghi âm phần trả lời của em và nghe lại để cải thiện ngữ điệu.'
        }
      ],
      doc: [
        {
          id: 'nc-d1', tieuDe: 'The Benefits of Reading',
          doanVan: "Reading books brings many benefits. It improves vocabulary, increases knowledge, and reduces stress. People who read regularly often have better concentration and creativity. Experts recommend reading at least twenty minutes every day.",
          tuVung: [{ tu: 'benefit', nghia: 'lợi ích' }, { tu: 'concentration', nghia: 'sự tập trung' }, { tu: 'recommend', nghia: 'khuyên nên' }],
          cauHoi: [
            { hoi: 'What does reading improve?', luaChon: ['Vocabulary and knowledge', 'Height', 'Eyesight only'], dapAnDung: 0 },
            { hoi: 'How long do experts recommend reading each day?', luaChon: ['5 minutes', '20 minutes', '2 hours'], dapAnDung: 1 }
          ]
        },
        {
          id: 'nc-d2', tieuDe: 'Climate Change',
          doanVan: "Climate change is affecting weather patterns around the world. Rising temperatures cause more frequent droughts and floods. Scientists urge governments and individuals to reduce carbon emissions to slow down these changes.",
          tuVung: [{ tu: 'drought', nghia: 'hạn hán' }, { tu: 'flood', nghia: 'lũ lụt' }, { tu: 'emission', nghia: 'khí thải' }],
          cauHoi: [
            { hoi: 'What does climate change affect?', luaChon: ['Weather patterns', 'Food prices only', 'School schedules'], dapAnDung: 0 },
            { hoi: 'What do scientists urge people to do?', luaChon: ['Travel more', 'Reduce carbon emissions', 'Build more factories'], dapAnDung: 1 }
          ]
        }
      ],
      viet: [
        {
          id: 'nc-w1', tieuDe: 'Ý kiến về mạng xã hội',
          deBai: 'Viết một đoạn văn ngắn (khoảng 80 từ) nêu ý kiến của em về mạng xã hội: lợi ích và tác hại.',
          goiY: 'Cấu trúc: Mở đoạn nêu chủ đề → Thân đoạn nêu 1-2 lợi ích và 1-2 tác hại → Kết đoạn nêu ý kiến cá nhân. Dùng: In my opinion / On the other hand / I think.',
          soTuMucTieu: 80,
          baiMau: "Social media has become an important part of our lives. In my opinion, it has both advantages and disadvantages. On the one hand, it helps us stay connected with friends and family, and we can learn new things easily. On the other hand, spending too much time on social media can affect our study and health. I think we should use social media wisely and only for a limited time each day. This way, we can enjoy its benefits without the negative effects."
        },
        {
          id: 'nc-w2', tieuDe: 'Kế hoạch tương lai',
          deBai: 'Viết một đoạn văn ngắn (khoảng 80 từ) về dự định của em trong tương lai.',
          goiY: 'Dùng: I want to be .../ I will .../ In the future, I hope to ... Nêu rõ nghề nghiệp mong muốn và kế hoạch để đạt được nó.',
          soTuMucTieu: 80,
          baiMau: "In the future, I want to be a doctor because I want to help sick people. To reach this goal, I will study hard, especially Biology and Chemistry. I also plan to read more books about health and science. Besides studying, I will practice English every day because it will help me learn from international sources. I believe that if I work hard now, I can achieve my dream in the future."
        }
      ]
    }
  },

  // Ngân hàng câu hỏi kiểm tra tuần: mỗi cấp độ là 1 MẢNG câu hỏi (không còn 1 đoạn văn cố định).
  // Mỗi tuần app sẽ chọn ngẫu nhiên 10 câu từ mảng này (gồm cả câu tự thêm qua "Quản lý nội dung")
  // để bài kiểm tra không lặp lại y hệt mỗi tuần. Câu Đọc hiểu tự mang theo đoạn văn riêng (doanVan).
  kiemTraTuan: {
    khoiDong: (() => {
      const doanVan = "Tom has a small dog. The dog is white and brown. Tom plays with his dog every afternoon in the garden.";
      return [
        { hoi: "What color is Tom's dog?", luaChon: ['Black', 'White and brown', 'Yellow'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: 'Where does Tom play with his dog?', luaChon: ['At school', 'In the garden', 'At the park'], dapAnDung: 1, phan: 'Đọc hiểu', doanVan },
        { hoi: "'Apple' nghĩa là gì?", luaChon: ['Quả táo', 'Quả cam', 'Quả chuối'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: "'Friend' nghĩa là gì?", luaChon: ['Gia đình', 'Bạn bè', 'Giáo viên'], dapAnDung: 1, phan: 'Từ vựng' },
        { hoi: 'I ___ a student.', luaChon: ['is', 'am', 'are'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'They ___ happy.', luaChon: ['is', 'am', 'are'], dapAnDung: 2, phan: 'Ngữ pháp' },
        { hoi: "Từ trái nghĩa với 'big' là?", luaChon: ['small', 'tall', 'fast'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: "'Seven' là số mấy?", luaChon: ['5', '7', '9'], dapAnDung: 1, phan: 'Từ vựng' },
        { hoi: 'The sky is ___.', luaChon: ['green', 'blue', 'red'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'This is ___ dog.', luaChon: ['my', 'I', 'me'], dapAnDung: 0, phan: 'Ngữ pháp' }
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
        { hoi: 'He ___ football every weekend.', luaChon: ['play', 'plays', 'playing'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'What time ___ you get up?', luaChon: ['do', 'does', 'is'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: 'There ___ many books on the shelf.', luaChon: ['is', 'are', 'be'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: "Từ trái nghĩa với 'early' là?", luaChon: ['late', 'fast', 'soon'], dapAnDung: 0, phan: 'Từ vựng' },
        { hoi: 'She is good ___ maths.', luaChon: ['at', 'in', 'on'], dapAnDung: 0, phan: 'Ngữ pháp' }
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
        { hoi: 'If it rains, we ___ stay at home.', luaChon: ['will', 'would', 'are'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: 'She is the ___ student in her class.', luaChon: ['good', 'better', 'best'], dapAnDung: 2, phan: 'Ngữ pháp' },
        { hoi: 'This problem is ___ than I thought.', luaChon: ['serious', 'more serious', 'most serious'], dapAnDung: 1, phan: 'Ngữ pháp' },
        { hoi: 'By next year, I ___ finish this course.', luaChon: ['will have', 'have', 'had'], dapAnDung: 0, phan: 'Ngữ pháp' },
        { hoi: "'Reduce' nghĩa là gì?", luaChon: ['Giảm bớt', 'Tăng thêm', 'Giữ nguyên'], dapAnDung: 0, phan: 'Từ vựng' }
      ];
    })()
  }
};
