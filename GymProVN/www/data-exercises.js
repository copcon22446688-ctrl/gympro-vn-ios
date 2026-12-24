// Giáo trình tập luyện: Tại nhà & Phòng Gym (Cơ bản -> Nâng cao)
// Tất cả video ID đã được kiểm chứng hoạt động và hỗ trợ nhúng YouTube.

window.GYM_PROGRAMS = [
  {
    id: 'home-beginner',
    title: 'Tại Nhà — Khởi Động Nền Tảng',
    env: 'home',
    level: 'beginner',
    levelLabel: 'Cơ bản',
    daysPerWeek: '3 buổi / tuần',
    duration: '25 - 35 phút',
    goal: 'Cân bằng toàn thân: Đẩy, Kéo lưng, Chân mông & Mở vai không cần dụng cụ.',
    schedule: [
      { day: 'Thứ 2', focus: 'Toàn thân A (Ngực - Lưng - Chân)', exerciseIds: ['h-beg-1', 'h-beg-6', 'h-beg-2', 'h-beg-4', 'h-beg-3'] },
      { day: 'Thứ 4', focus: 'Toàn thân B (Xô - Vai - Đùi mông)', exerciseIds: ['h-beg-7', 'h-beg-9', 'h-beg-5', 'h-beg-8', 'h-beg-3'] },
      { day: 'Thứ 6', focus: 'Toàn thân C (Đẩy - Kéo - Chân)', exerciseIds: ['h-beg-1', 'h-beg-6', 'h-beg-7', 'h-beg-2', 'h-beg-8'] }
    ]
  },
  {
    id: 'home-intermediate',
    title: 'Tại Nhà — Đốt Mỡ & Săn Chắc',
    env: 'home',
    level: 'intermediate',
    levelLabel: 'Trung cấp',
    daysPerWeek: '4 buổi / tuần',
    duration: '35 - 45 phút',
    goal: 'Tăng cường sức mạnh thân trên (Ngực - Lưng xô - Vai) và thân dưới (Chân - Mông) kết hợp HIIT.',
    schedule: [
      { day: 'Thứ 2', focus: 'Thân trên Đẩy (Ngực - Vai - Tay sau)', exerciseIds: ['h-int-1', 'h-int-11', 'h-int-10', 'h-int-4'] },
      { day: 'Thứ 3', focus: 'Lưng Xô & Vai sau tại nhà', exerciseIds: ['h-int-6', 'h-int-7', 'h-beg-7', 'h-beg-6'] },
      { day: 'Thứ 5', focus: 'Chân & Mông săn chắc', exerciseIds: ['h-int-9', 'h-int-8', 'h-beg-8', 'h-beg-5'] },
      { day: 'Thứ 7', focus: 'Cardio HIIT & Core toàn thân', exerciseIds: ['h-int-2', 'h-int-10', 'h-int-3', 'h-int-5'] }
    ]
  },
  {
    id: 'home-advanced',
    title: 'Tại Nhà — Calisthenics Nâng Cao',
    env: 'home',
    level: 'advanced',
    levelLabel: 'Nâng cao',
    daysPerWeek: '5 buổi / tuần',
    duration: '45 - 55 phút',
    goal: 'Phát triển cơ bắp toàn diện (Lưng xô, Vai, Chân mông, Core) bằng các biến thể Calisthenics khó.',
    schedule: [
      { day: 'Thứ 2', focus: 'Đẩy nâng cao (Vai - Ngực - Tay sau)', exerciseIds: ['h-adv-7', 'h-adv-1', 'h-int-11', 'h-int-5'] },
      { day: 'Thứ 3', focus: 'Lưng Xô & Tay trước chuyên sâu', exerciseIds: ['h-adv-5', 'h-int-6', 'h-int-7', 'h-beg-7'] },
      { day: 'Thứ 4', focus: 'Chân đơn, Mông & Đùi sau', exerciseIds: ['h-adv-3', 'h-adv-4', 'h-adv-6', 'h-int-8'] },
      { day: 'Thứ 6', focus: 'HIIT & Bụng 6 múi', exerciseIds: ['h-adv-2', 'h-int-9', 'h-int-2', 'h-int-3'] },
      { day: 'Thứ 7', focus: 'Toàn thân Calisthenics tổng hợp', exerciseIds: ['h-adv-5', 'h-adv-7', 'h-adv-3', 'h-adv-6'] }
    ]
  },
  {
    id: 'gym-beginner',
    title: 'Phòng Gym — Full Body Nhập Môn',
    env: 'gym',
    level: 'beginner',
    levelLabel: 'Cơ bản',
    daysPerWeek: '3 buổi / tuần',
    duration: '45 - 55 phút',
    goal: 'Làm quen máy tập và tạ tự do, kích hoạt đồng đều các nhóm cơ lớn.',
    schedule: [
      { day: 'Thứ 2', focus: 'Full Body A', exerciseIds: ['g-beg-1', 'g-beg-3', 'g-beg-5', 'g-beg-6', 'g-beg-7'] },
      { day: 'Thứ 4', focus: 'Full Body B', exerciseIds: ['g-beg-2', 'g-beg-4', 'g-beg-5', 'g-beg-8', 'h-beg-3'] },
      { day: 'Thứ 6', focus: 'Full Body C', exerciseIds: ['g-beg-1', 'g-beg-3', 'g-beg-4', 'g-beg-6', 'g-beg-7'] }
    ]
  },
  {
    id: 'gym-intermediate',
    title: 'Phòng Gym — Upper / Lower Tăng Cơ',
    env: 'gym',
    level: 'intermediate',
    levelLabel: 'Trung cấp',
    daysPerWeek: '4 buổi / tuần',
    duration: '60 - 70 phút',
    goal: 'Tối ưu phì đại cơ bắp (Hypertrophy) 12–16 hiệp/nhóm cơ/tuần với Compound + Isolation.',
    schedule: [
      { day: 'Thứ 2', focus: 'Upper A (Ngực - Lưng - Vai - Tay)', exerciseIds: ['g-beg-1', 'g-int-3', 'g-int-8', 'g-int-6', 'g-int-10'] },
      { day: 'Thứ 3', focus: 'Lower A (Đùi trước - Mông - Bụng)', exerciseIds: ['g-int-1', 'g-int-2', 'g-int-9', 'g-int-12'] },
      { day: 'Thứ 5', focus: 'Upper B (Ngực trên - Xô - Vai sau - Tay sau)', exerciseIds: ['g-beg-2', 'g-int-7', 'g-int-4', 'g-int-5', 'g-int-11'] },
      { day: 'Thứ 6', focus: 'Lower B (Đùi sau - Mông - Đùi trước - Core)', exerciseIds: ['g-int-2', 'g-beg-5', 'g-int-9', 'g-int-12'] }
    ]
  },
  {
    id: 'gym-intermediate-2',
    title: 'Phòng Gym — 5 Buổi Cắt Nét & Săn Chắc',
    env: 'gym',
    level: 'intermediate',
    levelLabel: 'Trung cấp',
    daysPerWeek: '5 buổi / tuần',
    duration: '55 - 65 phút',
    goal: 'Kết hợp Push/Pull/Legs + Upper/Lower giúp đốt calo cao, giữ cơ tối đa khi siết mỡ.',
    schedule: [
      { day: 'Thứ 2', focus: 'Push (Ngực - Vai - Tay sau)', exerciseIds: ['g-beg-1', 'g-int-8', 'g-int-6', 'g-int-11'] },
      { day: 'Thứ 3', focus: 'Pull (Lưng - Xô - Vai sau - Tay trước)', exerciseIds: ['g-int-3', 'g-int-7', 'g-int-5', 'g-int-10'] },
      { day: 'Thứ 4', focus: 'Legs & Core (Chân - Mông - Bụng)', exerciseIds: ['g-int-1', 'g-int-9', 'g-int-2', 'g-int-12'] },
      { day: 'Thứ 6', focus: 'Upper (Thân trên tổng hợp)', exerciseIds: ['g-beg-2', 'g-beg-3', 'g-int-4', 'g-beg-6', 'g-beg-8'] },
      { day: 'Thứ 7', focus: 'Lower & Core (Thân dưới + Bụng)', exerciseIds: ['g-int-2', 'g-beg-5', 'g-int-9', 'g-int-12'] }
    ]
  },
  {
    id: 'gym-advanced',
    title: 'Phòng Gym — Push / Pull / Legs Chuyên Sâu',
    env: 'gym',
    level: 'advanced',
    levelLabel: 'Nâng cao',
    daysPerWeek: '6 buổi / tuần',
    duration: '70 - 80 phút',
    goal: 'Khối lượng tập cao (16–20 hiệp/nhóm cơ/tuần) kết hợp Drop-set & Rest-Pause tối đa phì đại.',
    schedule: [
      { day: 'Thứ 2 & 5', focus: 'Push (Ngực trên/giữa - Vai - Tay sau)', exerciseIds: ['g-adv-5', 'g-beg-1', 'g-adv-8', 'g-adv-3', 'g-int-6', 'g-int-11'] },
      { day: 'Thứ 3 & 6', focus: 'Pull (Deadlift - Xà - Lưng dày - Tay trước)', exerciseIds: ['g-adv-1', 'g-adv-2', 'g-adv-7', 'g-int-7', 'g-int-5', 'g-adv-10'] },
      { day: 'Thứ 4 & 7', focus: 'Legs & Core (Front/Back Squat - Mông - Bụng)', exerciseIds: ['g-adv-6', 'g-int-2', 'g-int-9', 'g-adv-4', 'g-adv-11'] }
    ]
  },
  {
    id: 'gym-advanced-2',
    title: 'Phòng Gym — Powerbuilding (Sức Mạnh + Phì Đại)',
    env: 'gym',
    level: 'advanced',
    levelLabel: 'Nâng cao',
    daysPerWeek: '5 buổi / tuần',
    duration: '70 - 85 phút',
    goal: 'Phá vỡ mức tạ kỷ lục (Big 3: Squat, Bench, Sumo Deadlift) kết hợp các bài bổ trợ nặng.',
    schedule: [
      { day: 'Thứ 2', focus: 'Sức mạnh Thân trên (Bench & Row nặng)', exerciseIds: ['g-beg-1', 'g-adv-7', 'g-adv-5', 'g-adv-2', 'g-int-11'] },
      { day: 'Thứ 3', focus: 'Sức mạnh Chân (Back Squat & RDL)', exerciseIds: ['g-int-1', 'g-int-2', 'g-int-9', 'g-adv-11'] },
      { day: 'Thứ 4', focus: 'Phì đại Vai & Tay chuyên sâu', exerciseIds: ['g-int-4', 'g-adv-8', 'g-adv-3', 'g-adv-10', 'g-int-10'] },
      { day: 'Thứ 6', focus: 'Deadlift & Lưng dày (Sumo + T-Bar)', exerciseIds: ['g-adv-9', 'g-adv-7', 'g-adv-2', 'g-int-7', 'g-adv-4'] },
      { day: 'Thứ 7', focus: 'Đùi trước & Ngực trên (Front Squat + Incline)', exerciseIds: ['g-adv-6', 'g-adv-5', 'g-int-6', 'g-int-12'] }
    ]
  }
];

// Cẩm nang hướng dẫn phương pháp tập Phòng Gym (Trung cấp & Nâng cao)
window.GYM_LEVEL_GUIDES = {
  intermediate: {
    badge: 'Trung cấp · 6 - 18 tháng',
    title: 'Hướng dẫn tập Phòng Gym trình độ Trung cấp',
    summary: 'Giai đoạn chuyển từ làm quen máy sang tối ưu tăng cơ (Hypertrophy) và tăng tiến tải trọng khoa học.',
    pillars: [
      {
        heading: '1. Tăng tiến tải trọng (Progressive Overload)',
        detail: 'Ghi chép mức tạ và số rep mỗi buổi. Khi hoàn thành trọn vẹn giới hạn trên (VD: 4×12 chuẩn form), hãy tăng thêm 2.5 kg cho thân trên hoặc 5 kg cho thân dưới ở buổi kế tiếp.'
      },
      {
        heading: '2. Kiểm soát Tempo & Cường độ RPE 7.5 – 8.5',
        detail: 'Áp dụng nhịp 3-1-1-0 (hạ tạ chậm 3 giây, giữ căng 1 giây, đẩy lên 1 giây). Dừng hiệp khi còn dự trữ khoảng 1–2 rep (RIR 1–2) để cơ nhận đủ kích thích mà không quá tải thần kinh.'
      },
      {
        heading: '3. Khởi động theo thang tạ (Warm-up Pyramid)',
        detail: 'Với các bài đa khớp nặng (Squat, Bench, RDL, Row): tập 1 hiệp thanh không (10 rep) → 50% mức tạ chính (6 rep) → 75% (3 rep) → 90% (1 rep) rồi mới vào hiệp chính.'
      },
      {
        heading: '4. Khối lượng tập (Volume) & Hồi phục',
        detail: 'Mỗi nhóm cơ lớn tập 12 – 16 hiệp chính/tuần chia làm 2 buổi (lịch Upper/Lower 4 buổi hoặc 5 buổi). Ngủ đủ 7–8 tiếng và nạp 1.8 – 2.0g Đạm / kg cân nặng.'
      }
    ]
  },
  advanced: {
    badge: 'Nâng cao · Trên 18 tháng',
    title: 'Hướng dẫn tập Phòng Gym trình độ Nâng cao',
    summary: 'Giai đoạn phá ngưỡng chững tạ (Plateau) bằng chu kỳ hóa giáo trình và các kỹ thuật cường độ cao.',
    pillars: [
      {
        heading: '1. Chu kỳ hóa (Periodization) & Tuần Deload',
        detail: 'Xen kẽ chu kỳ 4 tuần sức mạnh (4–6 rep, nghỉ 2–3 phút) và 4 tuần phì đại (8–12 rep). Cứ sau 6–8 tuần tập nặng liên tục, thực hiện 1 tuần Deload (giảm 40% số hiệp hoặc giảm 20% mức tạ) để phục hồi khớp và hệ thần kinh.'
      },
      {
        heading: '2. Kỹ thuật phá ngưỡng (Intensity Techniques)',
        detail: 'Áp dụng cho hiệp cuối các bài cô lập hoặc máy: Drop-set (hạ ngay 25% tạ tập tiếp tới mỏi), Rest-Pause (nghỉ 15 giây rồi ép thêm 3–4 rep), hoặc Paused Reps (dừng 2 giây ở điểm kéo giãn sâu nhất của Front Squat / Incline Bench).'
      },
      {
        heading: '3. Kiểm soát cường độ RPE 8.5 – 9.5 (RIR 0 – 1)',
        detail: 'Các bài Compound nặng giữ ở RPE 8.5 (chừa 1–1.5 rep an toàn), còn các bài cô lập (Cable Fly, Incline Curl, Lateral Raise) có thể đẩy sát ngưỡng thất bại kỹ thuật (RPE 9.5 – 10) ở hiệp cuối.'
      },
      {
        heading: '4. Kỹ thuật thở Valsalva & Phụ kiện hỗ trợ',
        detail: 'Dùng kỹ thuật hít sâu nén khí ổ bụng (Bracing/Valsalva) khi Squat, Front Squat và Deadlift nặng. Cân nhắc đai lưng (Lifting Belt) ở mức >80% 1RM và dây kéo (Straps) cho Deadlift / T-Bar Row nặng để cơ lưng không bị giới hạn bởi lực cầm nắm.'
      }
    ]
  }
};

