// Bảng phân loại Calo & Dinh dưỡng Thực phẩm (chuẩn USDA & Viện Dinh dưỡng Quốc gia VN)

window.FOOD_CATEGORIES = [
  { id: 'all', label: 'Tất cả', color: '#EA580C' },
  { id: 'protein', label: 'Đạm & Thịt cá', color: '#DC2626' },
  { id: 'carb', label: 'Tinh bột & Món Việt', color: '#D97706' },
  { id: 'veggie', label: 'Rau củ', color: '#059669' },
  { id: 'fruit', label: 'Trái cây', color: '#16A34A' },
  { id: 'fat', label: 'Chất béo tốt & Hạt', color: '#B45309' },
  { id: 'dairy', label: 'Sữa & Đồ uống', color: '#0284C7' },
  { id: 'snack', label: 'Ăn vặt & Nhanh', color: '#E11D48' }
];

window.GYM_FOODS = [
  // ================= 1. ĐẠM & THỊT CÁ (PROTEIN) =================
  { id: 'f-p1', name: 'Ức gà bỏ da luộc/áp chảo', category: 'protein', unit: '100g', kcal: 165, p: 31, c: 0, f: 3.6, note: 'Nguồn đạm nạc tốt nhất cho tăng cơ giảm mỡ' },
  { id: 'f-p2', name: 'Thịt bò thăn nạc', category: 'protein', unit: '100g', kcal: 201, p: 28, c: 0, f: 9.5, note: 'Giàu sắt, kẽm và Creatine tự nhiên' },
  { id: 'f-p3', name: 'Thịt lợn thăn nạc', category: 'protein', unit: '100g', kcal: 143, p: 26, c: 0, f: 3.5, note: 'Ít mỡ, giàu vitamin B1, giá hợp lý' },
  { id: 'f-p4', name: 'Thịt ba chỉ lợn', category: 'protein', unit: '100g', kcal: 518, p: 9.3, c: 0, f: 53, note: 'Rất giàu năng lượng và chất béo bão hòa' },
  { id: 'f-p5', name: 'Cá hồi phi lê', category: 'protein', unit: '100g', kcal: 208, p: 20, c: 0, f: 13, note: 'Giàu Omega-3 kháng viêm, tốt cho tim mạch' },
  { id: 'f-p6', name: 'Cá rô phi / Cá diêu hồng', category: 'protein', unit: '100g', kcal: 128, p: 26, c: 0, f: 2.7, note: 'Đạm sạch, cực ít calo, dễ chế biến' },
  { id: 'f-p7', name: 'Cá ngừ ngâm nước (đóng hộp)', category: 'protein', unit: '100g', kcal: 116, p: 25.5, c: 0, f: 0.8, note: 'Tiện lợi cho bữa phụ giàu protein' },
  { id: 'f-p8', name: 'Tôm sú hấp/luộc', category: 'protein', unit: '100g', kcal: 99, p: 24, c: 0.2, f: 0.3, note: 'Gần như 100% protein tinh khiết' },
  { id: 'f-p9', name: 'Mực tươi hấp', category: 'protein', unit: '100g', kcal: 92, p: 15.6, c: 3.1, f: 1.4, note: 'Ít béo, giàu khoáng chất biển' },
  { id: 'f-p10', name: 'Trứng gà luộc (nguyên quả)', category: 'protein', unit: '1 quả (~55g)', kcal: 78, p: 6.3, c: 0.6, f: 5.3, note: 'Đạm sinh học hoàn chỉnh, giàu choline' },
  { id: 'f-p11', name: 'Lòng trắng trứng gà', category: 'protein', unit: '1 quả (~33g)', kcal: 17, p: 3.6, c: 0.2, f: 0.1, note: 'Không chất béo, lý tưởng khi siết cân' },
  { id: 'f-p12', name: 'Đậu phụ trắng (tàu hũ)', category: 'protein', unit: '100g', kcal: 76, p: 8, c: 1.9, f: 4.8, note: 'Đạm thực vật mềm, giàu canxi' },
  { id: 'f-p13', name: 'Whey Protein Isolate (1 muỗng)', category: 'protein', unit: '1 scoop (30g)', kcal: 120, p: 25, c: 2, f: 1, note: 'Hấp thu nhanh ngay sau buổi tập' },
  { id: 'f-p14', name: 'Đùi gà bỏ da nướng/luộc', category: 'protein', unit: '100g', kcal: 177, p: 24, c: 0, f: 8.2, note: 'Mềm ngon hơn ức gà, cân đối đạm béo' },

  // ================= 2. TINH BỘT & MÓN VIỆT (CARB) =================
  { id: 'f-c1', name: 'Cơm trắng (1 chén vừa)', category: 'carb', unit: '1 chén (~150g)', kcal: 195, p: 4, c: 42, f: 0.4, note: 'Tinh bột hấp thu nhanh, nạp năng lượng tập tốt' },
  { id: 'f-c2', name: 'Cơm gạo lứt', category: 'carb', unit: '1 chén (~150g)', kcal: 166, p: 3.9, c: 34.5, f: 1.3, note: 'Giàu chất xơ, no lâu hơn cơm trắng' },
  { id: 'f-c3', name: 'Khoai lang luộc/hấp', category: 'carb', unit: '100g', kcal: 86, p: 1.6, c: 20, f: 0.1, note: 'Tinh bột chậm (Low GI), giàu vitamin A' },
  { id: 'f-c4', name: 'Yến mạch cán dẹt (khô)', category: 'carb', unit: '50g', kcal: 194, p: 8.4, c: 33, f: 3.4, note: 'Bữa sáng vàng cho gymer, giàu beta-glucan' },
  { id: 'f-c5', name: 'Bánh mì nguyên cám', category: 'carb', unit: '2 lát (~60g)', kcal: 150, p: 7, c: 26, f: 2, note: 'Thay thế tốt cho bánh mì trắng' },
  { id: 'f-c6', name: 'Bún tươi', category: 'carb', unit: '100g', kcal: 110, p: 1.7, c: 25, f: 0.1, note: 'Ít calo hơn cơm cùng khối lượng do nhiều nước' },
  { id: 'f-c7', name: 'Phở bò tái nạm (1 tô vừa)', category: 'carb', unit: '1 tô', kcal: 460, p: 26, c: 58, f: 13, note: 'Món Việt cân bằng; hạn chế húp hết nước béo' },
  { id: 'f-c8', name: 'Bún bò Huế (1 tô)', category: 'carb', unit: '1 tô', kcal: 540, p: 28, c: 62, f: 19, note: 'Năng lượng cao do giò heo và sa tế' },
  { id: 'f-c9', name: 'Cơm tấm sườn bì chả', category: 'carb', unit: '1 đĩa', kcal: 680, p: 32, c: 82, f: 24, note: 'Rất no, nên gọi thêm rau và giảm mỡ hành khi giảm cân' },
  { id: 'f-c10', name: 'Bánh mì thịt đầy đủ', category: 'carb', unit: '1 ổ', kcal: 440, p: 18, c: 52, f: 17, note: 'Nên giảm pate/bơ nếu đang thâm hụt calo' },
  { id: 'f-c11', name: 'Bún chả Hà Nội (1 suất)', category: 'carb', unit: '1 suất', kcal: 580, p: 29, c: 65, f: 22, note: 'Giàu đạm từ thịt nướng, chú ý đường trong nước chấm' },
  { id: 'f-c12', name: 'Xôi xéo / Xôi đậu xanh', category: 'carb', unit: '1 gói (~200g)', kcal: 420, p: 11, c: 72, f: 9.5, note: 'Mật độ calo cao, phù hợp người cần tăng cân' },
  { id: 'f-c13', name: 'Ngô (bắp) nếp luộc', category: 'carb', unit: '1 trái (~150g)', kcal: 145, p: 4.5, c: 31, f: 1.8, note: 'Bữa phụ lành mạnh trước tập' },
  { id: 'f-c14', name: 'Mì ăn liền (1 gói)', category: 'carb', unit: '1 gói (75g)', kcal: 350, p: 7, c: 48, f: 14, note: 'Nhiều natri và dầu chiên, ít đạm' },
  { id: 'f-c15', name: 'Nui / Mì Ý luộc chín', category: 'carb', unit: '100g', kcal: 158, p: 5.8, c: 31, f: 0.9, note: 'Nguồn carb sạch cho bữa ăn tăng cơ' },

  // ================= 3. RAU CỦ (VEGGIE) =================
  { id: 'f-v1', name: 'Bông cải xanh (súp lơ xanh)', category: 'veggie', unit: '100g', kcal: 34, p: 2.8, c: 6.6, f: 0.4, note: 'Rau quốc dân của gymer, giàu vitamin C & chất xơ' },
  { id: 'f-v2', name: 'Rau muống luộc', category: 'veggie', unit: '100g', kcal: 19, p: 2.6, c: 3.1, f: 0.2, note: 'Cực ít calo, giàu chất xơ và sắt' },
  { id: 'f-v3', name: 'Cải bó xôi (rau chân vịt)', category: 'veggie', unit: '100g', kcal: 23, p: 2.9, c: 3.6, f: 0.4, note: 'Giàu magie và nitrat tự nhiên hỗ trợ bơm cơ' },
  { id: 'f-v4', name: 'Dưa leo (dưa chuột)', category: 'veggie', unit: '100g', kcal: 15, p: 0.7, c: 3.6, f: 0.1, note: '95% là nước, ăn thoải mái khi giảm cân' },
  { id: 'f-v5', name: 'Cà chua tươi', category: 'veggie', unit: '100g', kcal: 18, p: 0.9, c: 3.9, f: 0.2, note: 'Giàu chất chống oxy hóa Lycopene' },
  { id: 'f-v6', name: 'Cà rốt', category: 'veggie', unit: '100g', kcal: 41, p: 0.9, c: 9.6, f: 0.2, note: 'Giàu beta-carotene tốt cho mắt' },
  { id: 'f-v7', name: 'Bí đỏ (bí ngô) hấp', category: 'veggie', unit: '100g', kcal: 26, p: 1, c: 6.5, f: 0.1, note: 'Vị ngọt tự nhiên, rất ít calo' },
  { id: 'f-v8', name: 'Rau xà lách (salad)', category: 'veggie', unit: '100g', kcal: 15, p: 1.4, c: 2.9, f: 0.2, note: 'Tạo khối lượng bữa ăn giúp nhanh no' },
  { id: 'f-v9', name: 'Măng tây áp chảo', category: 'veggie', unit: '100g', kcal: 20, p: 2.2, c: 3.9, f: 0.1, note: 'Lợi tiểu nhẹ, giàu folate và vitamin K' },
  { id: 'f-v10', name: 'Giá đỗ', category: 'veggie', unit: '100g', kcal: 30, p: 3, c: 5.9, f: 0.2, note: 'Giàu enzyme tiêu hóa và vitamin C' },
  { id: 'f-v11', name: 'Đậu bắp luộc', category: 'veggie', unit: '100g', kcal: 33, p: 1.9, c: 7.5, f: 0.2, note: 'Chất xơ hòa tan cực tốt cho tiêu hóa' },

  // ================= 4. TRÁI CÂY (FRUIT) =================
  { id: 'f-fr1', name: 'Chuối tiêu chín (1 quả vừa)', category: 'fruit', unit: '1 quả (~118g)', kcal: 105, p: 1.3, c: 27, f: 0.4, note: 'Giàu kali chống chuột rút, hoàn hảo trước tập 30 phút' },
  { id: 'f-fr2', name: 'Táo tươi (1 quả vừa)', category: 'fruit', unit: '1 quả (~180g)', kcal: 95, p: 0.5, c: 25, f: 0.3, note: 'Giàu pectin giúp kiểm soát cơn đói' },
  { id: 'f-fr3', name: 'Ổi tươi', category: 'fruit', unit: '100g', kcal: 68, p: 2.6, c: 14.3, f: 1, note: 'Vitamin C gấp 4 lần cam, cực ít đường' },
  { id: 'f-fr4', name: 'Dưa hấu', category: 'fruit', unit: '100g', kcal: 30, p: 0.6, c: 7.6, f: 0.2, note: 'Bù nước và Citrulline phục hồi cơ sau tập' },
  { id: 'f-fr5', name: 'Thanh long', category: 'fruit', unit: '100g', kcal: 50, p: 1.1, c: 11, f: 0.4, note: 'Mát, giàu chất xơ, tốt cho hệ tiêu hóa' },
  { id: 'f-fr6', name: 'Cam tươi (1 quả vừa)', category: 'fruit', unit: '1 quả (~140g)', kcal: 66, p: 1.3, c: 16.5, f: 0.2, note: 'Tăng đề kháng, nên ăn nguyên múi thay vì ép' },
  { id: 'f-fr7', name: 'Xoài chín', category: 'fruit', unit: '100g', kcal: 60, p: 0.8, c: 15, f: 0.4, note: 'Ngọt thơm, nên ăn vừa phải khi giảm mỡ' },
  { id: 'f-fr8', name: 'Dâu tây tươi', category: 'fruit', unit: '100g', kcal: 32, p: 0.7, c: 7.7, f: 0.3, note: 'Siêu ít calo, giàu chất chống oxy hóa' },
  { id: 'f-fr9', name: 'Đu đủ chín', category: 'fruit', unit: '100g', kcal: 43, p: 0.5, c: 11, f: 0.3, note: 'Chứa enzyme papain giúp tiêu hóa thịt/đạm tốt hơn' },
  { id: 'f-fr10', name: 'Sầu riêng (1 múi vừa)', category: 'fruit', unit: '100g', kcal: 147, p: 1.5, c: 27, f: 5.3, note: 'Năng lượng cao nhất trong các loại trái cây phổ biến' },

  // ================= 5. CHẤT BÉO TỐT & HẠT (FAT) =================
  { id: 'f-ft1', name: 'Quả bơ (thịt bơ)', category: 'fat', unit: '100g (~1/2 quả)', kcal: 160, p: 2, c: 8.5, f: 14.7, note: 'Chất béo không bão hòa đơn cực tốt cho hormone' },
  { id: 'f-ft2', name: 'Hạnh nhân rang mộc', category: 'fat', unit: '30g (~23 hạt)', kcal: 174, p: 6.3, c: 6.5, f: 15, note: 'Giàu vitamin E, magie và chất béo lành mạnh' },
  { id: 'f-ft3', name: 'Quả óc chó', category: 'fat', unit: '30g', kcal: 196, p: 4.6, c: 4.1, f: 19.6, note: 'Giàu Omega-3 thực vật tốt cho trí não' },
  { id: 'f-ft4', name: 'Đậu phộng (lạc) rang', category: 'fat', unit: '30g', kcal: 176, p: 7.3, c: 6.4, f: 14.9, note: 'Giá rẻ, giàu đạm và chất béo tốt cho tăng cân' },
  { id: 'f-ft5', name: 'Bơ đậu phộng nguyên chất', category: 'fat', unit: '1 thìa canh (16g)', kcal: 94, p: 4, c: 3.2, f: 8, note: 'Chọn loại không thêm đường và dầu cọ' },
  { id: 'f-ft6', name: 'Dầu ô liu nguyên chất', category: 'fat', unit: '1 thìa canh (15ml)', kcal: 119, p: 0, c: 0, f: 13.5, note: 'Trộn salad hoặc áp chảo lửa vừa' },
  { id: 'f-ft7', name: 'Hạt chia', category: 'fat', unit: '20g (~2 thìa)', kcal: 97, p: 3.3, c: 8.4, f: 6.1, note: 'Cực giàu chất xơ, giúp no lâu khi ngâm nở' },
  { id: 'f-ft8', name: 'Hạt điều rang', category: 'fat', unit: '30g', kcal: 166, p: 5.5, c: 9, f: 13.2, note: 'Giàu kẽm và đồng, dễ ăn quá tay nên cân lượng' },

  // ================= 6. SỮA & ĐỒ UỐNG (DAIRY & DRINKS) =================
  { id: 'f-d1', name: 'Sữa tươi không đường', category: 'dairy', unit: '1 hộp (180ml)', kcal: 108, p: 5.4, c: 8.1, f: 6, note: 'Giàu canxi, lựa chọn tốt hơn sữa có đường' },
  { id: 'f-d2', name: 'Sữa chua Hy Lạp không đường', category: 'dairy', unit: '100g', kcal: 59, p: 10, c: 3.6, f: 0.4, note: 'Đạm cao gấp đôi sữa chua thường, tốt cho đường ruột' },
  { id: 'f-d3', name: 'Sữa chua có đường (1 hộp)', category: 'dairy', unit: '1 hộp (100g)', kcal: 105, p: 3.7, c: 15, f: 3.2, note: 'Chú ý lượng đường nếu uống nhiều hộp/ngày' },
  { id: 'f-d4', name: 'Sữa đậu nành không đường', category: 'dairy', unit: '200ml', kcal: 66, p: 6.6, c: 3.2, f: 3.2, note: 'Ít calo, đạm thực vật dễ hấp thu' },
  { id: 'f-d5', name: 'Cà phê đen đá không đường', category: 'dairy', unit: '1 ly', kcal: 5, p: 0.2, c: 0.5, f: 0, note: 'Pre-workout tự nhiên giúp tỉnh táo và đốt mỡ' },
  { id: 'f-d6', name: 'Cà phê sữa đá (Việt Nam)', category: 'dairy', unit: '1 ly', kcal: 185, p: 3.5, c: 30, f: 5.5, note: 'Sữa đặc chứa nhiều đường, nên giảm sữa nếu đang siết' },
  { id: 'f-d7', name: 'Trà sữa trân châu (Size M)', category: 'dairy', unit: '1 ly (~500ml)', kcal: 420, p: 4, c: 76, f: 11, note: 'Lượng calo tương đương 2 chén cơm trắng!' },
  { id: 'f-d8', name: 'Nước dừa tươi', category: 'dairy', unit: '1 trái (~300ml)', kcal: 57, p: 2.1, c: 11, f: 0.6, note: 'Bù điện giải tự nhiên cực tốt sau tập nắng nóng' },
  { id: 'f-d9', name: 'Nước ngọt có gas (1 lon)', category: 'dairy', unit: '1 lon (330ml)', kcal: 140, p: 0, c: 36, f: 0, note: 'Calo rỗng hoàn toàn từ đường tinh luyện' },

  // ================= 7. ĂN VẶT & ĐỒ NHANH (SNACK) =================
  { id: 'f-s1', name: 'Bánh tráng trộn (1 bịch)', category: 'snack', unit: '1 phần', kcal: 330, p: 8, c: 45, f: 13, note: 'Nhiều dầu sa tế và tinh bột nhanh' },
  { id: 'f-s2', name: 'Gà rán (1 miếng đùi/lườn)', category: 'snack', unit: '1 miếng (~130g)', kcal: 340, p: 21, c: 15, f: 22, note: 'Lớp bột chiên ngập dầu làm tăng gấp đôi calo' },
  { id: 'f-s3', name: 'Khoai tây chiên (cỡ vừa)', category: 'snack', unit: '1 phần (~115g)', kcal: 365, p: 4, c: 48, f: 17, note: 'Chỉ số đường huyết và chất béo cao' },
  { id: 'f-s4', name: 'Pizza phô mai / xúc xích', category: 'snack', unit: '1 miếng (~110g)', kcal: 285, p: 12, c: 36, f: 10.5, note: 'Dễ ăn quá calo nếu dùng 3-4 miếng' },
  { id: 'f-s5', name: 'Thanh Protein Bar', category: 'snack', unit: '1 thanh (60g)', kcal: 210, p: 20, c: 22, f: 7, note: 'Giải pháp ăn vặt thông minh khi bận rộn' },
  { id: 'f-s6', name: 'Sô-cô-la đen 70% cacao', category: 'snack', unit: '20g (2 ô)', kcal: 118, p: 1.6, c: 9.2, f: 8.5, note: 'Chống oxy hóa, thỏa cơn thèm ngọt lành mạnh' },
  { id: 'f-s7', name: 'Trà chanh mật ong / Trà đào', category: 'snack', unit: '1 ly', kcal: 135, p: 0.3, c: 33, f: 0, note: 'Gọi ít đường (30%) để giảm một nửa calo' }
];
