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
    duration: '25 - 30 phút',
    goal: 'Xây dựng sức bền nền tảng, làm quen kỹ thuật chuẩn không cần dụng cụ.',
    schedule: [
      { day: 'Thứ 2', focus: 'Toàn thân A (Đẩy & Chân)', exerciseIds: ['h-beg-1', 'h-beg-2', 'h-beg-3', 'h-beg-4'] },
      { day: 'Thứ 4', focus: 'Toàn thân B (Chân & Bụng)', exerciseIds: ['h-beg-2', 'h-beg-5', 'h-beg-4', 'h-beg-3'] },
      { day: 'Thứ 6', focus: 'Toàn thân C (Tăng sức bền)', exerciseIds: ['h-beg-1', 'h-beg-5', 'h-beg-2', 'h-beg-3'] }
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
    goal: 'Tăng cường sức mạnh thân trên/dưới kết hợp HIIT đốt calo hiệu quả.',
    schedule: [
      { day: 'Thứ 2', focus: 'Thân trên (Ngực - Vai - Tay sau)', exerciseIds: ['h-int-1', 'h-int-4', 'h-int-5'] },
      { day: 'Thứ 3', focus: 'Thân dưới & Bụng', exerciseIds: ['h-beg-2', 'h-beg-5', 'h-int-3', 'h-beg-4'] },
      { day: 'Thứ 5', focus: 'Cardio HIIT toàn thân', exerciseIds: ['h-int-2', 'h-int-3', 'h-int-1', 'h-beg-3'] },
      { day: 'Thứ 7', focus: 'Thân trên & Core cường độ cao', exerciseIds: ['h-int-5', 'h-int-4', 'h-int-2', 'h-beg-3'] }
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
    goal: 'Phát triển cơ bắp tối đa bằng trọng lượng cơ thể với các biến thể khó.',
    schedule: [
      { day: 'Thứ 2', focus: 'Đẩy nâng cao (Ngực - Vai - Tay sau)', exerciseIds: ['h-int-5', 'h-adv-1', 'h-int-4'] },
      { day: 'Thứ 3', focus: 'Chân đơn & Sức mạnh đùi', exerciseIds: ['h-adv-3', 'h-adv-4', 'h-beg-4'] },
      { day: 'Thứ 4', focus: 'HIIT & Bụng 6 múi', exerciseIds: ['h-adv-2', 'h-int-2', 'h-int-3', 'h-beg-3'] },
      { day: 'Thứ 6', focus: 'Thân trên tổng hợp', exerciseIds: ['h-adv-1', 'h-int-5', 'h-int-1', 'h-int-4'] },
      { day: 'Thứ 7', focus: 'Toàn thân cường độ cao', exerciseIds: ['h-adv-2', 'h-adv-3', 'h-adv-4', 'h-int-2'] }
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