window.GYM_EXERCISES = [
  // ================= TẠI NHÀ - CƠ BẢN =================
  {
    id: 'h-beg-1',
    name: 'Hít Đất Cho Người Mới',
    enName: 'Beginner / Incline Push-Up',
    env: 'home',
    level: 'beginner',
    muscle: 'chest',
    muscleLabel: 'Ngực & Tay sau',
    equipment: 'Không cần dụng cụ (hoặc bệ tựa)',
    sets: 3,
    reps: '8 - 12 lần',
    restSec: 60,
    calories: 38,
    videoId: 'Sr0nmKRS1zI',
    videoSource: 'FitnessFAQs',
    steps: [
      'Đặt hai tay rộng hơn vai một chút trên sàn (hoặc kê cao tay lên ghế chắc chắn nếu mới tập).',
      'Siết chặt cơ bụng và cơ mông để thân người tạo thành một đường thẳng từ đầu đến gót chân.',
      'Hít vào, từ từ hạ ngực xuống, khuỷu tay khép góc 45 độ so với thân (không banh ngang 90 độ).',
      'Thở ra, đẩy mạnh lòng bàn tay xuống sàn để trở về tư thế ban đầu.'
    ],
    tips: 'Tránh để võng lưng dưới. Nếu chưa làm được 8 cái chuẩn trên sàn, hãy đặt tay lên ghế cao hoặc quỳ gối.'
  },
  {
    id: 'h-beg-2',
    name: 'Squat Trọng Lượng Cơ Thể',
    enName: 'Bodyweight Squat',
    env: 'home',
    level: 'beginner',
    muscle: 'legs',
    muscleLabel: 'Chân & Mông',
    equipment: 'Không cần dụng cụ',
    sets: 4,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 48,
    videoId: 'P-yaD24bUE8',
    videoSource: 'Runna',
    steps: [
      'Đứng thẳng, hai chân rộng bằng vai, mũi chân xoay nhẹ ra ngoài khoảng 15 - 30 độ.',
      'Mở ngực, lưng giữ thẳng tự nhiên, hai tay đưa ra trước ngực để giữ thăng bằng.',
      'Hít vào, đẩy hông ra sau như ngồi xuống ghế, hạ người tới khi đùi song song với sàn.',
      'Thở ra, dồn lực vào cả bàn chân (đặc biệt là gót) đẩy người đứng thẳng lên và siết mông.'
    ],
    tips: 'Đầu gối luôn hướng theo chiều mũi chân, không để hai đầu gối chụm vào trong khi đứng lên.'
  },
  {
    id: 'h-beg-3',
    name: 'Plank Khuỷu Tay Chuẩn Kỹ Thuật',
    enName: 'Elbow Plank',
    env: 'home',
    level: 'beginner',
    muscle: 'core',
    muscleLabel: 'Bụng & Core',
    equipment: 'Thảm tập',
    sets: 3,
    reps: '30 - 60 giây',
    restSec: 45,
    calories: 28,
    videoId: 'A2b2EmIg0dA',
    videoSource: 'E3 Rehab',
    steps: [
      'Chống hai khuỷu tay ngay dưới vai, cẳng tay áp sát sàn, mũi chân chống nâng thân người lên.',
      'Cuộn nhẹ xương chậu, siết chặt cơ bụng và cơ mông hết mức.',
      'Giữ đầu thẳng hàng với cột sống, mắt nhìn xuống khoảng giữa hai bàn tay.',
      'Hít thở đều và sâu trong suốt thời gian giữ tư thế.'
    ],
    tips: 'Dừng lại ngay khi thấy lưng dưới bắt đầu võng hoặc đau thắt lưng; chất lượng quan trọng hơn thời gian.'
  },
  {
    id: 'h-beg-4',
    name: 'Nâng Hông Siết Mông',
    enName: 'Glute Bridge',
    env: 'home',
    level: 'beginner',
    muscle: 'legs',
    muscleLabel: 'Mông & Đùi sau',
    equipment: 'Thảm tập',
    sets: 3,
    reps: '15 - 20 lần',
    restSec: 45,
    calories: 32,
    videoId: 'TLAZnwFxN3s',
    videoSource: 'Fitness Volt',
    steps: [
      'Nằm ngửa trên thảm, co hai đầu gối, hai bàn chân đặt phẳng trên sàn cách mông khoảng 1 gang tay.',
      'Hai tay duỗi thẳng hai bên thân, lòng bàn tay úp xuống sàn.',
      'Thở ra, đạp mạnh gót chân đẩy hông lên cao cho đến khi vai, hông và gối tạo thành đường thẳng.',
      'Siết chặt cơ mông trong 2 giây ở điểm cao nhất, sau đó hít vào hạ hông xuống có kiểm soát.'
    ],
    tips: 'Không ưỡn quá mức làm cong lưng dưới; tập trung cảm nhận lực siết ở hai bên mông.'
  },
  {
    id: 'h-beg-5',
    name: 'Chùng Chân Bước Tới',
    enName: 'Forward Lunge',
    env: 'home',
    level: 'beginner',
    muscle: 'legs',
    muscleLabel: 'Đùi & Mông',
    equipment: 'Không cần dụng cụ',
    sets: 3,
    reps: '10 - 12 lần / chân',
    restSec: 60,
    calories: 45,
    videoId: 'FJ5JzEOz1Fk',
    videoSource: 'Ramón Hunter',
    steps: [
      'Đứng thẳng, hai chân rộng bằng hông, tay chống hông hoặc thả lỏng hai bên.',
      'Bước một chân dài về phía trước, từ từ hạ thấp trọng tâm thẳng đứng xuống.',
      'Dừng lại khi cả hai đầu gối tạo góc khoảng 90 độ, gối sau gần chạm sàn.',
      'Đạp mạnh chân trước đẩy người về tư thế đứng ban đầu và đổi chân.'
    ],
    tips: 'Giữ thân người thẳng đứng, không đổ người quá nhiều về phía trước.'
  },

  // ================= TẠI NHÀ - TRUNG CẤP =================
  {
    id: 'h-int-1',
    name: 'Hít Đất Tiêu Chuẩn',
    enName: 'Standard Push-Up',
    env: 'home',
    level: 'intermediate',
    muscle: 'chest',
    muscleLabel: 'Ngực - Vai trước - Tay sau',
    equipment: 'Không cần dụng cụ',
    sets: 4,
    reps: '12 - 20 lần',
    restSec: 60,
    calories: 52,
    videoId: 'bt5b9x9N0KU',
    videoSource: 'Well+Good',
    steps: [
      'Vào tư thế Plank cao, bàn tay đặt ngay dưới vai hoặc rộng hơn vai nhẹ, xòe rộng các ngón tay bám sàn.',
      'Hít vào, kiểm soát hạ toàn bộ thân người xuống trong 2 giây cho tới khi ngực cách sàn 2 - 3 cm.',
      'Giữ khuỷu tay chếch 45 độ về phía sau thân người.',
      'Thở ra, đẩy bùng nổ lên vị trí cao nhất và siết cơ ngực.'
    ],
    tips: 'Luôn giữ cổ trung lập, không ngửa đầu lên nhìn gương trước mặt.'
  },
  {
    id: 'h-int-2',
    name: 'Leo Núi Tại Chỗ',
    enName: 'Mountain Climbers',
    env: 'home',
    level: 'intermediate',
    muscle: 'core',
    muscleLabel: 'Bụng & Cardio',
    equipment: 'Thảm tập',
    sets: 4,
    reps: '40 giây / hiệp',
    restSec: 45,
    calories: 65,
    videoId: 'cnyTQDSE884',
    videoSource: 'Well+Good',
    steps: [
      'Bắt đầu ở tư thế Plank cao, cổ tay thẳng hàng dưới vai, siết bụng giữ hông thấp.',
      'Kéo nhanh đầu gối phải về phía ngực, giữ mũi chân không chạm sàn.',
      'Đổi chân liên tục theo nhịp chạy nhưng giữ thân trên và hông ổn định tối đa.',
      'Hít thở nhịp nhàng, tránh nín thở khi tăng tốc độ.'
    ],
    tips: 'Không nhổng mông quá cao khi mệt. Tập chậm chuẩn form trước khi tăng tốc.'
  },
  {
    id: 'h-int-3',
    name: 'Gập Bụng Đạp Xe',
    enName: 'Bicycle Crunches',
    env: 'home',
    level: 'intermediate',
    muscle: 'core',
    muscleLabel: 'Bụng trên & Liên sườn',
    equipment: 'Thảm tập',
    sets: 3,
    reps: '20 lần (10 mỗi bên)',
    restSec: 45,
    calories: 40,
    videoId: 'W0iiU4xTNu0',
    videoSource: 'Your House Fitness',
    steps: [
      'Nằm ngửa, ép sát thắt lưng xuống sàn, hai tay đặt hờ sau tai (không đan tay kéo cổ).',
      'Nhấc vai khỏi sàn, co gối phải lên đồng thời xoay thân đưa khuỷu tay trái hướng về gối phải, chân trái duỗi thẳng.',
      'Đổi bên mượt mà có kiểm soát, siết chặt cơ liên sườn mỗi lần xoay.',
      'Thở ra khi xoay siết, hít vào khi chuyển bên.'
    ],
    tips: 'Chậm và có kiểm soát sẽ đốt cơ bụng sâu gấp đôi so với làm nhanh theo quán tính.'
  },
  {
    id: 'h-int-4',
    name: 'Chống Đẩy Ghế Tập Tay Sau',
    enName: 'Bench Tricep Dips',
    env: 'home',
    level: 'intermediate',
    muscle: 'arms',
    muscleLabel: 'Tay sau & Vai trước',
    equipment: 'Ghế chắc chắn / Bệ cao',
    sets: 3,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 42,
    videoId: 'Ftu8EuQ3edU',
    videoSource: 'World Wide Trekking',
    steps: [
      'Quay lưng lại ghế, chống hai lòng bàn tay lên mép ghế rộng bằng vai, mũi tay hướng về phía trước.',
      'Duỗi chân ra trước (gối cong nhẹ nếu muốn dễ hơn, duỗi thẳng hoàn toàn để tăng độ khó).',
      'Hít vào, giữ lưng sát mép ghế và hạ người xuống tới khi khuỷu tay tạo góc 90 độ.',
      'Thở ra, dùng lực cơ tay sau đẩy thân người lên thẳng tay.'
    ],
    tips: 'Không hạ quá sâu nếu cảm thấy căng khớp vai trước; luôn giữ vai hạ thấp, không rụt cổ.'
  },
  {
    id: 'h-int-5',
    name: 'Hít Đất Kim Cương',
    enName: 'Diamond Push-Up',
    env: 'home',
    level: 'intermediate',
    muscle: 'chest',
    muscleLabel: 'Tay sau & Ngực trong',
    equipment: 'Không cần dụng cụ',
    sets: 3,
    reps: '8 - 14 lần',
    restSec: 75,
    calories: 48,
    videoId: 'UCmqw3kKZ38',
    videoSource: 'Leap Fitness',
    steps: [
      'Vào tư thế hít đất nhưng đặt hai bàn tay sát nhau dưới giữa ngực, ngón cái và ngón trỏ chạm nhau tạo hình kim cương.',
      'Siết chặt core và mông, giữ lưng thẳng tuyệt đối.',
      'Hít vào, từ từ hạ ngực chạm gần mu bàn tay, khuỷu tay ép sát về phía thân.',
      'Thở ra, đẩy mạnh lên đến khi tay thẳng hoàn toàn, tập trung siết cơ tay sau.'
    ],
    tips: 'Nếu cảm thấy khó chịu ở cổ tay, có thể tách nhẹ hai bàn tay cách nhau 3 - 5 cm.'
  },

  // ================= TẠI NHÀ - NÂNG CAO =================
  {
    id: 'h-adv-1',
    name: 'Hít Đất Chữ V Tập Vai',
    enName: 'Pike Push-Up',
    env: 'home',
    level: 'advanced',
    muscle: 'shoulders',
    muscleLabel: 'Vai & Tay sau',
    equipment: 'Không cần dụng cụ (có thể kê chân cao)',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 90,
    calories: 56,
    videoId: 'pHR5yG6xBps',
    videoSource: 'Gymless Fitness',
    steps: [
      'Bắt đầu từ tư thế Plank cao rồi bước chân lên gần tay, đẩy hông cao tạo thân người thành chữ V ngược.',
      'Nhón gót chân lên để dồn trọng lượng vào phần vai.',
      'Hít vào, gập khuỷu tay hạ đỉnh đầu hướng về phía trước hai bàn tay (tạo hình tam giác với hai tay).',
      'Thở ra, đẩy mạnh người trở lại vị trí chữ V ngược.'
    ],
    tips: 'Đây là bước đệm hoàn hảo để tiến tới Handstand Push-up. Có thể đặt chân lên ghế để tăng độ khó.'
  },
  {
    id: 'h-adv-2',
    name: 'Burpees Toàn Thân HIIT',
    enName: 'Full Burpees',
    env: 'home',
    level: 'advanced',
    muscle: 'core',
    muscleLabel: 'Toàn thân & Đốt mỡ',
    equipment: 'Không cần dụng cụ',
    sets: 4,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 85,
    videoId: '5ybfq3VBxt4',
    videoSource: 'The Gym Group',
    steps: [
      'Đứng thẳng hai chân rộng bằng vai, sau đó ngồi xổm đặt hai tay xuống sàn trước mũi chân.',
      'Bật nhảy cả hai chân ra sau vào tư thế Plank cao và thực hiện 1 nhịp hít đất.',
      'Bật thu hai chân về gần hai bàn tay thật nhanh.',
      'Bật nhảy thẳng đứng lên cao, hai tay vươn qua đầu, tiếp đất nhẹ bằng mũi chân rồi lặp lại.'
    ],
    tips: 'Luôn tiếp đất êm bằng mũi chân và trùng nhẹ gối để bảo vệ khớp gối.'
  },
  {
    id: 'h-adv-3',
    name: 'Squat Một Chân Kiểu Bulgaria',
    enName: 'Bulgarian Split Squat',
    env: 'home',
    level: 'advanced',
    muscle: 'legs',
    muscleLabel: 'Đùi trước & Mông',
    equipment: 'Ghế / Bệ tựa (tùy chọn thêm tạ tay)',
    sets: 4,
    reps: '10 - 12 lần / chân',
    restSec: 75,
    calories: 64,
    videoId: 'vnEXfgeTCQE',
    videoSource: 'Team Youphoric Health',
    steps: [
      'Đứng cách ghế khoảng 2 bước chân, đặt mu bàn chân sau lên mặt ghế.',
      'Giữ thân người hơi nghiêng nhẹ về trước khoảng 10 - 15 độ để kích hoạt tối đa cơ mông.',
      'Hít vào, từ từ hạ thấp hông xuống cho đến khi đùi trước song song sàn, gối sau gần chạm đất.',
      'Thở ra, dồn 90% lực vào bàn chân trước đẩy mạnh người đứng lên.'
    ],
    tips: 'Bài tập "vua" phát triển đùi mông cân đối hai bên và cực kỳ an toàn cho cột sống.'
  },
  {
    id: 'h-adv-4',
    name: 'Squat Một Chân Pistol',
    enName: 'Pistol Squat Progression',
    env: 'home',
    level: 'advanced',
    muscle: 'legs',
    muscleLabel: 'Đùi - Mông - Thăng bằng',
    equipment: 'Không cần dụng cụ',
    sets: 3,
    reps: '5 - 8 lần / chân',
    restSec: 90,
    calories: 58,
    videoId: 'IHQQ13Ctluo',
    videoSource: 'Krysten Janzen',
    steps: [
      'Đứng trên một chân, chân còn lại duỗi thẳng ra phía trước không chạm sàn, hai tay đưa ra trước giữ thăng bằng.',
      'Hít vào, từ từ đẩy hông ra sau và hạ sâu người xuống bằng chân trụ có kiểm soát.',
      'Giữ gót chân trụ luôn bám chặt sàn, hạ sâu hết biên độ cổ chân cho phép.',
      'Thở ra, gồng chặt cơ đùi và core đẩy người đứng thẳng dậy.'
    ],
    tips: 'Người mới tập bài này có thể bắt đầu bằng cách ngồi xuống ghế (Box Pistol Squat) hoặc vịn nhẹ tay vào khung cửa.'
  },

  // ================= TẠI NHÀ - BỔ SUNG LƯNG & XÔ, CHÂN MÔNG, VAI =================
  {
    id: 'h-beg-6',
    name: 'Siêu Nhân Nằm Sấp Tập Lưng (Superman)',
    enName: 'Superman Back Extension',
    env: 'home',
    level: 'beginner',
    muscle: 'back',
    muscleLabel: 'Lưng dưới - Lưng giữa - Mông',
    equipment: 'Thảm tập',
    sets: 3,
    reps: '12 - 15 lần (giữ 2 giây)',
    restSec: 45,
    calories: 32,
    videoId: 'k6Rq_YTD3t4',
    videoSource: 'Sports Rehab Expert',
    steps: [
      'Nằm sấp trên thảm, hai tay duỗi thẳng về phía trước, hai chân duỗi thẳng rộng bằng hông, mắt nhìn xuống thảm giữ cổ thẳng.',
      'Thở ra, siết chặt cơ lưng dưới, cơ mông và đồng thời nâng nhẹ ngực, hai tay và hai đùi lên khỏi sàn.',
      'Giữ nguyên tư thế siết cơ lưng 2 giây ở điểm cao nhất, kéo nhẹ khuỷu tay về phía hông để kích hoạt thêm cơ xô.',
      'Hít vào, hạ tay chân xuống sàn thật chậm và có kiểm soát.'
    ],
    tips: 'Không ngửa đầu quá cao hoặc ưỡn quá mức gây đau thắt lưng; ưu tiên cảm nhận lực siết dọc hai bên sống lưng và mông.'
  },
  {
    id: 'h-beg-7',
    name: 'Bơi Nằm Sấp Kích Hoạt Xô & Vai Sau',
    enName: 'Prone Swimmers (Floor Lat & Scapula)',
    env: 'home',
    level: 'beginner',
    muscle: 'back',
    muscleLabel: 'Cơ xô - Lưng trên - Vai sau',
    equipment: 'Thảm tập',
    sets: 3,
    reps: '10 - 12 vòng chậm',
    restSec: 45,
    calories: 30,
    videoId: 'LtdR3hrSim0',
    videoSource: 'Adam Kemp',
    steps: [
      'Nằm sấp trên thảm, nhấc nhẹ ngực lên 3–5 cm, hai tay vươn thẳng phía trước không chạm sàn, ngón cái hướng lên trần.',
      'Quét rộng hai cánh tay theo hình vòng cung sang ngang rồi ra sau lưng (khi qua ngang vai thì xoay lòng bàn tay hướng lên trần).',
      'Đưa hai bàn tay chụm sát phía sau thắt lưng (không đặt lên lưng) đồng thời ép chặt hai xương bả vai vào nhau.',
      'Quét chậm ngược lại về phía trước để hoàn thành 1 vòng, giữ cánh tay luôn lơ lửng trên không suốt hiệp.'
    ],
    tips: 'Di chuyển càng chậm càng kích hoạt sâu cơ xô, cơ trám lưng giữa và giúp mở vai chữa gù lưng cực tốt.'
  },
  {
    id: 'h-int-6',
    name: 'Kéo Xà Thấp Dưới Bàn (Inverted Row)',
    enName: 'At-Home Table / Chair Inverted Row',
    env: 'home',
    level: 'intermediate',
    muscle: 'back',
    muscleLabel: 'Cơ xô - Lưng giữa - Tay trước',
    equipment: 'Bàn gỗ chắc chắn (hoặc thanh ngang gác 2 ghế)',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 75,
    calories: 56,
    videoId: '6N88gZY7VEU',
    videoSource: 'Hai Life Health',
    steps: [
      'Nằm ngửa dưới một chiếc bàn thật chắc chắn, hai tay nắm chặt mép bàn rộng hơn vai một chút.',
      'Gồng chặt core và mông giữ thân người thẳng tắp từ vai đến gót (co gối 90° nếu muốn dễ hơn, duỗi thẳng chân để tăng độ khó).',
      'Thở ra, kéo khuỷu tay xuống sát thân đưa ngực chạm sát mặt dưới bàn, ép chặt hai xương bả vai trong 1 giây.',
      'Hít vào, hạ thân người xuống chậm trong 3 giây tới khi thẳng tay hoàn toàn.'
    ],
    tips: 'Kiểm tra độ chắc chắn của bàn trước khi kéo để đảm bảo bàn không bị lật; bài tập kéo lưng tốt nhất tại nhà không cần tạ.'
  },
  {
    id: 'h-int-7',
    name: 'Nằm Sấp Nâng Tay Chữ Y-T-W',
    enName: 'Prone Floor Y-T-W Raises',
    env: 'home',
    level: 'intermediate',
    muscle: 'back',
    muscleLabel: 'Lưng trên - Cơ trám - Vai sau',
    equipment: 'Thảm tập',
    sets: 3,
    reps: '8 - 10 tổ hợp Y-T-W',
    restSec: 60,
    calories: 38,
    videoId: 'oNkVWIgTC5o',
    videoSource: 'Guy Pistone',
    steps: [
      'Nằm sấp trên thảm, trán đặt nhẹ gần sàn, siết nhẹ mông để ổn định thắt lưng.',
      'Chữ Y: Duỗi hai tay chếch 45° phía trước (ngón cái hướng lên), nâng tay lên cao siết lưng trên 1 giây rồi hạ.',
      'Chữ T: Dang hai tay ngang bằng vai (ngón cái hướng lên), nâng tay ép chặt hai xương bả vai vào giữa lưng.',
      'Chữ W: Gập khuỷu tay góc 90° kéo sát về phía hông tạo hình chữ W, nâng vai và cẳng tay lên siết sâu lưng giữa và xô.'
    ],
    tips: 'Tuyệt đối không nhún vai sát tai; giữ cổ thả lỏng và tập trung cảm nhận vùng giữa hai xương bả vai.'
  },
  {
    id: 'h-adv-5',
    name: 'Lên Xà Ngửa Tay Tại Nhà (Chin-Up)',
    enName: 'Strict Home Bar Chin-Up',
    env: 'home',
    level: 'advanced',
    muscle: 'back',
    muscleLabel: 'Cơ xô dưới - Lưng giữa - Tay trước',
    equipment: 'Xà đơn gắn cửa / Xà công viên',
    sets: 4,
    reps: '6 - 12 lần',
    restSec: 120,
    calories: 68,
    videoId: 'mRy9m2Q9_1I',
    videoSource: 'KILO Strength Society',
    steps: [
      'Nắm thanh xà bằng lòng bàn tay hướng về phía mặt (ngửa tay), khoảng cách hai tay rộng bằng vai.',
      'Từ tư thế treo thẳng tay hoàn toàn (Dead Hang), nhấn hai vai xuống dưới để kích hoạt cơ xô trước khi gập tay.',
      'Thở ra, kéo khuỷu tay mạnh về phía hông và ưỡn ngực đưa cằm vượt hoàn toàn qua thanh xà.',
      'Hít vào, hạ thân người chậm trong 3 giây xuống thẳng tay hoàn toàn mà không đung đưa chân.'
    ],
    tips: 'Nắm ngửa tay giúp kích hoạt mạnh cả cơ xô dưới (Lower Lats) lẫn bắp tay trước; nếu chưa kéo được, hãy tập hạ chậm 5 giây (Negative Chin-Up).'
  },
  {
    id: 'h-beg-8',
    name: 'Chùng Chân Ngang (Side Lunge)',
    enName: 'Bodyweight Lateral / Side Lunge',
    env: 'home',
    level: 'beginner',
    muscle: 'legs',
    muscleLabel: 'Đùi trong - Mông nhỡ - Đùi trước',
    equipment: 'Không cần dụng cụ',
    sets: 3,
    reps: '10 - 12 lần / bên',
    restSec: 60,
    calories: 44,
    videoId: 'u_xtYxMEfoQ',
    videoSource: 'Runna',
    steps: [
      'Đứng thẳng hai chân khép hoặc rộng bằng hông, hai mũi chân hướng thẳng về phía trước.',
      'Bước một chân thật rộng sang ngang, đồng thời đẩy hông ra sau và gập gối chân bước xuống sâu.',
      'Giữ chân còn lại duỗi thẳng hoàn toàn (cảm nhận lực kéo giãn ở mặt đùi trong), bàn chân trụ áp phẳng xuống sàn.',
      'Thở ra, đạp mạnh bàn chân bước đẩy người trở về vị trí đứng thẳng rồi đổi bên.'
    ],
    tips: 'Giữ ngực mở và lưng thẳng, tránh đổ người sụp về trước; đầu gối chân chùng luôn đi cùng hướng mũi chân.'
  },
  {
    id: 'h-int-8',
    name: 'Nâng Hông Một Chân (Single-Leg Bridge)',
    enName: 'Single-Leg Glute Bridge',
    env: 'home',
    level: 'intermediate',
    muscle: 'legs',
    muscleLabel: 'Mông lớn - Đùi sau - Ổn định hông',
    equipment: 'Thảm tập',
    sets: 4,
    reps: '12 - 15 lần / chân',
    restSec: 60,
    calories: 46,
    videoId: 'VUl8R0kn6v4',
    videoSource: 'Runna',
    steps: [
      'Nằm ngửa trên thảm, co một gối đặt bàn chân phẳng trên sàn, chân còn lại duỗi thẳng hoặc co lên không chạm sàn.',
      'Siết chặt cơ bụng, thở ra đạp mạnh qua gót chân trụ đẩy hông lên cao cho đến khi vai – hông – gối tạo đường thẳng.',
      'Giữ hai bên xương chậu cân bằng tuyệt đối (không để hông bên chân nhấc bị xệ xuống), siết chặt mông trụ 1–2 giây.',
      'Hít vào, hạ hông xuống chậm gần chạm sàn rồi lặp lại trước khi đổi chân.'
    ],
    tips: 'Tăng gấp đôi tải trọng lên cơ mông lớn so với nâng hông hai chân, đồng thời sửa lệch lực hai bên mông.'
  },
  {
    id: 'h-int-9',
    name: 'Squat Bật Nhảy (Jump Squat)',
    enName: 'Explosive Bodyweight Jump Squat',
    env: 'home',
    level: 'intermediate',
    muscle: 'legs',
    muscleLabel: 'Đùi trước - Mông - Bắp chân & Sức bật',
    equipment: 'Không cần dụng cụ',
    sets: 4,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 74,
    videoId: 't_VFVXjnpdg',
    videoSource: 'The CaliFactory',
    steps: [
      'Đứng rộng bằng vai, mũi chân xoay nhẹ ra ngoài, hạ người vào tư thế Squat sâu tới khi đùi song song sàn.',
      'Thở ra mạnh, đánh tay ra sau và đạp bùng nổ cả hai bàn chân bật nhảy thẳng đứng lên cao nhất có thể.',
      'Duỗi thẳng hông và cổ chân trên không để kích hoạt tối đa cơ mông và bắp chân.',
      'Tiếp đất thật êm bằng nửa bàn chân trước rồi chuyển mượt xuống gót và trùng gối về ngay tư thế Squat kế tiếp.'
    ],
    tips: 'Luôn tiếp đất êm không phát ra tiếng động mạnh để hấp thụ xung lực bằng cơ đùi thay vì khớp gối.'
  },
  {
    id: 'h-adv-6',
    name: 'Gập Đùi Sau Trượt Sàn (Hamstring Curl)',
    enName: 'Floor Hamstring Slider Curl',
    env: 'home',
    level: 'advanced',
    muscle: 'legs',
    muscleLabel: 'Đùi sau chuyên sâu & Mông lớn',
    equipment: 'Khăn trơn / Tất trên sàn gỗ hoặc gạch',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 75,
    calories: 56,
    videoId: 'Z-xGkswpFFo',
    videoSource: 'FS46',
    steps: [
      'Nằm ngửa trên sàn trơn (mang tất hoặc kê khăn dưới hai gót chân), co hai gối và đẩy hông lên tư thế Glute Bridge.',
      'Giữ hông luôn nhấc cao khỏi sàn và siết bụng, hít vào từ từ trượt hai gót chân thẳng ra xa trong 3 giây.',
      'Khi hai chân gần duỗi thẳng hoàn toàn (đùi sau căng tối đa), thở ra dùng lực cơ đùi sau kéo mạnh hai gót chân trượt ngược về gần mông.',
      'Lặp lại liên tục không để mông chạm sàn; nếu mới tập có thể hạ mông sau khi trượt thẳng ra rồi kéo về.'
    ],
    tips: 'Bài tập cô lập cơ đùi sau (Hamstrings) hiệu quả bậc nhất tại nhà, tương đương máy Leg Curl ở phòng gym.'
  },
  {
    id: 'h-beg-9',
    name: 'Trượt Tường Mở Vai (Wall Angels)',
    enName: 'Scapular Wall Angels',
    env: 'home',
    level: 'beginner',
    muscle: 'shoulders',
    muscleLabel: 'Vai sau - Vai giữa - Chóp xoay vai',
    equipment: 'Bức tường phẳng',
    sets: 3,
    reps: '12 - 15 lần chậm',
    restSec: 45,
    calories: 24,
    videoId: 'ywYi4rBhRBQ',
    videoSource: 'Tangelo Health',
    steps: [
      'Đứng tựa lưng vào tường, hai chân bước cách tường khoảng 15 cm, hơi trùng gối và ép sát thắt lưng, vai, gáy vào tường.',
      'Đưa hai cánh tay lên tư thế chữ W (khuỷu tay 90°), cố gắng ép sát cả khuỷu tay và mu bàn tay vào mặt tường.',
      'Thở ra, trượt chậm hai cánh tay thẳng lên trên đầu tạo hình chữ Y nhưng vẫn giữ lưng dưới và mu bàn tay chạm tường.',
      'Hít vào, kéo chậm khuỷu tay xuống thấp tạo chữ W, cảm nhận cơ vai sau và cơ giữa lưng đang siết chặt.'
    ],
    tips: 'Khởi động và xây dựng nền tảng khớp vai cực kỳ an toàn cho người mới trước khi tập các bài đẩy vai nặng.'
  },
  {
    id: 'h-int-10',
    name: 'Plank Chạm Vai (Shoulder Taps)',
    enName: 'High Plank Shoulder Taps',
    env: 'home',
    level: 'intermediate',
    muscle: 'shoulders',
    muscleLabel: 'Vai trước - Cơ răng cưa - Core chống xoay',
    equipment: 'Thảm tập',
    sets: 4,
    reps: '20 lần (10 mỗi bên)',
    restSec: 60,
    calories: 48,
    videoId: '8rgurWd-PB8',
    videoSource: 'The Active Life',
    steps: [
      'Vào tư thế Plank cao (hai bàn tay ngay dưới vai), dang rộng hai chân hơn vai một chút để tăng độ vững.',
      'Đẩy mạnh vai trụ khỏi sàn (protraction), siết cứng bụng và mông để khóa chặt hông.',
      'Nhấc chậm tay phải lên chạm nhẹ vào vai trái trong 1 giây, tuyệt đối không để hông nghiêng hay xoay sang một bên.',
      'Đặt tay phải xuống có kiểm soát rồi đổi sang tay trái chạm vai phải.'
    ],
    tips: 'Càng di chuyển chậm và giữ hông bất động thì vai trụ và cơ bụng chéo chịu tải càng lớn.'
  },
  {
    id: 'h-int-11',
    name: 'Hít Đất Lượn Sóng Tập Vai (Hindu Push-Up)',
    enName: 'Hindu / Dive Bomber Push-Up',
    env: 'home',
    level: 'intermediate',
    muscle: 'shoulders',
    muscleLabel: 'Vai trước - Vai giữa - Ngực trên - Tay sau',
    equipment: 'Không cần dụng cụ',
    sets: 4,
    reps: '10 - 14 lần',
    restSec: 75,
    calories: 58,
    videoId: 'NPkIWXKZEYg',
    videoSource: 'Andrew Alinda',
    steps: [
      'Bắt đầu từ tư thế chữ V ngược (Downward Dog): hai tay rộng hơn vai, đẩy hông lên cao, lưng thẳng.',
      'Hít vào, gập khuỷu tay hạ đầu và ngực lướt sát mặt sàn tiến về phía trước (như đang chui qua một hàng rào thấp).',
      'Khi ngực vượt qua đường nối hai bàn tay, thở ra đẩy thẳng hai tay nâng ngực lên cao, mở vai ưỡn ngực (tư thế rắn hổ mang, đùi không chạm sàn).',
      'Siết bụng đẩy hông ngược lên cao trở lại tư thế chữ V ngược để hoàn thành 1 lần.'
    ],
    tips: 'Kết hợp cả lực đẩy vai theo phương dọc và đẩy ngực theo phương ngang, cực kỳ hiệu quả để phát triển vai tròn tại nhà.'
  },
  {
    id: 'h-adv-7',
    name: 'Hít Đất Trồng Chuối Tựa Tường (HSPU)',
    enName: 'Chest-to-Wall Handstand Push-Up',
    env: 'home',
    level: 'advanced',
    muscle: 'shoulders',
    muscleLabel: 'Toàn bộ Cơ Vai - Cầu vai trên - Tay sau',
    equipment: 'Tường phẳng & Đệm lót đầu (tùy chọn)',
    sets: 4,
    reps: '5 - 8 lần',
    restSec: 120,
    calories: 72,
    videoId: '7CZYUn_lYII',
    videoSource: 'Granosthenics',
    steps: [
      'Đặt hai tay rộng hơn vai cách tường khoảng 25–35 cm, bước hai chân ngược lên tường vào tư thế trồng chuối (bụng hướng vào tường hoặc lưng tựa tường).',
      'Siết cứng bụng, mông và khép thẳng hai chân tạo thành trục dọc vững chắc.',
      'Hít vào, hạ chậm đỉnh đầu xuống hướng về phía trước hai bàn tay (khuỷu tay khép góc 45°, không banh ngang) cho tới khi đầu chạm nhẹ thảm.',
      'Thở ra, dùng lực cơ vai và tay sau đẩy bùng nổ thân người thẳng đứng trở lại.'
    ],
    tips: 'Bài tập "vua" phát triển cơ vai tại nhà (tương đương đẩy tạ đòn qua đầu mức nặng). Người mới lên bài có thể kê thêm 1–2 gối dưới đầu để rút ngắn biên độ.'
  },

  // ================= PHÒNG GYM - CƠ BẢN =================
  {
    id: 'g-beg-1',
    name: 'Đẩy Ngực Ngang Với Thanh Đòn',
    enName: 'Barbell Bench Press',
    env: 'gym',
    level: 'beginner',
    muscle: 'chest',
    muscleLabel: 'Ngực giữa - Vai trước - Tay sau',
    equipment: 'Ghế phẳng & Thanh đòn Barbell',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 90,
    calories: 68,
    videoId: 'gRVjAtPip0Y',
    videoSource: 'Buff Dudes',
    steps: [
      'Nằm ngửa trên ghế phẳng, mắt nằm ngay dưới thanh đòn, hai chân đạp chắc xuống sàn.',
      'Ép hai xương bả vai lại và hạ vai xuống (Retract & Depress), tạo độ võng tự nhiên nhẹ ở lưng dưới.',
      'Cầm thanh đòn rộng hơn vai, nhấc thanh ra khỏi giá, hít sâu và hạ chậm thanh đòn về giữa ngực dưới (khuỷu tay góc 45 - 60 độ).',
      'Thở ra, đẩy mạnh thanh đòn lên theo quỹ đạo hơi chéo nhẹ về phía vai.'
    ],
    tips: 'Luôn dùng chốt khóa tạ và nhờ người đỡ (spotter) khi nâng mức tạ nặng.'
  },
  {
    id: 'g-beg-2',
    name: 'Đẩy Ngực Trên Với Tạ Đơn',
    enName: 'Incline Dumbbell Press',
    env: 'gym',
    level: 'beginner',
    muscle: 'chest',
    muscleLabel: 'Ngực trên & Vai trước',
    equipment: 'Ghế dốc 30° & Tạ đơn',
    sets: 3,
    reps: '10 - 12 lần',
    restSec: 75,
    calories: 56,
    videoId: 'wLrCih98i-w',
    videoSource: 'Your House Fitness',
    steps: [
      'Chỉnh ghế nghiêng khoảng 30 độ (không quá 45 độ để tránh vai trước gánh quá nhiều).',
      'Ngồi tựa lưng chắc chắn, ép bả vai, đẩy hai quả tạ đơn lên thẳng phía trên ngực.',
      'Hít vào, hạ chậm tạ xuống hai bên ngực trên, khuỷu tay hơi hướng về phía thân người.',
      'Thở ra, đẩy tạ lên trên và hướng nhẹ vào nhau (không đập hai quả tạ vào nhau).'
    ],
    tips: 'Cổ tay luôn giữ thẳng trục với cẳng tay, không bẻ ngược cổ tay ra sau.'
  },
  {
    id: 'g-beg-3',
    name: 'Kéo Xô Ngồi Máy Cáp',
    enName: 'Lat Pulldown',
    env: 'gym',
    level: 'beginner',
    muscle: 'back',
    muscleLabel: 'Xô & Lưng trên',
    equipment: 'Máy kéo xô Lat Pulldown',
    sets: 4,
    reps: '10 - 12 lần',
    restSec: 75,
    calories: 54,
    videoId: 'SALxEARiMkw',
    videoSource: 'ATHLEAN-X',
    steps: [
      'Chỉnh đệm đùi ép chặt vào chân, nắm thanh kéo rộng hơn vai khoảng 1.3 - 1.5 lần.',
      'Ngả nhẹ thân người ra sau khoảng 10 - 15 độ, ưỡn ngực lên.',
      'Thở ra, hạ vai xuống trước rồi kéo thanh đòn về phía xương đòn trên bằng cách kéo khuỷu tay xuống hông.',
      'Giữ siết lưng xô 1 giây rồi hít vào thả tạ lên từ từ cho đến khi duỗi căng xô.'
    ],
    tips: 'Hãy tưởng tượng hai bàn tay chỉ là cái móc, dùng khuỷu tay để kéo thay vì dùng tay trước.'
  },
  {
    id: 'g-beg-4',
    name: 'Chèo Cáp Ngồi Tập Lưng Giữa',
    enName: 'Seated Cable Row',
    env: 'gym',
    level: 'beginner',
    muscle: 'back',
    muscleLabel: 'Lưng giữa & Xô',
    equipment: 'Máy cáp & Tay cầm chữ V',
    sets: 3,
    reps: '10 - 12 lần',
    restSec: 75,
    calories: 52,
    videoId: 'vwHG9Jfu4sw',
    videoSource: 'Max Euceda',
    steps: [
      'Ngồi thẳng lưng, hai chân đặt vững lên bàn đạp, gối hơi trùng nhẹ.',
      'Nắm chắc tay cầm chữ V, kéo nhẹ người thẳng đứng để cáp căng.',
      'Thở ra, kéo tay cầm về phía bụng dưới, ép chặt hai xương bả vai vào giữa lưng.',
      'Hít vào, thả tay ra từ từ cho đến khi bả vai giãn hết biên độ nhưng không gù lưng dưới.'
    ],
    tips: 'Không đung đưa thân người qua lại để lấy đà.'
  },
  {
    id: 'g-beg-5',
    name: 'Đạp Đùi Máy 45 Độ',
    enName: '45° Leg Press',
    env: 'gym',
    level: 'beginner',
    muscle: 'legs',
    muscleLabel: 'Đùi trước & Mông',
    equipment: 'Máy Leg Press',
    sets: 4,
    reps: '10 - 15 lần',
    restSec: 90,
    calories: 72,
    videoId: 'vy6IKTKb5kc',
    videoSource: 'Elements Coaching',
    steps: [
      'Ngồi áp sát lưng và mông vào đệm ghế, hai tay nắm chặt tay cầm hai bên để cố định hông.',
      'Đặt hai bàn chân giữa bàn đạp rộng bằng vai, mở khóa an toàn.',
      'Hít vào, hạ tạ chậm có kiểm soát cho tới khi đùi gần chạm ngực (mông không được nhấc khỏi ghế).',
      'Thở ra, đạp mạnh qua giữa bàn chân đẩy tạ lên, KHÔNG khóa cứng khớp gối ở điểm cao nhất.'
    ],
    tips: 'Tuyệt đối không đặt tay lên đầu gối và không khóa thẳng gối (lockout) khi đẩy hết biên độ.'
  },
  {
    id: 'g-beg-6',
    name: 'Nâng Tạ Đơn Sang Ngang (Vai Giữa)',
    enName: 'Dumbbell Lateral Raise',
    env: 'gym',
    level: 'beginner',
    muscle: 'shoulders',
    muscleLabel: 'Vai giữa',
    equipment: 'Tạ đơn nhẹ - vừa',
    sets: 4,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 36,
    videoId: 'XPPfnSEATJA',
    videoSource: 'NASM',
    steps: [
      'Đứng thẳng, cầm hai quả tạ đơn hai bên đùi, khuỷu tay hơi gập nhẹ khoảng 15 độ.',
      'Hơi nghiêng thân người về trước rất nhẹ, giữ vai hạ thấp không nhún cầu vai.',
      'Thở ra, nâng tạ sang hai bên hơi chếch về trước (góc xương bả vai 30°) đến ngang tầm vai.',
      'Hít vào, hạ chậm tạ xuống trong 2 - 3 giây để cảm nhận tối đa cơ vai giữa.'
    ],
    tips: 'Chọn mức tạ vừa phải để tập chuẩn form; tạ quá nặng sẽ khiến cơ cầu vai gánh hết lực.'
  },
  {
    id: 'g-beg-7',
    name: 'Cuốn Tạ Đơn Tay Trước',
    enName: 'Dumbbell Bicep Curl',
    env: 'gym',
    level: 'beginner',
    muscle: 'arms',
    muscleLabel: 'Tay trước (Biceps)',
    equipment: 'Tạ đơn',
    sets: 3,
    reps: '10 - 12 lần',
    restSec: 60,
    calories: 34,
    videoId: 'uO_CNYidOw0',
    videoSource: 'LIVESTRONG',
    steps: [
      'Đứng thẳng, mở ngực, hai khuỷu tay cố định sát hai bên sườn, lòng bàn tay hướng về trước.',
      'Thở ra, gập khuỷu tay cuốn tạ lên cao và siết chặt bắp tay trước trong 1 giây.',
      'Hít vào, từ từ duỗi thẳng tay hạ tạ xuống có kiểm soát.',
      'Giữ phần cánh tay trên hoàn toàn bất động trong suốt bài tập.'
    ],
    tips: 'Không đung đưa lưng để vung tạ lên; kiểm soát pha hạ tạ chậm giúp cơ phát triển nhanh hơn.'
  },
  {
    id: 'g-beg-8',
    name: 'Kéo Cáp Dây Thừng Tay Sau',
    enName: 'Cable Rope Tricep Pushdown',
    env: 'gym',
    level: 'beginner',
    muscle: 'arms',
    muscleLabel: 'Tay sau (Triceps)',
    equipment: 'Máy cáp & Dây thừng',
    sets: 3,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 36,
    videoId: 'qHDrQglWgS4',
    videoSource: 'Buff Dudes Workouts',
    steps: [
      'Lắp dây thừng lên ròng rọc cao nhất, đứng hơi ngả thân về trước, ép sát hai khuỷu tay vào sườn.',
      'Thở ra, ấn dây thừng thẳng xuống dưới và tách nhẹ hai đầu dây sang hai bên ở điểm cuối.',
      'Siết chặt cơ tay sau 1 giây ở cuối động tác.',
      'Hít vào, cho cẳng tay nâng lên có kiểm soát tới góc 90 độ, khuỷu tay không di chuyển lên xuống.'
    ],
    tips: 'Khóa cố định vị trí khuỷu tay — mọi chuyển động chỉ diễn ra ở khớp khuỷu.'
  },

  // ================= PHÒNG GYM - TRUNG CẤP =================
  {
    id: 'g-int-1',
    name: 'Squat Gánh Thanh Đòn',
    enName: 'Barbell Back Squat',
    env: 'gym',
    level: 'intermediate',
    muscle: 'legs',
    muscleLabel: 'Đùi trước - Mông - Toàn thân',
    equipment: 'Khung Squat & Thanh đòn',
    sets: 4,
    reps: '6 - 10 lần',
    restSec: 120,
    calories: 92,
    videoId: '1oed-UmAxFs',
    videoSource: 'ScottHermanFitness',
    steps: [
      'Đặt thanh đòn vững chắc lên phần cơ cầu vai trên (không tì lên đốt sống cổ), hai chân rộng hơn vai nhẹ.',
      'Hít một hơi sâu vào bụng (Bracing) làm cứng vùng core trước khi bắt đầu hạ người.',
      'Đẩy hông nhẹ ra sau và gập gối hạ người xuống cho đến khi nếp hông thấp hơn đầu gối.',
      'Đạp mạnh cả bàn chân xuống sàn đẩy người đứng thẳng lên, thở ra khi vượt qua điểm khó nhất.'
    ],
    tips: 'Luôn lắp thanh chắn an toàn (safety pins) trong khung Squat khi tập nặng.'
  },
  {
    id: 'g-int-2',
    name: 'Romanian Deadlift (RDL)',
    enName: 'Barbell Romanian Deadlift',
    env: 'gym',
    level: 'intermediate',
    muscle: 'legs',
    muscleLabel: 'Đùi sau - Mông - Lưng dưới',
    equipment: 'Thanh đòn Barbell hoặc Tạ đơn',
    sets: 4,
    reps: '8 - 10 lần',
    restSec: 90,
    calories: 78,
    videoId: '5bJEigM5iVg',
    videoSource: 'Squat University',
    steps: [
      'Đứng thẳng cầm thanh đòn trước đùi, hai chân rộng bằng hông, đầu gối hơi trùng nhẹ cố định.',
      'Hít vào, siết chặt lưng và đẩy hông thẳng ra phía sau (Hip Hinge), thanh đòn trượt sát mặt trước đùi và ống đồng.',
      'Dừng lại khi cảm thấy đùi sau căng tối đa (thường ở khoảng giữa ống đồng), lưng luôn phẳng tuyệt đối.',
      'Thở ra, đẩy hông về phía trước siết mạnh cơ mông để trở về tư thế đứng thẳng.'
    ],
    tips: 'Đừng cố cúi sâu chạm đất bằng cách gù lưng; biên độ dừng ngay khi hông không đẩy lùi được nữa.'
  },
  {
    id: 'g-int-3',
    name: 'Gập Người Kéo Thanh Đòn',
    enName: 'Bent-Over Barbell Row',
    env: 'gym',
    level: 'intermediate',
    muscle: 'back',
    muscleLabel: 'Toàn bộ lưng & Lõi cơ thể',
    equipment: 'Thanh đòn Barbell',
    sets: 4,
    reps: '8 - 10 lần',
    restSec: 90,
    calories: 74,
    videoId: 'VTCIwF2l-Vc',
    videoSource: 'Clean Health',
    steps: [
      'Đứng hai chân rộng bằng vai, nắm thanh đòn rộng hơn vai nhẹ, gập hông nghiêng thân góc 45 độ.',
      'Giữ cột sống trung lập tuyệt đối, siết bụng, để thanh đòn treo tự nhiên dưới vai.',
      'Thở ra, kéo khuỷu tay ra sau đưa thanh đòn chạm vào vùng bụng dưới/rốn, ép chặt lưng.',
      'Hít vào, hạ thanh đòn chậm có kiểm soát xuống vị trí ban đầu.'
    ],
    tips: 'Giữ nguyên góc nghiêng của thân người trong suốt hiệp, không giật lưng đứng dậy theo đà.'
  },
  {
    id: 'g-int-4',
    name: 'Đứng Đẩy Vai Thanh Đòn',
    enName: 'Standing Overhead Press',
    env: 'gym',
    level: 'intermediate',
    muscle: 'shoulders',
    muscleLabel: 'Vai trước - Vai giữa - Tay sau',
    equipment: 'Thanh đòn Barbell',
    sets: 4,
    reps: '6 - 10 lần',
    restSec: 90,
    calories: 64,
    videoId: '7AsEOgn8Ygw',
    videoSource: 'BPI Sports',
    steps: [
      'Nhấc thanh đòn đặt trên vai trước (xương đòn), tay cầm rộng hơn vai một chút, cẳng tay vuông góc mặt đất.',
      'Siết chặt cơ mông và cơ bụng để khóa chặt thắt lưng không bị ưỡn.',
      'Hơi rụt cằm ra sau, thở ra đẩy thẳng thanh đòn lên qua đầu theo đường thẳng đứng.',
      'Khi thanh qua đỉnh đầu, đẩy nhẹ thân tiến lên dưới thanh đòn rồi hạ chậm về xương đòn.'
    ],
    tips: 'Siết mông tối đa là bí quyết giúp bảo vệ lưng dưới và đẩy tạ khỏe hơn rõ rệt.'
  },
  {
    id: 'g-int-5',
    name: 'Kéo Cáp Về Mặt (Vai Sau)',
    enName: 'Cable Face Pull',
    env: 'gym',
    level: 'intermediate',
    muscle: 'shoulders',
    muscleLabel: 'Vai sau & Xoay ngoài vai',
    equipment: 'Máy cáp & Dây thừng',
    sets: 3,
    reps: '15 - 20 lần',
    restSec: 60,
    calories: 34,
    videoId: 'wsICgrAFxrA',
    videoSource: 'Go Jegna',
    steps: [
      'Chỉnh ròng rọc ngang tầm trán/mắt, cầm hai đầu dây thừng sao cho ngón cái hướng về phía bạn.',
      'Lùi lại 2 bước cho cáp căng, đứng vững tư thế chân trước chân sau.',
      'Thở ra, kéo dây thừng về phía trán đồng thời tách rộng hai tay và xoay ngoài cổ tay hướng lên trần.',
      'Giữ 1 - 2 giây ở vị trí siết vai sau, sau đó hít vào thả chậm về vị trí ban đầu.'
    ],
    tempo: '2-1-1-1',
    rpe: 'RPE 8 (RIR 2)',
    tips: 'Bài tập vàng giúp cân bằng khớp vai, chữa gù lưng và phòng chấn thương khi tập đẩy ngực.'
  },
  {
    id: 'g-int-6',
    name: 'Ép Ngực Cáp Chéo (Cable Fly)',
    enName: 'High-to-Low Cable Chest Fly',
    env: 'gym',
    level: 'intermediate',
    muscle: 'chest',
    muscleLabel: 'Ngực giữa & Ngực dưới',
    equipment: 'Khung cáp đôi',
    sets: 4,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 44,
    videoId: 'Iwe6AmxVf7o',
    videoSource: 'ScottHermanFitness',
    steps: [
      'Đặt hai ròng rọc ở mức cao trên đầu, nắm hai tay cầm và bước tới trước 1 bước ở tư thế chân trước chân sau.',
      'Đổ nhẹ thân người về trước 15 độ, ưỡn ngực, mở rộng hai cánh tay sang ngang với khuỷu tay hơi cong cố định (góc 15–20°).',
      'Thở ra, khép hai cánh tay theo hình vòng cung xuống trước bụng dưới, siết chặt khe ngực trong 1 giây.',
      'Hít vào, mở chậm tay ra sau trong 3 giây cho tới khi cảm nhận cơ ngực giãn căng hoàn toàn.'
    ],
    tempo: '3-1-1-1',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Giữ nguyên góc khuỷu tay suốt hiệp (như đang ôm một thân cây lớn), tránh gập tay thành động tác đẩy.'
  },
  {
    id: 'g-int-7',
    name: 'Chèo Tạ Đơn Một Tay Tựa Ghế',
    enName: 'Single-Arm Dumbbell Row',
    env: 'gym',
    level: 'intermediate',
    muscle: 'back',
    muscleLabel: 'Cơ Xô & Lưng giữa từng bên',
    equipment: 'Ghế phẳng & Tạ đơn',
    sets: 4,
    reps: '8 - 12 lần / bên',
    restSec: 75,
    calories: 58,
    videoId: 'dFzUjzfih7k',
    videoSource: 'Max Euceda',
    steps: [
      'Đặt một tay và gối cùng bên lên ghế phẳng (hoặc chống 1 tay lên ghế, hai chân đứng vững), lưng giữ song song mặt sàn.',
      'Tay còn lại cầm tạ đơn thả lỏng thẳng xuống để cơ xô giãn hết biên độ nhưng không xoay vặn cột sống.',
      'Thở ra, kéo khuỷu tay theo đường vòng cung hướng về phía hông (không kéo thẳng lên vai).',
      'Siết chặt xô 1 giây ở đỉnh động tác, sau đó hít vào hạ chậm tạ trong 2–3 giây.'
    ],
    tempo: '3-0-1-1',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Tập trung kéo về hông để nhấn sâu vào cơ xô; khắc phục hiệu quả tình trạng lệch cơ lưng hai bên.'
  },
  {
    id: 'g-int-8',
    name: 'Ngồi Đẩy Vai Tạ Đơn',
    enName: 'Seated Dumbbell Shoulder Press',
    env: 'gym',
    level: 'intermediate',
    muscle: 'shoulders',
    muscleLabel: 'Vai trước - Vai giữa - Tay sau',
    equipment: 'Ghế tựa dốc 80° & Tạ đơn',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 90,
    calories: 56,
    videoId: 'ouJ6RqYYmE8',
    videoSource: 'Leo Fanner',
    steps: [
      'Chỉnh lưng ghế hơi ngả nhẹ 80–85° (thoải mái hơn góc 90° thẳng đứng), đạp chắc hai chân xuống sàn.',
      'Nâng hai quả tạ đơn ngang tai, đưa khuỷu tay hơi chếch về phía trước thân khoảng 30° (mặt phẳng xương bả vai).',
      'Thở ra, đẩy mạnh hai quả tạ thẳng lên qua đầu tới gần thẳng tay (không đập tạ vào nhau).',
      'Hít vào, hạ chậm tạ xuống ngang tai có kiểm soát, không để lưng dưới rời khỏi đệm ghế.'
    ],
    tempo: '3-0-1-0',
    rpe: 'RPE 8 (RIR 2)',
    tips: 'Tránh banh khuỷu tay ngang hẳn 90° sang hai bên để bảo vệ chóp xoay khớp vai khi lên tạ nặng.'
  },
  {
    id: 'g-int-9',
    name: 'Đẩy Hông Thanh Đòn (Hip Thrust)',
    enName: 'Barbell Hip Thrust',
    env: 'gym',
    level: 'intermediate',
    muscle: 'legs',
    muscleLabel: 'Mông lớn & Đùi sau',
    equipment: 'Ghế tựa, Thanh đòn & Đệm bọc thanh',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 90,
    calories: 70,
    videoId: 'pF17m_CXfL0',
    videoSource: 'Runna',
    steps: [
      'Tựa phần dưới xương bả vai lên cạnh ghế cố định, bọc đệm mút vào thanh đòn đặt ngay nếp gấp hông.',
      'Đặt hai bàn chân rộng bằng vai sao cho khi đẩy hông lên cao nhất, ống đồng vuông góc 90° với mặt sàn.',
      'Thu cằm nhìn về phía trước, siết bụng, thở ra đạp mạnh gót chân đẩy hông lên tạo đường thẳng từ vai đến gối.',
      'Siết chặt cơ mông 1–2 giây ở đỉnh động tác rồi hít vào hạ hông xuống chậm có kiểm soát.'
    ],
    tempo: '2-0-1-2',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Không ngửa đầu ra sau và không ưỡn võng lưng dưới; giữ xương sườn ép xuống (ribcage down) suốt hiệp.'
  },
  {
    id: 'g-int-10',
    name: 'Cuốn Tạ Thanh Đòn EZ',
    enName: 'EZ-Bar Bicep Curl',
    env: 'gym',
    level: 'intermediate',
    muscle: 'arms',
    muscleLabel: 'Tay trước (Biceps) & Cẳng tay',
    equipment: 'Thanh đòn cong EZ',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 60,
    calories: 40,
    videoId: '6oUSGAUHRB8',
    videoSource: 'Dr. Allan Bacon',
    steps: [
      'Đứng thẳng vững chắc, nắm thanh đòn EZ ở góc cong tự nhiên giúp giảm áp lực lên cổ tay.',
      'Ép nhẹ khuỷu tay sát sườn, ưỡn ngực và khóa chặt phần thân trên.',
      'Thở ra, cuốn thanh đòn lên ngang ngực trên, siết mạnh bắp tay trước trong 1 giây.',
      'Hít vào, kiểm soát pha hạ tạ chậm trong 3 giây tới khi tay duỗi gần thẳng hoàn toàn.'
    ],
    tempo: '3-0-1-1',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Thanh EZ cho phép gánh mức tạ lớn hơn tạ đơn mà vẫn êm cổ tay; tuyệt đối không vung lưng lấy đà.'
  },
  {
    id: 'g-int-11',
    name: 'Nằm Đẩy Tạ Tay Sau (Skull Crusher)',
    enName: 'EZ-Bar / Dumbbell Skull Crusher',
    env: 'gym',
    level: 'intermediate',
    muscle: 'arms',
    muscleLabel: 'Đầu dài cơ Tay sau (Triceps)',
    equipment: 'Ghế phẳng & Thanh EZ hoặc Tạ đơn',
    sets: 4,
    reps: '10 - 12 lần',
    restSec: 75,
    calories: 42,
    videoId: 'gfb0w2d3-pU',
    videoSource: 'Fit Father Project',
    steps: [
      'Nằm ngửa trên ghế phẳng, đẩy thanh EZ lên thẳng trên ngực rồi hơi nghiêng cánh tay về phía sau đầu khoảng 15° để giữ lực căng liên tục.',
      'Khóa cố định hai khuỷu tay hướng lên trần, không để khuỷu tay mở loe sang hai bên.',
      'Hít vào, gập khuỷu tay hạ chậm thanh tạ xuống ngay phía trên trán hoặc qua đỉnh đầu để kéo giãn sâu đầu dài tay sau.',
      'Thở ra, duỗi mạnh khuỷu tay đẩy thanh tạ về vị trí ban đầu và siết tay sau.'
    ],
    tempo: '3-1-1-0',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Khởi động kỹ khớp khuỷu bằng 1 hiệp kéo cáp nhẹ trước khi tập Skull Crusher để tránh đau khuỷu tay.'
  },
  {
    id: 'g-int-12',
    name: 'Gập Bụng Quỳ Kéo Cáp',
    enName: 'Kneeling Cable Crunch',
    env: 'gym',
    level: 'intermediate',
    muscle: 'core',
    muscleLabel: 'Cơ bụng 6 múi (Rectus Abdominis)',
    equipment: 'Máy cáp cao & Dây thừng',
    sets: 4,
    reps: '12 - 15 lần',
    restSec: 60,
    calories: 46,
    videoId: 'aBd6T01PBqw',
    videoSource: 'Colossus Fitness',
    steps: [
      'Quỳ gối trên thảm trước máy cáp cao, nắm hai đầu dây thừng áp sát hai bên thái dương/vai (khóa chặt vị trí tay).',
      'Giữ cố định hông và đùi thẳng đứng (không ngồi tụt mông về gót chân).',
      'Thở hết hơi ra, cuộn tròn cột sống lưng trên gập bụng đưa khuỷu tay hướng về phía đùi/rốn.',
      'Siết chặt múi bụng 1 giây ở điểm gập sâu nhất, sau đó hít vào từ từ duỗi thẳng cột sống lên.'
    ],
    tempo: '2-0-1-1',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Đây là bài tập bụng tốt nhất để tăng tiến mức tạ giúp múi bụng dày và sắc nét hơn.'
  },

  // ================= PHÒNG GYM - NÂNG CAO =================
  {
    id: 'g-adv-1',
    name: 'Deadlift Truyền Thống',
    enName: 'Conventional Barbell Deadlift',
    env: 'gym',
    level: 'advanced',
    muscle: 'back',
    muscleLabel: 'Chuỗi cơ sau & Toàn thân',
    equipment: 'Thanh đòn Barbell & Tạ bánh',
    sets: 4,
    reps: '5 - 6 lần',
    restSec: 150,
    calories: 105,
    videoId: 'XxWcirHIwVo',
    videoSource: 'Jeremy Ethier',
    steps: [
      'Đứng sao cho thanh đòn nằm đúng trên điểm giữa bàn chân, hai chân rộng bằng hông.',
      'Cúi gập người nắm thanh đòn ngay ngoài cẳng chân, hạ hông tới khi ống đồng chạm nhẹ thanh đòn.',
      'Kéo căng slack (độ rơ thanh đòn), ép nách siết chặt cơ xô, ưỡn ngực giữ lưng phẳng hoàn toàn.',
      'Hít sâu nín hơi (Valsalva), đạp mạnh chân xuống sàn nhấc tạ lên sát chân cho tới khi đứng thẳng siết mông.'
    ],
    tempo: '2-1-1-0',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Không giật tạ đột ngột từ sàn và tuyệt đối không để lưng dưới cong tròn. Dùng đai lưng khi kéo >80% 1RM.'
  },
  {
    id: 'g-adv-2',
    name: 'Lên Xà Đơn Chuẩn Kỹ Thuật (Có Thể Đeo Tạ)',
    enName: 'Strict / Weighted Pull-Up',
    env: 'gym',
    level: 'advanced',
    muscle: 'back',
    muscleLabel: 'Xô - Lưng trên - Tay trước',
    equipment: 'Xà đơn & Đai treo tạ (tùy chọn)',
    sets: 4,
    reps: '6 - 10 lần',
    restSec: 120,
    calories: 68,
    videoId: 'oXWYJFZvRzM',
    videoSource: 'PractiCali Calisthenics',
    steps: [
      'Treo người tự nhiên trên xà, hai tay nắm úp rộng hơn vai một chút.',
      'Kéo hai vai hạ xuống (Scapular depression) để kích hoạt cơ xô trước khi gập tay.',
      'Thở ra, kéo mạnh ngực hướng lên chạm xà, cằm vượt qua thanh xà.',
      'Hít vào, hạ thân người chậm có kiểm soát trong 2 - 3 giây xuống thẳng tay hoàn toàn.'
    ],
    tempo: '3-0-1-1',
    rpe: 'RPE 9 (RIR 1)',
    tips: 'Tránh lắc người lấy đà (kipping). Khi đã kéo chuẩn 12 rep, hãy đeo thêm đai treo tạ 5–15 kg để tiếp tục tăng tiến.'
  },
  {
    id: 'g-adv-3',
    name: 'Chống Đẩy Xà Kép (Weighted Dips)',
    enName: 'Parallel Bar Dips',
    env: 'gym',
    level: 'advanced',
    muscle: 'chest',
    muscleLabel: 'Ngực dưới - Vai trước - Tay sau',
    equipment: 'Xà kép & Đai treo tạ (tùy chọn)',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 90,
    calories: 66,
    videoId: 'gEUA5w61CCk',
    videoSource: 'Tigo Mauritz',
    steps: [
      'Chống thẳng hai tay lên thanh xà kép, nhấn vai xuống và siết bụng ổn định thân người.',
      'Hơi đổ người về phía trước khoảng 20 - 30 độ nếu muốn nhấn vào cơ ngực dưới (giữ thẳng đứng để nhấn tay sau).',
      'Hít vào, từ từ hạ người xuống cho đến khi cánh tay trên song song với sàn (dừng 1 giây ở đáy).',
      'Thở ra, đẩy mạnh người lên trở lại tư thế thẳng tay.'
    ],
    tempo: '3-1-1-0',
    rpe: 'RPE 9 (RIR 1)',
    tips: 'Kiểm soát biên độ hạ xuống vừa khớp độ linh hoạt của vai để tránh đau khớp vai.'
  },
  {
    id: 'g-adv-4',
    name: 'Treo Xà Nâng Chân Thẳng',
    enName: 'Hanging Straight Leg Raise',
    env: 'gym',
    level: 'advanced',
    muscle: 'core',
    muscleLabel: 'Bụng dưới & Core sâu',
    equipment: 'Xà đơn',
    sets: 4,
    reps: '10 - 15 lần',
    restSec: 75,
    calories: 55,
    videoId: 'rbOJSK07AGA',
    videoSource: 'Runna',
    steps: [
      'Treo thẳng người trên xà đơn, hai tay rộng bằng vai, siết nhẹ cơ xô để thân không đung đưa.',
      'Thở ra, duỗi thẳng hai chân nâng lên cao ít nhất ngang hông (90 độ) và cuộn xương chậu hướng lên trần.',
      'Dừng 1 giây ở điểm cao nhất siết chặt cơ bụng dưới.',
      'Hít vào, hạ chậm hai chân xuống có kiểm soát mà không để thân bị lắc.'
    ],
    tempo: '2-0-1-1',
    rpe: 'RPE 9 (RIR 1)',
    tips: 'Chìa khóa nằm ở việc CUỘN XƯƠNG CHẬU lên cao chứ không chỉ nhấc chân bằng cơ gập hông.'
  },
  {
    id: 'g-adv-5',
    name: 'Đẩy Ngực Dốc Lên Thanh Đòn',
    enName: 'Incline Barbell Bench Press',
    env: 'gym',
    level: 'advanced',
    muscle: 'chest',
    muscleLabel: 'Ngực trên dày & Vai trước',
    equipment: 'Ghế dốc 30° & Thanh đòn Barbell',
    sets: 4,
    reps: '6 - 8 lần',
    restSec: 120,
    calories: 76,
    videoId: 'SrqOu55lrYU',
    videoSource: 'ScottHermanFitness',
    steps: [
      'Thiết lập ghế dốc 30°, ép chặt xương bả vai xuống đệm, hai bàn chân đạp tạo lực đẩy (Leg Drive) vững chắc.',
      'Cầm thanh đòn rộng hơn vai, nhấc thanh ra khỏi giá đặt thẳng trục trên xương đòn.',
      'Hít sâu, hạ chậm thanh đòn trong 3 giây chạm nhẹ vào phần ngực trên (dưới xương đòn 3–4 cm), khuỷu tay khép góc 45–60°.',
      'Dừng nhẹ 0.5–1 giây (Paused Rep) để triệt tiêu đà bật, thở ra đẩy bùng nổ thanh đòn lên thẳng.'
    ],
    tempo: '3-1-1-0',
    rpe: 'RPE 8.5 - 9 (RIR 1)',
    tips: 'Góc ghế 30° là tỷ lệ vàng để nhấn tối đa cơ ngực trên; ghế quá dốc (>45°) sẽ chuyển tải sang vai trước.'
  },
  {
    id: 'g-adv-6',
    name: 'Squat Thanh Đòn Phía Trước (Front Squat)',
    enName: 'Barbell Front Squat',
    env: 'gym',
    level: 'advanced',
    muscle: 'legs',
    muscleLabel: 'Đùi trước (Quads) & Core cực mạnh',
    equipment: 'Khung Squat & Thanh đòn Barbell',
    sets: 4,
    reps: '6 - 8 lần',
    restSec: 150,
    calories: 96,
    videoId: 'tCS4p5lS5rk',
    videoSource: 'Runna',
    steps: [
      'Đặt thanh đòn lên giá vai trước (Front Rack) bằng kiểu Clean Grip hoặc bắt chéo tay, luôn đẩy cao hai khuỷu tay song song mặt sàn.',
      'Đứng rộng bằng vai, hít sâu nén chặt ổ bụng (Bracing), giữ ngực ưỡn thẳng đứng tối đa.',
      'Hạ sâu người thẳng đứng xuống (đầu gối tiến tự nhiên qua mũi chân), giữ khuỷu tay không bị sụp xuống.',
      'Đạp mạnh qua cả bàn chân đẩy người đứng thẳng dậy, thở ra khi vượt điểm kẹt.'
    ],
    tempo: '3-1-1-0',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Đòi hỏi độ linh hoạt cổ chân và lưng trên cao; có thể kê gót chân lên bánh tạ mỏng 1.25 kg để ngồi sâu chuẩn hơn.'
  },
  {
    id: 'g-adv-7',
    name: 'Chèo Thanh Đòn Chữ T (T-Bar Row)',
    enName: 'T-Bar Row',
    env: 'gym',
    level: 'advanced',
    muscle: 'back',
    muscleLabel: 'Độ dày lưng giữa - Xô - Cầu vai giữa',
    equipment: 'Máy T-Bar Row hoặc Landmine + Tay cầm V',
    sets: 4,
    reps: '8 - 10 lần',
    restSec: 105,
    calories: 80,
    videoId: 'TZfFY_5VyWQ',
    videoSource: 'X-Ray Muscles',
    steps: [
      'Đứng hai chân kẹp hai bên thanh đòn (hoặc tựa ngực lên máy T-Bar), gập hông 45° giữ lưng thẳng tuyệt đối.',
      'Nắm chắc tay cầm chữ V, dùng bánh tạ 10–15 kg thay vì bánh 20 kg to để tăng tối đa biên độ kéo.',
      'Thở ra, kéo khuỷu tay ra sau sát thân đưa tay cầm chạm phần ngực dưới/bụng trên, ép chặt hai xương bả vai.',
      'Hít vào, thả tạ chậm trong 3 giây cho bả vai mở giãn hết cỡ nhưng không để gù lưng dưới.'
    ],
    tempo: '3-0-1-1',
    rpe: 'RPE 9 (RIR 1)',
    tips: 'Nên dùng dây kéo (Straps) ở hiệp nặng để tập trung 100% lực vào lưng thay vì mỏi cẳng tay sớm.'
  },
  {
    id: 'g-adv-8',
    name: 'Đẩy Vai Xoay Arnold',
    enName: 'Seated Arnold Dumbbell Press',
    env: 'gym',
    level: 'advanced',
    muscle: 'shoulders',
    muscleLabel: 'Toàn diện 3 bó cơ Vai (Trước - Giữa - Sau)',
    equipment: 'Ghế tựa & Tạ đơn',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 90,
    calories: 60,
    videoId: '6Z15_WdXmVw',
    videoSource: 'Buff Dudes',
    steps: [
      'Ngồi thẳng lưng trên ghế tựa, giữ hai quả tạ đơn trước mặt ngang cằm, lòng bàn tay hướng về phía mặt (như cuối động tác cuốn tay trước).',
      'Thở ra, vừa mở rộng khuỷu tay sang hai bên vừa xoay mượt mà cổ tay 180° để lòng bàn tay hướng ra trước khi đẩy thẳng lên qua đầu.',
      'Kiểm soát không khóa cứng khuỷu tay ở đỉnh động tác, giữ cơ vai luôn căng (Time Under Tension cao).',
      'Hít vào, hạ chậm tạ xuống đồng thời xoay ngược cổ tay đưa tạ khép về trước mặt.'
    ],
    tempo: '3-0-1-0',
    rpe: 'RPE 8.5 - 9 (RIR 1)',
    tips: 'Thời gian chịu tải lâu hơn đẩy vai thường — hãy bắt đầu nhẹ hơn 15–20% so với mức đẩy vai tạ đơn thông thường.'
  },
  {
    id: 'g-adv-9',
    name: 'Sumo Deadlift',
    enName: 'Barbell Sumo Deadlift',
    env: 'gym',
    level: 'advanced',
    muscle: 'legs',
    muscleLabel: 'Đùi trong - Mông - Đùi trước - Lưng',
    equipment: 'Thanh đòn Barbell & Tạ bánh',
    sets: 4,
    reps: '4 - 6 lần',
    restSec: 150,
    calories: 102,
    videoId: '1ltxpKdXkG4',
    videoSource: 'Runna',
    steps: [
      'Đứng rộng chân hơn vai nhiều (mũi chân xoay ngoài 35–45°), ống đồng gần như thẳng đứng sát thanh đòn.',
      'Hai tay duỗi thẳng nằm BÊN TRONG hai gối nắm thanh đòn (cầm thuận hoặc xen kẽ / Hook Grip).',
      'Mở rộng hai đầu gối sang hai bên, đẩy hông sát thanh đòn, ưỡn ngực giữ thân người thẳng đứng hơn Deadlift thường.',
      'Hít sâu nén bụng, kéo căng độ rơ thanh đòn rồi "tách sàn" bằng hai chân cho tới khi khóa hông thẳng đứng.'
    ],
    tempo: '2-1-1-0',
    rpe: 'RPE 8.5 (RIR 1-2)',
    tips: 'Giảm áp lực cắt lên lưng dưới so với Deadlift truyền thống và kích hoạt cực mạnh cơ mông cùng đùi trong.'
  },
  {
    id: 'g-adv-10',
    name: 'Nằm Ghế Dốc Cuốn Tạ Tay Trước',
    enName: 'Incline Dumbbell Bicep Curl',
    env: 'gym',
    level: 'advanced',
    muscle: 'arms',
    muscleLabel: 'Đầu dài Biceps (Tạo đỉnh bắp tay)',
    equipment: 'Ghế dốc 45° - 60° & Tạ đơn',
    sets: 4,
    reps: '10 - 12 lần',
    restSec: 60,
    calories: 40,
    videoId: 'olNHwhDFNiY',
    videoSource: 'Dr. Allan Bacon',
    steps: [
      'Chỉnh ghế nghiêng 45–60°, ngả lưng và đầu tựa hẳn lên ghế, thả thẳng hai cánh tay buông thõng phía SAU thân người.',
      'Giữ hai khuỷu tay cố định hướng xuống sàn (không đẩy khuỷu tay tiến về phía trước khi cuốn).',
      'Thở ra, cuốn tạ lên và xoay ngửa cổ tay (supination) siết căng bắp tay trước 1 giây ở đỉnh.',
      'Hít vào, hạ cực chậm trong 3 giây tới khi cánh tay duỗi hoàn toàn để tận dụng lực kéo giãn sâu (Stretch-Mediated Hypertrophy).'
    ],
    tempo: '3-1-1-1',
    rpe: 'RPE 9 - 9.5 (Áp dụng Drop-set hiệp cuối)',
    tips: 'Kỹ thuật kéo giãn sâu đầu dài cơ nhị đầu giúp bắp tay dài và đầy đặn; hiệp cuối có thể hạ 25% tạ làm Drop-set.'
  },
  {
    id: 'g-adv-11',
    name: 'Trượt Bánh Xe Tập Bụng (Ab Wheel Rollout)',
    enName: 'Ab Wheel Rollout',
    env: 'gym',
    level: 'advanced',
    muscle: 'core',
    muscleLabel: 'Toàn bộ Core sâu - Cơ bụng - Cơ xô',
    equipment: 'Con lăn tập bụng & Thảm lót gối',
    sets: 4,
    reps: '8 - 12 lần',
    restSec: 75,
    calories: 58,
    videoId: 'CxS10wcWq2s',
    videoSource: 'Citizen Athletics',
    steps: [
      'Quỳ trên thảm, cầm chắc tay cầm bánh xe thẳng dưới vai, cuộn xương chậu (Hollow Body — hơi cong nhẹ lưng trên, siết chặt mông và bụng).',
      'Hít vào, đẩy hông và tay tiến đồng thời về phía trước thật chậm và có kiểm soát.',
      'Vươn xa nhất có thể nhưng DỪNG NGAY trước khi thắt lưng có dấu hiệu võng xuống.',
      'Thở ra, dùng lực cơ bụng và cơ xô cuộn kéo bánh xe trở về tư thế ban đầu.'
    ],
    tempo: '3-1-1-0',
    rpe: 'RPE 8.5 - 9',
    tips: 'Tuyệt đối không để võng lưng dưới. Khi đã làm thuần thục 3×15 trên gối, có thể tiến lên biến thể đứng (Standing Rollout).'
  }
];

// Phân tích chi tiết nhóm cơ tác động cho toàn bộ 58 bài tập (Tại nhà + Phòng Gym)
window.EXERCISE_MUSCLE_MAP = {
  // ===== TẠI NHÀ =====
  'h-beg-1': {
    primary: ['Cơ ngực lớn (Pectoralis Major)', 'Ngực dưới (khi kê cao tay)'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Tay sau (Triceps)', 'Cơ bụng (Core)'],
    role: 'Vào chủ yếu cơ ngực lớn khi đẩy thân người lên; tay sau và vai trước hỗ trợ mở thẳng khuỷu tay, cơ bụng giữ thẳng cột sống.'
  },
  'h-beg-2': {
    primary: ['Đùi trước (Quadriceps)', 'Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Đùi sau (Hamstrings)', 'Đùi trong (Adductors)', 'Lưng dưới & Core'],
    role: 'Tác động mạnh nhất vào 4 bó cơ đùi trước khi duỗi gối và cơ mông lớn khi đẩy hông đứng thẳng lên.'
  },
  'h-beg-3': {
    primary: ['Cơ bụng ngang sâu (Transverse Abdominis)', 'Cơ bụng 6 múi (Rectus Abdominis)'],
    secondary: ['Liên sườn (Obliques)', 'Vai trước', 'Cơ mông & Đùi trước'],
    role: 'Gồng tĩnh (Isometric) siết chặt toàn bộ thành bụng sâu giúp ổn định cột sống và chống võng lưng dưới.'
  },
  'h-beg-4': {
    primary: ['Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Đùi sau (Hamstrings)', 'Lưng dưới (Erector Spinae)', 'Core'],
    role: 'Cô lập động tác duỗi hông giúp đánh thức và làm đầy cơ mông lớn, đồng thời giảm áp lực cho khớp gối.'
  },
  'h-beg-5': {
    primary: ['Đùi trước (Quadriceps)', 'Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Đùi sau (Hamstrings)', 'Mông nhỡ (Gluteus Medius)', 'Bắp chân'],
    role: 'Tập từng chân độc lập giúp phát triển cân đối đùi trước và mông, đồng thời kích hoạt cơ mông nhỡ giữ thăng bằng hông.'
  },
  'h-int-1': {
    primary: ['Ngực giữa (Mid Pectoralis Major)', 'Ngực ngoài'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Tay sau (Triceps)', 'Cơ răng cưa (Serratus Anterior)'],
    role: 'Tác động toàn diện vào cơ ngực giữa và ngoài; khuỷu tay khép góc 45° giúp dồn lực tối đa vào ngực thay vì khớp vai.'
  },
  'h-int-2': {
    primary: ['Cơ bụng dưới (Lower Rectus Abdominis)', 'Cơ gập hông (Hip Flexors)'],
    secondary: ['Vai trước', 'Đùi trước', 'Hệ tim mạch (Cardio)'],
    role: 'Vừa đốt nhịp tim cao vừa buộc cơ bụng dưới và cơ vai trụ siết liên tục để giữ hông ổn định.'
  },
  'h-int-3': {
    primary: ['Cơ liên sườn (Internal & External Obliques)', 'Cơ bụng 6 múi (Rectus Abdominis)'],
    secondary: ['Cơ gập hông (Hip Flexors)', 'Cơ bụng sâu'],
    role: 'Chuyển động xoay thân có kiểm soát giúp cắt nét hai bên eo (cơ liên sườn) và toàn bộ dải bụng trên – dưới.'
  },
  'h-int-4': {
    primary: ['Cơ tay sau (Triceps Brachii — cả 3 đầu)'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Ngực dưới'],
    role: 'Tập trung áp lực trực tiếp vào cơ tay sau khi duỗi thẳng khuỷu tay nâng trọng lượng thân người.'
  },
  'h-int-5': {
    primary: ['Tay sau (Triceps Brachii)', 'Ngực trong (Inner Pectoralis)'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Core'],
    role: 'Khoảng cách tay hẹp chuyển phần lớn tải trọng vào cơ tay sau và bó sợi cơ vùng khe ngực trong.'
  },
  'h-adv-1': {
    primary: ['Vai trước (Anterior Deltoid)', 'Vai giữa (Lateral Deltoid)'],
    secondary: ['Tay sau (Triceps)', 'Ngực trên', 'Cầu vai trên (Upper Traps)'],
    role: 'Góc thân chữ V ngược biến động tác hít đất ngang thành đẩy vai theo phương dọc, đánh mạnh vào vai trước và vai giữa.'
  },
  'h-adv-2': {
    primary: ['Đùi trước & Mông', 'Ngực & Vai', 'Hệ tim mạch toàn thân'],
    secondary: ['Bụng (Core)', 'Bắp chân (Calves)', 'Tay sau'],
    role: 'Bài tập đa khớp toàn thân cường độ cao, kích hoạt đồng thời nhóm đẩy thân trên, cơ bật nhảy thân dưới và đốt mỡ tối đa.'
  },
  'h-adv-3': {
    primary: ['Đùi trước chân trụ (Quadriceps)', 'Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Đùi sau (Hamstrings)', 'Mông nhỡ (Gluteus Medius)', 'Core'],
    role: 'Dồn gần 90% trọng lượng lên một chân giúp kéo giãn sâu và xây dựng cơ mông lớn – đùi trước dày khỏe.'
  },
  'h-adv-4': {
    primary: ['Đùi trước (Quadriceps)', 'Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Đùi sau', 'Mông nhỡ giữ thăng bằng', 'Cơ gập hông & Cổ chân'],
    role: 'Tải trọng cực cao lên toàn bộ cơ đùi trước và mông của chân trụ kèm yêu cầu thăng bằng và linh hoạt khớp cổ chân.'
  },
  'h-beg-6': {
    primary: ['Cơ dựng sống lưng dưới (Erector Spinae)', 'Cơ mông lớn (Glutes)'],
    secondary: ['Lưng giữa (Rhomboids)', 'Đùi sau (Hamstrings)', 'Vai sau'],
    role: 'Tăng sức mạnh chuỗi cơ sau, đặc biệt là cơ dựng sống lưng dưới giúp bảo vệ cột sống và cải thiện tư thế.'
  },
  'h-beg-7': {
    primary: ['Cơ xô (Latissimus Dorsi)', 'Lưng giữa (Mid Traps & Rhomboids)'],
    secondary: ['Vai sau (Rear Deltoid)', 'Chóp xoay vai (Rotator Cuff)', 'Lưng dưới'],
    role: 'Kéo hoạt hóa xương bả vai theo toàn biên độ khớp vai, giúp đánh thức cơ xô, lưng trên và vai sau mà không cần tạ.'
  },
  'h-int-6': {
    primary: ['Cơ lưng giữa (Rhomboids & Mid Traps)', 'Cơ xô (Latissimus Dorsi)'],
    secondary: ['Vai sau (Rear Deltoid)', 'Tay trước (Biceps)', 'Cẳng tay & Core'],
    role: 'Chuyển động kéo ngang trọng lượng cơ thể giúp làm dày lưng giữa, mở rộng cơ xô và tăng lực kéo tay trước.'
  },
  'h-int-7': {
    primary: ['Cơ cầu vai giữa & dưới (Mid & Lower Traps)', 'Cơ trám lưng giữa (Rhomboids)', 'Vai sau (Rear Deltoid)'],
    secondary: ['Cơ xô (pha chữ W)', 'Lưng dưới', 'Chóp xoay vai'],
    role: 'Chữ Y đánh vào cầu vai dưới, chữ T đánh vào lưng giữa – vai sau, chữ W siết sâu cơ trám và cơ xô trên.'
  },
  'h-adv-5': {
    primary: ['Cơ xô dưới & toàn bộ Xô (Latissimus Dorsi)', 'Tay trước (Biceps Brachii)'],
    secondary: ['Lưng giữa (Rhomboids)', 'Cẳng tay (Forearms)', 'Cơ bụng (Core)'],
    role: 'Tư thế nắm ngửa tay giúp biên độ kéo giãn cơ xô dài nhất và tác động cực mạnh đồng thời vào cơ xô lẫn bắp tay trước.'
  },
  'h-beg-8': {
    primary: ['Cơ đùi trong (Adductors)', 'Mông nhỡ & Mông lớn (Gluteus Medius & Maximus)'],
    secondary: ['Đùi trước (Quadriceps)', 'Đùi sau (Hamstrings)'],
    role: 'Chuyển động sang mặt phẳng ngang giúp làm săn chắc mặt đùi trong, bo tròn hai bên hông (mông nhỡ) và tăng linh hoạt khớp háng.'
  },
  'h-int-8': {
    primary: ['Cơ mông lớn từng bên (Gluteus Maximus)'],
    secondary: ['Đùi sau (Hamstrings)', 'Mông nhỡ ổn định hông', 'Cơ bụng (Core)'],
    role: 'Nhân đôi tải trọng lên cơ mông lớn so với bản hai chân và ép cơ mông nhỡ – core phải giữ khung chậu không bị lệch.'
  },
  'h-int-9': {
    primary: ['Đùi trước (Quadriceps)', 'Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Bắp chân (Calves)', 'Đùi sau (Hamstrings)', 'Core & Tim mạch'],
    role: 'Kích hoạt sợi cơ nhanh (Fast-Twitch Fibers) ở đùi trước, mông và bắp chân giúp tăng sức bật và đốt calo mạnh.'
  },
  'h-adv-6': {
    primary: ['Cơ đùi sau (Hamstrings — Biceps Femoris & Semitendinosus)'],
    secondary: ['Cơ mông lớn (Gluteus Maximus)', 'Bắp chân (Gastrocnemius)', 'Core'],
    role: 'Tác động đồng thời hai chức năng của cơ đùi sau (duỗi hông + gập gối), tạo áp lực cô lập đùi sau mạnh ngang máy phòng gym.'
  },
  'h-beg-9': {
    primary: ['Vai sau (Rear Deltoid)', 'Cầu vai dưới & Cơ trám (Lower Traps & Rhomboids)'],
    secondary: ['Vai giữa (Lateral Deltoid)', 'Chóp xoay vai (External Rotators)'],
    role: 'Kích hoạt các nhóm cơ ổn định xương bả vai và mặt sau khớp vai, chống tròn vai và chuẩn bị khớp vai an toàn.'
  },
  'h-int-10': {
    primary: ['Vai trước (Anterior Deltoid)', 'Cơ răng cưa trước (Serratus Anterior)'],
    secondary: ['Cơ liên sườn chống xoay (Obliques)', 'Cơ bụng sâu', 'Tay sau'],
    role: 'Khi nhấc một tay, toàn bộ tải trọng dồn lên vai trụ và cơ răng cưa, trong khi cơ liên sườn siết cứng để chống xoay hông.'
  },
  'h-int-11': {
    primary: ['Vai trước (Anterior Deltoid)', 'Vai giữa (Lateral Deltoid)', 'Ngực trên'],
    secondary: ['Tay sau (Triceps)', 'Lưng trên & Core'],
    role: 'Quỹ đạo lượn sóng liên tục đặt cơ vai trước – vai giữa dưới áp lực kéo dài rồi chuyển mượt sang cơ ngực và tay sau.'
  },
  'h-adv-7': {
    primary: ['Vai trước (Anterior Deltoid)', 'Vai giữa (Lateral Deltoid)'],
    secondary: ['Tay sau (Triceps)', 'Cầu vai trên (Upper Traps)', 'Cơ bụng (Core)'],
    role: 'Đẩy gần như 100% trọng lượng cơ thể theo phương thẳng đứng, tạo kích thích phát triển độ rộng và độ dày bờ vai tối đa.'
  },

  // ===== PHÒNG GYM =====
  'g-beg-1': {
    primary: ['Ngực giữa (Mid Pectoralis Major)', 'Ngực ngoài'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Tay sau (Triceps)'],
    role: 'Bài đa khớp chủ lực giúp tăng khối lượng và sức mạnh toàn diện vùng ngực giữa, đồng thời phát triển lực đẩy vai trước và tay sau.'
  },
  'g-beg-2': {
    primary: ['Ngực trên (Clavicular Head — Upper Pectoralis)'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Tay sau (Triceps)'],
    role: 'Góc nghiêng 30° cùng tạ đơn giúp kéo giãn sâu và lấp đầy phần cơ ngực trên sát xương đòn.'
  },
  'g-beg-3': {
    primary: ['Cơ xô rộng (Latissimus Dorsi)', 'Cơ tròn lớn (Teres Major)'],
    secondary: ['Lưng giữa (Rhomboids)', 'Tay trước (Biceps)', 'Vai sau'],
    role: 'Chuyển động kéo dọc từ trên xuống giúp mở rộng chiều ngang lưng tạo dáng chữ V (V-Taper).'
  },
  'g-beg-4': {
    primary: ['Lưng giữa (Rhomboids & Mid Trapezius)', 'Cơ xô (Lats)'],
    secondary: ['Vai sau (Rear Deltoid)', 'Tay trước (Biceps)', 'Cẳng tay'],
    role: 'Kéo cáp ngang với tay cầm chữ V tập trung xây dựng độ dày vùng giữa lưng và cơ xô dưới.'
  },
  'g-beg-5': {
    primary: ['Đùi trước (Quadriceps)'],
    secondary: ['Cơ mông lớn (Gluteus Maximus)', 'Đùi sau (Hamstrings)', 'Đùi trong'],
    role: 'Tải trọng lớn an toàn lên 4 bó cơ đùi trước mà không gây áp lực nén lên cột sống thắt lưng.'
  },
  'g-beg-6': {
    primary: ['Vai giữa (Lateral / Medial Deltoid)'],
    secondary: ['Cầu vai trên (Upper Traps)', 'Cơ trên gai (Supraspinatus)'],
    role: 'Cô lập chính xác bó vai giữa — nhóm cơ quyết định trực tiếp độ rộng và độ tròn của bờ vai.'
  },
  'g-beg-7': {
    primary: ['Cơ nhị đầu tay trước (Biceps Brachii — Đầu dài & Đầu ngắn)'],
    secondary: ['Cơ cánh tay (Brachialis)', 'Cẳng tay (Forearms)'],
    role: 'Cô lập động tác gập khuỷu và xoay ngửa cổ tay giúp làm dày bắp tay trước cân đối hai bên.'
  },
  'g-beg-8': {
    primary: ['Đầu ngoài & Đầu giữa Tay sau (Lateral & Medial Triceps)'],
    secondary: ['Đầu dài Tay sau (Long Head Triceps)', 'Cẳng tay'],
    role: 'Tách dây thừng ở điểm cuối giúp siết tối đa hình móng ngựa của cơ tay sau.'
  },
  'g-int-1': {
    primary: ['Đùi trước (Quadriceps)', 'Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Đùi trong (Adductors)', 'Đùi sau', 'Lưng dưới & Core'],
    role: 'Bài tập nền tảng số 1 phát triển tổng thể khối cơ đùi trước, mông lớn và sức mạnh lõi cơ thể.'
  },
  'g-int-2': {
    primary: ['Đùi sau (Hamstrings)', 'Cơ mông lớn (Gluteus Maximus)'],
    secondary: ['Cơ dựng sống lưng dưới (Erector Spinae)', 'Cơ xô & Lực nắm cẳng tay'],
    role: 'Kỹ thuật gập hông (Hip Hinge) kéo giãn cực sâu cơ đùi sau và cơ mông lớn dưới tải trọng lớn.'
  },
  'g-int-3': {
    primary: ['Toàn bộ Lưng giữa (Rhomboids & Traps)', 'Cơ xô (Latissimus Dorsi)'],
    secondary: ['Vai sau (Rear Deltoid)', 'Lưng dưới (Erector Spinae)', 'Tay trước'],
    role: 'Xây dựng độ dày tổng thể cho toàn bộ tấm lưng đồng thời rèn sức bền tĩnh cho lưng dưới và core.'
  },
  'g-int-4': {
    primary: ['Vai trước (Anterior Deltoid)', 'Vai giữa (Lateral Deltoid)'],
    secondary: ['Tay sau (Triceps)', 'Ngực trên', 'Cầu vai trên & Core'],
    role: 'Bài đẩy dọc tự do giúp tăng sức mạnh tổng thể bờ vai, tay sau và khả năng giữ ổn định toàn thân.'
  },
  'g-int-5': {
    primary: ['Vai sau (Rear Deltoid)', 'Cơ xoay ngoài vai (Infraspinatus & Teres Minor)'],
    secondary: ['Cầu vai giữa (Mid Traps)', 'Cơ trám (Rhomboids)'],
    role: 'Đánh trực diện vào bó vai sau hay bị bỏ quên và củng cố chóp xoay khớp vai chống chấn thương.'
  },
  'g-int-6': {
    primary: ['Ngực giữa & Ngực dưới (Mid & Lower Pectoralis Major)'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Cơ răng cưa (Serratus Anterior)'],
    role: 'Cáp tạo sức căng liên tục suốt biên độ giúp cô lập sợi cơ ngực và cắt nét viền ngực dưới – khe ngực.'
  },
  'g-int-7': {
    primary: ['Cơ xô từng bên (Latissimus Dorsi)', 'Lưng giữa (Rhomboids)'],
    secondary: ['Vai sau (Rear Deltoid)', 'Tay trước (Biceps)', 'Cơ liên sườn chống xoay'],
    role: 'Tập đơn từng bên giúp kéo giãn và siết cơ xô sâu hơn thanh đòn, khắc phục lệch cơ lưng trái – phải.'
  },
  'g-int-8': {
    primary: ['Vai trước (Anterior Deltoid)', 'Vai giữa (Lateral Deltoid)'],
    secondary: ['Tay sau (Triceps)', 'Cầu vai trên'],
    role: 'Tựa lưng cố định loại bỏ quán tính thân người, tập trung hoàn toàn tải trọng lên vai trước và vai giữa.'
  },
  'g-int-9': {
    primary: ['Cơ mông lớn (Gluteus Maximus — mức kích hoạt cao nhất)'],
    secondary: ['Đùi sau (Hamstrings)', 'Đùi trước (Quadriceps)', 'Core'],
    role: 'Đạt lực siết cực đại ở điểm duỗi hông hoàn toàn, là bài tập chủ lực số 1 để tăng kích thước và độ căng tròn vòng 3.'
  },
  'g-int-10': {
    primary: ['Bắp tay trước (Biceps Brachii)', 'Cơ cánh tay sâu (Brachialis)'],
    secondary: ['Cơ cánh tay quay cẳng tay (Brachioradialis)'],
    role: 'Góc cầm chữ W tự nhiên giúp nâng mức tạ lớn làm dày toàn bộ bắp tay trước và cẳng tay mà êm cổ tay.'
  },
  'g-int-11': {
    primary: ['Đầu dài cơ Tay sau (Long Head Triceps — chiếm lớn nhất bắp tay)'],
    secondary: ['Đầu ngoài & Đầu giữa Tay sau'],
    role: 'Kéo giãn sâu đầu dài cơ tay sau khi đưa tạ qua đầu giúp tăng chu vi cánh tay nhanh rõ rệt.'
  },
  'g-int-12': {
    primary: ['Cơ bụng 6 múi (Rectus Abdominis — toàn bộ múi trên & dưới)'],
    secondary: ['Cơ liên sườn (Obliques)', 'Cơ bụng sâu'],
    role: 'Cho phép tăng tiến mức tạ trực tiếp vào chuyển động gập cột sống, giúp các múi bụng dày và nổi khối.'
  },
  'g-adv-1': {
    primary: ['Chuỗi cơ sau: Mông (Glutes) - Đùi sau (Hamstrings) - Lưng dưới (Erector Spinae)'],
    secondary: ['Cầu vai & Lưng trên (Traps)', 'Cơ xô (Lats)', 'Đùi trước & Cẳng tay'],
    role: 'Bài tập kích hoạt nhiều nhóm cơ nhất cơ thể, xây dựng sức mạnh tối đa cho toàn bộ chuỗi cơ sau và lưng dày.'
  },
  'g-adv-2': {
    primary: ['Cơ xô rộng (Latissimus Dorsi)', 'Cơ tròn lớn (Teres Major)'],
    secondary: ['Lưng giữa (Rhomboids)', 'Tay trước & Cẳng tay', 'Core'],
    role: 'Tác động cực mạnh tạo độ rộng cánh xô hình chữ V; đeo thêm tạ giúp đột phá sức mạnh kéo thân trên.'
  },
  'g-adv-3': {
    primary: ['Ngực dưới (Lower Pectoralis)', 'Tay sau (Triceps Brachii)'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Cơ răng cưa'],
    role: 'Nghiêng thân 25° đánh sâu vào ngực dưới sắc nét; giữ thân thẳng đứng chuyển lực mạnh sang cả 3 đầu tay sau.'
  },
  'g-adv-4': {
    primary: ['Cơ bụng dưới (Lower Rectus Abdominis)', 'Core sâu'],
    secondary: ['Cơ gập hông (Hip Flexors)', 'Cơ liên sườn', 'Cẳng tay & Cơ xô giữ thân'],
    role: 'Cuộn xương chậu trên không tạo áp lực cực đại lên dải cơ bụng dưới — vùng khó cắt nét nhất.'
  },
  'g-adv-5': {
    primary: ['Ngực trên dày (Upper Pectoralis Major)'],
    secondary: ['Vai trước (Anterior Deltoid)', 'Tay sau (Triceps)'],
    role: 'Cho phép tải mức tạ thanh đòn nặng vào vùng ngực trên để tạo form ngực đầy đặn, thẩm mỹ.'
  },
  'g-adv-6': {
    primary: ['Đùi trước chuyên sâu (Quadriceps — đặc biệt bó giọt nước VMO)'],
    secondary: ['Cơ mông lớn (Glutes)', 'Lưng trên giữ thanh đòn', 'Cơ bụng (Core)'],
    role: 'Vị trí thanh đòn phía trước giữ thân thẳng đứng, dồn áp lực tối đa vào cơ đùi trước và cơ lưng trên – core.'
  },
  'g-adv-7': {
    primary: ['Lưng giữa dày (Rhomboids & Mid Trapezius)', 'Cơ xô (Latissimus Dorsi)'],
    secondary: ['Vai sau (Rear Deltoid)', 'Lưng dưới', 'Tay trước'],
    role: 'Quỹ đạo cố định một đầu cho phép kéo tạ nặng, xây dựng độ dày và chi tiết khối cơ vùng giữa lưng.'
  },
  'g-adv-8': {
    primary: ['Vai trước (Anterior Deltoid)', 'Vai giữa (Lateral Deltoid)'],
    secondary: ['Vai sau (pha xoay mở)', 'Tay sau (Triceps)', 'Cầu vai trên'],
    role: 'Chuyển động xoay 180° kéo dài thời gian chịu tải và kích hoạt đầy đủ cả 3 bó cơ vai trong một động tác.'
  },
  'g-adv-9': {
    primary: ['Đùi trong (Adductors)', 'Cơ mông lớn (Glutes)', 'Đùi trước (Quadriceps)'],
    secondary: ['Đùi sau (Hamstrings)', 'Lưng trên & Cầu vai', 'Lưng dưới (ít tải hơn bản thường)'],
    role: 'Tư thế đứng rộng tối ưu lực đạp chân từ đùi trong – mông – đùi trước và giảm áp lực cắt lên thắt lưng.'
  },
  'g-adv-10': {
    primary: ['Đầu dài bắp tay trước (Long Head Biceps Brachii)'],
    secondary: ['Đầu ngắn Biceps', 'Cơ cánh tay (Brachialis)'],
    role: 'Cánh tay duỗi ra sau thân người kéo căng hoàn toàn đầu dài cơ nhị đầu, kích thích phì đại tạo đỉnh bắp tay cao.'
  },
  'g-adv-11': {
    primary: ['Toàn bộ Cơ bụng 6 múi (Rectus Abdominis)', 'Cơ bụng sâu (Transverse Abdominis)'],
    secondary: ['Cơ xô (Latissimus Dorsi)', 'Vai trước & Tay sau', 'Cơ liên sườn'],
    role: 'Bài tập chống ưỡn cột sống (Anti-Extension) cường độ cực cao, siết cứng toàn bộ thành bụng sâu từ trên xuống dưới.'
  }
};

window.GYM_EXERCISES.forEach(function (ex) {
  if (window.EXERCISE_MUSCLE_MAP[ex.id]) {
    ex.muscleBreakdown = window.EXERCISE_MUSCLE_MAP[ex.id];
  }
});

