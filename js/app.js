// =========================================================
    // 1. AGE GROUPS & CATEGORIES METADATA
    // =========================================================
    const AGE_GROUPS = [
      {
        id: '8-18m',
        label: '8 – 18 tháng',
        shortTitle: 'Bé Tập Khám Phá',
        icon: '🍼',
        colorClass: 'from-amber-500 to-orange-500',
        badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
        description: 'Giai đoạn phát triển giác quan, nhận thức vật thể tồn tại lâu dài (ú òa), bò, vịn đứng, đồng dao vỗ tay và tập bước đi.',
        safetyTip: 'Theo chuẩn an toàn CPSC (16 CFR 1501.4 & 1500.18), với trẻ dưới 3 tuổi chỉ dùng vật có đường kính ≥ 3.2cm (dài > 5.7cm) và bóng/vật tròn đường kính ≥ 4.5cm (1.75 inch).'
      },
      {
        id: '18-36m',
        label: '18 – 36 tháng',
        shortTitle: 'Bé Tập Nói & Khéo Tay',
        icon: '🧱',
        colorClass: 'from-orange-500 to-rose-500',
        badgeBg: 'bg-orange-100 text-orange-800 border-orange-200',
        description: 'Giai đoạn bùng nổ ngôn ngữ, thích bắt chước việc nhà, phân loại màu sắc, xâu hạt và nhận diện cảm xúc qua gương.',
        safetyTip: 'Sử dụng đồ dùng bằng gỗ nhẵn, nhựa an toàn hoặc vải mềm; cất gọn các hạt nhỏ ngay sau khi chơi.'
      },
      {
        id: '3-5y',
        label: '3 – 5 tuổi',
        shortTitle: 'Mầm Non Giàu Trí Tưởng Tượng',
        icon: '⛺',
        colorClass: 'from-emerald-500 to-teal-500',
        badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        description: 'Trẻ mê đóng vai, dựng lều trại, kịch bóng đèn pin, thí nghiệm đá băng và các trò chơi dân gian vận động tập thể.',
        safetyTip: 'Đảm bảo sàn nhà không trơn trượt và dẹp các góc bàn sắc nhọn khi chơi vận động trong phòng khách.'
      },
      {
        id: '5-7y',
        label: '5 – 7 tuổi',
        shortTitle: 'Nhà Thám Hiểm Sáng Tạo',
        icon: '🔍',
        colorClass: 'from-sky-500 to-blue-600',
        badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
        description: 'Trẻ thích truy tìm kho báu theo bản đồ, làm thủ công thiên nhiên, thí nghiệm núi lửa sủi bọt và nhảy lò cò dân gian.',
        safetyTip: 'Hướng dẫn trẻ dùng kéo đầu tròn an toàn và rửa tay sạch sau các hoạt động thủ công, thí nghiệm vui.'
      },
      {
        id: '7-10y',
        label: '7 – 10 tuổi',
        shortTitle: 'Kỹ Sư Nhí & Chiến Thuật',
        icon: '🚀',
        colorClass: 'from-indigo-500 to-purple-600',
        badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        description: 'Trẻ yêu thích chế tạo STEM, giải mật thư Escape Room, tự thiết kế Board Game, thí nghiệm đèn Lava và chơi Ô Ăn Quan chiến thuật.',
        safetyTip: 'Khuyến khích trẻ tự đọc quy tắc, tự lập kế hoạch thử nghiệm và tôn trọng tinh thần thắng không kiêu, bại không nản.'
      }
    ];

    const GAME_CATEGORIES = [
      { id: 'all', label: 'Tất cả (75)', icon: '✨' },
      { id: 'Giác quan', label: 'Giác quan & Montessori', icon: '🌈' },
      { id: 'Vận động tinh', label: 'Vận động tinh', icon: '🤲' },
      { id: 'Vận động thô', label: 'Vận động thô', icon: '🏃' },
      { id: 'Ngôn ngữ', label: 'Ngôn ngữ & Kể chuyện', icon: '💬' },
      { id: 'Tư duy', label: 'Tư duy Logic & Toán', icon: '🧠' },
      { id: 'Khoa học & STEM', label: 'Khoa học & STEM', icon: '🔬' },
      { id: 'Sáng tạo', label: 'Nghệ thuật & Âm nhạc', icon: '🎨' },
      { id: 'Dân gian & EQ', label: 'Dân gian & Cảm xúc EQ', icon: '🏮' }
    ];

    const WEEK_DAYS = [
      { index: 0, short: 'Thứ 2', full: 'Thứ Hai', theme: 'Khởi động Giác quan & Khám phá' },
      { index: 1, short: 'Thứ 3', full: 'Thứ Ba', theme: 'Đôi Tay Khéo Léo (Vận động tinh)' },
      { index: 2, short: 'Thứ 4', full: 'Thứ Tư', theme: 'Vận Động Năng Lượng (Vận động thô)' },
      { index: 3, short: 'Thứ 5', full: 'Thứ Năm', theme: 'Ngôn Ngữ, Âm Nhạc & Kể Chuyện' },
      { index: 4, short: 'Thứ 6', full: 'Thứ Sáu', theme: 'Tư Duy Logic & Thử Thách Trí Tuệ' },
      { index: 5, short: 'Thứ 7', full: 'Thứ Bảy', theme: 'Thí Nghiệm Khoa Học STEM & Sáng Tạo' },
      { index: 6, short: 'Chủ Nhật', full: 'Chủ Nhật', theme: 'Trò Chơi Dân Gian & Gắn Kết EQ Gia Đình' }
    ];

    // =========================================================
    // 2. VISUAL STEP-BY-STEP SVG DIAGRAM GENERATOR PER GAME
    // =========================================================
    function buildVisualSetupSvg(game) {
      const schemes = {
        '8-18m': { bg: '#FFF7ED', border: '#FDBA74', accent: '#EA580C', soft: '#FFEDD5' },
        '18-36m': { bg: '#FEF2F2', border: '#FDA4AF', accent: '#E11D48', soft: '#FFE4E6' },
        '3-5y': { bg: '#F0FDF4', border: '#86EFAC', accent: '#16A34A', soft: '#DCFCE7' },
        '5-7y': { bg: '#F0F9FF', border: '#7DD3FC', accent: '#0284C7', soft: '#E0F2FE' },
        '7-10y': { bg: '#EEF2FF', border: '#A5B4FC', accent: '#4F46E5', soft: '#E0E7FF' }
      };
      const c = schemes[game.ageGroup] || schemes['8-18m'];
      const stepsMeta = [
        { stepTitle: 'BƯỚC 1: BỐ TRÍ', icon: game.diagramIcons[0] || '1️⃣', label: game.diagramLabels[0] || 'Bước 1: Chuẩn bị', sub: game.diagramSub[0] || '' },
        { stepTitle: 'BƯỚC 2: CÙNG CHƠI', icon: game.diagramIcons[1] || '2️⃣', label: game.diagramLabels[1] || 'Bước 2: Tương tác', sub: game.diagramSub[1] || '' },
        { stepTitle: 'BƯỚC 3: MỞ RỘNG', icon: game.diagramIcons[2] || '3️⃣', label: game.diagramLabels[2] || 'Bước 3: Khuyến khích', sub: game.diagramSub[2] || '' }
      ];

      return `
        <div class="w-full rounded-2xl border-2 p-3.5 sm:p-4 space-y-3.5" style="border-color:${c.border}; background:${c.bg}">
          <div class="px-3.5 py-2.5 rounded-xl flex items-start sm:items-center gap-2" style="background:${c.soft}">
            <span class="text-sm sm:text-base shrink-0 mt-0.5 sm:mt-0">🗺️</span>
            <p class="text-xs sm:text-sm font-extrabold uppercase tracking-wide leading-snug break-words min-w-0 flex-1" style="color:${c.accent}">
              SƠ ĐỒ MINH HỌA CÁCH BÀY TRÒ CHƠI &amp; TƯƠNG TÁC: ${game.title}
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
            ${stepsMeta.map((st, idx) => `
              <div class="flex flex-col justify-between rounded-2xl bg-white p-3.5 sm:p-4 shadow-sm" style="border: 2px solid ${c.border}">
                <div class="flex items-start gap-3 min-w-0">
                  <div class="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0" style="background:${c.soft}">
                    ${st.icon}
                  </div>
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex items-center justify-between gap-1.5">
                      <span class="text-[11px] font-extrabold uppercase tracking-wider" style="color:${c.accent}">
                        ${st.stepTitle}
                      </span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0" style="background:${c.soft}; color:${c.accent}">
                        ${idx + 1}/3
                      </span>
                    </div>
                    <p class="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug break-words">
                      ${st.label}
                    </p>
                  </div>
                </div>

                <div class="mt-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 text-center leading-relaxed break-words flex items-center justify-center min-h-[3rem]" style="background:${c.bg}; border: 1px solid ${c.border}">
                  <span class="break-words">${st.sub}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // =========================================================
    // 3. COMPLETE DATABASE OF 35 GAMES (EACH WITH ITS OWN UNIQUE IMAGE)
    // =========================================================
    const GAMES_DB = [
      // ---------------- NHÓM 1: 8 - 18 THÁNG (7 TRÒ CHƠI) ----------------
      {
        id: 'g-8m-1',
        ageGroup: '8-18m',
        ageRangeText: '8 – 14 tháng',
        title: 'Chiếc Giỏ Kho Báu Giác Quan Montessori',
        subtitle: 'Khám phá chất liệu gỗ, vải voan, inox và bóng gai mềm an toàn',
        skill: 'Giác quan',
        secondarySkill: 'Vận động tinh',
        duration: 15,
        space: 'Trong nhà',
        emoji: '🧺',
        image: 'assets/images/g-8m-1.jpg',
        diagramIcons: ['🧺', '🤲', '🗣️'],
        diagramLabels: ['Đặt 5–6 chất liệu', 'Để bé tự chạm & lắc', 'Gọi tên cảm giác'],
        diagramSub: ['Khăn voan, muỗng gỗ, bóng gai', 'Quan sát món đồ bé chọn', '"Mềm quá!", "Mát lạnh nè!"'],
        summary: 'Giúp bé từ 8 tháng tuổi phát triển xúc giác, thính giác và khả năng tập trung thông qua việc tự tay khám phá các món đồ có bề mặt khác nhau trong một chiếc giỏ mây thấp.',
        materials: [
          '1 chiếc rổ hoặc giỏ mây thấp, miệng rộng không có cạnh sắc',
          '2 chiếc khăn voan mỏng hoặc khăn xô nhiều màu',
          '1 muỗng gỗ, 1 vòng gỗ hoặc lục lạc gỗ mộc',
          '1 quả bóng gai cao su mềm hoặc quả cầu len pom-pom lớn',
          '1 chiếc cốc inox nhỏ hoặc khuôn làm bánh bằng silicone'
        ],
        steps: [
          'Trải thảm êm trên sàn nhà, đặt chiếc giỏ kho báu ngay trước mặt khi bé đang ngồi vững hoặc nằm sấp thoải mái.',
          'Mẹ lấy thử một chiếc khăn voan mỏng, vuốt nhẹ lên mu bàn tay của bé rồi thả rơi chậm rãi để thu hút ánh nhìn của con.',
          'Khuyến khích bé tự thò tay vào giỏ lấy từng món đồ ra khám phá: gõ hai vật vào nhau, bóp nhẹ bóng gai hoặc lắc lục lạc.',
          'Mỗi khi bé cầm một món đồ, ba mẹ hãy mô tả ngắn gọn chất liệu và âm thanh của món đồ đó với giọng điệu hào hứng.'
        ],
        parentScript: '"Ồ, con cầm chiếc muỗng gỗ kìa! Gõ cốc cốc nghe vui tai chưa? Còn chiếc khăn voan này mềm và nhẹ như mây vậy đó!"',
        variation: 'Với bé từ 12–18 tháng: Giấu một món đồ chơi dưới lớp khăn voan trong giỏ và đố bé tìm lại món đồ vừa biến mất.',
        safety: 'Chỉ chọn vật có đường kính lớn hơn 4.5cm, rửa sạch trước khi chơi và ngồi sát cạnh bé suốt buổi chơi.'
      },
      {
        id: 'g-8m-2',
        ageGroup: '8-18m',
        ageRangeText: '8 – 15 tháng',
        title: 'Ú Òa Khăn Lụa & Hộp Rút Khăn Kỳ Diệu',
        subtitle: 'Phát triển nhận thức vật thể tồn tại lâu dài và lực kéo ngón tay',
        skill: 'Vận động tinh',
        secondarySkill: 'Ngôn ngữ',
        duration: 12,
        space: 'Trong nhà',
        emoji: '🧣',
        image: 'assets/images/g-8m-2.jpg',
        diagramIcons: ['📦', '🙈', '🎉'],
        diagramLabels: ['Nối khăn vào hộp', 'Rút khăn & trùm nhẹ', 'Hô "Ú òa!" thật tươi'],
        diagramSub: ['Hộp giấy rỗng + 4 khăn màu', 'Bé dùng 2 ngón tay kéo khăn', 'Bé tự kéo khăn khỏi gấu bông'],
        summary: 'Trò chơi kinh điển giúp trẻ hiểu rằng người thân hay bạn gấu bông dù bị che khuất vẫn luôn tồn tại, đồng thời luyện cơ ngón tay khi rút từng chiếc khăn màu ra khỏi hộp.',
        materials: [
          '1 vỏ hộp giấy ăn rỗng đã trang trí hoặc hộp nhựa miệng tròn',
          '4–5 chiếc khăn sữa, khăn lụa mỏng nhiều màu sắc khác nhau',
          '1 bạn gấu bông nhỏ quen thuộc của bé'
        ],
        steps: [
          'Buộc hờ các góc khăn lại với nhau hoặc nhét nối tiếp vào hộp giấy ăn rỗng sao cho một đầu khăn thò ra ngoài.',
          'Đặt hộp trước mặt bé, làm mẫu kéo nhẹ một đầu khăn rồi dừng lại để bé tự nắm và rút từng chiếc khăn ra.',
          'Dùng chiếc khăn bé vừa rút được phủ lên bạn gấu bông hoặc che mặt mẹ, hỏi: "Gấu bông đâu rồi ta? Mẹ đâu rồi nhỉ?"',
          'Đợi 2–3 giây cho bé tự tay kéo khăn xuống rồi bật cười hô vang: "Ú òa! Bạn Gấu đây rồi!"'
        ],
        parentScript: '"Khăn màu vàng dài chưa kìa! Giờ mình trùm lên đầu bạn Gấu nhé... Gấu ơi, Gấu trốn đâu rồi? Con kéo khăn ra tìm bạn Gấu nào: Ú òa!"',
        variation: 'Thả khăn từ trên cao xuống để bé nhìn theo quỹ đạo bay chậm của chiếc khăn và giơ hai tay đón bắt.',
        safety: 'Sử dụng khăn mỏng thoáng khí, tuyệt đối không quấn khăn quanh cổ bé.'
      },
      {
        id: 'g-8m-3',
        ageGroup: '8-18m',
        ageRangeText: '9 – 18 tháng',
        title: 'Đường Hầm Bò & Lăn Bóng Qua Đồi Gối',
        subtitle: 'Tăng cường cơ lưng, vai, phối hợp tay mắt và vận động thô',
        skill: 'Vận động thô',
        secondarySkill: 'Giác quan',
        duration: 15,
        space: 'Trong nhà',
        emoji: '⚽',
        image: 'assets/images/g-8m-3.jpg',
        diagramIcons: ['🛋️', '👶', '🎈'],
        diagramLabels: ['Xếp 4 gối mềm trên thảm', 'Bé bò vượt đồi gối', 'Lăn bóng qua lại cùng ba'],
        diagramSub: ['Tạo dốc thấp êm chống trượt', 'Ba vẫy bóng màu ở đích đến', 'Bé đẩy bóng lăn về phía ba'],
        summary: 'Biến những chiếc gối tựa sofa thành những ngọn đồi mềm mại để bé tập bò vượt chướng ngại vật, giữ thăng bằng hông và lăn bóng hai chiều cùng ba mẹ.',
        materials: [
          '3–4 chiếc gối sofa hoặc đệm ngồi bản rộng',
          '1 quả bóng vải hoặc bóng nhựa mềm nhiều màu vừa tay bé',
          '1 tấm thảm chơi chống trượt'
        ],
        steps: [
          'Xếp 3–4 chiếc gối nối tiếp nhau trên thảm chơi tạo thành một con đường gập ghềnh thấp và an toàn.',
          'Đặt bé ở một đầu đường gối, ba ngồi ở đầu bên kia lăn nhẹ quả bóng nhiều màu để mời gọi bé bò qua.',
          'Khi bé bò qua từng chiếc gối, hãy cổ vũ nhịp nhàng và đỡ nhẹ hông nếu bé mới tập bò.',
          'Khi bé đến đích, hai cha con ngồi đối diện nhau cách 1 mét và lăn quả bóng qua lại trên sàn.'
        ],
        parentScript: '"Một, hai, ba… Con bò qua ngọn đồi gối êm tới bắt quả bóng cầu vồng của ba nào! Giỏi quá, giờ con đẩy bóng lăn lại cho ba nhé!"',
        variation: 'Với bé đã biết đi vững (14–18 tháng): Cho bé bước qua từng chiếc gối thấp để rèn thăng bằng bàn chân.',
        safety: 'Trải thảm chống trượt bên dưới gối và dọn sạch đồ vật cứng xung quanh khu vực bò của bé.'
      },
      {
        id: 'g-8m-4',
        ageGroup: '8-18m',
        ageRangeText: '10 – 18 tháng',
        title: 'Ban Nhạc Nhà Bếp Vui Nhộn',
        subtitle: 'Cảm thụ nhịp điệu âm nhạc, khám phá nguyên nhân – kết quả qua âm thanh',
        skill: 'Sáng tạo',
        secondarySkill: 'Giác quan',
        duration: 15,
        space: 'Trong nhà',
        emoji: '🥁',
        image: 'assets/images/g-8m-4.jpg',
        diagramIcons: ['🥣', '🥄', '🎵'],
        diagramLabels: ['Úp 3 tô nhựa & nồi nhỏ', 'Gõ muỗng gỗ theo nhịp', 'Chơi nhanh – khẽ – dừng'],
        diagramSub: ['Tô nhựa màu + nồi inox nhỏ', 'Khám phá tiếng vang trầm bổng', 'Hát "Một con vịt" & dừng nhịp'],
        summary: 'Tận dụng những chiếc tô nhựa nhiều màu, nồi inox nhỏ và muỗng gỗ trong bếp để tạo thành dàn trống sinh động, giúp bé hiểu mối liên hệ nhân quả và cảm nhận nhịp điệu.',
        materials: [
          '2–3 chiếc tô nhựa màu sắc và 1 chiếc nồi inox nhỏ úp ngược',
          '2 chiếc muỗng gỗ nhẵn mịn vừa tay bé',
          '1 hộp nhựa đậy kín bên trong bỏ vài hạt đậu lớn làm xúc xắc'
        ],
        steps: [
          'Úp ngược các chiếc tô nhựa và nồi inox thành hình vòng cung ngay trước chỗ bé ngồi trên thảm.',
          'Đưa cho bé 2 chiếc muỗng gỗ, làm mẫu gõ nhẹ từng chiếc tô để bé nghe sự khác biệt giữa tiếng "bụp bụp" (tô nhựa) và "boong boong" (nồi inox).',
          'Hát một bài thiếu nhi quen thuộc và gõ nhịp chậm rãi để bé hào hứng gõ muỗng theo.',
          'Chơi trò "Gõ nhanh – Gõ khẽ – Dừng!": khi mẹ hô "Dừng!" và giơ hai tay lên cao, bé sẽ học cách kiểm soát vận động và bật cười.'
        ],
        parentScript: '"Gõ lên tô hồng kêu bụp bụp! Gõ lên nồi kêu boong boong! Bây giờ hai mẹ con mình gõ thật khẽ thôi nhé... Suỵt... Dừng lại nào!"',
        variation: 'Cho bé thử thả các khối gỗ vào trong lòng tô nhựa và nồi inox để nghe âm thanh khi vật rơi vào.',
        safety: 'Đảm bảo các dụng cụ không có cạnh sắc và hộp xúc xắc tự chế được dán kín hoàn toàn.'
      },
      {
        id: 'g-8m-5',
        ageGroup: '8-18m',
        ageRangeText: '11 – 18 tháng',
        title: 'Giải Cứu Thú Nhỏ Trên Tường Băng Dính',
        subtitle: 'Rèn lực kẹp ngón tay (pincer grasp) và tập đứng vịn vững vàng',
        skill: 'Vận động tinh',
        secondarySkill: 'Vận động thô',
        duration: 15,
        space: 'Trong nhà',
        emoji: '🦒',
        image: 'assets/images/g-8m-5.jpg',
        diagramIcons: ['🩹', '🧍', '🧺'],
        diagramLabels: ['Dán thú nhựa ngang ngực', 'Bé đứng vịn & bóc băng', 'Thả vào giỏ chiến thắng'],
        diagramSub: ['Dùng băng dính giấy màu dễ bóc', 'Luyện cơ ngón cái & ngón trỏ', 'Gọi tên Hươu, Voi, Sư tử'],
        summary: 'Hoạt động chuẩn Montessori tại nhà cực kỳ thu hút: dán các bạn thú nhựa lên thành tủ thấp ở tầm ngực để bé vừa tập đứng vững vừa dùng ngón tay gỡ thú xuống bỏ vào giỏ.',
        materials: [
          '1 cuộn băng dính giấy màu (washi tape / masking tape) không để lại keo trên tường',
          '5–6 con thú nhựa sạch (hươu cao cổ, voi, sư tử, vịt vàng)',
          '1 chiếc giỏ mây đặt dưới sàn để đón các bạn thú được giải cứu'
        ],
        steps: [
          'Dùng băng dính giấy dán cố định 5–6 bạn thú nhựa lên thành tủ thấp hoặc mặt tường phẳng ngang tầm ngực khi bé đứng.',
          'Gấp nhẹ một đầu miếng băng dính lại một chút để bé dễ dàng nắm lấy đầu băng khi mới bắt đầu.',
          'Chỉ vào từng bạn thú và rủ bé đứng dậy dùng hai ngón tay bóc băng dính giải cứu bạn thú rồi thả vào giỏ.',
          'Mỗi khi bé gỡ được một con vật, cùng bé gọi tên và bắt chước tiếng kêu của con vật đó.'
        ],
        parentScript: '"Ôi, bạn Hươu cao cổ và bạn Voi đang dính trên tường kìa! Con đứng lên bóc băng dính cứu bạn Sư tử xuống bỏ vào giỏ nhé. Giỏi quá!"',
        variation: 'Dán các đoạn băng dính ở độ cao hơi nhón một chút để khuyến khích bé tập đứng thẳng lưng và vươn tay.',
        safety: 'Thu gom ngay các mảnh băng dính giấy sau khi bé bóc xong để bé không đưa vào miệng.'
      },
      {
        id: 'g-8m-6',
        ageGroup: '8-18m',
        ageRangeText: '8 – 18 tháng',
        title: 'Đồng Dao Chi Chi Chành Chành & Vỗ Tay Nhịp Điệu',
        subtitle: 'Gắn kết tình cảm, phản xạ chú ý và phát triển ngôn ngữ âm vần dân gian',
        skill: 'Dân gian & EQ',
        secondarySkill: 'Ngôn ngữ',
        duration: 10,
        space: 'Trong nhà',
        emoji: '👏',
        image: 'assets/images/g-8m-6.jpg',
        diagramIcons: ['✋', '👆', '😄'],
        diagramLabels: ['Mẹ xòe lòng bàn tay', 'Bé chấm ngón trỏ theo nhịp', 'Hô "Ù à ù ập!" vui nhộn'],
        diagramSub: ['Hai mẹ con ngồi đối diện trên chiếu', 'Đọc chậm rãi bài đồng dao', 'Nắm nhẹ tay & cù lét bé cười'],
        summary: 'Trò chơi dân gian Việt Nam đầu đời giúp bé từ 8–18 tháng cảm nhận nhịp điệu tiếng Việt, luyện sự phối hợp ngón trỏ và tận hưởng sự kết nối ấm áp qua ánh mắt, nụ cười của mẹ.',
        materials: [
          'Không cần đạo cụ — chỉ cần một chiếc chiếu hoặc thảm êm',
          'Giọng đọc truyền cảm, nhịp nhàng của ba hoặc mẹ'
        ],
        steps: [
          'Hai mẹ con ngồi đối diện nhau trên chiếu; mẹ xòe rộng một bàn tay đưa ra trước mặt bé.',
          'Mẹ cầm nhẹ ngón trỏ của bé (hoặc để bé tự đưa ngón trỏ) chấm nhịp nhàng vào lòng bàn tay mẹ theo từng câu đồng dao: "Chi chi chành chành / Cái đanh thổi lửa / Con ngựa đứt cương / Ba vương ngũ đế / Cấp kế đi tìm (hoặc Chấp chế đi tìm)..."',
          'Đến câu cuối "Ù à ù ập!", mẹ khép nhẹ các ngón tay ôm lấy ngón tay bé rồi mở ra cù nhẹ làm bé bật cười thích thú.',
          'Kết hợp thêm trò "Kéo cưa lừa xẻ" — hai mẹ con nắm tay nhau nghiêng người qua lại theo nhịp đồng dao.'
        ],
        parentScript: '"Chi chi chành chành... Con chấm ngón tay xinh vào lòng bàn tay mẹ nào... Chuẩn bị nhé: Ù à ù ập! Bắt được ngón tay xinh của em bé rồi!"',
        variation: 'Khi bé trên 14 tháng, đổi vai để bé xòe lòng bàn tay ra và cố gắng nắm lấy ngón tay của mẹ ở chữ "Ập!".',
        safety: 'Nắm tay bé thật nhẹ nhàng và mềm mại ở câu cuối để bé luôn cảm thấy an toàn, vui vẻ.'
      },
      {
        id: 'g-8m-7',
        ageGroup: '8-18m',
        ageRangeText: '9 – 18 tháng',
        title: 'Vẽ Tranh Túi Ziploc Sạch Tay Đa Sắc Màu',
        subtitle: 'Khám phá sự pha trộn màu sắc kỳ diệu và xúc giác mềm mịn mà không bẩn tay',
        skill: 'Khoa học & STEM',
        secondarySkill: 'Giác quan',
        duration: 15,
        space: 'Trong nhà',
        emoji: '🎨',
        image: 'assets/images/g-8m-7.jpg',
        diagramIcons: ['🛍️', '🌈', '👆'],
        diagramLabels: ['Bóp 3 màu vào túi Ziploc', 'Dán kín 4 mép xuống thảm', 'Bé ấn & miết pha màu'],
        diagramSub: ['Đỏ, Vàng, Xanh dương + chút gel', 'Ép hết không khí trước khi khóa', 'Quan sát Vàng + Xanh = Xanh lá'],
        summary: 'Một thí nghiệm màu sắc đầu đời cực kỳ thông minh cho bé nhỏ: màu nước được khóa kín trong túi Ziploc dày dặn giúp bé thỏa sức dùng ngón tay đẩy, miết và nhìn các giọt màu hòa quyện mà không lo lem bẩn.',
        materials: [
          '1 túi Ziploc loại dày cỡ lớn (có khóa kéo kín)',
          'Màu vẽ an toàn cho trẻ (Đỏ, Vàng, Xanh dương) hoặc sữa chua pha màu thực phẩm tự nhiên',
          '1 tờ giấy trắng lót bên dưới túi và băng dính giấy bản rộng'
        ],
        steps: [
          'Nhỏ 3–4 giọt màu lớn (Đỏ, Vàng, Xanh dương) cách xa nhau vào bên trong túi Ziploc.',
          'Vuốt nhẹ cho hết không khí trong túi ra ngoài, kéo khóa kín miệng túi và dán cố định cả 4 cạnh túi xuống mặt thảm hoặc mặt bàn thấp bằng băng dính màu.',
          'Khuyến khích bé dùng bàn tay vỗ nhẹ và dùng ngón trỏ di chuyển giọt màu vàng chạm vào giọt màu xanh dương.',
          'Chỉ cho bé thấy vùng màu xanh lá cây và màu cam mới xuất hiện dưới ngón tay của con!'
        ],
        parentScript: '"Con ấn ngón tay vào giọt màu vàng xem nó chạy đi đâu kìa! Ồ, màu vàng gặp màu xanh dương biến thành màu xanh lá cây rồi!"',
        variation: 'Bỏ thêm vài hạt kim tuyến lớn hoặc cúc áo màu vào túi gel trong suốt để bé dùng ngón tay đẩy cúc áo chạy quanh túi.',
        safety: 'Dán băng dính đè kín phần miệng khóa túi Ziploc và luôn giám sát để bé không dùng răng cắn túi.'
      },

      // ---------------- NHÓM 2: 18 - 36 THÁNG (7 TRÒ CHƠI) ----------------
      {
        id: 'g-18m-1',
        ageGroup: '18-36m',
        ageRangeText: '18 – 36 tháng',
        title: 'Phân Loại Cầu Vồng & Xây Tháp Cốc Màu',
        subtitle: 'Nhận biết màu sắc, kích thước và rèn sự khéo léo của cổ tay',
        skill: 'Tư duy',
        secondarySkill: 'Vận động tinh',
        duration: 20,
        space: 'Trong nhà',
        emoji: '🌈',
        image: 'assets/images/g-18m-1.jpg',
        diagramIcons: ['🎨', '🥣', '🗼'],
        diagramLabels: ['Bày 4 bát màu & khối', 'Gắp/thả đúng màu bát', 'Xếp cốc cao tầng'],
        diagramSub: ['Đỏ, Vàng, Xanh lá, Xanh dương', 'Dùng tay hoặc kẹp gỗ lớn', 'Đếm từ 1 đến 6 tầng tháp'],
        summary: 'Trò chơi kết hợp phân loại các khối gỗ và quả bông pom-pom vào đúng chiếc bát cùng màu, sau đó xếp chồng những chiếc cốc thành ngọn tháp cao.',
        materials: [
          '3–4 chiếc bát nhựa hoặc cốc màu (Đỏ, Vàng, Xanh dương, Xanh lá)',
          'Các khối gỗ hình học hoặc quả bông pom-pom lớn tương ứng màu',
          'Bộ cốc xếp chồng hoặc 6 chiếc cốc giấy cứng',
          '1 chiếc muỗng lớn hoặc kẹp gắp thức ăn bằng nhựa/gỗ'
        ],
        steps: [
          'Đặt các chiếc bát màu thành một hàng ngang trước mặt bé và đổ chung các khối hình/quả bông ra tấm thảm giữa hai mẹ con.',
          'Làm mẫu nhặt một khối màu cam/đỏ và hỏi bé: "Nhà của bạn này ở chiếc bát nào nhỉ?" rồi đặt vào bát cùng màu.',
          'Để bé tự phân loại hết các khối và quả bông vào đúng bát màu; với bé trên 24 tháng, khuyến khích bé dùng muỗng xúc hoặc kẹp gắp.',
          'Sau khi phân loại xong, cùng bé úp ngược các chiếc cốc để xây thành một ngọn tháp cao và đếm to từ 1 đến 6.'
        ],
        parentScript: '"Quả bông màu xanh êm quá, mình cho bạn ấy về chiếc bát màu xanh nhé! Giờ hai mẹ con mình xây tháp cốc xem ai xếp cao hơn nào!"',
        variation: 'Đổi tiêu chí phân loại từ "cùng màu sắc" sang "cùng hình dạng" (khối vuông ra một bát, khối tròn ra một bát).',
        safety: 'Theo chuẩn an toàn CPSC (16 CFR 1500.18) cho trẻ dưới 3 tuổi, chỉ chọn quả bông pom-pom hoặc bóng tròn có đường kính tối thiểu 4.5cm (1.75 inch).'
      },
      {
        id: 'g-18m-2',
        ageGroup: '18-36m',
        ageRangeText: '18 – 30 tháng',
        title: 'Trạm Tắm Cho Thú Nhựa & Vớt Bóng Nước',
        subtitle: 'Phát triển vận động tinh, phối hợp hai tay và vốn từ vựng hoạt động',
        skill: 'Giác quan',
        secondarySkill: 'Vận động tinh',
        duration: 20,
        space: 'Trong nhà / Sân vườn',
        emoji: '🫧',
        image: 'assets/images/g-18m-2.jpg',
        diagramIcons: ['🛁', '🧽', '🥄'],
        diagramLabels: ['Khay nước ấm & bọt', 'Kỳ cọ cho thú nhựa', 'Muôi vớt bóng & lau khô'],
        diagramSub: ['Trải khăn tắm lớn bên dưới', 'Dùng bàn chải/miếng bọt biển', 'Luyện cổ tay múc & đổ nước'],
        summary: 'Trẻ 1.5 – 3 tuổi cực kỳ say mê các trò chơi chuyển nước và bắt chước công việc chăm sóc. Trò chơi này giúp bé tập trung rất lâu mà vẫn rèn sự khéo léo của cổ tay.',
        materials: [
          '1 chậu nhựa rộng đựng nước ấm vừa đủ (mực nước nông 3–4cm)',
          'Một ít sữa tắm em bé tạo bọt dịu nhẹ và bàn chải cọ mềm',
          '5–6 con thú nhựa lớn (voi, hươu, sư tử) và các quả bóng nhựa cỡ lớn (đường kính ≥ 4.5cm theo chuẩn CPSC cho trẻ dưới 3 tuổi)',
          '1 cái muôi/vá múc canh và 1 chiếc khăn tắm lớn trải dưới sàn'
        ],
        steps: [
          'Trải chiếc khăn tắm dày trên sàn nhà, đặt chậu nước bọt xà phòng ấm ở giữa.',
          'Thả các bạn thú nhựa và bóng màu vào chậu, đưa cho bé chiếc bàn chải mềm để bé "tắm sạch" lưng, chân, đầu cho từng bạn thú.',
          'Hướng dẫn bé dùng chiếc muôi vớt từng quả bóng màu sắc theo yêu cầu ("Con vớt giúp mẹ quả bóng màu xanh nhé!").',
          'Cùng bé dùng khăn bông thấm khô từng bạn thú sau khi tắm xong.'
        ],
        parentScript: '"Chà chà cái lưng cho bạn Hươu và bạn Voi sạch bọt xà phòng nào! Giờ con dùng cái muôi đỏ vớt quả bóng xanh lên giúp mẹ nhé!"',
        variation: 'Thêm vài chiếc cốc đong và phễu nhựa để bé tập rót nước từ cốc lớn sang cốc nhỏ không bị tràn.',
        safety: 'Chỉ đổ lượng nước nông 3–4cm trong khay và luôn có người lớn ngồi cùng bé khi chơi với nước.'
      },
      {
        id: 'g-18m-3',
        ageGroup: '18-36m',
        ageRangeText: '20 – 36 tháng',
        title: 'Chiếc Túi Bí Ẩn — Đoán Đồ Vật Bằng Tay',
        subtitle: 'Kích thích xúc giác, trí tưởng tượng và bùng nổ vốn từ danh từ – tính từ',
        skill: 'Ngôn ngữ',
        secondarySkill: 'Tư duy',
        duration: 15,
        space: 'Trong nhà',
        emoji: '🎒',
        image: 'assets/images/g-18m-3.jpg',
        diagramIcons: ['🛍️', '✋', '💡'],
        diagramLabels: ['Bỏ 5 món đồ quen vào túi', 'Bé thò tay sờ & miêu tả', 'Đoán tên rồi rút ra'],
        diagramSub: ['Quả cam, thìa, ô tô, khối gỗ', 'Không nhìn vào trong túi vải', 'So sánh dự đoán với thực tế'],
        summary: 'Trò chơi rèn luyện khả năng liên tưởng hình ảnh trong não bộ từ cảm nhận của đôi bàn tay, đồng thời giúp trẻ mở rộng vốn từ miêu tả (tròn, dài, lăn được, mềm, cứng).',
        materials: [
          '1 chiếc túi vải dây rút không xuyên thấu hoặc vỏ gối sạch',
          '5–6 đồ vật quen thuộc trong nhà: quả cam, chiếc ô tô đồ chơi, chiếc thìa, khối gỗ vuông, lục lạc'
        ],
        steps: [
          'Cho bé xem trước cả 5–6 món đồ vật trên thảm, cùng gọi tên từng món rồi lần lượt bỏ vào chiếc túi vải bí ẩn.',
          'Mời bé thò một tay vào trong túi (không nhìn vào túi) và chạm vào một món đồ bất kỳ.',
          'Đặt câu hỏi gợi mở: "Con sờ thấy nó tròn tròn như quả cam hay có 4 bánh xe lăn được như ô tô nhỉ?"',
          'Sau khi bé đoán tên món đồ, hãy để bé rút ra khỏi túi để kiểm tra xem mình đoán có đúng không!'
        ],
        parentScript: '"Tay con đang chạm vào vật gì tròn tròn, vỏ hơi sần sùi thế nhỉ? Có phải quả cam hay chiếc xe ô tô? Rút ra xem nào: Đúng là quả cam rồi!"',
        variation: 'Đổi vai: Để bé tự đi chọn 3 món đồ trong phòng giấu vào túi và đố lại ba hoặc mẹ.',
        safety: 'Không cho các vật sắc nhọn (như chìa khóa cạnh sắc, dĩa kim loại) vào trong túi.'
      },
      {
        id: 'g-18m-4',
        ageGroup: '18-36m',
        ageRangeText: '20 – 36 tháng',
        title: 'Chú Ếch Nhảy Qua Lá Sen & Đi Cầu Thăng Bằng',
        subtitle: 'Giải phóng năng lượng, rèn sức bật hai chân và nghe hiểu hiệu lệnh',
        skill: 'Vận động thô',
        secondarySkill: 'Ngôn ngữ',
        duration: 18,
        space: 'Trong nhà / Sân vườn',
        emoji: '🐸',
        image: 'assets/images/g-18m-4.jpg',
        diagramIcons: ['🍃', '🐸', '🦩'],
        diagramLabels: ['Trải 6 "lá sen" trên sàn', 'Bật nhảy như chú ếch', 'Đi chậm & đứng vươn cao'],
        diagramSub: ['Dùng bìa xanh/thảm lót chống trượt', 'Bắt chước tiếng kêu "Ộp ộp"', 'Rèn phản xạ dừng theo hiệu lệnh'],
        summary: 'Kết hợp vận động thô với trò chơi nhập vai chú ếch xanh bật nhảy qua từng chiếc lá sen trên sàn nhà, giúp bé phát triển cơ chân khỏe khoắn và khả năng thăng bằng.',
        materials: [
          '5–6 tấm thảm xốp màu xanh hoặc tờ bìa cắt hình chiếc lá sen dán cố định xuống sàn',
          '1 bông hoa giấy đặt ở chiếc lá đích đến'
        ],
        steps: [
          'Dán cố định các tấm "lá sen" xanh cách nhau khoảng 20–30cm (phù hợp sải bước và sức bật của bé) trên sàn phòng khách.',
          'Làm mẫu và hô to: "Biến hình thành chú ếch xanh! Ộp ộp!" rồi hướng dẫn bé khuỵu nhẹ đầu gối và bật nhảy từ chiếc lá này sang chiếc lá tiếp theo.',
          'Khi nhảy tới chiếc lá có bông hoa sen ở giữa, đố bé đứng vững vỗ tay 3 cái mà không bước chân ra ngoài chiếc lá.',
          'Kết thúc mỗi vòng bằng động tác vươn hai tay lên cao làm chú hươu cao cổ hít thở sâu.'
        ],
        parentScript: '"Chú ếch con chuẩn bị nhảy sang chiếc lá sen có bông hoa hồng nào: 1, 2, 3 Bật! Ộp ộp! Chú ếch giữ thăng bằng giỏi quá!"',
        variation: 'Bật một bản nhạc thiếu nhi sôi động, khi nhạc dừng thì chú ếch phải đứng yên trên chiếc lá gần nhất.',
        safety: 'Nếu dùng giấy bìa làm lá sen, bắt buộc dán cố định mặt dưới bằng băng dính vào sàn để bé đáp chân không bị trượt.'
      },
      {
        id: 'g-18m-5',
        ageGroup: '18-36m',
        ageRangeText: '22 – 36 tháng',
        title: 'Siêu Thị Mini & Đầu Bếp Nhí Của Mẹ',
        subtitle: 'Tập đếm từ 1–5, giao tiếp lễ phép và phát triển trí tưởng tượng xã hội',
        skill: 'Sáng tạo',
        secondarySkill: 'Ngôn ngữ',
        duration: 20,
        space: 'Trong nhà',
        emoji: '🛒',
        image: 'assets/images/g-18m-5.jpg',
        diagramIcons: ['🍎', '🧺', '🍳'],
        diagramLabels: ['Bày khay rau củ quả', 'Đi chợ theo số lượng', 'Nấu ăn & mời cả nhà'],
        diagramSub: ['Cà rốt, cà chua, bông cải xanh', '"Mua giúp mẹ 2 quả cà chua"', 'Luyện câu nói "Con mời ba mẹ"'],
        summary: 'Trò chơi đóng vai đi siêu thị chọn rau củ và đứng bếp nấu ăn giúp trẻ 2–3 tuổi hiểu các tình huống giao tiếp hàng ngày, làm quen số đếm (1, 2, 3) và biết nói lời mời lễ phép.',
        materials: [
          'Bộ đồ chơi rau củ quả (hoặc rau củ thật an toàn: cà rốt, cà chua, súp lơ, bắp ngô) đặt trong khay gỗ',
          '1 chiếc giỏ mây nhỏ vừa tay bé xách',
          'Bếp đồ chơi, nồi, chảo nhỏ và muỗng gỗ'
        ],
        steps: [
          'Xếp các loại rau củ quả vào 2 chiếc khay làm "Quầy Siêu Thị Nhí" ở một góc thảm.',
          'Đưa cho bé chiếc giỏ xách và giao nhiệm vụ ngắn gọn: "Hôm nay bác đầu bếp đi siêu thị mua giúp mẹ 2 quả cà chua đỏ và 1 cây súp lơ xanh nhé!"',
          'Khi bé nhặt rau củ vào giỏ, cùng bé đếm to "Một, hai!" và đập tay thanh toán vui vẻ.',
          'Bé mang giỏ nguyên liệu về bếp đồ chơi, dùng muỗng gỗ khuấy nồi súp và múc ra bát mời ba mẹ thưởng thức.'
        ],
        parentScript: '"Chào bác đầu bếp nhí! Hôm nay bác đi chợ mua được cà chua và súp lơ tươi thế! Bác nấu cho mẹ xin một bát canh rau củ nóng hổi nhé!"',
        variation: 'Vẽ thực đơn bằng hình ảnh (2 quả cà chua + 1 củ cà rốt) lên tờ giấy nhỏ để bé nhìn theo công thức đi chợ.',
        safety: 'Chọn các đạo cụ rau củ kích thước lớn, bo tròn an toàn.'
      },
      {
        id: 'g-18m-6',
        ageGroup: '18-36m',
        ageRangeText: '20 – 36 tháng',
        title: 'Xâu Hạt Gỗ & Cắm Kẽm Nhung Qua Rổ Nhựa',
        subtitle: 'Rèn độ chính xác tuyệt vời cho mắt – tay và sự kiên trì tập trung sâu',
        skill: 'Vận động tinh',
        secondarySkill: 'Tư duy',
        duration: 18,
        space: 'Trong nhà',
        emoji: '🧶',
        image: 'assets/images/g-18m-6.jpg',
        diagramIcons: ['🥣', '🧵', '📿'],
        diagramLabels: ['Úp rổ nhựa có lỗ tròn', 'Cắm dây kẽm nhung màu', 'Xâu hạt gỗ lớn vào dây'],
        diagramSub: ['Chọn rổ lỗ thoáng 4–5mm', 'Tạo hình chú nhím nhiều màu', 'Xen kẽ hạt tròn – hạt vuông'],
        summary: 'Một hoạt động luyện vận động tinh chuẩn Montessori giúp đôi tay bé 2–3 tuổi trở nên cực kỳ khéo léo: ngắm chuẩn từng lỗ nhỏ trên chiếc rổ úp ngược để cắm dây kẽm nhung và xâu hạt gỗ lớn.',
        materials: [
          '1 chiếc rổ nhựa hoặc chao vớt mì có các lỗ tròn đều nhau',
          '8–10 sợi dây kẽm nhung (pipe cleaners) nhiều màu sắc, gập tròn 2 đầu để không nhọn',
          '6–8 hạt gỗ cỡ lớn có lỗ rộng (hoặc ống mì nui cỡ đại)'
        ],
        steps: [
          'Úp ngược chiếc rổ nhựa trên thảm chơi và đặt các sợi dây kẽm nhung màu sắc bên cạnh.',
          'Làm mẫu cầm 1 sợi dây kẽm nhung màu đỏ và luồn đầu dây vào một lỗ nhỏ trên đáy rổ để sợi dây dựng đứng lên như chiếc gai của chú nhím.',
          'Khuyến khích bé tiếp tục cắm hết các sợi dây màu sắc quanh chiếc rổ tạo thành "Chú Nhím Cầu Vồng".',
          'Nâng cao: Hướng dẫn bé cầm các hạt gỗ lớn xâu từng hạt qua sợi dây kẽm nhung theo thứ tự màu sắc.'
        ],
        parentScript: '"Con ngắm thật chuẩn cái lỗ nhỏ trên lưng bạn rổ rồi luồn sợi dây màu vàng vào nhé... Tuyệt quá, chú nhím của con đã có thêm một chiếc gai màu vàng rồi!"',
        variation: 'Thay kẽm nhung bằng những chiếc ống hút nhựa cứng hoặc que kem màu để bé thả lọt qua lỗ hộp sữa.',
        safety: 'Gập tròn hai đầu sợi kẽm nhung và chỉ sử dụng hạt gỗ lớn có đường kính ≥ 3.2cm (chuẩn CPSC 16 CFR 1501.4 cho trẻ dưới 3 tuổi).'
      },
      {
        id: 'g-18m-7',
        ageGroup: '18-36m',
        ageRangeText: '18 – 36 tháng',
        title: 'Chiếc Gương Cảm Xúc & Đồng Dao Nu Na Nu Nống',
        subtitle: 'Nhận biết biểu cảm khuôn mặt (EQ) và gắn kết qua bài đồng dao nhịp chân',
        skill: 'Dân gian & EQ',
        secondarySkill: 'Ngôn ngữ',
        duration: 15,
        space: 'Trong nhà',
        emoji: '🪞',
        image: 'assets/images/g-18m-7.jpg',
        diagramIcons: ['🪞', '😮', '🦶'],
        diagramLabels: ['Soi gương cùng mẹ', 'Làm mặt Vui – Ngạc nhiên', 'Duỗi chân chơi Nu Na Nu Nống'],
        diagramSub: ['Gương cầm tay an toàn chống vỡ', 'Gọi tên cảm xúc của bé', 'Đập tay lên chân theo nhịp thơ'],
        summary: 'Giúp trẻ từ 18–36 tháng gọi tên được các cảm xúc cơ bản của bản thân qua trò chơi làm mặt xấu – mặt vui trước gương, kết hợp bài đồng dao "Nu na nu nống" ấm áp của tuổi thơ Việt.',
        materials: [
          '1 chiếc gương cầm tay viền nhựa hoặc gương mica an toàn cho trẻ',
          'Thảm ngồi êm ái cho hai mẹ con'
        ],
        steps: [
          'Hiệp 1 (Chiếc gương cảm xúc): Mẹ và bé cùng nhìn vào gương. Mẹ hô: "Làm khuôn mặt cười thật tươi nào!", "Làm khuôn mặt ngạc nhiên chữ O nào: Ồ!", "Làm khuôn mặt đang buồn ngủ nào!".',
          'Giúp bé liên hệ cảm xúc với tình huống: "Khi con được ăn chuối ngọt, mặt con vui tươi thế này nè!".',
          'Hiệp 2 (Đồng dao Nu na nu nống): Hai mẹ con ngồi duỗi thẳng chân cạnh nhau, mẹ vừa vỗ nhẹ lần lượt lên từng bàn chân vừa đọc nhịp nhàng: "Nu na nu nống / Đánh trống phất cờ / Mở cuộc thi đua / Chân ai sạch sẽ / Gót đỏ hồng hào / Không bẩn tí nào / Được vào đánh trống!"',
          'Chân của ai được chạm đúng chữ "Trống!" cuối cùng thì co chân lên trong tiếng cười giòn tan.'
        ],
        parentScript: '"Nhìn vào gương xem ai đang há miệng chữ O ngạc nhiên thế kia? Bây giờ hai mẹ con duỗi chân ra chơi Nu na nu nống xem chân ai sạch được vào đánh trống nhé!"',
        variation: 'Vẽ 4 khuôn mặt cảm xúc (Vui, Buồn, Ngạc nhiên, Tức giận) lên 4 chiếc đĩa giấy để bé giơ lên đoán.',
        safety: 'Sử dụng gương có khung bọc nhựa chắc chắn và không để bé tự cầm gương chạy nhảy.'
      },

      // ---------------- NHÓM 3: 3 - 5 TUỔI (7 TRÒ CHƠI) ----------------
      {
        id: 'g-3y-1',
        ageGroup: '3-5y',
        ageRangeText: '3 – 5 tuổi',
        title: 'Cắm Trại Trong Lều Chăn & Đảo Đệm Không Chạm Đất',
        subtitle: 'Vận động phối hợp toàn thân, lập kế hoạch di chuyển và đóng vai phiêu lưu',
        skill: 'Vận động thô',
        secondarySkill: 'Sáng tạo',
        duration: 25,
        space: 'Trong nhà',
        emoji: '⛺',
        image: 'assets/images/g-3y-1.jpg',
        diagramIcons: ['⛺', '🛋️', '🔥'],
        diagramLabels: ['Dựng lều chăn sofa', 'Bắc cầu gối vượt suối', 'Đọc truyện bên lửa trại giấy'],
        diagramSub: ['Phủ ga giường qua ghế sofa', 'Đi trên các đệm gối không chạm sàn', 'Mang theo gấu bông & sách tranh'],
        summary: 'Biến phòng khách thành khu rừng cắm trại kỳ thú với chiếc lều bằng khăn trải giường và thử thách di chuyển qua những "hòn đảo gối" mà không chạm chân xuống mặt đất.',
        materials: [
          '1 tấm ga trải giường mỏng hoặc chăn mỏng, vài quyển sách đặt giữ mép lều trên sofa',
          '5–6 chiếc gối tựa sofa và đệm lót',
          'Vài tờ giấy màu cam/đỏ vò nhẹ xếp trên đĩa làm "lửa trại" và truyện tranh của bé'
        ],
        steps: [
          'Cùng bé phủ tấm ga giường qua lưng ghế sofa để tạo thành một chiếc lều trại ấm cúng.',
          'Xếp các chiếc gối sofa trên sàn nhà tạo thành con đường dẫn vào lều; quy định sàn nhà là "dòng suối", hai mẹ con chỉ được bò hoặc bước trên các hòn đảo gối.',
          'Thử thách nâng cao: Chỉ dùng 2 chiếc gối, đứng trên gối số 1 rồi tự tay nhấc gối số 2 đặt lên phía trước để bắc cầu tiến về lều.',
          'Khi đã về tới lều, cùng ngồi quanh đĩa lửa trại bằng giấy màu và đọc sách tranh cùng bạn gấu bông.'
        ],
        parentScript: '"Cẩn thận nhé nhà thám hiểm ơi! Dòng suối đang chảy quanh đảo gối kìa, con bò qua chiếc gối màu xanh rồi vào lều sưởi ấm bên lửa trại nhé!"',
        variation: 'Dùng hộp giấy carton lớn kèm chiếc muỗng gỗ dài làm "chiếc thuyền chèo vượt thác" trước khi cập bến lều trại.',
        safety: 'Chỉ dùng ghế sofa nặng, vững chãi làm khung lều; không cột dây chăn vào các vật cao dễ đổ.'
      },
      {
        id: 'g-3y-2',
        ageGroup: '3-5y',
        ageRangeText: '3 – 5 tuổi',
        title: 'Rạp Chiếu Bóng Đèn Pin Trên Tường Đêm',
        subtitle: 'Phát triển ngôn ngữ kể chuyện, trí tưởng tượng và tìm hiểu hiện tượng bóng tối',
        skill: 'Ngôn ngữ',
        secondarySkill: 'Khoa học & STEM',
        duration: 20,
        space: 'Trong nhà',
        emoji: '🔦',
        image: 'assets/images/g-3y-2.jpg',
        diagramIcons: ['🔦', '🖐️', '🐇'],
        diagramLabels: ['Chiếu đèn pin lên tường', 'Tạo hình thỏ & chim bằng tay', 'Cùng sáng tác câu chuyện'],
        diagramSub: ['Tắt bớt đèn phòng ngủ buổi tối', 'Di chuyển gần – xa xem bóng to nhỏ', 'Lồng tiếng đối thoại nhân vật'],
        summary: 'Một hoạt động tuyệt vời vào buổi tối trước giờ đi ngủ: dùng đèn pin tạo bóng bàn tay chú thỏ, chú chim bay lên tường để hai cha con cùng sáng tác câu chuyện cổ tích.',
        materials: [
          '1 chiếc đèn pin ánh sáng vàng ấm',
          'Đôi bàn tay của ba mẹ và bé (có thể cắt thêm hình ngôi sao, khủng long bằng bìa cứng)',
          'Một bức tường trống màu sáng bên cạnh giường ngủ'
        ],
        steps: [
          'Tắt bớt đèn phòng ngủ và bật đèn pin chiếu thẳng vào bức tường trống cách khoảng 1 – 1.5 mét.',
          'Hướng dẫn bé đưa bàn tay vào khoảng giữa đèn pin và tường để tạo bóng chú thỏ vẫy tai và chú chim vỗ cánh bay.',
          'Cho bé thử đưa bàn tay lại gần đèn pin (bóng chú thỏ phóng to khổng lồ) rồi đưa lại gần tường (bóng thu nhỏ lại) để khám phá khoa học ánh sáng.',
          'Cùng bé dựng vở kịch ngắn: "Chú thỏ nhỏ và chú chim đi tìm ngôi sao lạc đường" và để bé tự lồng tiếng cho nhân vật.'
        ],
        parentScript: '"Nhìn kìa! Khi con vẫy hai ngón tay, đôi tai bạn Thỏ trên tường cũng ngoáy theo luôn! Hôm nay bạn Thỏ muốn rủ bạn Chim bay đi đâu chơi nhỉ?"',
        variation: 'Dán các ngôi sao dạ quang hoặc cắt giấy kính màu dán qua đầu đèn pin để tạo ánh trăng nhiều màu sắc.',
        safety: 'Nhắc bé luôn hướng đèn pin về phía tường, không chiếu trực tiếp ánh sáng đèn pin vào mắt.'
      },
      {
        id: 'g-3y-3',
        ageGroup: '3-5y',
        ageRangeText: '3 – 5 tuổi',
        title: 'Thám Tử Tìm Màu Sắc & Hình Học Quanh Nhà',
        subtitle: 'Rèn óc quan sát, phân loại đa tiêu chí (hình dạng + màu sắc) và tập trung',
        skill: 'Tư duy',
        secondarySkill: 'Vận động thô',
        duration: 20,
        space: 'Trong nhà',
        emoji: '🕵️',
        image: 'assets/images/g-3y-3.jpg',
        diagramIcons: ['🔍', '🟦', '🟠'],
        diagramLabels: ['Đặt thảm phân loại hình', 'Dùng kính lúp đi tìm đồ', 'Xếp đúng nhóm Tròn / Vuông'],
        diagramSub: ['Bìa hình tròn & hình vuông lớn', 'Tìm nắp hộp, cúc áo, khối gỗ', 'Giải thích vì sao con chọn'],
        summary: 'Biến bé thành thám tử nhí cầm kính lúp đi tìm các đồ vật trong phòng khớp với mật lệnh về hình học (tròn, vuông, chữ nhật) và màu sắc mà ba mẹ đưa ra.',
        materials: [
          '2–3 tấm bìa màu lớn cắt dạng Hình Tròn và Hình Vuông đặt trên thảm làm "Trạm Tập Kết"',
          '1 chiếc kính lúp đồ chơi của bé',
          'Các đồ vật an toàn quanh phòng: nắp hộp tròn, khối gỗ vuông, cuốn sách nhỏ, cúc áo lớn, bánh xe đồ chơi'
        ],
        steps: [
          'Đặt tấm bìa Hình Tròn và tấm bìa Hình Vuông lên giữa tấm thảm phòng khách.',
          'Trao kính lúp cho bé và phát mật lệnh Vòng 1: "Thám tử hãy tìm giúp 3 đồ vật có dạng Hình Tròn đặt lên trạm màu cam!"',
          'Vòng 2: Nâng độ khó kết hợp 2 điều kiện "Tìm 1 đồ vật vừa có hình vuông vừa có màu đỏ/vàng".',
          'Cùng bé cầm kính lúp kiểm tra lại từng món đồ trên thảm, đếm số cạnh của hình vuông và lăn thử các vật hình tròn.'
        ],
        parentScript: '"Thám tử Nhí tìm được cái nắp hộp và chiếc cúc áo tròn xoe giỏi quá! Đố thám tử biết vì sao các bạn hình tròn lại lăn được còn khối vuông thì đứng im nhỉ?"',
        variation: 'Chơi tìm đồ vật theo chữ cái đầu tiên hoặc theo chất liệu (gỗ, nhựa, vải mềm).',
        safety: 'Dặn bé chỉ lấy những món đồ ở tầm thấp vừa tay, không leo trèo lên kệ cao.'
      },
      {
        id: 'g-3y-4',
        ageGroup: '3-5y',
        ageRangeText: '3 – 5 tuổi',
        title: 'Tiệm Bánh Đất Nặn & In Vân Lá Tự Nhiên',
        subtitle: 'Luyện cơ bàn tay chuẩn bị cầm bút, kích thích sáng tạo tạo hình nghệ thuật',
        skill: 'Sáng tạo',
        secondarySkill: 'Vận động tinh',
        duration: 25,
        space: 'Trong nhà',
        emoji: '🧁',
        image: 'assets/images/g-3y-4.jpg',
        diagramIcons: ['🤲', '🌿', '🧁'],
        diagramLabels: ['Nhào & cán phẳng đất nặn', 'Cán chiếc lá in đường gân', 'Tạo hình bánh Cupcake'],
        diagramSub: ['Dùng cây lăn gỗ luyện lực 2 tay', 'Khám phá họa tiết thiên nhiên', 'Đặt vào khuôn giấy & mở tiệm'],
        summary: 'Chơi đất nặn kết hợp khuôn cắt bánh và in gân lá cây thật là bài tập tuyệt vời nhất giúp đôi bàn tay trẻ 3–5 tuổi khỏe, dẻo dai trước khi bước vào giai đoạn tập viết chữ.',
        materials: [
          '4–5 màu đất nặn an toàn cho trẻ (bột mì tự nhiên không độc hại)',
          'Cây lăn bột gỗ nhỏ, khuôn cắt hình ngôi sao/bông hoa và vài chiếc cốc giấy cupcake',
          '2–3 chiếc lá cây tươi có đường gân nổi rõ'
        ],
        steps: [
          'Hướng dẫn bé dùng hai bàn tay nhào mềm đất nặn, vo tròn và dùng cây lăn gỗ cán phẳng trên mặt giấy lót.',
          'Đặt một chiếc lá cây lên mặt đất nặn phẳng, dùng cây lăn lăn nhẹ qua một lượt rồi bóc chiếc lá lên để bé chiêm ngưỡng đường vân lá in sắc nét.',
          'Dùng khuôn ngôi sao, bông hoa cắt đất nặn và xếp chồng nhiều màu vào cốc giấy làm những chiếc bánh Cupcake nhiều tầng.',
          'Xếp bánh lên khay và chơi trò chủ tiệm bánh ngọt giới thiệu hương vị từng chiếc bánh cho ba mẹ.'
        ],
        parentScript: '"Nhìn đường gân chiếc lá in lên miếng đất nặn đẹp như một bức tranh kìa! Chủ tiệm làm cho mẹ một chiếc bánh cupcake vị dâu trang trí ngôi sao vàng nhé!"',
        variation: 'Dùng que tăm bông hoặc ống hút cắt ngắn để bé chấm tạo họa tiết chấm bi và cắm làm nến sinh nhật trên bánh.',
        safety: 'Sử dụng đất nặn nguồn gốc bột mì an toàn và rửa tay sạch sau khi chơi.'
      },
      {
        id: 'g-3y-5',
        ageGroup: '3-5y',
        ageRangeText: '3 – 5 tuổi',
        title: 'Đua Thổi Bóng Bàn Qua Mê Cung Ống Hút',
        subtitle: 'Luyện hơi thở bổ trợ phát âm tròn chữ và khả năng điều khiển lực thổi',
        skill: 'Vận động tinh',
        secondarySkill: 'Ngôn ngữ',
        duration: 15,
        space: 'Trong nhà',
        emoji: '💨',
        image: 'assets/images/g-3y-5.jpg',
        diagramIcons: ['🧱', '🥤', '🥅'],
        diagramLabels: ['Xếp mê cung khối gỗ', 'Thổi bóng qua cổng vòm', 'Đua bóng vào cốc đích'],
        diagramSub: ['Tạo 2 làn đua song song trên bàn', 'Hít sâu bằng mũi, thổi qua ống hút', 'Cốc nhựa dán ở mép bàn đón bóng'],
        summary: 'Bài tập kiểm soát luồng hơi qua ống hút cực kỳ hữu ích cho cơ miệng và khả năng phát âm rõ chữ của trẻ mầm non, được thiết kế thành một cuộc đua bóng qua mê cung khối gỗ cùng mẹ.',
        materials: [
          '2 quả bóng bàn nhẹ màu trắng/cam',
          '2 chiếc ống hút giấy sọc màu',
          'Bộ khối gỗ xếp hình (có các khối chữ nhật và khối cổng vòm)',
          '1 chiếc cốc nhựa dán cố định ở cuối bàn làm đích đến'
        ],
        steps: [
          'Cùng bé xếp các khối gỗ trên mặt bàn thành một đường đua mê cung có các cổng vòm dẫn về chiếc cốc đích.',
          'Đặt quả bóng bàn ở vạch xuất phát; hướng dẫn bé thổi hơi qua ống hút (không dùng đầu ống hút đẩy bóng) để điều khiển bóng lăn.',
          'Thử thách bé điều chỉnh hơi thổi: thổi nhẹ nhàng khi bóng đi qua cổng vòm hẹp và thổi dài khi ở đoạn đường thẳng.',
          'Hai mẹ con cùng đua xem ai đưa được 3 quả bóng lăn gọn vào chiếc cốc đích nhanh nhất!'
        ],
        parentScript: '"Cổng vòm màu vàng phía trước kìa, con thổi nhẹ thôi để bóng chui qua cổng nhé... Qua rồi! Giờ thổi một hơi dài cho bóng lăn thẳng vào cốc đích nào!"',
        variation: 'Thử nghiệm thổi các vật có trọng lượng khác nhau (quả bông gòn nhẹ, quả bóng bàn, chiếc lá khô) xem vật nào lăn nhanh nhất.',
        safety: 'Dặn bé ngồi ngay ngắn tại bàn khi cầm ống hút, không vừa ngậm ống hút vừa chạy nhảy.'
      },
      {
        id: 'g-3y-6',
        ageGroup: '3-5y',
        ageRangeText: '3 – 5 tuổi',
        title: 'Thí Nghiệm Giải Cứu Khủng Long Trong Đá Băng',
        subtitle: 'Khám phá hiện tượng nóng chảy của nước đá và luyện cơ ngón tay bóp ống nhỏ giọt',
        skill: 'Khoa học & STEM',
        secondarySkill: 'Vận động tinh',
        duration: 25,
        space: 'Trong nhà / Sân vườn',
        emoji: '🦖',
        image: 'assets/images/g-3y-6.jpg',
        diagramIcons: ['🧊', '💧', '🦕'],
        diagramLabels: ['Đông đá thú nhỏ trong khay', 'Nhỏ nước ấm & quét cọ', 'Giải cứu trọn vẹn khủng long'],
        diagramSub: ['Pha chút màu thực phẩm nhạt', 'So sánh nước ấm và chút muối', 'Lau khô & phân loại khủng long'],
        summary: 'Một thí nghiệm khoa học kết hợp vận động tinh khiến mọi em bé 3–5 tuổi đều mê mẩn: dùng ống nhỏ giọt hút nước ấm và cọ vẽ để làm tan chảy từng khối băng màu, giải cứu các bạn khủng long bị đóng băng.',
        materials: [
          '4–5 mô hình khủng long nhựa nhỏ (đã ngâm trong cốc/khuôn nước pha màu thực phẩm và để ngăn đá từ hôm trước)',
          '1 chiếc khay sâu lòng, 1 bát nước ấm vừa phải và 1 thìa muối hạt nhỏ',
          '1 ống nhỏ giọt (pipette nhựa) và 1 cây cọ vẽ'
        ],
        steps: [
          'Lấy các viên đá băng có chứa khủng long ra đặt lên khay trước mặt bé và kể câu chuyện: "Kỷ Băng Hà đã đóng băng các bạn khủng long rồi, nhà khoa học nhí hãy giải cứu các bạn ấy nhé!"',
          'Hướng dẫn bé dùng ngón cái và ngón trỏ bóp đầu ống nhỏ giọt để hút nước ấm trong bát rồi nhỏ từng giọt lên vị trí chiếc đuôi hoặc đầu khủng long.',
          'Cho bé rắc thử một chút muối ăn lên mặt viên đá và dùng cọ quét nhẹ để quan sát bề mặt đá tạo thành các rãnh tan chảy nhanh hơn.',
          'Mỗi khi một chú khủng long thoát khỏi lớp băng, cùng bé lau khô và xếp lên khăn.'
        ],
        parentScript: '"Con nhỏ nước ấm vào đúng chỗ cái sừng của bạn Khủng long Ba Sừng kìa, lớp băng đang tan chảy thành nước rồi! Cố lên, sắp cứu được bạn ấy ra rồi!"',
        variation: 'Đông đá các cánh hoa tươi hoặc các chữ cái nhựa để bé vừa giải cứu vừa ghép tên của mình.',
        safety: 'Chỉ dùng nước ấm nhẹ (khoảng 38–40°C, kiểm tra bằng cổ tay người lớn trước) để tuyệt đối an toàn cho da tay của bé.'
      },
      {
        id: 'g-3y-7',
        ageGroup: '3-5y',
        ageRangeText: '3 – 5 tuổi',
        title: 'Trò Chơi Dân Gian Rồng Rắn Lên Mây & Cá Sấu Lên Bờ',
        subtitle: 'Phát triển phản xạ nhanh nhẹn, tinh thần đồng đội và thuộc lòng đồng dao Việt',
        skill: 'Dân gian & EQ',
        secondarySkill: 'Vận động thô',
        duration: 20,
        space: 'Trong nhà / Sân vườn',
        emoji: '🐉',
        image: 'assets/images/g-3y-7.jpg',
        diagramIcons: ['🚂', '🗣️', '🏃'],
        diagramLabels: ['Nối đuôi nắm vạt áo nhau', 'Hỏi đáp cùng "Thầy thuốc"', 'Đầu rồng dang tay bảo vệ đuôi'],
        diagramSub: ['Đi lượn vòng vừa đọc đồng dao', '"Có nhà hay không?" - "Xin khúc đuôi"', 'Rèn tinh thần đoàn kết & phản xạ'],
        summary: 'Mang không khí tuổi thơ rộn rã vào sân nhà hoặc phòng khách với trò chơi dân gian "Rồng rắn lên mây" và "Cá sấu lên bờ", giúp trẻ mầm non học cách phối hợp nhịp nhàng cùng gia đình, bạn bè.',
        materials: [
          'Không gian sân nhà hoặc phòng khách rộng rãi',
          'Có thể chơi từ 3 người trở lên (ba làm Thầy thuốc, mẹ làm Đầu rồng, bé làm Khúc đuôi)'
        ],
        steps: [
          'Mẹ làm "Đầu rồng", bé (và anh chị/bạn) nắm chắc vạt áo người phía trước làm "Khúc đuôi". Ba ngồi ở một góc làm "Thầy thuốc".',
          'Đoàn rồng rắn vừa đi lượn vòng vừa đọc vang: "Rồng rắn lên mây / Có cây lúc lắc / Có nhà hiển vinh (điểm binh) / Hỏi thăm thầy thuốc / Có nhà hay không?"',
          'Sau màn đối đáp vui nhộn với Thầy thuốc ("Xin khúc đầu?" - "Những xương cùng xẩu", "Xin khúc giữa?" - "Những máu cùng me", "Xin khúc đuôi?" - "Tha hồ mà đuổi!"), Thầy thuốc chạy tìm cách chạm nhẹ vào bé ở khúc đuôi.',
          'Mẹ làm Đầu rồng dang rộng hai tay che chở, bé ở phía sau di chuyển khéo léo theo bước chân của mẹ để không bị rời hàng!'
        ],
        parentScript: '"Tha hồ mà đuổi! Bạn Khúc Đuôi bám chắc vào áo mẹ nhé, nghiêng sang trái nào, nghiêng sang phải nào, không để bác Thầy thuốc bắt được đâu!"',
        variation: 'Khi chỉ có 2 mẹ con: Chơi trò "Cá sấu lên bờ" — quy định các tấm thảm là "Bờ", sàn nhà là "Dưới nước", bé phải nhảy nhanh lên bờ khi cá sấu xuất hiện.',
        safety: 'Dặn bé nắm vào vạt áo người phía trước (không nắm cổ áo) và chạy tốc độ vừa phải để không bị ngã.'
      },

      // ---------------- NHÓM 4: 5 - 7 TUỔI (7 TRÒ CHƠI) ----------------
      {
        id: 'g-5y-1',
        ageGroup: '5-7y',
        ageRangeText: '5 – 7 tuổi',
        title: 'Truy Tìm Kho Báu Theo Bản Đồ Vẽ Tay',
        subtitle: 'Đọc hiểu ký hiệu không gian, định hướng vị trí 2D–3D và giải câu đố gợi ý',
        skill: 'Tư duy',
        secondarySkill: 'Vận động thô',
        duration: 25,
        space: 'Trong nhà / Sân vườn',
        emoji: '🗺️',
        image: 'assets/images/g-5y-1.jpg',
        diagramIcons: ['🗺️', '🔍', '🎁'],
        diagramLabels: ['Vẽ sơ đồ phòng / sân vườn', 'Giải 4 trạm câu đố gợi ý', 'Tìm thấy rương kho báu'],
        diagramSub: ['Đánh dấu các mốc: Sofa, Chậu cây', 'Mỗi trạm dẫn tới trạm tiếp theo', 'Đổi vai: Bé vẽ bản đồ đố lại'],
        summary: 'Trẻ 5–7 tuổi cực kỳ hào hứng khi được cầm một tấm bản đồ kho báu thật sự để đối chiếu với không gian quanh nhà và sân vườn, qua đó rèn tư duy bản đồ và kỹ năng quan sát.',
        materials: [
          '1 tờ giấy lớn vẽ sơ đồ đơn giản của phòng khách và góc sân vườn',
          '4 mảnh giấy nhỏ ghi/vẽ câu đố dẫn đường cho 4 trạm',
          '1 hộp nhỏ làm "Rương Kho Báu" và 1 chiếc kính lúp'
        ],
        steps: [
          'Giấu 4 mảnh gợi ý ở 4 vị trí (VD: cạnh chậu cây, dưới bàn gỗ, kẹp trong sách, bên hồ nước nhỏ) và giấu Rương Kho Báu ở điểm cuối.',
          'Trao cho bé tấm Bản Đồ Kho Báu có đánh dấu đường chấm đứt nét và các ký hiệu chiếc lá, cành cây.',
          'Tại mỗi trạm, bé dùng kính lúp quan sát manh mối để tìm ra vị trí của trạm kế tiếp.',
          'Sau khi mở được Rương Kho Báu, khuyến khích bé tự vẽ một tấm bản đồ mới để giấu kho báu và đố lại ba mẹ!'
        ],
        parentScript: '"Theo bản đồ này, từ bàn thủ công con đi theo đường chấm đứt nét ra cửa kính sẽ thấy trạm số 2 cạnh chậu cây. Con thử tìm xem mật thư nằm ở đâu nhé!"',
        variation: 'Bổ sung la bàn hoặc hướng dẫn theo bước chân ("Đi thẳng 6 bước, rẽ phải 3 bước") để rèn định hướng không gian.',
        safety: 'Chỉ giấu mật thư ở những nơi bằng phẳng, an toàn, tránh ổ điện hoặc khu vực trơn ướt.'
      },
      {
        id: 'g-5y-2',
        ageGroup: '5-7y',
        ageRangeText: '5 – 7 tuổi',
        title: 'Xưởng Đóng Thuyền Giấy Origami & Thử Thách Chở Hàng',
        subtitle: 'Rèn tính tỉ mỉ khi gấp giấy và khám phá lực đẩy của nước (nổi – chìm)',
        skill: 'Khoa học & STEM',
        secondarySkill: 'Sáng tạo',
        duration: 25,
        space: 'Trong nhà / Sân vườn',
        emoji: '⛵',
        image: 'assets/images/g-5y-2.jpg',
        diagramIcons: ['📄', '⛵', '🪙'],
        diagramLabels: ['Gấp thuyền giấy & giấy bạc', 'Thả nổi trên chậu nước', 'Đếm số đồng xu chở được'],
        diagramSub: ['Miết thẳng từng nếp gấp đối xứng', 'So sánh thuyền đáy hẹp & đáy rộng', 'Ghi lại kỷ lục số đồng xu'],
        summary: 'Không chỉ dừng lại ở việc gấp thuyền giấy truyền thống, trò chơi còn biến thành một thí nghiệm khoa học thực nghiệm khi bé dự đoán và kiểm chứng xem chiếc thuyền chở được bao nhiêu đồng xu trước khi chìm.',
        materials: [
          'Giấy màu thủ công và 1 cuộn giấy bạc bọc thực phẩm (nhôm)',
          '1 chậu nước rộng đặt ở sân hoặc ban công',
          '15–20 đồng xu nhỏ hoặc cúc áo nhựa đồng kích cỡ'
        ],
        steps: [
          'Hướng dẫn bé gấp các chiếc thuyền giấy màu sắc và gấp thêm 2 chiếc thuyền từ giấy bạc (1 chiếc lòng hẹp, 1 chiếc đáy rộng).',
          'Thả tất cả thuyền xuống chậu nước để bé quan sát độ nổi cân bằng của từng chiếc.',
          'Bắt đầu thử thách "Tàu chở hàng": Đố bé đoán xem thuyền giấy bạc chở được mấy đồng xu, rồi lần lượt đặt nhẹ từng đồng xu vào khoang thuyền và đếm to.',
          'Giải thích theo nguyên lý Lực đẩy Ác-si-mét (F_A = d.V): thuyền có đáy rộng và thành cao sẽ chiếm chỗ thể tích nước lớn hơn trước khi nước tràn qua mạn, tạo ra lực đẩy nổi lớn hơn để chở được nhiều đồng xu hơn.'
        ],
        parentScript: '"Thuyền giấy bạc của con đã chở được 10 đồng xu rồi mà vẫn nổi vững vàng! Theo con, nếu mình rải đều đồng xu ra khắp đáy thuyền thay vì chất một chỗ thì thuyền có chở thêm được nữa không?"',
        variation: 'Dùng ống hút thổi gió đẩy hai chiếc thuyền đua từ bờ bên này sang bờ bên kia của chậu nước.',
        safety: 'Lau khô nước vương trên sàn ngay sau khi chơi để tránh trơn trượt.'
      },
      {
        id: 'g-5y-3',
        ageGroup: '5-7y',
        ageRangeText: '5 – 7 tuổi',
        title: 'Đoàn Tàu Nối Từ & Vòng Tròn Kể Chuyện Tiếp Sức',
        subtitle: 'Mở rộng vốn từ tiếng Việt, phản xạ ngôn ngữ nhanh và tư duy mạch truyện',
        skill: 'Ngôn ngữ',
        secondarySkill: 'Sáng tạo',
        duration: 15,
        space: 'Trong nhà',
        emoji: '🚂',
        image: 'assets/images/g-5y-3.jpg',
        diagramIcons: ['⚽', '🔗', '📖'],
        diagramLabels: ['Chuyền bóng nối chữ cuối', 'Thêm luật chủ đề từ vựng', 'Kể chuyện mỗi người 1 câu'],
        diagramSub: ['Ngôi sao -> Sao sáng -> Sáng sớm', 'Chủ đề: Động vật, Thiên nhiên', 'Cùng sáng tác truyện cổ tích mới'],
        summary: 'Trò chơi ngôn ngữ ngồi vòng tròn trên thảm truyền bóng cho nhau giúp trẻ 5–7 tuổi làm giàu vốn từ ghép, phản xạ nhanh và biết lắng nghe để nối tiếp mạch câu chuyện của ba mẹ.',
        materials: [
          '1 quả bóng vải mềm nhiều màu để chuyền tay người đến lượt nói',
          'Giấy và bút màu nếu bé muốn vẽ lại nhân vật trong câu chuyện vừa sáng tác'
        ],
        steps: [
          'Cả nhà ngồi thành vòng tròn trên thảm. Hiệp 1 (Đoàn tàu nối từ): Người cầm bóng nói một từ 2 tiếng (VD: "Ngôi sao") rồi chuyền bóng cho người bên cạnh nói từ bắt đầu bằng chữ cuối ("Sao mai" → "Mai vàng").',
          'Hiệp 2 (Vòng tròn kể chuyện tiếp sức): Mẹ cầm bóng mở đầu 1 câu ("Trong khu rừng mùa thu, có chú Gấu nhỏ nhìn thấy một chú Chim xanh và chú Hươu sao..."), rồi chuyền bóng cho bé kể tiếp câu thứ 2.',
          'Mỗi lần bóng chuyền đến tay ai, người đó thêm một tình tiết bất ngờ cho đến khi câu chuyện có một cái kết thật đẹp.',
          'Khuyến khích bé đặt tên cho câu chuyện vừa sáng tác của cả gia đình.'
        ],
        parentScript: '"Bóng tới tay con rồi! Chú Gấu nhỏ và chú Chim xanh vừa tìm thấy chiếc chìa khóa phát sáng dưới gốc cây, theo con chiếc chìa khóa đó sẽ mở ra cánh cửa nào?"',
        variation: 'Rút 3 từ khóa ngẫu nhiên (VD: "Cầu vồng", "Chiếc thuyền", "Hạt dẻ") và cả nhà phải khéo léo đưa đủ 3 từ đó vào câu chuyện.',
        safety: 'Luôn khích lệ những ý tưởng ngộ nghĩnh của trẻ để con tự tin diễn đạt trọn câu.'
      },
      {
        id: 'g-5y-4',
        ageGroup: '5-7y',
        ageRangeText: '5 – 7 tuổi',
        title: 'Thử Thách Tia Laser Dây Len Điệp Viên Nhí',
        subtitle: 'Rèn sự dẻo dai, uốn người khéo léo và kiểm soát không gian cơ thể',
        skill: 'Vận động thô',
        secondarySkill: 'Tư duy',
        duration: 20,
        space: 'Trong nhà',
        emoji: '🕸️',
        image: 'assets/images/g-5y-4.jpg',
        diagramIcons: ['🧶', '🤸', '🏅'],
        diagramLabels: ['Chăng dây len zíc-zắc', 'Chui & bước không chạm dây', 'Mang "mật thư" về đích'],
        diagramSub: ['Dán dây len giữa ghế & hành lang', 'Cúi thấp, bước cao, xoay người', 'Đếm thời gian hoàn thành'],
        summary: 'Dùng các sợi dây len màu sắc dán chéo qua lại giữa các chiếc ghế và tường hành lang để tạo thành "hàng rào tia laser", thử thách bé vượt qua mà không làm chạm hay bung sợi dây nào.',
        materials: [
          'Các sợi dây len màu sắc nổi bật (đỏ, vàng, xanh lá, xanh dương)',
          'Băng dính giấy màu để dán cố định đầu dây vào tường và lưng ghế (dễ bung ra nếu vướng mạnh)',
          '3 món đồ chơi đặt ở cuối hành lang làm "Kho báu cần thu hồi"'
        ],
        steps: [
          'Dùng băng dính giấy dán các sợi dây len chăng chéo ở các độ cao khác nhau (thấp ngang cổ chân, ngang đầu gối và cao ngang ngực bé) dọc hành lang hoặc giữa hai hàng ghế.',
          'Giải thích luật chơi: Bé là điệp viên nhí cần vượt qua mạng lưới dây len để lấy 1 món đồ ở đầu bên kia rồi quay về mà không làm rơi sợi dây nào.',
          'Hướng dẫn bé quan sát trước lộ trình: đoạn nào nên nhấc cao chân bước qua, đoạn nào nên cúi người luồn bên dưới.',
          'Sau mỗi lượt thành công, để bé tự tay thiết kế lại vị trí các sợi dây len để thử thách ba mẹ!'
        ],
        parentScript: '"Điệp viên nhí chú ý! Sợi dây màu vàng ở giữa hơi thấp còn sợi màu đỏ ở trên cao, con định bước chân qua sợi xanh rồi cúi đầu dưới sợi đỏ đúng không? Chuẩn xác!"',
        variation: 'Thử thách cầm trên tay một chiếc cốc nhựa có quả bóng bàn trong lúc bước qua hàng rào dây.',
        safety: 'Chỉ dán hờ dây len bằng băng dính giấy nhẹ để nếu bé vướng chân thì băng dính tự bung ra ngay lập tức.'
      },
      {
        id: 'g-5y-5',
        ageGroup: '5-7y',
        ageRangeText: '5 – 7 tuổi',
        title: 'Tranh Ghép Thiên Nhiên & Bộ Sưu Tập Lá Cây',
        subtitle: 'Quan sát thế giới tự nhiên, rèn thẩm mỹ tạo hình và kỹ năng cắt dán',
        skill: 'Sáng tạo',
        secondarySkill: 'Giác quan',
        duration: 30,
        space: 'Trong nhà / Sân vườn',
        emoji: '🍂',
        image: 'assets/images/g-5y-5.jpg',
        diagramIcons: ['🌿', '🦋', '🦔'],
        diagramLabels: ['Thu thập lá khô & cành nhỏ', 'Ướm thử hình Bướm & Nhím', 'Dán keo sữa & vẽ chi tiết'],
        diagramSub: ['Chọn lá vàng, cam, đỏ nhiều dáng', 'Xếp lớp lá tạo bộ lông gai nhím', 'Vẽ thêm mắt, mũi & đóng khung'],
        summary: 'Sau một buổi dạo chơi công viên hoặc sân vườn, ba mẹ và bé cùng biến những chiếc lá khô, cành cây nhỏ và quả thông thành bức tranh cánh bướm rực rỡ hay chú nhím xù lông đáng yêu.',
        materials: [
          'Lá cây khô nhiều hình dáng và màu sắc (vàng, cam, nâu, xanh), vài cành cây khô nhỏ',
          '2 tờ giấy bìa cứng màu trắng làm nền tranh',
          'Chai keo sữa (hồ dán trắng), kéo đầu tròn và bút chì màu'
        ],
        steps: [
          'Cùng bé phân loại các chiếc lá đã thu thập vào khay theo hình dáng: lá xòe rộng, lá thuôn nhọn, cành cây nhỏ.',
          'Bức tranh 1 (Chú Bướm Mùa Thu): Đặt 1 cành cây nhỏ ở giữa làm thân bướm, xếp đối xứng 4 chiếc lá lớn hai bên làm đôi cánh rực rỡ.',
          'Bức tranh 2 (Chú Nhím Rừng Xanh): Vẽ phác khuôn mặt chú nhím bằng bút chì, sau đó hướng dẫn bé phết keo sữa dán chồng các chiếc lá nhọn lên lưng làm bộ lông gai xù.',
          'Đợi keo khô và treo hai tác phẩm lên góc triển lãm nghệ thuật của bé!'
        ],
        parentScript: '"Cách con xếp chồng những chiếc lá vàng và nâu lên nhau làm bộ gai của chú nhím nhìn sinh động quá! Mình dùng hai chiếc lá tròn nhỏ này làm tai cho chú nhím nữa nhé!"',
        variation: 'Đặt tờ giấy mỏng lên trên chiếc lá có gân dày rồi dùng bút sáp màu chà ngang để in bản đồ gân lá.',
        safety: 'Chỉ nhặt những chiếc lá khô sạch sẽ, tránh các loài cây có nhựa mủ hoặc gai nhọn.'
      },
      {
        id: 'g-5y-6',
        ageGroup: '5-7y',
        ageRangeText: '5 – 7 tuổi',
        title: 'Thí Nghiệm Núi Lửa Sủi Bọt Cầu Vồng Tại Bếp',
        subtitle: 'Khám phá phản ứng hóa học tạo khí CO2 giữa Baking Soda và Giấm ăn an toàn',
        skill: 'Khoa học & STEM',
        secondarySkill: 'Giác quan',
        duration: 25,
        space: 'Trong nhà',
        emoji: '🌋',
        image: 'assets/images/g-5y-6.jpg',
        diagramIcons: ['🌋', '🥄', '🫧'],
        diagramLabels: ['Đắp núi đất nặn quanh cốc', 'Cho Baking soda & màu', 'Nhỏ giấm xem dung nham trào'],
        diagramSub: ['Đặt trên khay sâu lòng chống tràn', 'Thêm 3 giọt nước rửa chén tạo bọt', 'Quan sát bọt cầu vồng sủi tăm'],
        summary: 'Thí nghiệm khoa học nhà bếp kinh điển làm sáng bừng đôi mắt của trẻ 5–7 tuổi: tự tay nặn ngọn núi lửa nhiều màu và tạo ra dòng dung nham bọt cầu vồng trào dâng từ nguyên liệu làm bánh hoàn toàn an toàn.',
        materials: [
          '1 chiếc cốc nhựa nhỏ đặt ở giữa khay nướng sâu lòng, đất nặn các màu bọc quanh cốc tạo dáng ngọn núi lửa',
          '3–4 thìa bột Baking Soda (muối nở làm bánh) và vài giọt nước rửa chén',
          ' nửa bát giấm trắng ăn hàng ngày và 3 lọ màu thực phẩm (Đỏ, Tím, Cam)'
        ],
        steps: [
          'Đặt chiếc cốc nhỏ vào giữa khay, cùng bé dùng đất nặn đắp bao quanh bên ngoài thành chiếc cốc để tạo hình ngọn núi lửa sắc màu (để hở miệng cốc làm miệng núi lửa).',
          'Bé xúc 3 thìa bột Baking Soda bỏ vào miệng núi lửa, nhỏ thêm vài giọt nước rửa chén và nhỏ 3 màu thực phẩm quanh mép trong của cốc.',
          'Đổ giấm trắng vào một lọ bóp nhựa (hoặc dùng thìa lớn), đếm ngược "3, 2, 1" để bé bóp giấm vào miệng núi lửa.',
          'Quan sát dòng bọt cầu vồng sủi lên trào qua sườn núi và giải thích cho bé: bột Baking Soda gặp giấm tạo ra hàng triệu bong bóng khí đẩy bọt trào lên!'
        ],
        parentScript: '"Oa, nhìn dòng dung nham bọt màu hồng và tím đang trào ra khỏi miệng núi lửa kìa! Con nghe thấy tiếng xèo xèo của các bong bóng khí đang nổ lách tách không?"',
        variation: 'Chia làm 3 chiếc cốc nhỏ với 3 màu cơ bản (Đỏ, Vàng, Xanh) đặt sát nhau để khi bọt trào ra trên khay sẽ tự pha thành màu mới.',
        safety: 'Thực hiện trên khay sâu lòng và nhắc bé không dụi tay có dính giấm vào mắt; rửa tay sạch sau thí nghiệm.'
      },
      {
        id: 'g-5y-7',
        ageGroup: '5-7y',
        ageRangeText: '5 – 7 tuổi',
        title: 'Trò Chơi Dân Gian Nhảy Lò Cò & Cướp Cờ Gia Đình',
        subtitle: 'Rèn thăng bằng một chân, nhận diện dãy số 1–10 và phản xạ thể chất nhanh nhạy',
        skill: 'Dân gian & EQ',
        secondarySkill: 'Vận động thô',
        duration: 25,
        space: 'Trong nhà / Sân vườn',
        emoji: '🚩',
        image: 'assets/images/g-5y-7.jpg',
        diagramIcons: ['🖍️', '🦵', '🚩'],
        diagramLabels: ['Vẽ 10 ô Lò Cò bằng phấn màu', 'Nhảy 1 chân & 2 chân theo ô', 'Chạm cờ đích ở ô số 10'],
        diagramSub: ['Vẽ ngoài sân hoặc dán băng dính sàn', 'Thảy đồng xu/miếng gỗ vào từng ô', 'Tăng cường sức bền & thăng bằng'],
        summary: 'Trò chơi dân gian "Nhảy lò cò" (Hopscotch) kết hợp cắm cờ ở vạch đích số 10 giúp trẻ 5–7 tuổi rèn luyện khả năng giữ thăng bằng một chân cực tốt, phối hợp tay – mắt và tính nhẩm thứ tự số.',
        materials: [
          'Phấn màu không bụi (nếu vẽ ngoài sân) hoặc băng dính giấy màu (nếu dán trên sàn gạch trong nhà)',
          '1 miếng gỗ dẹt nhỏ hoặc túi cát nhỏ để thảy vào ô số',
          '1 lá cờ nhỏ cắm ở vòm bán nguyệt số 10'
        ],
        steps: [
          'Cùng bé dùng phấn màu vẽ bàn cờ Lò Cò từ ô số 1 đến ô số 10: các ô đơn (1, 2, 3, 6, 9) nhảy 1 chân, các cặp ô đôi (4–5, 7–8) nhảy tách 2 chân.',
          'Bé đứng ở vạch xuất phát, thảy nhẹ miếng gỗ vào ô số 1. Nhảy lò cò 1 chân qua ô số 1 lên ô 2, 3, tách hai chân ở ô 4–5, nhảy lên tới ô số 10 để chạm vào lá cờ chiến thắng.',
          'Quay đầu nhảy ngược về, dừng ở ô số 2 cúi người đứng 1 chân nhặt miếng gỗ ở ô số 1 rồi nhảy ra ngoài.',
          'Lần lượt thảy miếng gỗ lên ô số 2, số 3... và thi đấu vui vẻ cùng ba mẹ!'
        ],
        parentScript: '"Tới ô 4 và 5 là ô đôi nên con nhảy tách hai chân ra hai ô nhé... Rồi nhảy một chân vào ô số 6, tách chân ô 7–8... Chạm được lá cờ số 10 rồi, xuất sắc!"',
        variation: 'Ghi các phép cộng trừ đơn giản trong phạm vi 10 vào từng ô để bé vừa nhảy tới ô nào vừa đọc to kết quả của ô đó.',
        safety: 'Mang giày thể thao êm chân khi nhảy trên sân gạch và khởi động cổ chân trước khi chơi.'
      },

      // ---------------- NHÓM 5: 7 - 10 TUỔI (7 TRÒ CHƠI) ----------------
      {
        id: 'g-7y-1',
        ageGroup: '7-10y',
        ageRangeText: '7 – 10 tuổi',
        title: 'Chế Tạo Tên Lửa Phản Lực Bóng Bay STEM',
        subtitle: 'Khám phá nguyên lý lực đẩy phản lực (Định luật III Newton) và thử nghiệm kỹ thuật',
        skill: 'Khoa học & STEM',
        secondarySkill: 'Tư duy',
        duration: 25,
        space: 'Trong nhà',
        emoji: '🚀',
        image: 'assets/images/g-7y-1.jpg',
        diagramIcons: ['🧵', '🎈', '🚀'],
        diagramLabels: ['Luồn ống hút qua dây căng', 'Dán bóng bay vào ống hút', 'Thả tay & đo quãng đường'],
        diagramSub: ['Buộc dây dài 3–4m giữa 2 ghế', 'Trang trí thân tên lửa giấy nhẹ', 'So sánh lượng hơi & tốc độ'],
        summary: 'Một dự án STEM tại nhà cực kỳ cuốn hút cho trẻ tiểu học: tự tay lắp ráp đường phóng dây căng và thử nghiệm xem hình dáng quả bóng hay lượng hơi bơm vào ảnh hưởng thế nào tới tốc độ bay của tên lửa.',
        materials: [
          '1 đoạn dây dù hoặc dây chỉ nilon trơn dài 3 – 4 mét',
          '1–2 chiếc ống hút nhựa hoặc giấy thẳng',
          'Bóng bay (loại tròn và loại dài), băng dính, giấy màu nhẹ để trang trí cánh tên lửa',
          'Thước dây để đo kỷ lục quãng đường bay'
        ],
        steps: [
          'Buộc một đầu dây vào lưng ghế hoặc tay nắm cửa, luồn chiếc ống hút vào sợi dây rồi kéo căng buộc đầu dây còn lại vào một chiếc ghế cách đó 3–4 mét.',
          'Cùng bé cắt giấy màu làm phần mũi chóp và cánh đuôi tên lửa thật nhẹ gắn quanh ống hút.',
          'Thổi căng quả bóng bay (giữ chặt miệng bóng, chưa buộc nút), dùng băng dính dán lưng quả bóng cố định vào chiếc ống hút trên dây.',
          'Đếm ngược "3 – 2 – 1 – Phóng!" rồi thả tay: theo Định luật III Newton (Lực và Phản lực), vỏ bóng cao su co lại đẩy luồng khí phụt về phía sau (lực tác dụng), và chính luồng khí đó đẩy quả bóng bay vút về phía trước với lực tương đương (phản lực)!'
        ],
        parentScript: '"Quá đỉnh! Lần phóng đầu tiên tên lửa bay hết 3.5 mét dây luôn! Theo con, nếu lần tới mình chỉ bơm nửa quả bóng hoặc nghiêng sợi dây dốc lên cao thì tên lửa sẽ bay xa được bao nhiêu xăng-ti-mét?"',
        variation: 'Chăng 2 sợi dây song song để ba/mẹ và con cùng thiết kế 2 mẫu tên lửa khác nhau rồi thi đấu tốc độ.',
        safety: 'Không đứng trực diện ở điểm cuối đường dây khi tên lửa đang lao tới tốc độ cao.'
      },
      {
        id: 'g-7y-2',
        ageGroup: '7-10y',
        ageRangeText: '7 – 10 tuổi',
        title: 'Kỹ Sư Cầu Đường: Xây Cầu Giấy Chịu Lực Cao',
        subtitle: 'Tư duy thiết kế kết cấu chịu lực, thử nghiệm – cải tiến như một kỹ sư thực thụ',
        skill: 'Khoa học & STEM',
        secondarySkill: 'Vận động tinh',
        duration: 30,
        space: 'Trong nhà',
        emoji: '🌉',
        image: 'assets/images/g-7y-2.jpg',
        diagramIcons: ['📐', '🌉', '🚗'],
        diagramLabels: ['Gấp giấy zíc-zắc hình quạt', 'Bắc cầu qua 2 chồng sách', 'Thử tải trọng bằng dàn xe'],
        diagramSub: ['So sánh giấy phẳng và giấy gấp nếp', 'Khoảng cách 2 trụ cầu: 20cm', 'Ghi bảng kỷ lục số xe chịu được'],
        summary: 'Thử thách kỹ thuật kinh điển: Một tờ giấy A4 phẳng đặt lên hai chồng sách sẽ sập ngay khi đặt một chiếc xe đồ chơi lên, nhưng khi gấp nếp zíc-zắc hình tam giác thì chiếc cầu giấy có thể nâng cả một đoàn xe ô tô!',
        materials: [
          '5–6 tờ giấy A4 thông thường',
          '2 chồng sách cao bằng nhau đặt cách nhau 20cm làm hai trụ cầu',
          '8–12 chiếc xe ô tô đồ chơi nhỏ hoặc cục tẩy để làm vật thử tải trọng'
        ],
        steps: [
          'Thử nghiệm 1: Đặt 1 tờ giấy A4 phẳng nối qua 2 chồng sách và đặt thử 1 chiếc xe đồ chơi lên giữa — tờ giấy võng sập xuống ngay. Đặt câu hỏi: "Làm sao chỉ dùng giấy A4 mà cầu cứng gấp 10 lần?"',
          'Thử nghiệm 2: Hướng dẫn bé gấp tờ giấy A4 thành các nếp gấp quạt (zíc-zắc hình tam giác liên tiếp) rồi đặt lại lên 2 chồng sách.',
          'Lần lượt đặt từng chiếc xe ô tô đồ chơi lên mặt cầu gấp nếp và đếm xem cầu chịu được bao nhiêu chiếc xe.',
          'Thử nghiệm 3: Đặt thêm 1 tờ giấy phẳng làm mặt đường bên trên lớp dầm zíc-zắc để xe chạy qua cầu mượt mà và phá kỷ lục chịu tải!'
        ],
        parentScript: '"Kỳ diệu chưa! Cùng là một tờ giấy A4 mà khi gấp thành các rãnh tam giác liên tiếp lại đỡ được cả đoàn xe ô tô! Con thấy kết cấu này giống mái tôn hay dầm cầu sắt ngoài đời thực không?"',
        variation: 'Thử thách cuộn giấy thành 4 trụ cột tròn để làm trụ cầu cao tầng chịu lực.',
        safety: 'Sử dụng các vật thử tải nhẹ, gọn như xe đồ chơi nhỏ hoặc cục tẩy.'
      },
      {
        id: 'g-7y-3',
        ageGroup: '7-10y',
        ageRangeText: '7 – 10 tuổi',
        title: 'Phòng Giải Mã Mật Thư Tại Gia (Home Escape Room)',
        subtitle: 'Tư duy suy luận logic, toán học ứng dụng và giải mật mã thám tử',
        skill: 'Tư duy',
        secondarySkill: 'Ngôn ngữ',
        duration: 30,
        space: 'Trong nhà',
        emoji: '🔐',
        image: 'assets/images/g-7y-3.jpg',
        diagramIcons: ['✉️', '🔎', '🔓'],
        diagramLabels: ['Mở 4 phong bì mật thư số', 'Dùng kính lúp & gương giải mã', 'Ghép mã số mở rương báu'],
        diagramSub: ['Mật mã chữ ngược, dãy số quy luật', 'Mỗi phong bì mở ra 1 chữ số', 'Rèn tư duy suy luận kiên trì'],
        summary: 'Biến bàn học thành bàn làm việc của thám tử Sherlock Holmes nhí với các phong bì mật thư liên hoàn (mật mã gương, quy luật dãy số và bản đồ ẩn) để bé tìm ra mật khẩu mở chiếc rương kho báu.',
        materials: [
          'Giấy, bút, 3–4 phong bì đánh số thứ tự',
          '1 chiếc kính lúp và 1 chiếc gương nhỏ (để đọc dòng chữ viết ngược)',
          '1 chiếc hộp/rương đựng phần thưởng có ổ khóa số (hoặc khóa giấy 3 chữ số)'
        ],
        steps: [
          'Chuẩn bị 3 phong bì thử thách đặt trên bàn, mỗi phong bì khi giải đúng sẽ cho bé 1 chữ số của mật khẩu mở rương.',
          'Phong bì 1 (Mật mã Gương): Viết ngược dòng chữ "SỐ CHÂN CỦA BÀN HỌC CỘNG 3" để bé dùng gương soi đọc xuôi và tìm ra chữ số đầu tiên (4 + 3 = 7).',
          'Phong bì 2 (Mật mã Quy luật): Cho dãy số "2, 4, 6, 8, [?], 12" và yêu cầu lấy chữ số hàng đơn vị của số còn thiếu (10 → chữ số 0).',
          'Phong bì 3 (Bản đồ Kính lúp): Viết một phép tính nhỏ xíu ở góc bản đồ để bé dùng kính lúp tìm ra chữ số cuối cùng và mở rương!'
        ],
        parentScript: '"Thám tử đã giải được 2 phong bì và tìm ra số 7 và số 0 rồi! Bây giờ dùng kính lúp soi thật kỹ góc phải của tấm bản đồ xem chữ số cuối cùng mở khóa rương là số mấy nhé!"',
        variation: 'Để bé làm "Tổng Đạo Diễn Escape Room" tự thiết kế 3 phong bì mật mã để thử thách ngược lại ba mẹ vào cuối tuần.',
        safety: 'Đảm bảo các câu đố vừa sức với lớp học hiện tại của bé để giữ sự hứng thú và cảm giác chinh phục.'
      },
      {
        id: 'g-7y-4',
        ageGroup: '7-10y',
        ageRangeText: '7 – 10 tuổi',
        title: 'Xưởng Thiết Kế Board Game Gia Đình Độc Bản',
        subtitle: 'Tự thiết kế luật chơi, cân bằng xác suất xúc xắc và sáng tác thẻ thử thách',
        skill: 'Sáng tạo',
        secondarySkill: 'Tư duy',
        duration: 35,
        space: 'Trong nhà',
        emoji: '🎲',
        image: 'assets/images/g-7y-4.jpg',
        diagramIcons: ['🎨', '🃏', '🏆'],
        diagramLabels: ['Vẽ bàn cờ đường đi uốn lượn', 'Viết 12 thẻ cơ hội & thử thách', 'Đổ xúc xắc & đấu cùng nhà'],
        diagramSub: ['Đánh dấu START -> FINISH 30 ô', 'Thẻ đố vui, thẻ tiến 2 ô, thẻ vận động', 'Cải tiến luật chơi sau mỗi ván'],
        summary: 'Thay vì chỉ chơi các bộ cờ có sẵn, trẻ 7–10 tuổi cực kỳ tự hào khi được làm tác giả thiết kế một bộ Board Game hoàn chỉnh từ bản đồ đường đi, hệ thống ô thưởng/phạt cho tới bộ thẻ câu hỏi.',
        materials: [
          '1 tờ giấy bìa cứng khổ lớn (A3 hoặc ghép 2 tờ A4)',
          'Bút dạ màu, bút sáp, 10–12 mảnh giấy bìa nhỏ làm "Thẻ Thử Thách"',
          '2 viên xúc xắc và các quân cờ nhỏ (nắp chai, cúc áo lớn, quân cờ màu)'
        ],
        steps: [
          'Cùng bé chọn chủ đề cho bộ cờ và vẽ một con đường uốn lượn gồm 30 ô màu sắc nối từ vạch START đến vạch FINISH.',
          'Vẽ ký hiệu đặc biệt lên một số ô trên đường đi: Ô Cầu Tắt (Đi tắt qua khúc cua), Ô Hố Cát (Lùi 2 bước), và Ô Dấu Hỏi (Rút 1 Thẻ Thử Thách).',
          'Hướng dẫn bé tự viết nội dung cho 12 Thẻ Thử Thách: có thể là câu đố khoa học, đố từ vựng tiếng Anh, hoặc thử thách vui ("Kể tên 3 loài động vật biển trong 10 giây").',
          'Cả nhà cùng chọn quân cờ, đổ xúc xắc chơi thử ván đầu tiên và ký tên tác giả lên góc bàn cờ!'
        ],
        parentScript: '"Bàn cờ do con vẽ đường đi uốn lượn đẹp chẳng kém gì board game mua ở hiệu sách luôn! Để mẹ đổ xúc xắc xem ai vượt qua khúc cua cầu tắt về đích FINISH trước nhé!"',
        variation: 'Thêm cơ chế "Thu thập huy hiệu": người chơi phải trả lời đúng 2 Thẻ Thử Thách trên đường đi mới đủ điều kiện bước vào ô FINISH.',
        safety: 'Cất bộ cờ vào bìa hồ sơ sau khi chơi để gia đình có thể lấy ra chơi lại nhiều lần và bổ sung thêm thẻ mới.'
      },
      {
        id: 'g-7y-5',
        ageGroup: '7-10y',
        ageRangeText: '7 – 10 tuổi',
        title: 'Đấu Trường 20 Câu Hỏi Suy Luận & Diễn Kịch Câm',
        subtitle: 'Rèn tư duy phân loại hệ thống, đặt câu hỏi thông minh và ngôn ngữ hình thể',
        skill: 'Ngôn ngữ',
        secondarySkill: 'Dân gian & EQ',
        duration: 20,
        space: 'Trong nhà',
        emoji: '🎭',
        image: 'assets/images/g-7y-5.jpg',
        diagramIcons: ['🃏', '🎭', '🧠'],
        diagramLabels: ['Rút thẻ hình con vật / đồ vật', 'Diễn tả bằng điệu bộ cơ thể', 'Vòng 2: Hỏi 10 câu Đúng/Sai'],
        diagramSub: ['Thẻ hình Khỉ, Ếch, Hươu, Nghề nghiệp', 'Không phát ra tiếng khi diễn kịch câm', 'Loại trừ thông minh để đoán thẻ'],
        summary: 'Kết hợp hai trò chơi tương tác gắn kết gia đình: diễn kịch câm (Charades) qua ngôn ngữ cơ thể hài hước và đấu trường đặt câu hỏi suy luận loại trừ để tìm ra thẻ hình bí mật.',
        materials: [
          '15–20 tấm thẻ vẽ hình hoặc ghi tên các con vật (Khỉ, Ếch, Hươu cao cổ), nghề nghiệp hoặc môn thể thao',
          'Đồng hồ bấm giờ 60 giây ngay trên ứng dụng web'
        ],
        steps: [
          'Hiệp 1 (Diễn viên Kịch Câm): Bé rút 1 tấm thẻ bí mật trong hộp, bấm đồng hồ 60 giây và dùng điệu bộ cơ thể, nét mặt (không phát ra tiếng) để diễn tả cho ba mẹ đoán.',
          'Đổi lượt: Ba hoặc mẹ lên diễn tả các động tác hài hước để bé đoán tên tấm thẻ.',
          'Hiệp 2 (Thám tử 10 Câu Hỏi): Úp 1 tấm thẻ xuống thảm, người đoán chỉ được đặt tối đa 10 câu hỏi "Đúng hay Không?" (VD: "Nó sống trên cây phải không?", "Nó thích ăn chuối phải không?") để suy luận ra đáp án.',
          'Tổng kết số thẻ đoán đúng của cả đội trong tiếng cười sảng khoái!'
        ],
        parentScript: '"Con diễn động tác nhảy hai chân và gãi đầu giống chú Khỉ con đến 99% luôn, ba mẹ đoán ra ngay lập tức! Giờ tới lượt ba diễn, con bấm đồng hồ 60 giây cho ba nhé!"',
        variation: 'Chơi phiên bản "Vẽ nhanh trong 20 giây": vừa nhắm mắt vừa vẽ con vật trên thẻ giấy để người kia đoán.',
        safety: 'Tạo khoảng trống rộng rãi trên thảm phòng khách để bé thoải mái vận động tay chân khi diễn tả.'
      },
      {
        id: 'g-7y-6',
        ageGroup: '7-10y',
        ageRangeText: '7 – 10 tuổi',
        title: 'Trò Chơi Dân Gian Ô Ăn Quan Sỏi Màu Chiến Thuật',
        subtitle: 'Rèn tính nhẩm toán học, tư duy tính trước nhiều nước đi và gìn giữ văn hóa Việt',
        skill: 'Dân gian & EQ',
        secondarySkill: 'Tư duy',
        duration: 25,
        space: 'Trong nhà',
        emoji: '🪨',
        image: 'assets/images/g-7y-6.jpg',
        diagramIcons: ['📋', '🪨', '🧮'],
        diagramLabels: ['Vẽ bàn cờ 10 ô dân, 2 ô quan', 'Rải 5 viên sỏi mỗi ô dân', 'Bốc rải sỏi & ăn ô cách trống'],
        diagramSub: ['2 viên sỏi lớn làm Quan hai đầu', 'Chọn chiều rải Trái hoặc Phải', 'Luyện tính nhẩm & dự đoán nước đi'],
        summary: 'Trò chơi dân gian trí tuệ bậc nhất của Việt Nam dành cho trẻ từ 7–10 tuổi: giúp trẻ tính nhẩm cực nhanh xem rải hết nắm sỏi sẽ dừng ở ô nào để "ăn" được nhiều quân dân và quân Quan nhất.',
        materials: [
          '1 tờ giấy lớn vẽ bàn cờ Ô Ăn Quan (gồm 10 ô vuông nhỏ chia làm 2 hàng và 2 ô hình bán nguyệt lớn ở hai đầu)',
          '50 viên sỏi nhẵn màu sắc nhỏ (hoặc hạt đậu lớn, cúc áo) làm "Quân Dân" và 2 viên sỏi lớn làm "Quân Quan"'
        ],
        steps: [
          'Xếp 2 viên sỏi lớn vào 2 ô Quan hình bán nguyệt ở hai đầu, và xếp đều mỗi ô vuông nhỏ 5 viên sỏi nhỏ (tổng cộng 10 ô × 5 = 50 viên).',
          'Khi đến lượt, người chơi chọn 1 ô vuông phía bên mình, bốc toàn bộ sỏi trong ô đó và rải lần lượt từng viên vào các ô kế tiếp (theo chiều kim đồng hồ hoặc ngược lại).',
          'Khi viên sỏi cuối cùng rơi xuống: nếu ô kế tiếp có sỏi thì bốc tiếp lên rải; nếu ô kế tiếp là ô trống và ô sau ô trống đó có sỏi thì người chơi được "Ăn" toàn bộ số sỏi ở ô đó!',
          'Ván cờ kết thúc khi cả 2 ô Quan đều được ăn hết (áp dụng luật không ăn "Quan non" khi ô Quan chưa có quân dân rải qua); cùng quy đổi 1 viên Quan = 10 viên Dân (hoặc 5 viên Dân theo thỏa thuận đầu ván) để tính điểm!'
        ],
        parentScript: '"Ô số 3 của con đang có 4 viên sỏi, con thử tính nhẩm trong đầu xem nếu mình rải về phía bên phải thì viên thứ 4 sẽ rơi vào đâu và có ăn được ô Quan của anh/ba không nhé!"',
        variation: 'Thử nghiệm luật "Vay điểm mở đường": khi 5 ô dân bên phía mình đều trống, phải lấy 5 viên sỏi đã ăn được đặt lại vào 5 ô để tiếp tục cuộc chơi.',
        safety: 'Chọn những viên sỏi cuội nhẵn mịn, rửa sạch phơi khô hoặc dùng cúc áo nhựa/quân cờ vây.'
      },
      {
        id: 'g-7y-7',
        ageGroup: '7-10y',
        ageRangeText: '7 – 10 tuổi',
        title: 'Thí Nghiệm Đèn Lava Sủi Bọt & Mật Thư Nước Chanh',
        subtitle: 'Khám phá khối lượng riêng của chất lỏng (Dầu – Nước) và phản ứng sủi bọt khí',
        skill: 'Khoa học & STEM',
        secondarySkill: 'Sáng tạo',
        duration: 25,
        space: 'Trong nhà',
        emoji: '🧪',
        image: 'assets/images/g-7y-7.jpg',
        diagramIcons: ['🫙', '💧', '✨'],
        diagramLabels: ['Đổ 1/3 nước + 2/3 dầu ăn', 'Nhỏ màu thực phẩm xuống đáy', 'Thả viên sủi tạo đèn Lava'],
        diagramSub: ['Dầu nhẹ hơn luôn nổi trên nước', 'Giọt màu xuyên qua dầu hòa vào nước', 'Bọt khí kéo các giọt màu bay lên xuống'],
        summary: 'Một thí nghiệm vật lý – hóa học đẹp mắt ngay trên bàn ăn: tự tay tạo ra hai chiếc Đèn Lava (Lava Lamp) với những giọt ngọc màu sắc lơ lửng bay lên hạ xuống không ngừng giữa lớp nước và dầu ăn.',
        materials: [
          '1–2 hũ thủy tinh trong suốt hoặc chai nhựa trong',
          'Nước lọc, dầu ăn thực vật trong bếp và màu thực phẩm (Đỏ, Xanh dương, Cam)',
          '1–2 viên C sủi (hoặc viên sủi bọt khí) bẻ làm tư'
        ],
        steps: [
          'Hướng dẫn bé rót nước lọc vào khoảng 1/3 chiều cao của hũ, sau đó rót từ từ dầu ăn vào đầy khoảng 2/3 phần còn lại. Quan sát hiện tượng: dầu ăn không hòa tan mà nổi hẳn lên trên mặt nước!',
          'Dùng ống nhỏ giọt nhỏ 5–6 giọt màu thực phẩm vào hũ; các giọt màu tròn xoe sẽ chìm xuyên qua lớp dầu và hòa tan vào tầng nước phía dưới.',
          'Thả 1/2 viên sủi vào hũ: dầu ăn không phân cực và có khối lượng riêng nhẹ hơn nước (~0.92 g/cm³ < 1.0 g/cm³) nên luôn nổi ở trên; khi viên sủi gặp nước sẽ phản ứng giải phóng bọt khí CO2 bám vào các giọt nước màu làm giảm khối lượng riêng trung bình, kéo giọt màu bay lên đỉnh lớp dầu rồi thoát khí chìm xuống!',
          'Chiếu thêm đèn pin từ dưới đáy hũ lên để chiếc đèn Lava phát sáng lung linh.'
        ],
        parentScript: '"Con nhìn kìa! Vì sao dầu ăn lại luôn nổi ở tầng trên còn nước màu lại ở tầng dưới nhỉ? Và khi viên sủi tạo ra bong bóng khí, nó giống như chiếc phao cứu sinh kéo giọt nước màu bay lên cao vậy đó!"',
        variation: 'Dùng nước cốt chanh và tăm bông viết dòng chữ bí mật lên giấy trắng, để khô rồi hơ nhẹ dưới ánh đèn bàn ấm để chữ hiện lên màu nâu vàng.',
        safety: 'Không đậy kín nắp hũ trong lúc viên sủi đang sủi bọt khí và rửa tay sạch sau khi làm thí nghiệm.'
      },
{
      "id": "g-8m-8",
      "ageGroup": "8-18m",
      "ageRangeText": "8 – 12 tháng",
      "title": "Soi Gương Sàn & Thẻ Thị Giác Tương Phản Cao",
      "subtitle": "Phát triển nhận diện bản thân, thị giác và nâng đỡ cơ cổ – vai",
      "skill": "Giác quan",
      "secondarySkill": "Ngôn ngữ",
      "duration": 12,
      "space": "Trong nhà",
      "emoji": "🪞",
      "image": "assets/images/g-8m-8.jpg",
      "diagramIcons": [
            "🪞",
            "👁️",
            "🍎"
      ],
      "diagramLabels": [
            "Đặt gương sàn an toàn",
            "Bé nhìn mình & thẻ hình",
            "Chỉ tên mắt, mũi, quả táo"
      ],
      "diagramSub": [
            "Gương mica chống vỡ đặt nghiêng",
            "Thẻ đen-trắng-đỏ tương phản cao",
            "Kích thích tập trung thị giác"
      ],
      "summary": "Đặt gương mica an toàn ở tầm thấp kèm bộ thẻ hình tương phản cao giúp bé 8–12 tháng thích thú quan sát khuôn mặt mình, vươn tay chạm vào gương và tập trung ánh nhìn.",
      "materials": [
            "1 chiếc gương mica an toàn chống vỡ đặt sát sàn hoặc dựa vào gối vững",
            "4–5 tấm thẻ thị giác tương phản cao (hình mặt trời, quả táo đỏ, ngôi sao)",
            "1 tấm thảm êm ái cho bé ngồi hoặc nằm sấp"
      ],
      "steps": [
            "Đặt gương mica an toàn ngay trước mặt bé trên thảm chơi và xếp 3 tấm thẻ hình tương phản cao ở góc gương.",
            "Gọi tên bé và chỉ vào hình ảnh phản chiếu trong gương: 'Ai đang cười trong gương thế nhỉ? Đúng là em bé rồi!'",
            "Di chuyển chậm tấm thẻ hình quả táo đỏ từ trái sang phải cách mắt bé khoảng 25–30cm để mắt bé dõi theo.",
            "Khuyến khích bé vỗ nhẹ tay lên mặt gương và chạm vào tấm thẻ hình."
      ],
      "parentScript": "\"Em bé trong gương đang vẫy tay chào con kìa! Đây là cái mũi xinh của con, còn đây là quả táo màu đỏ tươi nhé!\"",
      "variation": "Dán một tờ giấy nhớ (sticky note) màu vàng lên mặt gương để bé bò tới và dùng ngón tay bóc tờ giấy ra để nhìn thấy khuôn mặt mình.",
      "safety": "Chỉ sử dụng gương mica/nhựa acrylic an toàn dành cho trẻ sơ sinh, có khung viền bo tròn."
},
{
      "id": "g-8m-9",
      "ageGroup": "8-18m",
      "ageRangeText": "12 – 18 tháng",
      "title": "Đường Ống Thả Bóng Lăn Trên Tường",
      "subtitle": "Khám phá trọng lực, tư duy nguyên nhân – kết quả và phối hợp tay mắt",
      "skill": "Tư duy",
      "secondarySkill": "Vận động tinh",
      "duration": 15,
      "space": "Trong nhà",
      "emoji": "🎾",
      "image": "assets/images/g-8m-9.jpg",
      "diagramIcons": [
            "🧻",
            "⚽",
            "🧺"
      ],
      "diagramLabels": [
            "Dán lõi giấy nghiêng tường",
            "Bé đứng thả bóng ở đầu ống",
            "Đón bóng rơi vào rổ mây"
      ],
      "diagramSub": [
            "Dùng lõi khăn giấy bếp đường kính lớn",
            "Quan sát bóng lăn qua ống kín",
            "Hiểu vật biến mất rồi xuất hiện lại"
      ],
      "summary": "Tận dụng các lõi bìa cứng lớn dán nghiêng trên tường tạo thành máng trượt liên hoàn để bé thả quả bóng từ trên cao và hào hứng chờ bóng lăn tọt vào chiếc rổ bên dưới.",
      "materials": [
            "3–4 lõi giấy bìa cứng đường kính rộng (hoặc bìa cứng cuộn thành ống đường kính 6cm)",
            "Băng dính giấy màu chắc chắn, không làm bong sơn tường",
            "3–4 quả bóng nhựa/bóng vải đường kính ≥ 4.5cm và 1 chiếc rổ hứng bóng"
      ],
      "steps": [
            "Dùng băng dính giấy dán các ống bìa cứng lên tường theo độ dốc nhẹ nối tiếp nhau ở độ cao vừa tầm ngực bé đứng.",
            "Đặt chiếc rổ mây ngay dưới miệng ống cuối cùng để đón bóng.",
            "Làm mẫu thả 1 quả bóng màu đỏ vào miệng ống trên cùng và cùng bé dõi mắt chờ quả bóng lăn ra ở đáy ống rơi vào rổ.",
            "Đưa bóng cho bé tự cầm và thả lặp đi lặp lại để con hiểu quy luật trọng lực và sự tồn tại của vật thể."
      ],
      "parentScript": "\"Một, hai, ba... Con thả quả bóng xanh vào miệng ống nhé! Bóng trốn đi đâu rồi? Ồ, bóng lăn vèo xuống rổ rồi kìa!\"",
      "variation": "Dán 2 ống: 1 ống dựng thẳng đứng (bóng rơi nhanh) và 1 ống nghiêng thoải (bóng lăn chậm) để bé so sánh tốc độ.",
      "safety": "Theo tiêu chuẩn CPSC (16 CFR 1500.18), chỉ dùng bóng có đường kính từ 4.5cm (1.75 inch) trở lên cho trẻ dưới 3 tuổi."
},
{
      "id": "g-8m-10",
      "ageGroup": "8-18m",
      "ageRangeText": "8 – 16 tháng",
      "title": "Chai Giác Quan Lấp Lánh (Calm Down Sensory Bottle)",
      "subtitle": "Rèn sự tập trung thị giác, điều hòa cảm xúc và lực lắc hai cổ tay",
      "skill": "Giác quan",
      "secondarySkill": "Vận động thô",
      "duration": 15,
      "space": "Trong nhà",
      "emoji": "🍼",
      "image": "assets/images/g-8m-10.jpg",
      "diagramIcons": [
            "🍶",
            "✨",
            "👀"
      ],
      "diagramLabels": [
            "Chai nhựa trong + nước ấm",
            "Thả kim tuyến & hạt màu",
            "Lắc đều & ngắm hạt lắng"
      ],
      "diagramSub": [
            "Dán kín nắp chai bằng keo chắc",
            "Pha thêm chút hồ lỏng/dầu baby",
            "Giúp bé bình tĩnh & dõi mắt nhìn"
      ],
      "summary": "Những chiếc chai nhựa trong suốt chứa nước, dầu trẻ em và các hạt lấp lánh chuyển động chậm rãi giúp kích thích thị giác và làm dịu cảm xúc cho bé từ 8 tháng tuổi.",
      "materials": [
            "2 vỏ chai nhựa trong suốt loại nhỏ (250–300ml) vừa tay bé ôm",
            "Nước ấm, một ít hồ dán trong suốt (hoặc dầu baby oil) giúp hạt rơi chậm",
            "Kim tuyến lớn, ngôi sao nhựa, cúc áo màu sắc và băng keo điện dán khóa chặt nắp chai"
      ],
      "steps": [
            "Đổ 2/3 nước ấm và 1/3 hồ dán trong vào chai, thả các ngôi sao lấp lánh và cúc áo màu vào trong.",
            "Vặn thật chặt nắp chai và quấn cố định nhiều vòng băng keo quanh nắp để bé tuyệt đối không tự mở được.",
            "Lăn chiếc chai trên thảm về phía bé hoặc lắc mạnh cho các ngôi sao bay lơ lửng rồi đặt trước mặt bé.",
            "Cùng bé quan sát các hạt màu từ từ lắng xuống đáy chai trong ánh nắng."
      ],
      "parentScript": "\"Con lắc nhẹ cái chai xem kìa! Hàng trăm ngôi sao đang múa xoay tròn trong nước, đẹp chưa nào!\"",
      "variation": "Làm 1 chai 'Âm thanh' khô (chứa hạt đậu khô kêu rào rào) và 1 chai 'Ánh sáng' ướt (chứa nước lấp lánh êm dịu) để bé phân biệt.",
      "safety": "Bắt buộc dán kín và kiểm tra kỹ nắp chai trước mỗi lần đưa cho bé chơi."
},
{
      "id": "g-8m-11",
      "ageGroup": "8-18m",
      "ageRangeText": "10 – 18 tháng",
      "title": "Đặt Bóng Vào Khuôn Bánh Muffin",
      "subtitle": "Phát triển khái niệm tương ứng 1–1 (One-to-One Correspondence) và lực nhả tay",
      "skill": "Vận động tinh",
      "secondarySkill": "Tư duy",
      "duration": 12,
      "space": "Trong nhà",
      "emoji": "🧁",
      "image": "assets/images/g-8m-11.jpg",
      "diagramIcons": [
            "🧁",
            "🔴",
            "👏"
      ],
      "diagramLabels": [
            "Đặt khuôn bánh 6 ô trên thảm",
            "Đặt mỗi ô 1 quả bóng lớn",
            "Lấy bóng ra & đặt lại"
      ],
      "diagramSub": [
            "Khuôn silicone hoặc khay 6 hốc tròn",
            "Bóng vải/len đường kính ≥ 4.5cm",
            "Làm nền tảng toán học tương ứng 1-1"
      ],
      "summary": "Ở giai đoạn 10–18 tháng, học cách chủ động mở bàn tay để đặt chính xác một quả bóng vào đúng một hốc tròn của khuôn bánh là bước tiến lớn về vận động tinh và tư duy toán học sơ khai.",
      "materials": [
            "1 khay nướng bánh Muffin 6 ô (bằng silicone hoặc kim loại bo tròn cạnh)",
            "6 quả bóng len pom-pom cỡ đại hoặc bóng nhựa mềm nhiều màu (đường kính ≥ 4.5cm)",
            "1 chiếc rổ nhỏ đựng bóng"
      ],
      "steps": [
            "Đặt khuôn bánh Muffin nằm phẳng trên thảm chơi và để rổ bóng ngay bên cạnh.",
            "Làm mẫu cầm 1 quả bóng đặt vừa khít vào ô tròn thứ nhất, vừa làm vừa nói: 'Một ô – một quả bóng!'",
            "Khuyến khích bé nhặt từng quả bóng trong rổ đặt lần lượt vào 5 ô trống còn lại cho đến khi kín khay.",
            "Sau khi xếp đầy cả 6 ô, rủ bé nhặt từng quả bóng bỏ ngược về rổ và làm lại."
      ],
      "parentScript": "\"Ô này còn trống nè, con đặt bạn bóng màu cam vào đây nhé! Đủ cả 6 bạn bóng trong 6 ngôi nhà nhỏ rồi!\"",
      "variation": "Dán giấy màu dưới đáy từng hốc khuôn để bé từ 15–18 tháng tập đặt quả bóng cùng màu vào đúng hốc.",
      "safety": "Sử dụng bóng hoặc quả cầu len có đường kính tối thiểu 4.5cm theo chuẩn an toàn CPSC cho trẻ dưới 3 tuổi."
},
{
      "id": "g-8m-12",
      "ageGroup": "8-18m",
      "ageRangeText": "11 – 18 tháng",
      "title": "Xe Đẩy Thùng Carton Chở Gấu Bông Đi Dạo",
      "subtitle": "Hỗ trợ tập đi vững vàng, rèn lực đẩy toàn thân và định hướng không gian",
      "skill": "Vận động thô",
      "secondarySkill": "Dân gian & EQ",
      "duration": 15,
      "space": "Trong nhà",
      "emoji": "📦",
      "image": "assets/images/g-8m-12.jpg",
      "diagramIcons": [
            "📦",
            "🧸",
            "🚶"
      ],
      "diagramLabels": [
            "Đặt sách nặng vào đáy thùng",
            "Cho gấu bông ngồi lên xe",
            "Bé vịn thành thùng đẩy đi"
      ],
      "diagramSub": [
            "Giúp thùng có độ đằm không trượt nhanh",
            "Chiều cao thùng ngang bụng bé",
            "Luyện bước chân vững trên sàn"
      ],
      "summary": "Một chiếc thùng carton cứng cáp có dằn vài cuốn sách bên trong tạo độ ma sát vừa phải sẽ biến thành chiếc 'xe buýt chở gấu bông' tuyệt vời để bé 11–18 tháng tập đứng đẩy đi quanh phòng.",
      "materials": [
            "1 thùng giấy carton cứng cáp có chiều cao ngang tầm thắt lưng/ngực của bé",
            "3–4 quyển sách dày đặt dưới đáy thùng để tạo độ đằm (không bị trượt quá nhanh)",
            "2 bạn thú nhồi bông yêu thích của bé"
      ],
      "steps": [
            "Đặt sách vào đáy thùng carton và cho 2 bạn gấu bông ngồi ở phía trên sao cho đầu gấu nhô lên nhìn bé.",
            "Đặt thùng trên sàn phẳng có độ ma sát nhẹ; đỡ bé đứng dậy hai tay vịn vào cạnh trên của thùng.",
            "Ba mẹ ngồi cách đó 2 mét vẫy tay gọi: 'Bác tài xế ơi, đẩy xe đưa bạn Gấu tới trạm xe buýt của mẹ nào!'",
            "Đi kèm sát bên cạnh bé khi con từng bước đẩy chiếc thùng tiến về phía trước."
      ],
      "parentScript": "\"Bíp bíp! Xe buýt chở bạn Gấu xuất phát nào! Con bước từng bước chậm rãi đẩy bạn Gấu tới chỗ mẹ nhé!\"",
      "variation": "Với bé chưa đi vững (9–11 tháng): Để bé quỳ gối đẩy thùng carton trượt nhẹ trên thảm.",
      "safety": "Kiểm tra độ ma sát của đáy thùng với sàn nhà để thùng không trượt đi quá nhanh khiến bé chúi người."
},
{
      "id": "g-8m-13",
      "ageGroup": "8-18m",
      "ageRangeText": "9 – 18 tháng",
      "title": "Trò Chuyện Điện Thoại Đồ Chơi & Bắt Chước Nguyên Âm",
      "subtitle": "Kích thích bập bẹ giao tiếp luân phiên (Serve & Return) và phát âm từ đơn",
      "skill": "Ngôn ngữ",
      "secondarySkill": "Dân gian & EQ",
      "duration": 12,
      "space": "Trong nhà",
      "emoji": "📞",
      "image": "assets/images/g-8m-13.jpg",
      "diagramIcons": [
            "📞",
            "🗣️",
            "👂"
      ],
      "diagramLabels": [
            "Mỗi mẹ con 1 ống nghe",
            "Gọi 'Alo, Ba/Mẹ ơi!'",
            "Lắng nghe & nhại âm của bé"
      ],
      "diagramSub": [
            "Dùng điện thoại đồ chơi hoặc cốc giấy",
            "Dừng 5 giây chờ bé phát âm đáp lại",
            "Tăng phản xạ hội thoại 2 chiều"
      ],
      "summary": "Theo khuyến nghị phát triển ngôn ngữ của CDC và AAP, việc trò chuyện luân phiên qua ống nghe đồ chơi giúp bé 9–18 tháng hiểu quy tắc lắng nghe – hồi đáp và bật ra các âm tiết đầu đời.",
      "materials": [
            "2 chiếc điện thoại đồ chơi an toàn (hoặc 2 chiếc cốc giấy sạch giả làm ống nghe)",
            "1 bức ảnh gia đình có hình Ba, Mẹ, Ông, Bà"
      ],
      "steps": [
            "Đưa cho bé 1 chiếc ống nghe đồ chơi và mẹ cầm 1 chiếc áp lên tai, giả tiếng chuông kêu: 'Reng reng reng!'",
            "Mẹ nói to, rõ ràng và chậm rãi: 'A-lô! Em bé đấy à? Ba ơi, Mẹ ơi!' rồi nhìn bé và im lặng chờ 5 giây.",
            "Khi bé phát ra bất kỳ âm thanh bập bẹ nào ('ba-ba', 'ma-ma', 'a-a'), mẹ hãy hào hứng lặp lại âm thanh đó và mở rộng thành từ có nghĩa.",
            "Chỉ vào bức ảnh Ông Bà và rủ bé 'gọi điện' hỏi thăm Ông Bà."
      ],
      "parentScript": "\"Reng reng! A-lô, con gọi cho Ba đấy à? Con nói 'Ba ơi' đi nào... Ồ, Ba nghe thấy tiếng con gọi rồi đấy!\"",
      "variation": "Thay đổi tông giọng cao – thấp hoặc hát một câu ngắn qua ống nghe để bé thích thú bắt chước ngữ điệu.",
      "safety": "Chọn điện thoại đồ chơi không có dây dài và mức âm lượng loa (nếu có) êm dịu dưới 65 dB."
},
{
      "id": "g-8m-14",
      "ageGroup": "8-18m",
      "ageRangeText": "12 – 18 tháng",
      "title": "Hộp Thả Hình Cơ Bản (Hộp Sữa Khoét Lỗ Tròn)",
      "subtitle": "Luyện xoay cổ tay định hướng vật thể và hiểu tính hằng định của đồ vật",
      "skill": "Tư duy",
      "secondarySkill": "Vận động tinh",
      "duration": 15,
      "space": "Trong nhà",
      "emoji": "🟡",
      "image": "assets/images/g-8m-14.jpg",
      "diagramIcons": [
            "🥫",
            "🔴",
            "🔓"
      ],
      "diagramLabels": [
            "Nắp hộp nhựa khoét lỗ tròn",
            "Bé căn chỉnh thả bóng/nắp",
            "Mở nắp lấy đồ ra chơi tiếp"
      ],
      "diagramSub": [
            "Dán băng dính êm viền lỗ khoét",
            "Dùng nắp hũ sữa lớn ≥ 4.5cm",
            "Rèn tư duy kích thước & không gian"
      ],
      "summary": "Tự chế chiếc hộp thả hình Montessori từ hộp nhựa có nắp khoét lỗ tròn rộng giúp bé 12–18 tháng rèn khả năng căn chỉnh vị trí bàn tay và thích thú mở nắp tìm lại các món đồ vừa thả vào.",
      "materials": [
            "1 hộp nhựa có nắp mềm (như hộp đựng khăn giấy ướt hoặc hộp bánh quy)",
            "Khoét 1 lỗ tròn đường kính 5cm trên nắp và dán băng dính vải bo êm toàn bộ mép cắt",
            "5–6 quả bóng vải hoặc nắp hũ lớn có đường kính ≥ 4.5cm"
      ],
      "steps": [
            "Đặt chiếc hộp trước mặt bé và xếp 5 quả bóng/nắp tròn lớn bên cạnh.",
            "Làm mẫu cầm 1 quả bóng đưa thẳng lên phía trên lỗ tròn rồi buông tay cho bóng rơi 'cộp' vào trong hộp.",
            "Để bé tự cầm từng quả bóng căn chỉnh vào lỗ tròn và ấn nhẹ cho lọt xuống hộp.",
            "Khi đã thả hết bóng, hướng dẫn bé dùng hai tay mở nắp hộp ra để lấy toàn bộ bóng ra ngoài!"
      ],
      "parentScript": "\"Bóng rơi vào trong hộp kêu 'cộp' một tiếng vui chưa! Hết bóng bên ngoài rồi, con mở nắp hộp xem các bạn bóng trốn ở đâu nhé!\"",
      "variation": "Với bé 16–18 tháng: Làm thêm 1 nắp hộp khoét khe chữ nhật rộng để bé tập xoay nghiêng chiếc nắp hộp nhựa lớn thả lọt qua khe.",
      "safety": "Dán kín mép lỗ khoét bằng băng dính dày để không còn bất kỳ cạnh nhựa sắc nào chạm vào tay bé."
},
{
      "id": "g-8m-15",
      "ageGroup": "8-18m",
      "ageRangeText": "8 – 18 tháng",
      "title": "Đồng Dao Kéo Cưa Lừa Xẻ & Nhịp Nôi Giao Tiếp",
      "subtitle": "Phát triển cảm giác tiền đình (Vestibular), nhịp điệu ngôn ngữ và gắn kết mẹ con",
      "skill": "Dân gian & EQ",
      "secondarySkill": "Vận động thô",
      "duration": 10,
      "space": "Trong nhà",
      "emoji": "🪵",
      "image": "assets/images/g-8m-15.jpg",
      "diagramIcons": [
            "🤝",
            "↔️",
            "😊"
      ],
      "diagramLabels": [
            "Ngồi đối diện nắm 2 tay",
            "Nghiêng nhịp nhàng trước – sau",
            "Đọc vang đồng dao Việt Nam"
      ],
      "diagramSub": [
            "Đỡ lưng bé bằng gối nếu bé nhỏ",
            "'Kéo cưa lừa xẻ / Ông thợ nào khỏe'",
            "Tăng kết nối ánh mắt & tiếng cười"
      ],
      "summary": "Trò chơi đồng dao truyền thống 'Kéo cưa lừa xẻ' kết hợp chuyển động nhịp nhàng trước – sau giúp kích thích hệ tiền đình, cơ bụng – lưng và khả năng cảm nhận vần điệu tiếng Việt của bé.",
      "materials": [
            "Thảm ngồi êm ái và 1 chiếc gối mềm đặt phía sau lưng bé để phòng hờ bé ngả lưng",
            "Sự tương tác ấm áp của ba hoặc mẹ"
      ],
      "steps": [
            "Cho bé ngồi đối diện trên đùi mẹ (hoặc trên thảm nếu bé đã ngồi thật vững), hai tay mẹ nắm nhẹ hai bàn tay hoặc cổ tay của bé.",
            "Nhịp nhàng kéo nhẹ về phía trước rồi ngả nhẹ về phía sau như động tác kéo cưa gỗ, vừa đưa vừa đọc to bài đồng dao: 'Kéo cưa lừa xẻ / Ông thợ nào khỏe / Về ăn cơm vua / Ông thợ nào thua / Về bú tí mẹ!'",
            "Ở câu cuối 'Về bú tí mẹ!', mẹ ôm bé vào lòng thơm nhẹ lên má làm bé cười khanh khách.",
            "Thay đổi tốc độ: kéo cưa thật chậm rãi rồi kéo nhanh hơn một chút theo sự hào hứng của con."
      ],
      "parentScript": "\"Kéo cưa lừa xẻ... Ông thợ nhí của mẹ khỏe quá! Nghiêng tới trước nào, nghiêng ra sau nào... Về bú tí mẹ thôi!\"",
      "variation": "Kết hợp bài đồng dao 'Nhong nhong nhong ngựa ông đã về' khi cho bé ngồi trên bắp chân của ba.",
      "safety": "Luôn nắm ở phần cổ tay/bàn tay và đưa nhẹ nhàng với biên độ nhỏ, không giật mạnh cánh tay của trẻ."
},
{
      "id": "g-18m-8",
      "ageGroup": "18-36m",
      "ageRangeText": "20 – 36 tháng",
      "title": "Tìm Đôi Tất Xinh & Tập Kẹp Quần Áo Montessori",
      "subtitle": "Phát triển tư duy ghép cặp tương đồng và luyện lực bóp 3 ngón tay",
      "skill": "Vận động tinh",
      "secondarySkill": "Tư duy",
      "duration": 18,
      "space": "Trong nhà / Sân vườn",
      "emoji": "🧦",
      "image": "assets/images/g-18m-8.jpg",
      "diagramIcons": [
            "🧦",
            "👀",
            "📎"
      ],
      "diagramLabels": [
            "Trộn 4 đôi tất nhiều họa tiết",
            "Bé tìm 2 chiếc giống nhau",
            "Bóp kẹp gỗ treo lên dây thấp"
      ],
      "diagramSub": [
            "Tất kẻ sọc, chấm bi, ngôi sao",
            "So sánh màu sắc & kích cỡ",
            "Rèn cơ ngón cái – trỏ – giữa"
      ],
      "summary": "Biến việc phơi đồ hàng ngày thành bài tập thực hành cuộc sống (Practical Life) chuẩn Montessori: bé tìm các chiếc tất cùng đôi và dùng kẹp gỗ kẹp lên sợi dây phơi thấp.",
      "materials": [
            "4–5 đôi tất sạch của bé có màu sắc và họa tiết khác biệt rõ rệt (sọc cam, chấm bi vàng, ngôi sao xanh)",
            "1 đoạn dây dù buộc thấp ngang ngực bé giữa hai chiếc ghế nặng",
            "6–8 chiếc kẹp gỗ hoặc kẹp nhựa có lò xo nhẹ vừa lực tay trẻ"
      ],
      "steps": [
            "Tách rời 4–5 đôi tất và trộn đều trong một chiếc giỏ mây đặt trước mặt bé.",
            "Lấy 1 chiếc tất sọc cam giơ lên và đố bé: 'Chiếc tất sọc cam đang tìm người bạn sinh đôi của mình, con tìm giúp bạn ấy trong giỏ nhé!'",
            "Khi bé tìm đúng chiếc tất cùng đôi, hướng dẫn bé dùng ngón cái và ngón trỏ bóp mở chiếc kẹp gỗ để kẹp đôi tất lên sợi dây phơi.",
            "Cùng bé đếm xem trên dây phơi đã có bao nhiêu đôi tất được treo ngay ngắn."
      ],
      "parentScript": "\"Đúng là chiếc tất ngôi sao màu xanh dương rồi! Giờ con dùng hai ngón tay bóp mạnh cái kẹp gỗ để treo bạn tất lên dây phơi nắng nhé!\"",
      "variation": "Hướng dẫn bé chập 2 chiếc tất cùng đôi lại và cuộn tròn từ mũi tất lên cổ tất rồi xếp vào ngăn tủ của bé.",
      "safety": "Chọn loại kẹp có lò xo nhẹ nhàng để bé không bị kẹp đau đầu ngón tay."
},
{
      "id": "g-18m-9",
      "ageGroup": "18-36m",
      "ageRangeText": "18 – 36 tháng",
      "title": "Vắt Bọt Biển Chuyển Nước & Tưới Cây Nhỏ",
      "subtitle": "Luyện lực nắm toàn bàn tay, hiểu tính thấm hút và nuôi dưỡng lòng yêu thiên nhiên",
      "skill": "Giác quan",
      "secondarySkill": "Khoa học & STEM",
      "duration": 20,
      "space": "Trong nhà / Sân vườn",
      "emoji": "🧽",
      "image": "assets/images/g-18m-9.jpg",
      "diagramIcons": [
            "🥣",
            "🧽",
            "🌱"
      ],
      "diagramLabels": [
            "Đặt 1 bát nước & 1 bát rỗng",
            "Nhúng bọt biển & vắt sang bát",
            "Dùng bình nhỏ tưới chậu cây"
      ],
      "diagramSub": [
            "Pha chút màu thực phẩm nhạt",
            "Cảm nhận miếng bọt biển nặng – nhẹ",
            "Chăm sóc mầm cây xanh quanh nhà"
      ],
      "summary": "Hoạt động chuyển nước bằng miếng bọt biển lớn giúp trẻ 18–36 tháng phát triển cơ bàn tay cực khỏe, cảm nhận trọng lượng khi bọt biển hút no nước và học cách chăm sóc cây xanh.",
      "materials": [
            "2 chiếc bát nhựa rộng (1 bát đựng nước sạch ở bên trái, 1 bát rỗng ở bên phải)",
            "1 miếng bọt biển mềm cỡ vừa lòng bàn tay bé",
            "1 chiếc bình tưới cây mini và 1–2 chậu cây nhỏ ngoài ban công/sân vườn"
      ],
      "steps": [
            "Đặt 2 chiếc bát cạnh nhau trên bàn thấp; hướng dẫn bé cầm miếng bọt biển khô ấn chìm xuống bát nước bên trái.",
            "Cho bé quan sát các bọt khí nổi lên khi nước thấm đầy vào miếng bọt biển làm nó nặng trĩu.",
            "Nhấc miếng bọt biển sang phía trên chiếc bát rỗng bên phải và dùng hai bàn tay bóp thật chặt để nước chảy rào rào xuống bát.",
            "Sau khi chuyển hết nước sang bát thứ hai, cùng bé đổ nước đó vào bình tưới mini và đi tưới cho chậu cây xanh."
      ],
      "parentScript": "\"Miếng bọt biển uống no nước nặng chưa kìa! Giờ con dùng hai tay bóp thật mạnh cho mưa rơi xuống chiếc bát màu cam nhé: Rào rào!\"",
      "variation": "Vạch một đường mức nước trên chiếc bát thứ hai và thử thách bé vắt bao nhiêu lần thì nước dâng chạm tới vạch.",
      "safety": "Thực hiện ngoài ban công hoặc trải khăn thấm nước dưới chân bàn để sàn luôn khô ráo."
},
{
      "id": "g-18m-10",
      "ageGroup": "18-36m",
      "ageRangeText": "20 – 36 tháng",
      "title": "Ghép Hình Bóng Đồ Vật Lên Bảng Giấy (Shadow Matching)",
      "subtitle": "Phát triển nhận thức hình ảnh – không gian 2D–3D và khả năng quan sát đường viền",
      "skill": "Tư duy",
      "secondarySkill": "Vận động tinh",
      "duration": 15,
      "space": "Trong nhà",
      "emoji": "🧩",
      "image": "assets/images/g-18m-10.jpg",
      "diagramIcons": [
            "✏️",
            "🔑",
            "🎯"
      ],
      "diagramLabels": [
            "Vẽ viền 6 đồ vật lên bìa",
            "Tô kín bóng hoặc để viền đậm",
            "Bé đặt đúng vật lên hình vẽ"
      ],
      "diagramSub": [
            "Muỗng, lược, khối vuông, cốc, xe",
            "Quan sát hình dáng đặc trưng",
            "Tự kiểm tra lỗi khi đặt khớp viền"
      ],
      "summary": "Đặt các món đồ quen thuộc trong nhà lên tờ bìa trắng rồi vẽ viền xung quanh để tạo thành bảng ghép hình Montessori độc nhất vô nhị, giúp bé 2 tuổi rèn tư duy đối chiếu hình học.",
      "materials": [
            "1 tờ giấy bìa cứng A3 màu trắng và 1 chiếc bút dạ đen nét to",
            "6 đồ vật có hình dáng đặc trưng rõ nét: cái muỗng, chiếc lược nhỏ, khối gỗ vuông, khuôn ngôi sao, chiếc lá, chiếc cốc"
      ],
      "steps": [
            "Đặt 6 món đồ lên tờ giấy bìa và dùng bút dạ đen vẽ đường viền bao quanh từng món đồ (có thể tô kín thành cái bóng đen).",
            "Bỏ cả 6 món đồ vào một chiếc rổ nhỏ bên cạnh tờ bìa.",
            "Mời bé lấy từng món đồ từ trong rổ ra, quan sát đường viền trên giấy và đặt món đồ nằm khớp khít lên đúng 'chiếc bóng' của nó.",
            "Cùng bé xoay chiều chiếc muỗng hoặc chiếc lược cho đến khi trùng khớp hoàn toàn với hình vẽ."
      ],
      "parentScript": "\"Con đang cầm cái muỗng dài nè! Con nhìn trên bảng giấy xem cái bóng nào có cái đầu tròn và cái cán dài giống hệt cái muỗng nhỉ?\"",
      "variation": "Vẽ viền các miếng ghép gỗ hình học (tròn, vuông, tam giác, chữ nhật) với kích cỡ to – nhỏ khác nhau.",
      "safety": "Chỉ chọn các đồ vật bo tròn, không có đầu nhọn sắc."
},
{
      "id": "g-18m-11",
      "ageGroup": "18-36m",
      "ageRangeText": "18 – 36 tháng",
      "title": "Ném Túi Đậu Vào Rổ Màu Theo Hiệu Lệnh",
      "subtitle": "Luyện phối hợp tay – mắt ngắm đích, ước lượng khoảng cách và phân biệt màu",
      "skill": "Vận động thô",
      "secondarySkill": "Tư duy",
      "duration": 15,
      "space": "Trong nhà / Sân vườn",
      "emoji": "🎯",
      "image": "assets/images/g-18m-11.jpg",
      "diagramIcons": [
            "🧺",
            "🫘",
            "🏆"
      ],
      "diagramLabels": [
            "Đặt 3 rổ màu cách 1–1.5m",
            "Ngắm & ném túi vải/bóng",
            "Lùi xa thêm 1 bước khi trúng"
      ],
      "diagramSub": [
            "Rổ Đỏ, Rổ Xanh, Rổ Vàng",
            "Ném bằng tay phải rồi tay trái",
            "Tập đếm số túi đậu trúng rổ"
      ],
      "summary": "Trò chơi vận động ném trúng đích giúp trẻ 1.5 – 3 tuổi học cách điều chỉnh lực cánh tay và ước lượng khoảng cách không gian, đồng thời củng cố phản xạ nghe hiệu lệnh màu sắc.",
      "materials": [
            "2–3 chiếc rổ nhựa lớn khác màu (Đỏ, Xanh dương, Vàng)",
            "5–6 túi vải nhỏ nhồi bông/đậu đã khâu kín (hoặc các đôi tất cuộn tròn thành quả bóng mềm)",
            "1 dải băng dính giấy dán trên sàn làm vạch đứng ném"
      ],
      "steps": [
            "Đặt 2–3 chiếc rổ màu cách vạch đứng ném khoảng 1 mét (vừa tầm ném của bé 2 tuổi).",
            "Đưa cho bé giỏ đựng các cuộn tất/túi vải mềm và hô hiệu lệnh vui nhộn: 'Ném quả bóng màu đỏ vào chiếc rổ màu đỏ nào!'",
            "Hướng dẫn bé vung tay từ dưới lên trên (underhand throw) để quả bóng bay theo đường vòng cung rơi vào lòng rổ.",
            "Khi bé đã ném trúng dễ dàng, rủ bé lùi vạch đứng ra xa thêm 30cm để nâng cấp thử thách!"
      ],
      "parentScript": "\"Ngắm chuẩn chiếc rổ màu xanh dương phía trước nhé... Một, hai, ba: Ném! Vào rổ rồi, cú ném siêu chuẩn luôn!\"",
      "variation": "Đặt các chiếc rổ ở độ cao khác nhau (1 rổ trên sàn, 1 rổ trên ghế thấp) để bé thay đổi góc ném.",
      "safety": "Chỉ dùng bóng vải mềm hoặc tất cuộn tròn để đảm bảo an toàn tuyệt đối cho đồ đạc trong phòng."
},
{
      "id": "g-18m-12",
      "ageGroup": "18-36m",
      "ageRangeText": "18 – 36 tháng",
      "title": "Rối Tất Kể Chuyện & Hỏi Đáp \"Ai Kêu Thế Nhỉ?\"",
      "subtitle": "Khơi gợi giao tiếp câu 2–4 từ, mở rộng vốn từ động vật và biểu đạt cảm xúc",
      "skill": "Ngôn ngữ",
      "secondarySkill": "Sáng tạo",
      "duration": 15,
      "space": "Trong nhà",
      "emoji": "🧦",
      "image": "assets/images/g-18m-12.jpg",
      "diagramIcons": [
            "🧦",
            "🐶",
            "💬"
      ],
      "diagramLabels": [
            "Lồng tất sạch vào bàn tay",
            "Giả giọng Chó, Mèo, Vịt",
            "Trò chuyện hỏi đáp cùng bé"
      ],
      "diagramSub": [
            "Dán 2 mắt giấy lên mũi tất",
            "Mở – khép bàn tay làm miệng rối",
            "Khuyến khích bé nói câu 2–3 từ"
      ],
      "summary": "Theo cột mốc ngôn ngữ 2 tuổi của CDC, trẻ bắt đầu ghép các câu ngắn 2–4 từ. Một chú rối làm từ chiếc tất sạch biết nhép miệng trò chuyện sẽ khiến các bé hào hứng bật nói không ngừng.",
      "materials": [
            "2 chiếc tất sạch nhiều màu sắc (1 chiếc cỡ người lớn cho mẹ, 1 chiếc cỡ nhỏ cho bé)",
            "Miếng dán sticker hình đôi mắt tròn (hoặc vẽ mắt bằng bút dạ lên băng dính giấy dán lên tất)"
      ],
      "steps": [
            "Lồng chiếc tất vào bàn tay sao cho ngón cái ở phần gót tất và 4 ngón còn lại ở phần mũi tất để tạo thành cái miệng chú rối biết đóng – mở.",
            "Mẹ cho chú rối xuất hiện từ sau lưng và chào bé bằng giọng ngộ nghĩnh: 'Xin chào! Tớ là bạn Rối Cún Con đây! Gâu gâu! Hôm nay con ăn món gì thế?'",
            "Đeo chiếc tất thứ hai vào tay bé để 'Bạn Rối Mèo Con' của bé trả lời và trò chuyện cùng Rối Cún Con của mẹ.",
            "Chơi trò đố tiếng kêu: Rối của mẹ kêu 'Quạc quạc', 'Meo meo', 'Ò ó o' và hỏi bé đó là tiếng của bạn nào."
      ],
      "parentScript": "\"Bạn Rối Cún Con đói bụng quá, gâu gâu! Con hỏi xem bạn Cún muốn ăn xương hay uống sữa nhé!\"",
      "variation": "Dùng chú rối tất để nhẹ nhàng nhắc bé các thói quen tốt như thu dọn đồ chơi hoặc đi đánh răng.",
      "safety": "Dùng băng dính giấy vẽ mắt thay vì gắn cúc áo nhỏ rời để tránh nguy cơ bong rời với trẻ dưới 3 tuổi."
},
{
      "id": "g-18m-13",
      "ageGroup": "18-36m",
      "ageRangeText": "20 – 36 tháng",
      "title": "In Tranh Nghệ Thuật Bằng Củ Quả & Bọt Biển",
      "subtitle": "Khám phá hình học tự nhiên từ mặt cắt rau củ và phát triển thẩm mỹ màu sắc",
      "skill": "Sáng tạo",
      "secondarySkill": "Giác quan",
      "duration": 20,
      "space": "Trong nhà",
      "emoji": "🎨",
      "image": "assets/images/g-18m-13.jpg",
      "diagramIcons": [
            "🫑",
            "🎨",
            "🌸"
      ],
      "diagramLabels": [
            "Cắt ngang đậu bắp / gốc cải",
            "Chấm màu nước an toàn",
            "Ấn lên giấy tạo vườn hoa"
      ],
      "diagramSub": [
            "Đậu bắp = hoa 5 cánh, cải thìa = hoa hồng",
            "Đổ màu ra đĩa phẳng dễ chấm",
            "Luyện lực ấn thẳng từ cổ tay"
      ],
      "summary": "Những gốc rau cải thìa, quả đậu bắp hay miếng bọt biển cắt hình khi chấm vào màu vẽ và ấn lên giấy sẽ hiện ra những bông hoa 5 cánh và đóa hồng tuyệt đẹp khiến bé 2–3 tuổi vô cùng bất ngờ.",
      "materials": [
            "Gốc cây cải thìa (bok choy), 2 quả đậu bắp cắt ngang, nửa củ cà rốt và 2 miếng bọt biển",
            "Màu vẽ ngón tay an toàn cho trẻ nhỏ (Finger paint không độc hại) đổ ra đĩa giấy phẳng",
            "Giấy vẽ khổ lớn A3 và tạp dề/áo vẽ cho bé"
      ],
      "steps": [
            "Cho bé quan sát mặt cắt ngang của quả đậu bắp (giống hình ngôi sao 5 cánh) và gốc cải thìa (giống cánh hoa hồng xếp lớp).",
            "Làm mẫu cầm gốc cải thìa chấm nhẹ vào đĩa màu đỏ rồi ấn thẳng xuống tờ giấy trắng, nhấc lên để lộ ra bông hoa hồng rực rỡ.",
            "Để bé tự tay cầm đậu bắp, cà rốt và bọt biển chấm các màu vàng, xanh, cam in khắp mặt giấy tạo thành một khu vườn mùa xuân.",
            "Dùng cọ vẽ thêm các cành cây màu xanh nối các bông hoa lại với nhau."
      ],
      "parentScript": "\"Con ấn quả đậu bắp xuống giấy rồi nhấc thẳng lên xem nào... Oa, một bông hoa ngôi sao 5 cánh hiện ra kìa!\"",
      "variation": "In thành họa tiết lặp lại trên giấy gói quà để bé tặng bức tranh cho Ông Bà.",
      "safety": "Sử dụng màu vẽ đạt chuẩn không độc hại (Non-toxic washable paint) và nhắc bé không đưa rau củ đã chấm màu lên miệng."
},
{
      "id": "g-18m-14",
      "ageGroup": "18-36m",
      "ageRangeText": "22 – 36 tháng",
      "title": "Thí Nghiệm Vật Nổi – Vật Chìm Đầu Đời",
      "subtitle": "Khơi dậy tư duy dự đoán khoa học và khám phá tính chất vật liệu tự nhiên",
      "skill": "Khoa học & STEM",
      "secondarySkill": "Ngôn ngữ",
      "duration": 20,
      "space": "Trong nhà / Sân vườn",
      "emoji": "⚓",
      "image": "assets/images/g-18m-14.jpg",
      "diagramIcons": [
            "🥣",
            "🦆",
            "🪨"
      ],
      "diagramLabels": [
            "Chuẩn bị chậu nước trong",
            "Đoán Nổi hay Chìm trước khi thả",
            "Phân loại vật vào 2 khay"
      ],
      "diagramSub": [
            "Lá cây, bóng nhựa, muỗng inox, cam",
            "Quan sát vật nổi trên mặt nước",
            "Học cặp từ đối lập Nổi – Chìm"
      ],
      "summary": "Thí nghiệm khoa học đầu đời cực kỳ trực quan cho trẻ 2–3 tuổi: bé cầm từng đồ vật trên tay, dự đoán xem nó sẽ nổi bồng bềnh hay chìm xuống đáy chậu nước rồi tự tay thả xuống kiểm chứng.",
      "materials": [
            "1 chậu nhựa trong suốt (hoặc khay sâu lòng) đựng nước sạch",
            "3 vật Nổi: chú vịt cao su, chiếc lá cây, khối gỗ mộc / quả cam còn vỏ",
            "3 vật Chìm: chiếc muỗng inox, viên đá cuội lớn (≥ 5cm), chiếc cốc sứ nhỏ"
      ],
      "steps": [
            "Đặt chậu nước trước mặt bé và xếp 6 món đồ vào một chiếc khay.",
            "Đưa cho bé cầm chiếc muỗng inox và chiếc lá cây ở hai tay để bé cảm nhận vật nào nặng, vật nào nhẹ.",
            "Trước khi thả từng món, hỏi bé: 'Con đoán xem bạn Vịt cao su sẽ Nổi trên mặt nước hay Chìm xuống đáy nhỉ?' rồi để bé thả vào nước.",
            "Sau khi thử hết 6 món, cùng bé vớt ra và xếp thành 2 nhóm: Nhóm các bạn biết bơi (Nổi) và Nhóm các bạn lặn sâu (Chìm)."
      ],
      "parentScript": "\"Chiếc lá nhẹ tênh đang nổi bồng bềnh trên mặt nước như chiếc thuyền kìa! Còn chiếc muỗng inox thì chìm nghỉm xuống đáy chậu luôn!\"",
      "variation": "Thử nghiệm thú vị với quả cam: Quả cam còn vỏ thì Nổi (do vỏ cam xốp chứa nhiều túi khí nhỏ), nhưng khi bóc hết vỏ thì quả cam lại Chìm!",
      "safety": "Luôn ngồi cạnh bé trong suốt thời gian chơi với nước và chỉ chọn đồ vật kích thước lớn an toàn."
},
{
      "id": "g-18m-15",
      "ageGroup": "18-36m",
      "ageRangeText": "20 – 36 tháng",
      "title": "Trò Chơi Dân Gian Tập Tầm Vông & Dung Dăng Dung Dẻ",
      "subtitle": "Luyện khả năng quan sát phán đoán, vận động nhịp nhàng và thuộc đồng dao Việt",
      "skill": "Dân gian & EQ",
      "secondarySkill": "Tư duy",
      "duration": 15,
      "space": "Trong nhà / Sân vườn",
      "emoji": "✊",
      "image": "assets/images/g-18m-15.jpg",
      "diagramIcons": [
            "✊",
            "🎶",
            "✋"
      ],
      "diagramLabels": [
            "Giấu vật nhỏ trong 1 bàn tay",
            "Xoay tròn 2 nắm tay theo nhịp",
            "Đoán 'Tay nào có, tay nào không?'"
      ],
      "diagramSub": [
            "Dùng quả bông lớn hoặc hoa giấy",
            "Hát vang bài Tập Tầm Vông",
            "Đổi vai để bé giấu đồ đố mẹ"
      ],
      "summary": "Trò chơi dân gian 'Tập tầm vông' kết hợp 'Dung dăng dung dẻ' giúp trẻ 2–3 tuổi rèn sự tập trung theo dõi chuyển động của đôi bàn tay, phát triển ngôn ngữ vần điệu và niềm vui tương tác gia đình.",
      "materials": [
            "1 quả cầu bông pom-pom lớn (đường kính ≥ 4.5cm) hoặc 1 bông hoa vải mềm để giấu trong lòng bàn tay"
      ],
      "steps": [
            "Mẹ giấu quả bông vào một trong hai bàn tay rồi nắm cả hai tay lại đưa ra trước mặt bé.",
            "Xoay tròn hai nắm tay quanh nhau theo nhịp bài hát đồng dao: 'Tập tầm vông, tay không tay có / Tập tầm vó, tay có tay không / Mời các bạn đoán sao cho trúng / Tập tầm vó tay nào có đố tay nào không? Có có, không không!'",
            "Dừng hai nắm tay trước mặt bé để con vỗ nhẹ vào bàn tay mà con đoán có giấu quả bông bên trong, sau đó xòe cả hai tay ra kiểm tra!",
            "Đổi vai cho bé tự giấu quả bông sau lưng rồi đưa hai nắm tay ra đố lại ba mẹ."
      ],
      "parentScript": "\"Tập tầm vó, tay nào có, tay nào không? Con chọn bàn tay trái của mẹ hả? Mở ra xem nhé... Một, hai, ba: Trúng phóc rồi!\"",
      "variation": "Sau vài lượt ngồi chơi, hai mẹ con nắm tay nhau đi dạo quanh phòng vừa đọc bài 'Dung dăng dung dẻ / Dắt trẻ đi chơi / Đến ngõ nhà trời / Lạy cậu lạy mợ / Cho cháu về quê / Cho dê đi học / Cho cóc ở nhà / Cho gà bới bếp / Xì xà xì xụp / Ngồi thụp xuống đây!'",
      "safety": "Chỉ dùng vật giấu trong tay có kích thước an toàn (≥ 4.5cm) và mềm mại."
},
{
      "id": "g-3y-8",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Phòng Khám Bác Sĩ Gấu Bông Nhân Ái",
      "subtitle": "Nuôi dưỡng lòng thấu cảm (EQ), giảm nỗi sợ đi khám bác sĩ và mở rộng vốn từ y tế",
      "skill": "Dân gian & EQ",
      "secondarySkill": "Ngôn ngữ",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "🩺",
      "image": "assets/images/g-3y-8.jpg",
      "diagramIcons": [
            "🧸",
            "🩺",
            "🩹"
      ],
      "diagramLabels": [
            "Xếp hàng bệnh nhân thú bông",
            "Nghe nhịp tim & hỏi thăm",
            "Dán băng cá nhân & dặn dò"
      ],
      "diagramSub": [
            "Chuẩn bị sổ khám bệnh nhỏ",
            "Bác sĩ nhí ân cần hỏi triệu chứng",
            "Rèn kỹ năng bóc dán băng cá nhân"
      ],
      "summary": "Theo hướng dẫn phát triển cảm xúc – xã hội của CDC cho trẻ 3–5 tuổi, trò chơi đóng vai bác sĩ chăm sóc bạn gấu bông bị ốm giúp trẻ học cách an ủi, quan tâm người khác và hết sợ khi đi khám sức khỏe.",
      "materials": [
            "Bộ đồ chơi bác sĩ (ống nghe, nhiệt kế nhựa, ống tiêm không kim) hoặc đồ tự chế bằng giấy",
            "2–3 bạn thú nhồi bông đóng vai 'Bệnh nhân'",
            "Vài miếng băng dính cá nhân nhiều màu (hoặc băng dính giấy màu) và 1 cuốn sổ nhỏ làm Sổ Khám Bệnh"
      ],
      "steps": [
            "Mẹ bế bạn Gấu Bông đến gõ cửa 'Phòng Khám Bác Sĩ Nhí' và kể: 'Chào Bác sĩ ạ! Hôm nay bạn Gấu chạy chơi bị trượt chân đau ở bàn tay và hơi ho, nhờ Bác sĩ khám giúp!'",
            "Hướng dẫn Bác sĩ nhí hỏi thăm nhẹ nhàng, dùng ống nghe đặt lên ngực Gấu Bông để nghe nhịp tim 'thình thịch, thình thịch' và cặp nhiệt kế.",
            "Để bé tự tay bóc miếng băng dính giấy/băng cá nhân dán êm lên vết thương ở tay bạn Gấu (rèn vận động tinh cực tốt).",
            "Bác sĩ nhí vẽ 'Đơn thuốc' (vẽ hình cốc nước ấm, quả cam) vào sổ khám bệnh và dặn dò bạn Gấu giữ ấm."
      ],
      "parentScript": "\"Cảm ơn Bác sĩ nhí đã dán băng thật nhẹ nhàng cho bạn Gấu! Bác sĩ dặn bạn Gấu về nhà phải uống nhiều nước ấm và đi ngủ sớm đúng không ạ?\"",
      "variation": "Đổi vai: Bác sĩ nhí kiểm tra sức khỏe răng miệng cho bạn Hà Mã/Cá Sấu và hướng dẫn chải răng đúng cách.",
      "safety": "Nhắc bé tuyệt đối chỉ dùng đồ chơi bác sĩ, không bao giờ tự ý chạm vào tủ thuốc thật của gia đình."
},
{
      "id": "g-3y-9",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Thí Nghiệm Cầu Vồng Nước Đi Bộ (Hiện Tượng Mao Dẫn)",
      "subtitle": "Khám phá hiện tượng mao dẫn (Capillary Action) và quy luật pha trộn 3 màu cơ bản",
      "skill": "Khoa học & STEM",
      "secondarySkill": "Tư duy",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "🌈",
      "image": "assets/images/g-3y-9.jpg",
      "diagramIcons": [
            "🥛",
            "🧻",
            "🌈"
      ],
      "diagramLabels": [
            "Xếp 5 cốc xen kẽ đầy – rỗng",
            "Bắc cầu khăn giấy giữa các cốc",
            "Ngắm nước màu 'bò' qua cầu"
      ],
      "diagramSub": [
            "Cốc 1: Đỏ, Cốc 3: Vàng, Cốc 5: Xanh",
            "Cốc 2 & 4 để rỗng ban đầu",
            "Tự pha thành Cam (cốc 2) & Lục (cốc 4)"
      ],
      "summary": "Thí nghiệm STEM kỳ diệu cho trẻ mầm non: những dòng nước màu tự 'leo ngược' lên các dải khăn giấy để chảy sang chiếc cốc rỗng bên cạnh và tự động pha thành các màu mới của cầu vồng!",
      "materials": [
            "5 chiếc cốc nhựa trong suốt hoặc cốc thủy tinh thấp có chiều cao bằng nhau",
            "Màu thực phẩm 3 màu cơ bản: Đỏ, Vàng, Xanh dương",
            "4 tờ khăn giấy bếp loại dai (gấp dọc thành dải bản rộng 3cm)"
      ],
      "steps": [
            "Xếp 5 chiếc cốc thành một hàng ngang. Đổ nước đầy khoảng 3/4 vào Cốc số 1, Cốc số 3 và Cốc số 5; để Cốc số 2 và Cốc số 4 hoàn toàn RỖNG.",
            "Cho bé nhỏ màu thực phẩm: Cốc 1 pha màu Đỏ, Cốc 3 pha màu Vàng, Cốc 5 pha màu Xanh dương và khuấy đều.",
            "Hướng dẫn bé uốn cong 4 dải khăn giấy bắc làm 'cây cầu' nối từ cốc có nước sang cốc rỗng kế bên (1–2, 2–3, 3–4, 4–5).",
            "Cùng bé quan sát hiện tượng mao dẫn: nước màu lập tức leo lên các sợi giấy nhỏ li ti, chảy xuống 2 chiếc cốc rỗng và hòa quyện tạo thành màu Cam (ở Cốc 2) và màu Xanh lá (ở Cốc 4)!"
      ],
      "parentScript": "\"Con nhìn kìa, nước màu đỏ và màu vàng đang tự đi bộ leo lên cây cầu khăn giấy để gặp nhau ở chiếc cốc giữa! Đố con biết Đỏ gặp Vàng sẽ biến thành màu gì?\"",
      "variation": "Vẽ hình 5 chiếc cốc lên sổ tay để bé tô màu trạng thái 'Lúc bắt đầu' và 'Sau 15 phút' như một nhà khoa học thực thụ.",
      "safety": "Sử dụng màu thực phẩm an toàn và đặt các cốc trên khay để dễ dàng dọn dẹp."
},
{
      "id": "g-3y-10",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Tiệm Cắt Tóc Vui Nhộn Bằng Kéo An Toàn",
      "subtitle": "Luyện kỹ năng cầm kéo cắt theo đường thẳng, zíc-zắc và phối hợp hai tay",
      "skill": "Vận động tinh",
      "secondarySkill": "Sáng tạo",
      "duration": 20,
      "space": "Trong nhà",
      "emoji": "✂️",
      "image": "assets/images/g-3y-10.jpg",
      "diagramIcons": [
            "😊",
            "✂️",
            "💇"
      ],
      "diagramLabels": [
            "Vẽ mặt cười & kẻ đường tóc",
            "Tay trái giữ giấy, tay phải cắt",
            "Tạo kiểu tóc ngắn – xoăn"
      ],
      "diagramSub": [
            "Giấy màu kẻ vạch đứt nét dọc",
            "Dùng kéo nhựa/đầu tròn an toàn",
            "Quy tắc: Ngón cái luôn hướng lên trên"
      ],
      "summary": "Theo mốc phát triển vận động tinh 3–5 tuổi của CDC, trẻ bắt đầu thành thạo việc dùng kéo cắt giấy theo đường thẳng. Trò chơi 'Tiệm cắt tóc cho nhân vật giấy' giúp bé luyện cầm kéo cực chuẩn và hào hứng.",
      "materials": [
            "3–4 tờ giấy màu chữ nhật có vẽ khuôn mặt cười ở phần dưới và kẻ các đường đứt nét dọc ở nửa trên làm 'Mái tóc'",
            "1 chiếc kéo thủ công đầu tròn an toàn dành riêng cho trẻ mầm non",
            "Bút màu để vẽ thêm mắt kính, nơ cài tóc"
      ],
      "steps": [
            "Hướng dẫn bé cách cầm kéo đúng tư thế: ngón cái xỏ vào lỗ trên, ngón trỏ và ngón giữa xỏ vào lỗ dưới ('Ngón cái luôn nhìn lên bầu trời!').",
            "Gợi ý bé dùng bàn tay còn lại giữ mép dưới tờ giấy có khuôn mặt nhân vật.",
            "Bước 1: Cắt dọc theo các đường đứt nét từ mép trên xuống đến vạch ngang trán để tạo thành những sợi tóc rời.",
            "Bước 2: Khách hàng yêu cầu 'tỉa tóc ngắn' hoặc cuốn sợi giấy quanh cây bút chì để uốn tóc xoăn ngộ nghĩnh!"
      ],
      "parentScript": "\"Chào bác thợ cắt tóc! Nhớ giữ ngón cái hướng lên trên khi bấm kéo nhé... Xoẹt, xoẹt! Mái tóc mới của bạn búp bê giấy gọn gàng quá!\"",
      "variation": "Vẽ các đường lượn sóng nhẹ hoặc đường zíc-zắc cho các bé 4–5 tuổi đã cắt thẳng thành thạo.",
      "safety": "Chỉ sử dụng kéo đầu tròn an toàn cho trẻ em và quy định rõ: kéo chỉ dùng để cắt giấy trên bàn dưới sự quan sát của ba mẹ."
},
{
      "id": "g-3y-11",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Tượng Đá Âm Nhạc & Nhảy Theo Nhịp Trống (Freeze Dance)",
      "subtitle": "Rèn kỹ năng tự chủ hành vi (Executive Function), giữ thăng bằng và cảm thụ nhịp điệu",
      "skill": "Vận động thô",
      "secondarySkill": "Dân gian & EQ",
      "duration": 15,
      "space": "Trong nhà / Sân vườn",
      "emoji": "🕺",
      "image": "assets/images/g-3y-11.jpg",
      "diagramIcons": [
            "🎶",
            "💃",
            "🗿"
      ],
      "diagramLabels": [
            "Bật nhạc hoặc gõ trống",
            "Nhảy tự do theo giai điệu",
            "Nhạc dừng = Hóa tượng đá"
      ],
      "diagramSub": [
            "Thay đổi tiết tấu nhanh – chậm",
            "Thử thách tạo dáng con vật/siêu anh hùng",
            "Rèn khả năng kiểm soát xung động"
      ],
      "summary": "Trò chơi 'Tượng đá âm nhạc' được các chuyên gia tâm lý giáo dục đánh giá là một trong những bài tập tốt nhất giúp trẻ 3–5 tuổi rèn chức năng điều hành não bộ (lắng nghe tín hiệu và phanh dừng cơ thể tức thì).",
      "materials": [
            "Loa phát nhạc thiếu nhi vui nhộn (hoặc chiếc trống nhỏ / muỗng gõ nhịp của ba mẹ)",
            "Không gian sàn phòng khách thoáng đãng"
      ],
      "steps": [
            "Quy định luật chơi: Khi tiếng nhạc vang lên, hai mẹ con cùng nhảy múa tự do; ngay khi nhạc tắt và mẹ hô 'Hóa đá!', cả hai phải đứng yên bất động ở đúng tư thế đó trong 5 giây.",
            "Lượt 1: Nhảy tự do và hóa tượng đá vui nhộn.",
            "Lượt 2 (Theo chủ đề): Trước mỗi đoạn nhạc, mẹ đưa thử thách tạo dáng khi nhạc dừng ('Khi nhạc dừng, hãy hóa thành tượng chú chim hồng hạc đứng 1 chân!').",
            "Lượt 3 (Đổi vai): Để bé làm người điều khiển bật/tắt nhạc (hoặc gõ nhịp) và kiểm tra xem ba mẹ có nhúc nhích khi hóa đá không!"
      ],
      "parentScript": "\"Nhạc nhanh lên rồi, mình lắc lư thật sôi động nào... Tách! Hóa đá thành chú chim cánh cụt! Giữ thăng bằng 1, 2, 3, 4, 5 giây không nhúc nhích nhé!\"",
      "variation": "Đảo ngược hiệu lệnh ở vòng cuối: Nhạc nhanh thì đi chậm như rùa, nhạc chậm thì bước nhanh để luyện phản xạ tư duy.",
      "safety": "Đảm bảo trẻ đi chân trần có độ bám hoặc tất chống trượt trên sàn phẳng."
},
{
      "id": "g-3y-12",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Đạo Diễn Nhí Sắp Xếp 4 Tranh Kể Chuyện Trình Tự",
      "subtitle": "Phát triển tư duy trình tự thời gian (Đầu tiên – Tiếp theo – Cuối cùng) và diễn đạt mạch lạc",
      "skill": "Ngôn ngữ",
      "secondarySkill": "Tư duy",
      "duration": 18,
      "space": "Trong nhà",
      "emoji": "🖼️",
      "image": "assets/images/g-3y-12.jpg",
      "diagramIcons": [
            "🌱",
            "🔀",
            "📖"
      ],
      "diagramLabels": [
            "4 thẻ tranh sự việc liên tiếp",
            "Xáo trộn & xếp lại từ 1 -> 4",
            "Kể trọn vẹn câu chuyện"
      ],
      "diagramSub": [
            "Gieo hạt -> Tưới nước -> Nảy mầm -> Ra hoa",
            "Dùng từ nối: Đầu tiên, Sau đó, Cuối cùng",
            "Thử đổi thứ tự xem chuyện gì xảy ra"
      ],
      "summary": "Giúp trẻ 3–5 tuổi hiểu mối quan hệ nguyên nhân – diễn biến – kết quả và sử dụng các từ nối thời gian thông qua việc sắp xếp lại 4 bức tranh bị xáo trộn thành một câu chuyện hợp lý.",
      "materials": [
            "4 tờ giấy nhỏ vẽ 4 bước của một quá trình quen thuộc (VD Bộ 1: Gieo hạt -> Tưới nước -> Cây nảy mầm -> Cây nở hoa kết trái; Bộ 2: Đắp người tuyết -> Mặt trời lên -> Người tuyết tan chảy)",
            "Bút sáp màu để bé cùng tô màu bộ thẻ"
      ],
      "steps": [
            "Xáo trộn thứ tự 4 tấm thẻ tranh trên bàn và mời 'Đạo diễn nhí' quan sát từng bức tranh.",
            "Hỏi bé: 'Để có một bông hoa đẹp, chuyện gì phải xảy ra ĐẦU TIÊN nhỉ?' để bé chọn thẻ Gieo hạt đặt vào ô số 1.",
            "Tiếp tục đặt câu hỏi gợi mở cho ô số 2 ('TIẾP THEO mình làm gì?'), ô số 3 và ô số 4 ('CUỐI CÙNG điều gì xảy ra?').",
            "Sau khi xếp đúng thứ tự 1–2–3–4, mời bé chỉ vào từng tranh và kể lại câu chuyện hoàn chỉnh bằng lời của con."
      ],
      "parentScript": "\"Đạo diễn nhí xếp chuẩn quá! Bây giờ con thử dùng các từ 'Đầu tiên', 'Tiếp theo', 'Sau đó' và 'Cuối cùng' để kể lại hành trình hạt đậu nhỏ lớn lên cho mẹ nghe nhé!\"",
      "variation": "Để bé tự vẽ 4 bức tranh về lịch trình buổi sáng của chính mình (Thức dậy -> Đánh răng -> Ăn sáng -> Đi học).",
      "safety": "Luôn lắng nghe kiên nhẫn và khen ngợi cách diễn đạt sáng tạo của bé."
},
{
      "id": "g-3y-13",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Xếp Chuỗi Quy Luật (Pattern) Với Lego & Cúc Áo Lớn",
      "subtitle": "Nền tảng tư duy toán học quy luật (ABAB, AABB, ABC) và khả năng dự đoán logic",
      "skill": "Tư duy",
      "secondarySkill": "Vận động tinh",
      "duration": 18,
      "space": "Trong nhà",
      "emoji": "🧱",
      "image": "assets/images/g-3y-13.jpg",
      "diagramIcons": [
            "🔴",
            "🔵",
            "❓"
      ],
      "diagramLabels": [
            "Xếp mẫu quy luật Đỏ - Xanh",
            "Bé đọc to nhịp màu sắc",
            "Tìm mảnh tiếp theo của đoàn tàu"
      ],
      "diagramSub": [
            "Cấp độ 1: ABAB (Đỏ - Xanh - Đỏ - Xanh)",
            "Cấp độ 2: AABB hoặc ABC (Đỏ - Vàng - Xanh)",
            "Tự sáng tạo quy luật đố lại mẹ"
      ],
      "summary": "Nhận diện và nối tiếp quy luật lặp lại (Patterning) là một trong những kỹ năng toán học cốt lõi nhất ở tuổi mầm non. Trò chơi biến các viên gạch Lego thành đoàn tàu mật mã đầy màu sắc.",
      "materials": [
            "15–20 viên gạch lắp ráp cỡ lớn (Lego Duplo/khối gỗ) hoặc nắp chai nhựa 3 màu: Đỏ, Xanh dương, Vàng",
            "1 tờ giấy kẻ sẵn 8 ô vuông nối tiếp nhau làm 'Toa tàu quy luật'"
      ],
      "steps": [
            "Cấp độ 1 (Quy luật ABAB): Mẹ xếp vào 4 ô đầu tiên theo thứ tự: Đỏ – Xanh – Đỏ – Xanh. Cùng bé chỉ tay đọc to theo nhịp: 'Đỏ, Xanh, Đỏ, Xanh... vậy toa tàu tiếp theo màu gì nhỉ?'",
            "Để bé tự chọn khối màu Đỏ rồi màu Xanh xếp tiếp vào các ô còn trống.",
            "Cấp độ 2 (Quy luật AABB và ABC): Tăng độ thú vị với chuỗi 'Đỏ – Đỏ – Vàng – Vàng' hoặc 'Đỏ – Vàng – Xanh – Đỏ – Vàng – [?]'.",
            "Trò chơi 'Bắt lỗi quy luật': Mẹ cố tình xếp sai 1 viên ở giữa đoàn tàu để 'Thanh tra nhí' phát hiện và sửa lại!"
      ],
      "parentScript": "\"Con đọc nhịp đoàn tàu cùng mẹ nhé: Tròn, Vuông, Tròn, Vuông, Tròn... Vậy trạm tiếp theo chắc chắn là bạn hình gì nào?\"",
      "variation": "Chuyển quy luật hình ảnh sang quy luật vận động cơ thể: 'Vỗ tay – Vỗ đùi – Vỗ tay – Vỗ đùi' hoặc 'Vỗ tay – Vỗ tay – Nhảy lên!'.",
      "safety": "Sử dụng các khối lắp ráp hoặc nắp chai kích thước lớn, sạch sẽ."
},
{
      "id": "g-3y-14",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Vẽ Bóng Nắng Đồ Chơi Ngoài Ban Công (Shadow Tracing)",
      "subtitle": "Kết hợp nghệ thuật vẽ viền với khám phá khoa học về góc chiếu của ánh nắng mặt trời",
      "skill": "Sáng tạo",
      "secondarySkill": "Khoa học & STEM",
      "duration": 20,
      "space": "Trong nhà / Sân vườn",
      "emoji": "☀️",
      "image": "assets/images/g-3y-14.jpg",
      "diagramIcons": [
            "☀️",
            "🦖",
            "✏️"
      ],
      "diagramLabels": [
            "Đặt đồ chơi cạnh giấy dưới nắng",
            "Dùng bút màu đồ theo bóng đổ",
            "Tô màu & xem bóng đổi vị trí"
      ],
      "diagramSub": [
            "Chọn nắng sớm hoặc dùng đèn bàn",
            "Bóng khủng long, hươu cao cổ, ô tô",
            "Hiểu vì sao bóng dài ra theo góc sáng"
      ],
      "summary": "Khi ánh nắng buổi sáng chiếu xiên qua ban công (hoặc ánh đèn bàn chiếu ngang), bóng của những chú khủng long và hươu cao cổ đổ dài lên mặt giấy trắng tạo thành khung hình tuyệt đẹp để bé tập đồ nét.",
      "materials": [
            "2–3 tờ giấy trắng A4 dán cố định xuống sàn ban công có nắng sớm (hoặc trên bàn có đèn học chiếu nghiêng)",
            "Các mô hình con vật có dáng cao rõ nét (hươu cao cổ, khủng long, voi) hoặc khối lắp ráp",
            "Bút dạ màu và bút sáp"
      ],
      "steps": [
            "Xếp các mô hình con vật đứng ở mép tờ giấy sao cho chiếc bóng của chúng đổ dài trọn vẹn lên mặt giấy trắng.",
            "Hướng dẫn bé cầm bút màu cẩn thận vẽ dọc theo đường viền của chiếc bóng đen trên giấy.",
            "Khi nhấc mô hình con vật ra, bé sẽ vô cùng thích thú khi thấy hình dáng chú khủng long đã hiện lên trên trang giấy!",
            "Thử nghiệm khoa học nhỏ: Thay đổi góc chiếu của đèn bàn (hoặc quan sát lại sau 1 tiếng dưới nắng) để bé thấy chiếc bóng dịch chuyển và dài – ngắn khác nhau."
      ],
      "parentScript": "\"Ông mặt trời vừa giúp con chiếu cái bóng bạn Hươu cao cổ lên giấy kìa! Con cầm bút viền theo chiếc cổ dài của cái bóng rồi mình tô màu đốm nâu cho bạn ấy nhé!\"",
      "variation": "Hai mẹ con đứng ngoài sân dùng phấn màu vẽ lại cái bóng của chính cơ thể mình trong các tư thế vui nhộn.",
      "safety": "Nếu chơi ngoài ban công/sân vườn, hãy chọn khung giờ nắng sớm dịu nhẹ (trước 9h sáng) hoặc chiều mát."
},
{
      "id": "g-3y-15",
      "ageGroup": "3-5y",
      "ageRangeText": "3 – 5 tuổi",
      "title": "Trò Chơi Dân Gian Mèo Đuổi Chuột & Bịt Mắt Nghe Tiếng Chuông",
      "subtitle": "Định vị âm thanh trong không gian, rèn phản xạ linh hoạt và gắn kết gia đình",
      "skill": "Dân gian & EQ",
      "secondarySkill": "Giác quan",
      "duration": 20,
      "space": "Trong nhà / Sân vườn",
      "emoji": "🐱",
      "image": "assets/images/g-3y-15.jpg",
      "diagramIcons": [
            "🐱",
            "🐭",
            "🔔"
      ],
      "diagramLabels": [
            "Hát đồng dao Mèo Đuổi Chuột",
            "Luồn qua hang & rượt bắt vui",
            "Vòng 2: Nghe tiếng lục lạc tìm bạn"
      ],
      "diagramSub": [
            "'Mời bạn ra đây / Tay nắm chặt tay'",
            "Di chuyển khéo léo trong không gian",
            "Rèn thính giác định hướng âm thanh"
      ],
      "summary": "Hai trò chơi dân gian sôi động giúp trẻ 3–5 tuổi phát triển khả năng định hướng âm thanh bằng thính giác, rèn sức nhanh nhẹn và tận hưởng những tràng cười giòn tan cùng cả nhà.",
      "materials": [
            "1 chiếc khăn lụa mềm (để che mắt nhẹ nhàng ở hiệp 2) và 1 chiếc lục lạc/chuông nhỏ",
            "Không gian phòng khách đã dọn gọn đồ đạc ở giữa"
      ],
      "steps": [
            "Hiệp 1 (Mèo đuổi chuột): Cả nhà cùng đọc bài đồng dao: 'Mèo đuổi chuột / Mời bạn ra đây / Tay nắm chặt tay / Đứng thành vòng rộng / Chuột luồn lỗ hổng / Chạy vội chạy mau / Mèo đuổi đằng sau...'. Khi bài hát kết thúc, chú Mèo và chú Chuột rượt đuổi khéo léo quanh các chiếc gối.",
            "Hiệp 2 (Bịt mắt nghe chuông tìm bạn): Một người đeo khăn che mắt đứng ở giữa thảm, người kia cầm lục lạc đi chậm xung quanh vừa lắc 'leng keng' vừa gọi: 'Đố bắt được tớ!'",
            "Hướng dẫn bé lắng nghe kỹ xem tiếng chuông phát ra từ phía trước, bên trái hay bên phải rồi bước chậm rãi mở rộng vòng tay tìm bắt.",
            "Đổi vai để bé là người cầm chuông lắc đố ba mẹ tìm!"
      ],
      "parentScript": "\"Suỵt! Con lắng tai nghe xem tiếng chuông 'leng keng' của ba đang kêu ở bên trái hay bên phải con nhỉ? Đi chậm từng bước về phía tiếng chuông nào!\"",
      "variation": "Thay tiếng chuông bằng tiếng vỗ tay hoặc tiếng giả kêu 'be be' của chú dê trong trò Bịt mắt bắt dê.",
      "safety": "Trong trò bịt mắt, chỉ đi bộ chậm rãi trong phạm vi tấm thảm êm và luôn có người lớn quan sát đỡ quanh bé."
},
{
      "id": "g-5y-8",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Nghệ Nhân Xếp Hình Tangram 7 Mảnh Gỗ Kỳ Diệu",
      "subtitle": "Phát triển tư duy hình học không gian (Spatial Reasoning), góc xoay và sự kiên trì",
      "skill": "Tư duy",
      "secondarySkill": "Sáng tạo",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "📐",
      "image": "assets/images/g-5y-8.jpg",
      "diagramIcons": [
            "📐",
            "🦢",
            "🚀"
      ],
      "diagramLabels": [
            "Khám phá 7 mảnh hình học",
            "Ghép theo hình mẫu Thiên nga, Mèo",
            "Sáng tạo hình mới từ đủ 7 mảnh"
      ],
      "diagramSub": [
            "5 hình tam giác, 1 hình vuông, 1 bình hành",
            "Không chồng chéo các mảnh lên nhau",
            "Xoay & lật mảnh bình hành linh hoạt"
      ],
      "summary": "Bộ xếp hình trí tuệ Tangram gồm đúng 7 mảnh hình học phẳng (5 tam giác, 1 hình vuông, 1 hình bình hành) có thể biến hóa thành hàng nghìn hình ảnh con vật, con thuyền và tên lửa, giúp trẻ 5–7 tuổi bứt phá tư duy hình học.",
      "materials": [
            "1 bộ xếp hình gỗ Tangram 7 mảnh (hoặc tự cắt từ bìa cứng màu theo chuẩn 1 hình vuông lớn chia thành: 2 tam giác lớn, 1 tam giác vừa, 2 tam giác nhỏ, 1 hình vuông nhỏ, 1 hình bình hành)",
            "Giấy vẽ các khung hình mẫu (Chú mèo, Thiên nga, Ngôi nhà, Tên lửa)"
      ],
      "steps": [
            "Cho bé làm quen với tên gọi của cả 7 mảnh ghép; đố bé ghép 2 hình tam giác nhỏ lại để tạo thành 1 hình vuông hoặc 1 hình tam giác vừa.",
            "Cấp độ 1 (Có đường kẻ chia mảnh): Bé nhìn theo tranh mẫu có sẵn đường viền từng mảnh để ghép thành chú Thiên nga và chú Mèo.",
            "Cấp độ 2 (Thử thách bóng đen): Chỉ cho bé xem hình bóng tổng thể (không có đường chia bên trong) và gợi ý bé đặt 2 mảnh tam giác lớn nhất vào trước.",
            "Cấp độ 3 (Nghệ nhân tự do): Dùng đủ cả 7 mảnh (không bỏ sót mảnh nào, không chồng lên nhau) để tự sáng tạo một hình mới và đặt tên!"
      ],
      "parentScript": "\"Bí quyết của nghệ nhân Tangram là hãy tìm chỗ đặt cho 2 mảnh tam giác lớn nhất trước! Con thử xoay nghiêng mảnh hình bình hành màu đỏ xem có khớp vào cái đuôi cá không nhé!\"",
      "variation": "Thi đua tính giờ xem trong 3 phút ai ghép lại được cả 7 mảnh trở về thành 1 hình vuông lớn ban đầu.",
      "safety": "Chọn bộ Tangram gỗ được mài nhẵn mịn các góc cạnh."
},
{
      "id": "g-5y-9",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Thí Nghiệm Bướm Giấy Vẫy Cánh Bằng Tĩnh Điện",
      "subtitle": "Khám phá lực hút tĩnh điện (Static Electricity) vô hình cực kỳ trực quan",
      "skill": "Khoa học & STEM",
      "secondarySkill": "Sáng tạo",
      "duration": 20,
      "space": "Trong nhà",
      "emoji": "🦋",
      "image": "assets/images/g-5y-9.jpg",
      "diagramIcons": [
            "🦋",
            "🎈",
            "⚡"
      ],
      "diagramLabels": [
            "Dán thân bướm, để rời 2 cánh",
            "Chà bóng bay lên khăn len",
            "Đưa bóng lại gần xem cánh vẫy"
      ],
      "diagramSub": [
            "Làm cánh bướm bằng giấy lụa mỏng",
            "Tạo điện tích âm trên vỏ bóng bay",
            "Lực hút tĩnh điện nâng đôi cánh bay"
      ],
      "summary": "Chẳng cần chạm tay vào chú bướm giấy mà đôi cánh mỏng vẫn tự động nâng lên hạ xuống vẫy chào khi đưa quả bóng bay lại gần! Một thí nghiệm vật lý về lực tĩnh điện khiến trẻ 5–7 tuổi thích mê.",
      "materials": [
            "1 tờ bìa cứng làm nền, 1 tờ giấy lụa mỏng (tissue paper) cắt hình đôi cánh bướm và giấy màu làm thân bướm",
            "1 quả bóng bay đã thổi căng và buộc kín",
            "1 chiếc khăn len hoặc áo nỉ sạch, hồ dán"
      ],
      "steps": [
            "Hướng dẫn bé cắt đôi cánh bướm từ tờ giấy lụa thật mỏng. Chỉ phết hồ dán cố định phần đường sống giữa của cánh và phần thân bướm vào tấm bìa nền (để hai bên cánh bướm hoàn toàn tự do, không dính keo).",
            "Cho bé cầm quả bóng bay chà xát nhẹ khoảng 10–15 lần lên chiếc khăn len khô.",
            "Từ từ đưa quả bóng bay lại gần phía trên chú bướm giấy (cách khoảng 2–3cm, không chạm vào giấy).",
            "Quan sát điều kỳ diệu: đôi cánh giấy mỏng tự động bay bổng lên hướng về phía quả bóng bay; khi nhấc bóng ra xa rồi đưa lại gần, chú bướm sẽ vẫy cánh liên tục!"
      ],
      "parentScript": "\"Khi con chà quả bóng lên khăn len, quả bóng đã tích lũy các hạt điện tích nhỏ xíu nên có thể hút đôi cánh giấy mỏng bay lên mà không cần chạm vào đấy!\"",
      "variation": "Cắt thêm những mảnh giấy vụn nhỏ thành hình 'những chú ếch nhỏ' để quả bóng bay tích điện hút các chú ếch nhảy tưng tưng lên bóng.",
      "safety": "Tránh để bóng bay gần vật sắc nhọn gây nổ giật mình."
},
{
      "id": "g-5y-10",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Đàn Nước Thủy Tinh 7 Nốt Nhạc Cầu Vồng",
      "subtitle": "Khám phá vật lý âm học (tần số dao động) và gõ bản nhạc thiếu nhi đầu tiên",
      "skill": "Sáng tạo",
      "secondarySkill": "Khoa học & STEM",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "🎶",
      "image": "assets/images/g-5y-10.jpg",
      "diagramIcons": [
            "🥛",
            "🌈",
            "🎵"
      ],
      "diagramLabels": [
            "Xếp 5–7 ly thủy tinh giống nhau",
            "Đổ mực nước tăng dần & pha màu",
            "Gõ muỗng nghe nốt Cao – Thấp"
      ],
      "diagramSub": [
            "Ly ít nước = Âm cao (Thanh)",
            "Ly nhiều nước = Âm thấp (Trầm)",
            "Đánh số 1–5 để gõ bài 'Kìa con bướm vàng'"
      ],
      "summary": "Vừa là nhạc cụ tự chế vừa là thí nghiệm vật lý âm thanh: mực nước khác nhau trong mỗi chiếc ly sẽ làm thay đổi tần số rung động của thành ly khi gõ nhẹ, tạo thành bộ đàn Xylophone nước cầu vồng!",
      "materials": [
            "5–7 chiếc ly thủy tinh dày cùng kích cỡ xếp thành hàng ngang",
            "Nước lọc và màu thực phẩm tạo dải sắc màu cầu vồng",
            "1 chiếc muỗng inox nhỏ hoặc đũa gỗ làm dùi gõ đàn",
            "Giấy dán đánh số từ 1 đến 5 (hoặc 1 đến 7) trước mỗi ly"
      ],
      "steps": [
            "Cùng bé rót nước vào các ly theo lượng tăng dần đều: Ly số 1 rất ít nước, Ly số 2 nhiều hơn một chút... cho đến Ly cuối cùng gần đầy nước. Nhỏ mỗi ly một màu cầu vồng.",
            "Đố bé dự đoán: 'Khi gõ muỗng vào thành ly, ly nhiều nước hay ly ít nước sẽ kêu tiếng thanh cao hơn?' rồi để bé gõ thử!",
            "Giải thích hiện tượng vật lý: Ly nhiều nước làm thành thủy tinh rung chậm hơn nên tạo ra âm Trầm (thấp); ly ít nước làm thành ly rung nhanh hơn nên tạo ra âm Thanh (cao).",
            "Viết bản nhạc số đơn giản bài 'Kìa con bướm vàng': `1 - 2 - 3 - 1 | 1 - 2 - 3 - 1 | 3 - 4 - 5 | 3 - 4 - 5` để bé nhìn số và gõ thành giai điệu!"
      ],
      "parentScript": "\"Nghe kìa! Ly số 1 ít nước kêu 'tinh tinh' thật cao, còn ly số 5 đầy nước kêu 'boong boong' thật trầm! Giờ nhạc công nhí gõ theo dãy số 1 – 2 – 3 – 1 xem ra bài hát gì nhé!\"",
      "variation": "Để bé tự tinh chỉnh thêm/bớt vài thìa nước ở từng ly bằng ống nhỏ giọt để âm thanh chuẩn cao độ Đô – Rê – Mi – Pha – Son.",
      "safety": "Sử dụng ly thủy tinh dày đặt trên khăn lót chống trượt và dặn bé gõ nhẹ nhàng vào phần thân giữa của ly."
},
{
      "id": "g-5y-11",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Lập Trình Robot Con Người Không Máy Tính (Unplugged Coding)",
      "subtitle": "Làm quen tư duy thuật toán (Algorithm), câu lệnh tuần tự và gỡ lỗi (Debugging)",
      "skill": "Tư duy",
      "secondarySkill": "Vận động thô",
      "duration": 20,
      "space": "Trong nhà",
      "emoji": "🤖",
      "image": "assets/images/g-5y-11.jpg",
      "diagramIcons": [
            "⬆️",
            "🤖",
            "⭐"
      ],
      "diagramLabels": [
            "Tạo lưới ô vuông 4×4 trên sàn",
            "Xếp chuỗi thẻ mũi tên Lệnh",
            "'Robot' bước đúng theo thẻ lệnh"
      ],
      "diagramSub": [
            "Tiến 1 ô (⬆️), Rẽ phải (➡️), Rẽ trái (⬅️)",
            "Đặt chướng ngại vật gối & Ngôi sao đích",
            "Sửa thẻ lệnh (Debug) nếu Robot đụng gối"
      ],
      "summary": "Giúp trẻ 5–7 tuổi hiểu nguyên lý lập trình máy tính mà không cần màn hình điện tử: một người làm 'Lập trình viên' xếp chuỗi thẻ mũi tên, người kia làm 'Robot' chỉ được bước đi chính xác theo các lệnh đó!",
      "materials": [
            "Tận dụng các ô gạch lát nền nhà (khu vực 4×4 ô) hoặc dán băng dính giấy chia ô trên thảm",
            "15 tấm thẻ giấy vẽ mũi tên: ⬆️ (Tiến 1 bước), ⬅️ (Quay trái 90 độ), ➡️ (Quay phải 90 độ), ✋ (Nhặt ngôi sao)",
            "2 chiếc gối làm 'Chướng ngại vật đá ngầm' và 1 ngôi sao giấy đặt ở ô đích"
      ],
      "steps": [
            "Đặt ngôi sao ở một ô trên sàn và đặt 2 chiếc gối ở hai ô làm vật cản. Ba hoặc mẹ đóng vai 'Robot' đứng ở ô Xuất Phát, bé làm 'Kỹ sư Lập trình'.",
            "Giải thích quy tắc: Robot không tự biết đường đi, chỉ thực hiện đúng từng tấm thẻ mũi tên mà Kỹ sư xếp thành hàng từ trái sang phải.",
            "Bé tính toán đường đi từ ô Xuất Phát tới ô Ngôi Sao (tránh ô có gối) và xếp chuỗi thẻ lệnh (VD: ⬆️ → ⬆️ → ➡️ → ⬆️ → ✋).",
            "Bấm nút 'Chạy chương trình (RUN)!': Robot ba/mẹ vừa đọc to từng thẻ vừa bước đi kèm điệu bộ máy móc hài hước. Nếu vướng vào gối, hai cha con cùng 'Gỡ lỗi (Debug)' bằng cách đổi tấm thẻ bị nhầm!"
      ],
      "parentScript": "\"Bíp bíp! Robot đã nhận lệnh từ Kỹ sư nhí: Tiến 1 ô, Tiến 1 ô... Ôi, nếu rẽ trái ở bước thứ 3 là Robot dẫm vào hòn đảo gối mất rồi! Kỹ sư sửa lại thẻ số 3 giúp Robot nhé!\"",
      "variation": "Giới thiệu thẻ 'Vòng lặp (Loop x2 hoặc x3)' để thay vì xếp 3 thẻ ⬆️ liên tiếp, bé chỉ cần đặt thẻ `3x [⬆️]`.",
      "safety": "Đảm bảo khu vực ô gạch bằng phẳng và không có đồ vật trơn trượt."
},
{
      "id": "g-5y-12",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Phóng Máy Bay Giấy Xuyên Vòng Tròn Điểm Số",
      "subtitle": "Khám phá khí động học cơ bản, gấp giấy đối xứng và điều chỉnh góc phóng",
      "skill": "Vận động thô",
      "secondarySkill": "Khoa học & STEM",
      "duration": 20,
      "space": "Trong nhà / Sân vườn",
      "emoji": "✈️",
      "image": "assets/images/g-5y-12.jpg",
      "diagramIcons": [
            "✈️",
            "⭕",
            "💯"
      ],
      "diagramLabels": [
            "Gấp 2 kiểu máy bay giấy",
            "Treo 3 vòng tròn điểm số",
            "Phóng xuyên vòng & cộng điểm"
      ],
      "diagramSub": [
            "Kiểu mũi nhọn bay nhanh, cánh rộng lượn xa",
            "Vòng lớn = 10 điểm, vòng nhỏ = 30 điểm",
            "Rèn tính nhẩm cộng điểm sau 5 lượt"
      ],
      "summary": "Kết hợp gấp máy bay giấy chuẩn đối xứng với trò chơi phóng máy bay xuyên qua các vòng tròn treo ở cửa phòng, giúp trẻ 5–7 tuổi vừa vận động tay mắt vừa tự nhiên luyện cộng nhẩm điểm số.",
      "materials": [
            "Giấy A4 nhiều màu để gấp 2–3 mẫu máy bay giấy khác nhau",
            "2–3 tấm bìa lớn khoét lỗ tròn (hoặc vòng lắc eo/dây ruy-băng uốn thành vòng tròn) treo ở khung cửa",
            "Bút ghi điểm số (+10, +20, +50) trên mỗi vòng tròn"
      ],
      "steps": [
            "Cùng bé gấp 2 mẫu máy bay giấy: 1 chiếc mũi nhọn cánh hẹp (bay thẳng tốc độ cao) và 1 chiếc cánh bản rộng (lượn êm và lâu rơi).",
            "Lưu ý bé miết thật phẳng và cân đối hai cánh để máy bay không bị nghiêng vòng.",
            "Đứng ở vạch phóng cách vòng tròn khoảng 2 – 2.5 mét; mỗi người phóng 5 lượt và tự cộng nhẩm tổng điểm những lần máy bay bay xuyên qua vòng tròn.",
            "Thử nghiệm bẻ nhẹ mép đuôi cánh lên trên hoặc xuống dưới 2mm để bé quan sát quỹ đạo máy bay ngóc lên hay chúi xuống!"
      ],
      "parentScript": "\"Lượt 1 con phóng xuyên vòng giữa được 20 điểm, lượt 2 thêm 10 điểm nữa là bao nhiêu điểm rồi phi công nhí? Thử chỉnh nhẹ hai mép cánh cho cân rồi phóng lượt 3 nhé!\"",
      "variation": "Thi giải 'Máy bay bay lâu nhất trên không trung' bằng cách bấm đồng hồ đếm giây từ lúc rời tay đến khi chạm sàn.",
      "safety": "Bẻ gập nhẹ phần chóp mũi nhọn của máy bay giấy vào trong một chút để đầu máy bay tù tròn, an toàn khi phóng."
},
{
      "id": "g-5y-13",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Đan Nong Mốt Giấy Màu & Làm Thiệp Nổi Pop-up 3D",
      "subtitle": "Rèn sự khéo léo đan xen (Trên – Dưới – Trên – Dưới) và tư duy tạo khối 3D",
      "skill": "Vận động tinh",
      "secondarySkill": "Sáng tạo",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "💌",
      "image": "assets/images/g-5y-13.jpg",
      "diagramIcons": [
            "✂️",
            "🧶",
            "🎁"
      ],
      "diagramLabels": [
            "Cắt khung giấy & các nan màu",
            "Đan xen kẽ Trên – Dưới",
            "Dán thành thiệp tặng người thân"
      ],
      "diagramSub": [
            "Giữ chừa 2cm viền khung không cắt rời",
            "Hàng 2 đan ngược thứ tự hàng 1",
            "Rèn sự tập trung & đôi tay tỉ mỉ"
      ],
      "summary": "Kỹ thuật đan nong mốt truyền thống bằng giấy thủ công giúp trẻ 5–7 tuổi rèn sự phối hợp nhịp nhàng của các ngón tay hai bàn tay, tính kiên nhẫn và tạo ra tấm thiệp rực rỡ tặng người thân.",
      "materials": [
            "1 tờ bìa màu A5 gấp đôi và cắt các đường thẳng song song cách nhau 1.5cm (chừa lại viền mép 2cm không cắt đứt) làm 'Khung đan'",
            "8–10 dải giấy màu rời rộng 1.5cm khác màu nhau làm 'Nan đan'",
            "Kéo đầu tròn, hồ dán và bút màu viết lời chúc"
      ],
      "steps": [
            "Mở phẳng tờ khung đan đã cắt các khe dọc trước mặt bé.",
            "Hướng dẫn bé cầm dải nan màu thứ nhất luồn ngang qua khung theo quy tắc: 'Đè lên trên 1 nan – Luồn xuống dưới 1 nan – Lên trên – Xuống dưới' cho đến hết hàng.",
            "Ở dải nan thứ hai, hướng dẫn bé làm ngược lại ('Xuống dưới trước – Lên trên sau') rồi đẩy sát vào hàng thứ nhất để tạo thành họa tiết bàn cờ đan khít.",
            "Dán cố định hai đầu nan thừa vào mặt sau và bồi lên tấm bìa gập đôi để hoàn thiện chiếc thiệp thủ công tặng Ông Bà, Ba Mẹ!"
      ],
      "parentScript": "\"Hàng thứ nhất mình đã đi 'Trên – Dưới – Trên – Dưới' rồi, vậy sang hàng thứ hai con bắt đầu bằng 'Dưới – Trên' nhé! Nhìn các ô màu đan vào nhau đẹp như tấm thổ cẩm luôn!\"",
      "variation": "Cắt 2 đường ngắn ở nếp gấp giữa của tấm bìa trong rồi đẩy gập vào trong để tạo bậc tam cấp gắn hình trái tim nổi Pop-up 3D khi mở thiệp.",
      "safety": "Sử dụng kéo thủ công đầu tròn an toàn cho học sinh tiểu học/mẫu giáo lớn."
},
{
      "id": "g-5y-14",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Phóng Viên Nhí Phỏng Vấn Gia Đình & Làm Bản Tin Buổi Tối",
      "subtitle": "Phát triển kỹ năng đặt câu hỏi mở (Ai, Cái gì, Vì sao), lắng nghe tích cực và tự tin trình bày",
      "skill": "Ngôn ngữ",
      "secondarySkill": "Dân gian & EQ",
      "duration": 20,
      "space": "Trong nhà",
      "emoji": "🎙️",
      "image": "assets/images/g-5y-14.jpg",
      "diagramIcons": [
            "🎤",
            "📝",
            "📺"
      ],
      "diagramLabels": [
            "Chuẩn bị micro & sổ phóng viên",
            "Phỏng vấn 3 câu hỏi thú vị",
            "Lên sóng Bản Tin Gia Đình"
      ],
      "diagramSub": [
            "Lõi giấy + quả bóng bọc giấy bạc làm micro",
            "Ghi chép bằng từ khóa hoặc hình vẽ",
            "Tập nói rõ ràng, tự tin trước cả nhà"
      ],
      "summary": "Đóng vai Phóng viên Truyền hình đi phỏng vấn các thành viên trong nhà giúp trẻ 5–7 tuổi học cách đặt câu hỏi trọn câu, biết lắng nghe câu trả lời của người khác và tự tin tóm tắt lại trước đám đông.",
      "materials": [
            "1 chiếc Micro tự chế (dùng lõi giấy vệ sinh gắn quả bóng giấy bạc ở đầu) hoặc chiếc muỗng gỗ",
            "1 cuốn sổ tay nhỏ và bút chì để 'Phóng viên nhí' ghi ký hiệu/vẽ tóm tắt",
            "1 khung bìa carton rỗng làm 'Màn hình Tivi Bản Tin Gia Đình' (tùy chọn)"
      ],
      "steps": [
            "Cùng Phóng viên nhí chuẩn bị 3 câu hỏi thú vị trong sổ (VD: '1. Hôm nay điều gì làm ba/mẹ vui nhất?', '2. Hồi nhỏ bằng tuổi con, ba/mẹ thích chơi trò gì nhất?', '3. Cuối tuần này cả nhà mình thích ăn món gì?').",
            "Phóng viên nhí cầm micro đến mời từng thành viên trả lời phỏng vấn và vẽ nhanh ký hiệu câu trả lời vào sổ tay.",
            "Sau khi thu thập đủ thông tin, Phóng viên nhí đứng trước 'Trường quay phòng khách' và mở đầu: 'Xin kính chào quý vị khán giả của Bản Tin Gia Đình Tối Nay!' để thuật lại những tin tức vui vừa phỏng vấn được.",
            "Khán giả ba mẹ vỗ tay cổ vũ và đặt thêm 1 câu hỏi giao lưu với Phóng viên nhí!"
      ],
      "parentScript": "\"Xin chào Phóng viên Nhí! Câu hỏi 'Hồi nhỏ ba thích chơi trò gì nhất' hay quá! Để ba bật mí cho Phóng viên ghi vào sổ đưa lên Bản Tin Tối Nay nhé!\"",
      "variation": "Thêm chuyên mục 'Dự báo thời tiết ngày mai' kèm các biểu tượng Ông mặt trời, Đám mây, Cơn mưa để bé làm MC thời tiết.",
      "safety": "Khuyến khích bé nhìn vào mắt người được phỏng vấn và nói lời cảm ơn sau khi phỏng vấn xong."
},
{
      "id": "g-5y-15",
      "ageGroup": "5-7y",
      "ageRangeText": "5 – 7 tuổi",
      "title": "Trò Chơi Dân Gian Chuyền Thẻ Đũa Tre (Chơi Chuyền)",
      "subtitle": "Đỉnh cao phối hợp tay – mắt nhịp nhàng, tính toán thời gian tung – bắt và thuộc đồng dao",
      "skill": "Dân gian & EQ",
      "secondarySkill": "Vận động tinh",
      "duration": 20,
      "space": "Trong nhà / Sân vườn",
      "emoji": "🥢",
      "image": "assets/images/g-5y-15.jpg",
      "diagramIcons": [
            "🥢",
            "🎾",
            "🤲"
      ],
      "diagramLabels": [
            "Xếp 10 que chuyền trên sàn",
            "Tung bóng nảy & nhặt từng que",
            "Nâng cấp: Bàn một -> Bàn đôi"
      ],
      "diagramSub": [
            "Dùng bóng tennis/bóng cao su nảy nhẹ",
            "'Cây mốt, cây mai, lá trai, lá hến...'",
            "Rèn phản xạ tay mắt cực kỳ linh hoạt"
      ],
      "summary": "Trò chơi 'Đánh chuyền' (Chuyền thẻ) truyền thống của Việt Nam là bài tập phối hợp tay – mắt và cảm nhận nhịp thời gian tuyệt vời cho trẻ từ 6 tuổi trở lên (với phiên bản đơn giản hóa dễ làm quen).",
      "materials": [
            "10 chiếc đũa gỗ tre nhẵn mịn (hoặc 10 que tính gỗ to bản)",
            "1 quả bóng cao su nảy nhẹ hoặc bóng tennis (với trẻ mới tập, có thể dùng 1 chiếc khăn voan tung lên cao để rơi chậm hơn bóng!)"
      ],
      "steps": [
            "Bước làm quen (cho bé 5–6 tuổi mới tập): Thay quả bóng bằng chiếc khăn voan hoặc tung bóng nảy 1 nhịp trên sàn để bé có thêm thời gian nhặt que.",
            "Bàn Một: Rải 10 que chuyền trên mặt sàn trước mặt. Tay phải tung bóng lên cao, nhanh tay nhặt 1 que dưới sàn rồi đón bắt lại quả bóng vừa nảy lên, vừa đọc vần điệu: 'Cây mốt / Cây mai / Lá trai / Lá hến / Con nhện / Giăng tơ...'.",
            "Bàn Đôi: Nâng độ khéo léo bằng cách mỗi lần tung bóng lên sẽ gom và nhặt cùng lúc 2 que chuyền ('Đôi tôi / Đôi chị / Đôi vị / Đôi cành / Đôi nhanh').",
            "Khi gom đủ 10 que trong lòng bàn tay, tung bóng lên và chuyển 10 que từ tay này sang tay kia để hoàn thành bàn chuyền!"
      ],
      "parentScript": "\"Lúc mới tập mình cho quả bóng nảy 1 cái dưới sàn rồi mới bắt nhé! Tung bóng lên – nhặt 1 que – bắt bóng! Tay con nhanh và khéo quá!\"",
      "variation": "Thi gom que chuyền theo màu sắc hoặc đếm bảng cửu chương 2 ở bàn Đôi (2, 4, 6, 8, 10).",
      "safety": "Chỉ sử dụng đũa gỗ hoặc que tre đã bo tròn hai đầu, không có dăm gỗ."
},
{
      "id": "g-7y-8",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Điện Thoại Cốc Giấy Truyền Âm Thanh Qua Dây Căng",
      "subtitle": "Thí nghiệm vật lý sóng âm cơ học truyền qua chất rắn và điều kiện dây căng",
      "skill": "Khoa học & STEM",
      "secondarySkill": "Ngôn ngữ",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "☎️",
      "image": "assets/images/g-7y-8.jpg",
      "diagramIcons": [
            "🥤",
            "🧵",
            "🔊"
      ],
      "diagramLabels": [
            "Luồn dây qua đáy 2 cốc giấy",
            "Buộc cố định bằng kẹp giấy",
            "Kéo căng dây & nói thầm"
      ],
      "diagramSub": [
            "Dùng dây dù hoặc dây chỉ cotton dài 4m",
            "Thử nghiệm khi dây căng vs dây chùng",
            "Hiểu sóng âm là dao động cơ học"
      ],
      "summary": "Dự án vật lý âm học kinh điển cho trẻ 7–10 tuổi: tự chế bộ điện thoại hai cốc giấy nối bằng sợi dây dài 4–5 mét để truyền mật khẩu thì thầm xuyên phòng và khám phá bản chất sóng âm cơ học.",
      "materials": [
            "2 chiếc cốc giấy cứng hoặc cốc nhựa",
            "1 đoạn dây chỉ cotton dày hoặc dây dù mảnh dài 4 – 5 mét",
            "2 chiếc kẹp giấy (paper clips) để giữ nút dây không bị tuột qua đáy cốc và bút màu trang trí cốc"
      ],
      "steps": [
            "Chọc một lỗ nhỏ xíu chính giữa đáy của mỗi chiếc cốc giấy. Luồn hai đầu sợi dây qua đáy 2 chiếc cốc từ ngoài vào trong và buộc chặt mỗi đầu dây vào 1 chiếc kẹp giấy nằm chặn ở đáy trong của cốc.",
            "Hai người cầm 2 chiếc cốc đứng cách nhau 4–5 mét sao cho sợi dây nối giữa hai cốc ĐƯỢC KÉO CĂNG THẲNG (không chạm vào bất kỳ vật gì ở giữa).",
            "Một người áp miệng vào cốc nói khẽ một 'Mật khẩu bí mật', người kia áp cốc lên tai lắng nghe âm thanh truyền rõ mồn một qua sợi dây!",
            "Thí nghiệm kiểm chứng khoa học: Cho sợi dây chùng xuống hoặc lấy hai ngón tay giữ chặt vào giữa sợi dây đang căng — âm thanh lập tức biến mất! Qua đó bé hiểu rằng âm thanh truyền đi nhờ sự rung động cơ học của đáy cốc và sợi dây."
      ],
      "parentScript": "\"Kỳ diệu chưa! Mẹ nói nhỏ xíu ở đầu phòng mà con nghe rõ cả câu mật khẩu luôn! Bây giờ con thử chạm nhẹ ngón tay vào giữa sợi dây xem vì sao tiếng nói lại dừng lại ngay nhé!\"",
      "variation": "Thử nghiệm nối 3 hoặc 4 chiếc cốc giấy giao nhau ở giữa tạo thành 'Tổng đài hội nghị gia đình'.",
      "safety": "Người lớn hỗ trợ bước tạo lỗ nhỏ dưới đáy cốc giấy và không quấn dây dài quanh người."
},
{
      "id": "g-7y-9",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Cờ Gánh Dân Gian Chiến Thuật Trên Bàn Cờ 5×5",
      "subtitle": "Rèn tư duy chiến thuật đối xứng ('Gánh' và 'Chẹt'/'Vây') của trí tuệ dân gian Việt Nam",
      "skill": "Dân gian & EQ",
      "secondarySkill": "Tư duy",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "♟️",
      "image": "assets/images/g-7y-9.jpg",
      "diagramIcons": [
            "🏁",
            "🔴",
            "🔵"
      ],
      "diagramLabels": [
            "Vẽ bàn cờ 5×5 đường chéo",
            "Mỗi bên 8 quân cờ xếp viền",
            "Đi 1 giao điểm để Gánh & Chẹt"
      ],
      "diagramSub": [
            "Đi vào giữa 2 quân đối phương = Gánh",
            "Kẹp 2 đầu quân đối phương = Chẹt",
            "Quân bị Gánh/Chẹt đổi sang màu mình"
      ],
      "summary": "Cờ Gánh là trò chơi dân gian thuần Việt có luật chơi súc tích nhưng biến hóa chiến thuật vô cùng sâu sắc trên bàn cờ 5×5 điểm giao nhau, giúp trẻ 7–10 tuổi rèn khả năng nhìn toàn cục và tính trước nước cờ.",
      "materials": [
            "1 tờ giấy bìa vẽ bàn cờ Cờ Gánh gồm lưới 5×5 điểm giao nhau (4×4 ô vuông lớn có kẻ các đường chéo xuyên tâm)",
            "16 quân cờ chia làm 2 màu (8 quân Đỏ và 8 quân Xanh — có thể dùng nắp chai 2 màu hoặc cúc áo 2 mặt)"
      ],
      "steps": [
            "Xếp quân ban đầu: 8 quân Đỏ xếp dọc theo hàng biên phía mình và 2 điểm biên hai bên; 8 quân Xanh xếp đối diện (chừa trống hàng ngang chính giữa).",
            "Mỗi lượt, người chơi đi 1 quân của mình theo đường kẻ sang 1 giao điểm trống kế cận.",
            "Nước cờ 'GÁNH': Khi quân của bạn đi vào đúng giao điểm trống nằm chính giữa 2 quân đối phương trên cùng một đường thẳng/chéo, cả 2 quân đó bị 'Gánh' và đổi thành quân màu của bạn!",
            "Nước cờ 'CHẸT' (Vây): Khi 2 quân của bạn kẹp chặt hai đầu của 1 quân đối phương (hoặc vây kín không còn đường đi), quân đó cũng đổi sang màu của bạn. Ai chuyển được hết quân đối phương về màu mình sẽ chiến thắng!"
      ],
      "parentScript": "\"Nước cờ 'Gánh đôi' vừa rồi của con cao tay quá! Chỉ một bước đi vào giao điểm giữa mà con gánh được cả 2 quân xanh của ba biến thành quân đỏ luôn!\"",
      "variation": "Tìm hiểu luật 'Cờ Mở': khi đối phương cố tình mở đường mời bạn nhảy vào giữa để 'Gánh', bạn bắt buộc phải đi nước Gánh đó (dù có thể là bẫy chiến thuật!).",
      "safety": "Bảo quản bàn cờ và các quân cờ trong hộp nhỏ để chơi bất kỳ lúc nào."
},
{
      "id": "g-7y-10",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Chế Tạo Xe Đua Phản Lực Nắp Chai & Năng Lượng Đàn Hồi",
      "subtitle": "Thực hành cơ học kỹ thuật (Trục bánh xe – Ma sát – Thế năng đàn hồi chuyển thành Động năng)",
      "skill": "Khoa học & STEM",
      "secondarySkill": "Sáng tạo",
      "duration": 35,
      "space": "Trong nhà",
      "emoji": "🏎️",
      "image": "assets/images/g-7y-10.jpg",
      "diagramIcons": [
            "🛞",
            "🎈",
            "🏁"
      ],
      "diagramLabels": [
            "Làm khung xe bìa & trục ống hút",
            "Lắp 4 bánh xe nắp chai quay trơn",
            "Gắn bóng bay phản lực & đua"
      ],
      "diagramSub": [
            "Que xiên gỗ luồn trong ống hút làm trục",
            "Giảm ma sát trục để xe lăn xa",
            "Thử nghiệm trên sàn gạch vs thảm"
      ],
      "summary": "Một dự án chế tạo kỹ thuật cơ khí (Mechanical Engineering) thực thụ từ vật liệu tái chế: trẻ tự lắp hệ thống trục quay – ổ đỡ bằng que gỗ và ống hút để chiếc xe tự chế chạy vút đi trên sàn nhà.",
      "materials": [
            "1 tấm bìa cứng (hoặc vỏ hộp sữa nhỏ) làm khung gầm xe",
            "4 chiếc nắp chai nhựa bằng nhau làm bánh xe (đã dùi lỗ chính giữa tâm)",
            "2 que gỗ tròn (đã cắt bỏ đầu nhọn) làm trục xe và 3 chiếc ống hút nhựa",
            "1 quả bóng bay và băng dính"
      ],
      "steps": [
            "Dán cố định 2 đoạn ống hút nằm ngang song song dưới gầm tấm bìa làm 'Ổ trục'. Luồn 2 que gỗ qua lòng ống hút rồi gắn 4 nắp chai vào 4 đầu que gỗ (nhờ nằm trong ống hút, trục bánh xe sẽ quay cực kỳ trơn tru!).",
            "Đặt chiếc ống hút thứ 3 dọc trên lưng xe, luồn miệng quả bóng bay bọc kín một đầu ống hút bằng băng dính.",
            "Thổi phồng quả bóng bay qua đầu ống hút, bịt ngón tay vào đầu ống, đặt xe xuống sàn phẳng rồi thả tay!",
            "Góc kỹ sư phân tích: Cùng bé kiểm tra xem nếu bánh xe bị lệch tâm hoặc chạy trên thảm nhám (ma sát lớn) so với sàn gạch trơn (ma sát nhỏ) thì quãng đường xe chạy thay đổi thế nào."
      ],
      "parentScript": "\"Kỹ sư nhí nhìn kìa: nhờ mình luồn trục gỗ bên trong đoạn ống hút làm ổ đỡ mà 4 bánh xe quay êm ru không bị kẹt! Bây giờ mình đo xem xe chạy được mấy mét trên sàn gạch nhé!\"",
      "variation": "Chế tạo phiên bản chạy bằng thế năng đàn hồi của dây thun quấn quanh trục bánh sau.",
      "safety": "Người lớn hỗ trợ bước tạo lỗ ở tâm nắp chai nhựa và cắt bỏ đầu nhọn của que gỗ trước khi lắp."
},
{
      "id": "g-7y-11",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Tháp Hà Nội Bằng Cốc Màu & Giải Đố Sudoku Hình Học",
      "subtitle": "Rèn tư duy đệ quy toán học (2^n - 1 bước tối thiểu) và suy luận loại trừ 2 chiều",
      "skill": "Tư duy",
      "secondarySkill": "Khoa học & STEM",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "🗼",
      "image": "assets/images/g-7y-11.jpg",
      "diagramIcons": [
            "🗼",
            "🔄",
            "🔢"
      ],
      "diagramLabels": [
            "3 cọc giấy & 3–4 đĩa/cốc khác cỡ",
            "Chuyển tháp từ Cọc A sang Cọc C",
            "Luật: Đĩa to không đè lên đĩa nhỏ"
      ],
      "diagramSub": [
            "3 đĩa = tối thiểu 7 bước (2³ - 1)",
            "4 đĩa = tối thiểu 15 bước (2⁴ - 1)",
            "Rèn lập kế hoạch nhiều bước liên tiếp"
      ],
      "summary": "Bài toán 'Tháp Hà Nội' nổi tiếng thế giới trong khoa học máy tính và toán học hoàn toàn có thể chơi ngay tại nhà bằng 3 hoặc 4 chiếc đĩa bìa màu khác kích cỡ, giúp trẻ 7–10 tuổi rèn tư duy thuật toán đỉnh cao.",
      "materials": [
            "1 tờ giấy vẽ 3 vòng tròn lớn đánh dấu Cọc A (Xuất phát), Cọc B (Trung gian), Cọc C (Đích)",
            "4 hình tròn bìa cứng có kích thước từ Nhỏ nhất (Số 1) đến Lớn nhất (Số 4) và khác màu nhau",
            "Bảng kẻ ô 4×4 hoặc 6×6 để chơi thêm Sudoku hình học/con số"
      ],
      "steps": [
            "Bắt đầu với 3 đĩa (Số 1 nhỏ nhất ở trên, Số 2 ở giữa, Số 3 lớn nhất ở dưới) xếp chồng tại Cọc A.",
            "Giải thích 2 quy tắc vàng của Tháp Hà Nội: (1) Mỗi bước chỉ được nhấc 1 đĩa trên cùng sang cọc khác; (2) Đĩa lớn hơn TUYỆT ĐỐI KHÔNG bao giờ được đặt đè lên trên đĩa nhỏ hơn.",
            "Thử thách Cấp độ 1 (3 đĩa): Đố bé chuyển toàn bộ tháp từ Cọc A sang Cọc C chỉ trong đúng 7 bước đi!",
            "Thử thách Cấp độ 2 (4 đĩa): Thêm đĩa Số 4 vào dưới đáy và cùng bé khám phá quy luật toán học 2^n - 1 (với 4 đĩa cần ít nhất 2^4 - 1 = 15 bước đi)."
      ],
      "parentScript": "\"Để chuyển được đĩa lớn nhất Số 3 sang Cọc C, trước tiên mình phải dọn 2 đĩa nhỏ hơn (1 và 2) sang cọc trung gian B đã! Con đếm xem mình có phá kỷ lục 7 bước tối thiểu không nhé!\"",
      "variation": "Kết hợp giải bảng Sudoku 4×4 hoặc 6×6 bằng các mảnh màu sao cho mỗi hàng ngang, cột dọc và ô vùng không trùng màu nhau.",
      "safety": "Bắt đầu từ 3 đĩa để bé nắm vững quy luật trước khi nâng lên 4 và 5 đĩa."
},
{
      "id": "g-7y-12",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Xưởng Làm Sách Lật Hoạt Hình (Flipbook Animation)",
      "subtitle": "Khám phá nguyên lý lưu ảnh trên võng mạc (Persistence of Vision) và điện ảnh hoạt hình",
      "skill": "Sáng tạo",
      "secondarySkill": "Khoa học & STEM",
      "duration": 30,
      "space": "Trong nhà",
      "emoji": "🎬",
      "image": "assets/images/g-7y-12.jpg",
      "diagramIcons": [
            "📒",
            "✏️",
            "🎞️"
      ],
      "diagramLabels": [
            "Xấp giấy nhớ 15–20 tờ",
            "Vẽ từ tờ cuối dịch chuyển dần",
            "Bật ngón cái lật nhanh xem phim"
      ],
      "diagramSub": [
            "Quả bóng nảy, tên lửa bay, hoa nở",
            "Mỗi trang dịch vị trí 2–3mm",
            "Hiểu nguyên lý 12–24 khung hình/giây"
      ],
      "summary": "Chỉ với một xấp giấy nhớ (Sticky notes) và chiếc bút dạ, trẻ 7–10 tuổi có thể tự tay sản xuất một bộ phim hoạt hình ngắn chuyển động mượt mà và hiểu nguyên lý hoạt động của phim hoạt hình!",
      "materials": [
            "1 xấp giấy ghi chú (Sticky notes) hoặc cuốn sổ nhỏ khoảng 15–20 trang ở mép dưới",
            "Bút chì và bút dạ màu"
      ],
      "steps": [
            "Chọn một kịch bản chuyển động đơn giản cho bộ phim đầu tay: 'Quả bóng rơi từ trên cao xuống đất, dẹt nhẹ rồi nảy vọt lên' hoặc 'Hạt mầm vươn lên nở thành bông hoa'.",
            "Mẹo của họa sĩ hoạt hình: Bắt đầu vẽ từ TỜ CUỐI CÙNG của xấp giấy trước! Khi lật tờ tiếp theo đè lên, bé sẽ nhìn xuyên mờ qua trang giấy để vẽ hình mới nhích đi khoảng 2–3mm so với hình cũ.",
            "Vẽ liên tiếp khoảng 15 trang khung hình (frames).",
            "Dùng ngón tay cái uốn cong mép xấp giấy và thả từng tờ lật nhanh liên tiếp — hình vẽ tĩnh lập tức biến thành bộ phim hoạt hình sống động nhờ hiện tượng lưu ảnh của mắt!"
      ],
      "parentScript": "\"Bí quyết để nhìn thấy trang trước mà căn vị trí vẽ trang sau là mình bắt đầu từ tờ cuối cùng đấy đạo diễn nhí ạ! Giờ con lật nhanh xấp giấy xem quả bóng nảy tưng tưng mượt chưa kìa!\"",
      "variation": "Xếp các nhân vật Lego trên bàn, dịch chuyển từng chút một và chụp 15 tấm ảnh liên tiếp để ghép thành đoạn phim Stop-motion.",
      "safety": "Cho mắt nghỉ ngơi sau mỗi 20 phút vẽ chi tiết."
},
{
      "id": "g-7y-13",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Xâu Vòng Tay Mã Nhị Phân (Binary Code) Tên Của Bé",
      "subtitle": "Khám phá cách máy tính mã hóa chữ cái bằng dãy số 0 – 1 (ASCII Binary) qua thủ công",
      "skill": "Vận động tinh",
      "secondarySkill": "Khoa học & STEM",
      "duration": 25,
      "space": "Trong nhà",
      "emoji": "📿",
      "image": "assets/images/g-7y-13.jpg",
      "diagramIcons": [
            "🔤",
            "0️⃣",
            "📿"
      ],
      "diagramLabels": [
            "Tra bảng mã chữ cái sang 0 & 1",
            "Chọn 2 màu hạt đại diện 0 và 1",
            "Xâu chuỗi vòng tay mật mã tên"
      ],
      "diagramSub": [
            "VD: A = 01000001, B = 01000010",
            "Hạt Xanh = số 0, Hạt Đỏ = số 1",
            "Khoa học máy tính kết hợp thủ công"
      ],
      "summary": "Hoạt động STEM Computer Science nổi tiếng thế giới dành cho học sinh tiểu học: bé khám phá cách máy tính lưu trữ mọi chữ cái chỉ bằng hai con số 0 và 1, rồi xâu thành chiếc vòng tay mang mật mã chữ cái đầu tên mình!",
      "materials": [
            "Bảng quy đổi chữ cái ASCII sang mã nhị phân 8-bit (hoặc rút gọn 5-bit: A = 00001, B = 00010, C = 00011...)",
            "Hạt vòng 3 màu: Màu Xanh đại diện cho số `0`, Màu Đỏ đại diện cho số `1`, và Màu Trắng/Vàng làm hạt ngăn cách giữa các chữ cái",
            "1 đoạn dây cước co giãn hoặc dây dù làm vòng đeo tay/móc khóa"
      ],
      "steps": [
            "Giải thích thú vị: 'Bên trong máy tính không có bảng chữ cái A, B, C mà chỉ có các công tắc Bật (1) và Tắt (0). Hôm nay mình sẽ mã hóa chữ cái đầu tên của con thành mật mã máy tính nhé!'",
            "Cùng bé tra bảng mã cho các chữ cái trong tên gọi ở nhà (VD tên 'AN': Chữ A = `01000001`, Chữ N = `01001110`) và viết dãy số ra giấy.",
            "Quy định: Số `0` = xâu 1 hạt màu Xanh, Số `1` = xâu 1 hạt màu Đỏ. Giữa hai chữ cái xâu 1 hạt màu Vàng làm dấu cách.",
            "Bé tỉ mỉ xâu từng hạt theo đúng dãy mã nhị phân rồi buộc thành chiếc vòng tay hoặc dây móc cặp sách độc nhất vô nhị!"
      ],
      "parentScript": "\"Nhìn bên ngoài ai cũng tưởng đây chỉ là chiếc vòng hạt màu bình thường, nhưng thực ra nó đang cất giữ mật mã nhị phân tên của con theo chuẩn máy tính quốc tế đấy!\"",
      "variation": "Mẹ xâu một chuỗi hạt bí mật gồm 3 chữ cái và đưa bảng mã cho bé 'giải mã' ngược lại xem mẹ đã viết từ gì.",
      "safety": "Buộc nút thắt chắc chắn ở hai đầu dây vòng sau khi xâu xong."
},
{
      "id": "g-7y-14",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Câu Lạc Bộ Tranh Biện Vui \"Góc Nhìn Thám Tử\" (Family Debate)",
      "subtitle": "Rèn tư duy phản biện (Critical Thinking), lập luận có dẫn chứng và lắng nghe đa chiều",
      "skill": "Ngôn ngữ",
      "secondarySkill": "Tư duy",
      "duration": 20,
      "space": "Trong nhà",
      "emoji": "⚖️",
      "image": "assets/images/g-7y-14.jpg",
      "diagramIcons": [
            "💡",
            "🗣️",
            "🤝"
      ],
      "diagramLabels": [
            "Bốc thăm chủ đề vui nhộn",
            "Tìm 2 lý lẽ + 1 ví dụ bảo vệ",
            "Đổi vai nói từ góc nhìn ngược lại"
      ],
      "diagramSub": [
            "'Mùa hè hay Mùa đông tuyệt hơn?'",
            "Cấu trúc: 'Con nghĩ rằng... Bởi vì... Ví dụ...'",
            "Học cách tôn trọng ý kiến khác biệt"
      ],
      "summary": "Ở độ tuổi 7–10, trẻ bắt đầu hình thành chính kiến mạnh mẽ. Trò chơi tranh biện vui quanh bàn ăn với các chủ đề hài hước giúp trẻ biết trình bày lập luận thuyết phục theo cấu trúc chuẩn và biết đặt mình vào góc nhìn của người khác.",
      "materials": [
            "8–10 phiếu chủ đề vui nhộn (VD: 'Siêu năng lực Bay được hay Tàng hình có ích hơn?', 'Mùa hè hay Mùa đông thú vị hơn?', 'Nuôi chó hay nuôi mèo vui hơn?', 'Đọc truyện tranh hay xem phim hoạt hình hay hơn?')",
            "Đồng hồ bấm giờ 2 phút cho mỗi lượt phát biểu"
      ],
      "steps": [
            "Bé bốc ngẫu nhiên 1 phiếu chủ đề và chọn góc nhìn mình yêu thích (ba hoặc mẹ sẽ đóng vai người bảo vệ góc nhìn còn lại).",
            "Dành 1 phút chuẩn bị theo công thức 3 bước của Nhà Hùng Biện: (1) Khẳng định ý kiến ('Con chọn...'); (2) Nêu 2 lý do ('Bởi vì thứ nhất..., thứ hai...'); (3) Đưa 1 ví dụ thực tế ('Ví dụ như...').",
            "Mỗi bên có 2 phút trình bày không bị ngắt lời, sau đó được đặt 1 câu hỏi phản biện lịch sự cho đối phương.",
            "Vòng đặc biệt (Đổi chiếc mũ tư duy): Hai bên đổi vai cho nhau và thử tìm ra ít nhất 1 điểm hay của phương án đối diện!"
      ],
      "parentScript": "\"Lập luận của con về việc 'Siêu năng lực Bay được giúp đi học không bao giờ kẹt xe' rất thuyết phục và có ví dụ thực tế rõ ràng! Bây giờ nếu đổi vai bảo vệ năng lực Tàng hình, con sẽ nêu ưu điểm gì?\"",
      "variation": "Cho bé làm 'Thẩm phán công tâm' lắng nghe ba và mẹ tranh biện 2 phương án đi chơi cuối tuần rồi đưa ra phán quyết dựa trên lý lẽ.",
      "safety": "Luôn giữ không khí vui vẻ, tôn trọng mọi ý tưởng sáng tạo của con."
},
{
      "id": "g-7y-15",
      "ageGroup": "7-10y",
      "ageRangeText": "7 – 10 tuổi",
      "title": "Giải Cứu Bóng Bàn Bằng Dây Thừng Đồng Đội (Team Balance)",
      "subtitle": "Phối hợp lực căng cân bằng, giao tiếp chỉ huy nhóm và kiểm soát vận động tinh tế",
      "skill": "Vận động thô",
      "secondarySkill": "Dân gian & EQ",
      "duration": 20,
      "space": "Trong nhà / Sân vườn",
      "emoji": "🤝",
      "image": "assets/images/g-7y-15.jpg",
      "diagramIcons": [
            "⭕",
            "🧵",
            "🏆"
      ],
      "diagramLabels": [
            "Buộc 4 sợi dây vào 1 vòng tròn",
            "Mỗi tay cầm 1 đầu dây kéo căng",
            "Cùng nâng bóng về cốc đích"
      ],
      "diagramSub": [
            "Vòng dây thun lớn hoặc vòng nhựa nhỏ",
            "Phối hợp lực căng đều cả 4 hướng",
            "Giao tiếp nhịp nhàng không để bóng rơi"
      ],
      "summary": "Trò chơi Teambuilding kinh điển thu nhỏ ngay trong phòng khách: ba mẹ và bé cùng điều khiển các sợi dây buộc quanh một chiếc vòng nhỏ để nâng và di chuyển quả bóng từ điểm xuất phát sang cốc đích mà không chạm tay vào bóng!",
      "materials": [
            "1 chiếc vòng nhựa nhỏ (đường kính khoảng 3cm như vòng rèm cửa hoặc dây thun khoanh lớn)",
            "4 sợi dây dù dài khoảng 60cm buộc đối xứng vào 4 góc của chiếc vòng",
            "2–3 quả bóng bàn hoặc quả bóng nhỏ và 2 chiếc cốc rộng miệng đặt cách nhau 2 mét"
      ],
      "steps": [
            "Đặt quả bóng nằm trên miệng chiếc cốc số 1 (Xuất phát). Hai người chơi (mỗi người cầm 2 đầu dây ở hai bên đối diện) hoặc 4 người chơi (mỗi người cầm 1 sợi dây).",
            "Cùng nhau nới lỏng hoặc kéo căng 4 sợi dây để hạ chiếc vòng xuống ôm vừa khít phần bụng dưới của quả bóng rồi từ từ nâng bổng quả bóng lên khỏi miệng cốc.",
            "Vừa đi ngang chậm rãi vừa hô nhịp ('Sang trái 1 bước... Giữ đều tay nhé... Hạ thấp xuống nào!') để đưa quả bóng qua quãng đường 2 mét.",
            "Đặt quả bóng hạ cánh an toàn vào lòng chiếc cốc số 2 ở vạch Đích mà không làm rơi bóng!"
      ],
      "parentScript": "\"Tay phải của ba hơi cao hơn một chút rồi, mình hạ nhẹ tay phải xuống 2 xăng-ti-mét để quả bóng cân bằng ở giữa vòng nhé... Chuẩn rồi, tiến về cốc đích thôi!\"",
      "variation": "Nếu buộc dây vào vòng dây thun (rubber band), cả đội phải kéo căng dây để vòng thun giãn rộng ra kẹp lấy chiếc cốc giấy rồi xếp chồng 6 chiếc cốc thành hình tháp!",
      "safety": "Đi chậm và quan sát đường đi khi di chuyển ngang cùng đồng đội."
}
    ];

    // =========================================================
    // 4. APPLICATION STATE & STORAGE MANAGEMENT
    // =========================================================
    const state = {
      activeTab: 'daily', // 'daily' | 'library' | 'journal'
      selectedAgeGroup: '8-18m',
      selectedDayIndex: 0, // 0 = Mon ... 6 = Sun
      soundEnabled: true,
      // Weekly plan: mapping ageGroup -> array of 7 distinct game IDs
      weeklyPlan: {},
      savedGameIds: ['g-8m-1', 'g-3y-1', 'g-7y-6'],
      completedGameIds: ['g-8m-1', 'g-3y-6'],
      checkedMaterials: {}, // key: `${gameId}_${index}` -> boolean
      memoryNotes: [
        {
          id: 'note-1',
          childName: 'Bé Bơ (11 tháng)',
          gameTitle: 'Chiếc Giỏ Kho Báu Giác Quan Montessori',
          content: 'Hôm nay con thích mê chiếc khăn voan màu cam và chiếc muỗng gỗ, cứ gõ cốc cốc rồi cười tít mắt!',
          date: 'Hôm nay'
        }
      ],
      // Library filters
      searchQuery: '',
      ageFilter: 'all',
      skillFilter: 'all',
      spaceFilter: 'all',
      // Modal & Timer state
      activeModalGameId: null,
      timerSecondsLeft: 0,
      timerTotalSeconds: 900,
      timerRunning: false,
      timerIntervalId: null
    };

    function loadStateFromStorage() {
      try {
        const raw = localStorage.getItem('cung_be_kham_pha_v2');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.selectedAgeGroup) state.selectedAgeGroup = parsed.selectedAgeGroup;
          if (Array.isArray(parsed.savedGameIds)) state.savedGameIds = parsed.savedGameIds;
          if (Array.isArray(parsed.completedGameIds)) state.completedGameIds = parsed.completedGameIds;
          if (parsed.checkedMaterials && typeof parsed.checkedMaterials === 'object') state.checkedMaterials = parsed.checkedMaterials;
          if (Array.isArray(parsed.memoryNotes)) state.memoryNotes = parsed.memoryNotes;
          if (parsed.weeklyPlan && typeof parsed.weeklyPlan === 'object') state.weeklyPlan = parsed.weeklyPlan;
          if (typeof parsed.soundEnabled === 'boolean') state.soundEnabled = parsed.soundEnabled;
        }
      } catch (e) {
        // Fallback silently in sandboxed iframe
      }
    }

    function saveStateToStorage() {
      try {
        localStorage.setItem('cung_be_kham_pha_v2', JSON.stringify({
          selectedAgeGroup: state.selectedAgeGroup,
          savedGameIds: state.savedGameIds,
          completedGameIds: state.completedGameIds,
          checkedMaterials: state.checkedMaterials,
          memoryNotes: state.memoryNotes,
          weeklyPlan: state.weeklyPlan,
          soundEnabled: state.soundEnabled
        }));
      } catch (e) {
        // Ignore storage error
      }
    }

    function initDefaultWeeklyPlan() {
      AGE_GROUPS.forEach(group => {
        const groupGames = GAMES_DB.filter(g => g.ageGroup === group.id);
        const currentPlan = state.weeklyPlan[group.id];
        const hasUniqueSeven = Array.isArray(currentPlan) &&
          currentPlan.length === 7 &&
          new Set(currentPlan).size === 7 &&
          currentPlan.every(id => GAMES_DB.some(g => g.id === id && g.ageGroup === group.id));

        if (!hasUniqueSeven) {
          state.weeklyPlan[group.id] = groupGames.slice(0, 7).map(g => g.id);
        }
      });
    }

    // =========================================================
    // 5. WEB AUDIO SYNTHESIZED SOUND EFFECTS
    // =========================================================
    let audioCtx = null;
    function playToneEffect(type) {
      if (!state.soundEnabled) return;
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'pop') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
          osc.start(now);
          osc.stop(now + 0.1);
        } else if (type === 'success') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.1);
          osc.frequency.setValueAtTime(783.99, now + 0.2);
          osc.frequency.setValueAtTime(1046.5, now + 0.3);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
          osc.start(now);
          osc.stop(now + 0.45);
        } else if (type === 'bell') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.exponentialRampToValueAtTime(440, now + 0.5);
          gain.gain.setValueAtTime(0.18, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
          osc.start(now);
          osc.stop(now + 0.55);
        }
      } catch (e) {
        // Ignore audio errors
      }
    }

    function showToast(message, icon = '✨') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const el = document.createElement('div');
      el.className = 'pointer-events-auto bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-lg border border-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all duration-300';
      el.innerHTML = `<span>${icon}</span><span>${message}</span>`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        setTimeout(() => el.remove(), 300);
      }, 2600);
    }

    // =========================================================
    // 6. HELPER FUNCTIONS
    // =========================================================
    function getGameById(id) {
      return GAMES_DB.find(g => g.id === id) || GAMES_DB[0];
    }

    function getAgeGroupInfo(ageId) {
      return AGE_GROUPS.find(a => a.id === ageId) || AGE_GROUPS[0];
    }

    function formatMonthsToText(months) {
      if (months < 24) {
        return `${months} tháng (~${(months / 12).toFixed(1)} tuổi)`;
      }
      const years = Math.floor(months / 12);
      const rem = months % 12;
      return rem === 0 ? `${years} tuổi (${months} tháng)` : `${years} tuổi ${rem} tháng`;
    }

    function mapMonthsToAgeGroup(months) {
      if (months <= 11) return { id: '8-18m', milestone: 'Mốc CDC (8–11 tháng): Bé tự ngồi vững, chuyển đồ vật từ tay này sang tay kia, tìm đồ vật bị giấu (ú òa), bò và bập bẹ "ba-ba, ma-ma".' };
      if (months <= 14) return { id: '8-18m', milestone: 'Mốc CDC (12–14 tháng): Bé vịn đứng, men theo đồ đạc, dùng ngón cái và ngón trỏ nhặt vật (pincer grasp), vẫy tay chào và bỏ đồ vào hộp.' };
      if (months <= 18) return { id: '8-18m', milestone: 'Mốc CDC (15–18 tháng): Bé tự đi những bước độc lập, vỗ tay khi vui, xếp chồng 2 khối, chỉ tay vào vật muốn xem và nói được vài từ đơn.' };
      if (months <= 24) return { id: '18-36m', milestone: 'Mốc CDC (19–24 tháng): Bé ghép câu 2 từ, chạy, đá bóng, xúc bằng muỗng, chơi hai tay cùng lúc và bắt chước cử chỉ của người lớn.' };
      if (months <= 36) return { id: '18-36m', milestone: 'Mốc CDC (2–3 tuổi): Bé bật nhảy hai chân, xâu hạt lớn, phân loại màu sắc – hình khối, chơi đóng vai đơn giản và nhận biết cảm xúc.' };
      if (months <= 48) return { id: '3-5y', milestone: 'Mốc CDC (3–4 tuổi): Bé cầm kéo cắt giấy, vẽ hình tròn, chơi đóng vai tưởng tượng (bác sĩ, cắm trại) và đặt câu hỏi "Ai, Cái gì, Ở đâu, Vì sao?".' };
      if (months <= 60) return { id: '3-5y', milestone: 'Mốc CDC (4–5 tuổi): Bé bắt bóng nảy, đứng một chân 10 giây, kể lại câu chuyện theo trình tự và thích làm thí nghiệm khám phá.' };
      if (months <= 84) return { id: '5-7y', milestone: 'Mốc phát triển (5–7 tuổi): Trẻ đọc bản đồ ký hiệu, ghép hình Tangram, làm thủ công khéo léo, nhảy lò cò một chân và hiểu quy luật thí nghiệm STEM.' };
      return { id: '7-10y', milestone: 'Mốc phát triển (7–10 tuổi): Trẻ tư duy logic trừu tượng, thiết kế kỹ thuật STEM, giải mật thư suy luận, lập luận phản biện và chơi cờ chiến thuật (Ô Ăn Quan, Cờ Gánh).' };
    }

    // =========================================================
    // 7. RENDER FUNCTIONS
    // =========================================================
    function renderHeaderCounts() {
      document.getElementById('saved-count-badge').textContent = state.savedGameIds.length;
      document.getElementById('completed-count-header').textContent = state.completedGameIds.length;
      document.getElementById('sound-icon').textContent = state.soundEnabled ? '🔊' : '🔇';
      document.getElementById('sound-label').textContent = state.soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
    }

    function renderNavigationTabs() {
      const tabs = [
        { id: 'daily', btnId: 'nav-daily', viewId: 'view-daily' },
        { id: 'library', btnId: 'nav-library', viewId: 'view-library' },
        { id: 'journal', btnId: 'nav-journal', viewId: 'view-journal' }
      ];
      tabs.forEach(t => {
        const btn = document.getElementById(t.btnId);
        const view = document.getElementById(t.viewId);
        if (state.activeTab === t.id) {
          btn.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-orange-500 text-white shadow-sm flex items-center gap-1.5';
          view.classList.remove('hidden');
        } else {
          btn.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all text-slate-600 hover:text-orange-600 hover:bg-white/60 flex items-center gap-1.5';
          view.classList.add('hidden');
        }
      });
    }

    function renderAgeGroupPills() {
      const container = document.getElementById('age-group-pills');
      const activeAgeInfo = getAgeGroupInfo(state.selectedAgeGroup);
      document.getElementById('active-age-desc').textContent = `Đang chọn: ${activeAgeInfo.label} (${activeAgeInfo.shortTitle})`;
      document.getElementById('daily-age-badge').textContent = `${activeAgeInfo.icon} ${activeAgeInfo.label}`;

      container.innerHTML = AGE_GROUPS.map(g => {
        const isActive = g.id === state.selectedAgeGroup;
        return `
          <button
            type="button"
            data-age-id="${g.id}"
            class="btn-age-pill px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all border flex items-center gap-1.5 ${
              isActive
                ? 'bg-orange-500 text-white border-orange-500 shadow-sm scale-[1.02]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300 hover:bg-orange-50/50'
            }"
          >
            <span>${g.icon}</span>
            <span>${g.label}</span>
          </button>
        `;
      }).join('');

      container.querySelectorAll('.btn-age-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const newAge = btn.getAttribute('data-age-id');
          state.selectedAgeGroup = newAge;
          if (state.activeTab === 'library') {
            state.ageFilter = newAge;
            document.getElementById('library-age-filter').value = newAge;
          }
          playToneEffect('pop');
          saveStateToStorage();
          renderAll();
        });
      });
    }

    function renderDailyView() {
      const planForAge = state.weeklyPlan[state.selectedAgeGroup] || [];
      const weekGrid = document.getElementById('week-days-grid');

      weekGrid.innerHTML = WEEK_DAYS.map(day => {
        const gameId = planForAge[day.index];
        const game = getGameById(gameId);
        const isSelected = day.index === state.selectedDayIndex;
        const isDone = state.completedGameIds.includes(game.id);

        return `
          <button
            type="button"
            data-day-index="${day.index}"
            class="btn-day-card text-left p-2.5 rounded-2xl border transition-all flex flex-col justify-between gap-2 ${
              isSelected
                ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white border-orange-500 shadow-md scale-[1.02]'
                : 'bg-slate-50/80 hover:bg-orange-50/60 text-slate-700 border-slate-200/90'
            }"
          >
            <div class="flex items-center justify-between w-full">
              <span class="text-[11px] font-extrabold uppercase tracking-wide ${isSelected ? 'text-orange-100' : 'text-slate-400'}">
                ${day.short}
              </span>
              <span class="text-sm">${isDone ? '✅' : game.emoji}</span>
            </div>
            <div class="w-full aspect-[4/3] rounded-xl overflow-hidden border ${isSelected ? 'border-white/40' : 'border-slate-200'} bg-white">
              <img src="${game.image}" alt="${game.title}" class="w-full h-full object-cover max-w-full" />
            </div>
            <div>
              <p class="text-xs font-bold line-clamp-2 leading-snug min-h-[2.1rem] ${isSelected ? 'text-white' : 'text-slate-800'}">
                ${game.title}
              </p>
              <span class="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-500 border border-slate-200'
              }">
                ${game.skill}
              </span>
            </div>
          </button>
        `;
      }).join('');

      weekGrid.querySelectorAll('.btn-day-card').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedDayIndex = parseInt(btn.getAttribute('data-day-index'), 10);
          playToneEffect('pop');
          renderDailyView();
        });
      });

      // Render Spotlight Game of the Selected Day
      const currentDayObj = WEEK_DAYS[state.selectedDayIndex] || WEEK_DAYS[0];
      const spotlightGameId = planForAge[state.selectedDayIndex];
      const game = getGameById(spotlightGameId);
      const ageInfo = getAgeGroupInfo(game.ageGroup);
      const isSaved = state.savedGameIds.includes(game.id);
      const isCompleted = state.completedGameIds.includes(game.id);

      const spotlightEl = document.getElementById('daily-spotlight-container');
      spotlightEl.innerHTML = `
        <div class="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 px-5 sm:px-7 py-3.5 text-white flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="text-lg">🌟</span>
            <span class="text-xs sm:text-sm font-extrabold uppercase tracking-wider">
              Trò Chơi Tâm Điểm ${currentDayObj.full} — Chủ đề: ${currentDayObj.theme}
            </span>
          </div>
          <span class="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">
            Độ tuổi gợi ý: ${game.ageRangeText}
          </span>
        </div>

        <div class="p-5 sm:p-7 space-y-6">
          <!-- Top Row: Image + Title + Quick Info + Action Buttons -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-5 space-y-3">
              <div class="relative rounded-2xl overflow-hidden border border-orange-100 shadow-sm aspect-[4/3] bg-orange-50">
                <img src="${game.image}" alt="${game.title}" class="w-full h-full object-cover max-w-full" />
                <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-800 shadow-sm">
                    ${game.emoji} ${game.skill}
                  </span>
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-white shadow-sm">
                    ⏱️ ${game.duration} phút
                  </span>
                </div>
              </div>
              <div class="bg-amber-50/90 border border-amber-200/80 rounded-2xl p-3.5 text-xs text-amber-900 space-y-1">
                <p class="font-bold flex items-center gap-1.5">
                  <span>🛡️ Lưu ý an toàn cho giai đoạn ${ageInfo.label}:</span>
                </p>
                <p class="leading-relaxed text-amber-800">${game.safety}</p>
              </div>
            </div>

            <div class="lg:col-span-7 space-y-4">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-3 py-1 rounded-full text-xs font-bold border ${ageInfo.badgeBg}">
                  ${ageInfo.icon} Nhóm ${ageInfo.label}
                </span>
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                  📍 ${game.space}
                </span>
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                  ✨ Kỹ năng bổ trợ: ${game.secondarySkill}
                </span>
              </div>

              <div>
                <h2 class="text-xl sm:text-2xl font-extrabold text-slate-800 leading-snug">
                  ${game.title}
                </h2>
                <p class="text-sm font-semibold text-orange-600 mt-0.5">
                  ${game.subtitle}
                </p>
                <p class="text-sm text-slate-600 mt-2 leading-relaxed">
                  ${game.summary}
                </p>
              </div>

              <!-- Parent Script Highlight Box -->
              <div class="bg-orange-50/80 border-l-4 border-orange-400 rounded-r-2xl p-4 space-y-1">
                <span class="text-xs font-extrabold uppercase tracking-wider text-orange-700 block">
                  💬 Lời thoại gợi ý cho ba mẹ khi chơi cùng con:
                </span>
                <p class="text-sm italic font-medium text-slate-800 leading-relaxed">
                  ${game.parentScript}
                </p>
              </div>

              <!-- Interactive Action Buttons -->
              <div class="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  id="btn-spotlight-open-modal"
                  class="px-4 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold shadow-sm transition flex items-center gap-2"
                >
                  <span>⏱️ Mở Đồng Hồ Bấm Giờ & Xem Chế Độ Toàn Màn Hình</span>
                </button>

                <button
                  type="button"
                  id="btn-spotlight-complete"
                  class="px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                    isCompleted
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200'
                  }"
                >
                  <span>${isCompleted ? '✅ Đã hoàn thành hôm nay' : '🌟 Đánh dấu đã chơi cùng bé'}</span>
                </button>

                <button
                  type="button"
                  id="btn-spotlight-save"
                  class="px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                    isSaved
                      ? 'bg-rose-50 text-rose-600 border-rose-200'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                  }"
                >
                  <span>${isSaved ? '❤️ Đã lưu yêu thích' : '🤍 Lưu trò chơi'}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Visual Step-by-Step Diagram SVG -->
          <div class="pt-2">
            ${buildVisualSetupSvg(game)}
          </div>

          <!-- Bottom Row: Materials Checklist + Detailed Steps -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-slate-100">
            <!-- Materials Checklist -->
            <div class="lg:col-span-5 bg-slate-50/90 rounded-2xl p-4 sm:p-5 border border-slate-200/70 space-y-3">
              <div class="flex items-center justify-between">
                <h4 class="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                  <span>🎒 Chuẩn Bị Đạo Cụ Tại Nhà</span>
                </h4>
                <span class="text-[11px] text-slate-500 font-medium">Tích chọn đồ đã sẵn sàng</span>
              </div>
              <div class="space-y-2">
                ${game.materials.map((item, idx) => {
                  const key = `${game.id}_${idx}`;
                  const checked = !!state.checkedMaterials[key];
                  return `
                    <label class="flex items-start gap-2.5 p-2 rounded-xl bg-white border border-slate-200/80 cursor-pointer hover:border-orange-300 transition">
                      <input
                        type="checkbox"
                        data-mat-key="${key}"
                        ${checked ? 'checked' : ''}
                        class="chk-material mt-0.5 w-4 h-4 accent-orange-500 rounded cursor-pointer"
                      />
                      <span class="text-xs sm:text-sm ${checked ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}">
                        ${item}
                      </span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Detailed Step-by-Step How to Play -->
            <div class="lg:col-span-7 space-y-3">
              <h4 class="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                <span>📋 Hướng Dẫn Cách Chơi Chi Tiết Từng Bước</span>
              </h4>
              <div class="space-y-2.5">
                ${game.steps.map((stepText, idx) => `
                  <div class="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                    <div class="w-7 h-7 rounded-xl bg-orange-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      ${idx + 1}
                    </div>
                    <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      ${stepText}
                    </p>
                  </div>
                `).join('')}
              </div>

              <!-- Upgrade / Variation Tip -->
              <div class="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 text-xs sm:text-sm text-indigo-950 flex items-start gap-2.5">
                <span class="text-base">🚀</span>
                <div>
                  <span class="font-extrabold">Gợi ý nâng cấp & biến tấu: </span>
                  <span>${game.variation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('btn-spotlight-open-modal').addEventListener('click', () => {
        openGameModal(game.id);
      });
      document.getElementById('btn-spotlight-complete').addEventListener('click', () => {
        toggleCompleteGame(game.id);
      });
      document.getElementById('btn-spotlight-save').addEventListener('click', () => {
        toggleSaveGame(game.id);
      });
      spotlightEl.querySelectorAll('.chk-material').forEach(chk => {
        chk.addEventListener('change', () => {
          const key = chk.getAttribute('data-mat-key');
          state.checkedMaterials[key] = chk.checked;
          playToneEffect('pop');
          saveStateToStorage();
          renderDailyView();
        });
      });

      // Render Multi-Age Quick Cards for the Selected Day
      document.getElementById('multi-age-day-label').textContent = currentDayObj.full;
      const multiGrid = document.getElementById('multi-age-daily-grid');
      multiGrid.innerHTML = AGE_GROUPS.map(group => {
        const gId = (state.weeklyPlan[group.id] || [])[state.selectedDayIndex];
        const gObj = getGameById(gId);
        const isCurrentGroup = group.id === state.selectedAgeGroup;
        return `
          <div class="rounded-2xl p-3 border flex flex-col justify-between gap-2.5 transition ${
            isCurrentGroup ? 'bg-orange-50/70 border-orange-300' : 'bg-slate-50/70 border-slate-200 hover:bg-white'
          }">
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold border ${group.badgeBg}">
                  ${group.icon} ${group.label}
                </span>
                <span class="text-xs font-bold text-slate-400">${gObj.duration}p</span>
              </div>
              <div class="w-full aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-white">
                <img src="${gObj.image}" alt="${gObj.title}" class="w-full h-full object-cover max-w-full" />
              </div>
              <p class="text-xs sm:text-sm font-extrabold text-slate-800 line-clamp-2 min-h-[2.5rem] leading-snug">
                ${gObj.emoji} ${gObj.title}
              </p>
              <p class="text-[11px] text-slate-500 line-clamp-2">
                ${gObj.subtitle}
              </p>
            </div>
            <button
              type="button"
              data-quick-game-id="${gObj.id}"
              class="btn-quick-open w-full py-1.5 rounded-xl bg-white hover:bg-orange-500 hover:text-white text-slate-700 border border-slate-200 text-xs font-bold transition"
            >
              Xem cách chơi →
            </button>
          </div>
        `;
      }).join('');

      multiGrid.querySelectorAll('.btn-quick-open').forEach(btn => {
        btn.addEventListener('click', () => {
          const gId = btn.getAttribute('data-quick-game-id');
          openGameModal(gId);
        });
      });
    }

    function renderCategoryQuickChips() {
      const container = document.getElementById('category-quick-chips');
      if (!container) return;
      container.innerHTML = GAME_CATEGORIES.map(cat => {
        const isActive = state.skillFilter === cat.id;
        return `
          <button
            type="button"
            data-cat-chip="${cat.id}"
            class="btn-cat-chip px-3 py-1.5 rounded-xl text-xs font-bold transition border flex items-center gap-1 ${
              isActive
                ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                : 'bg-slate-50 hover:bg-orange-50 text-slate-600 border-slate-200'
            }"
          >
            <span>${cat.icon}</span>
            <span>${cat.label}</span>
          </button>
        `;
      }).join('');

      container.querySelectorAll('.btn-cat-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          const catId = btn.getAttribute('data-cat-chip');
          state.skillFilter = catId;
          document.getElementById('library-skill-filter').value = catId;
          playToneEffect('pop');
          renderLibraryView();
        });
      });
    }

    function renderLibraryView() {
      renderCategoryQuickChips();
      const q = state.searchQuery.trim().toLowerCase();
      const filtered = GAMES_DB.filter(g => {
        const matchAge = state.ageFilter === 'all' || g.ageGroup === state.ageFilter;
        const matchSkill = state.skillFilter === 'all' || g.skill === state.skillFilter || g.secondarySkill === state.skillFilter;
        const matchSpace = state.spaceFilter === 'all' || g.space === state.spaceFilter;
        const matchText = !q ||
          g.title.toLowerCase().includes(q) ||
          g.subtitle.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q) ||
          g.materials.some(m => m.toLowerCase().includes(q));
        return matchAge && matchSkill && matchSpace && matchText;
      });

      const ageLabel = state.ageFilter === 'all'
        ? 'tất cả 5 nhóm tuổi (8 tháng – 10 tuổi)'
        : `nhóm ${getAgeGroupInfo(state.ageFilter).label}`;

      document.getElementById('library-result-count').textContent =
        `Đang hiển thị ${filtered.length} / 75 trò chơi cho ${ageLabel}`;

      const grid = document.getElementById('library-games-grid');
      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-3">
            <div class="text-4xl">🔍</div>
            <h4 class="text-base font-extrabold text-slate-800">Không tìm thấy trò chơi khớp bộ lọc hiện tại</h4>
            <p class="text-xs text-slate-500">Ba mẹ hãy thử bấm "Xoá bộ lọc" hoặc chọn "Tất cả độ tuổi (75)" nhé.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(game => {
        const ageInfo = getAgeGroupInfo(game.ageGroup);
        const isSaved = state.savedGameIds.includes(game.id);
        const isDone = state.completedGameIds.includes(game.id);

        return `
          <article class="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm card-hover flex flex-col justify-between">
            <div>
              <div class="relative aspect-[4/3] bg-orange-50 overflow-hidden">
                <img src="${game.image}" alt="${game.title}" class="w-full h-full object-cover max-w-full" />
                <div class="absolute top-3 left-3 right-12 flex flex-wrap gap-1.5">
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-slate-800 shadow-sm">
                    ${ageInfo.icon} ${game.ageRangeText}
                  </span>
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/80 text-white">
                    ⏱️ ${game.duration}p
                  </span>
                </div>
                <button
                  type="button"
                  data-save-id="${game.id}"
                  class="btn-card-save absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 shadow flex items-center justify-center text-sm hover:scale-110 transition"
                  title="Lưu trò chơi yêu thích"
                >
                  ${isSaved ? '❤️' : '🤍'}
                </button>
              </div>

              <div class="p-4 sm:p-5 space-y-3">
                <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                  <span class="px-2 py-0.5 rounded-lg bg-orange-100 text-orange-800">${game.emoji} ${game.skill}</span>
                  <span class="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700">+ ${game.secondarySkill}</span>
                  <span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600">📍 ${game.space}</span>
                  ${isDone ? '<span class="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800">✅ Đã chơi</span>' : ''}
                </div>

                <div>
                  <h3 class="text-base font-extrabold text-slate-800 leading-snug">
                    ${game.title}
                  </h3>
                  <p class="text-xs font-semibold text-orange-600 mt-0.5">
                    ${game.subtitle}
                  </p>
                </div>

                <p class="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  ${game.summary}
                </p>

                <div class="bg-slate-50 rounded-xl p-2.5 border border-slate-100 text-[11px] text-slate-600">
                  <strong class="text-slate-700">Đạo cụ chính:</strong> ${game.materials.slice(0, 2).join('; ')}...
                </div>
              </div>
            </div>

            <div class="px-4 sm:px-5 pb-4 pt-2 flex items-stretch gap-2">
              <button
                type="button"
                data-open-id="${game.id}"
                class="btn-card-open flex-1 px-3 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition shadow-sm flex items-center justify-center text-center leading-snug"
              >
                📖 Xem Cách Chơi Chi Tiết
              </button>
              <button
                type="button"
                data-assign-id="${game.id}"
                class="btn-card-assign px-3 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition shrink-0 flex items-center justify-center text-center leading-snug"
                title="Đưa trò chơi này vào lịch hôm nay"
              >
                📅 Chọn chơi hôm nay
              </button>
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('.btn-card-open').forEach(btn => {
        btn.addEventListener('click', () => openGameModal(btn.getAttribute('data-open-id')));
      });
      grid.querySelectorAll('.btn-card-save').forEach(btn => {
        btn.addEventListener('click', () => toggleSaveGame(btn.getAttribute('data-save-id')));
      });
      grid.querySelectorAll('.btn-card-assign').forEach(btn => {
        btn.addEventListener('click', () => {
          const gId = btn.getAttribute('data-assign-id');
          const gObj = getGameById(gId);
          state.selectedAgeGroup = gObj.ageGroup;
          if (!state.weeklyPlan[gObj.ageGroup]) initDefaultWeeklyPlan();
          state.weeklyPlan[gObj.ageGroup][state.selectedDayIndex] = gId;
          state.activeTab = 'daily';
          playToneEffect('success');
          saveStateToStorage();
          showToast(`Đã đưa "${gObj.title}" vào lịch ${WEEK_DAYS[state.selectedDayIndex].full}!`, '📅');
          renderAll();
        });
      });
    }

    function renderJournalView() {
      const savedListEl = document.getElementById('saved-games-list');
      document.getElementById('journal-saved-count').textContent = `${state.savedGameIds.length} trò chơi`;

      if (state.savedGameIds.length === 0) {
        savedListEl.innerHTML = `
          <p class="text-xs text-slate-500 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            Ba mẹ chưa lưu trò chơi nào. Hãy bấm biểu tượng ❤️ trên bất kỳ trò chơi nào để lưu vào sổ tay nhé!
          </p>
        `;
      } else {
        savedListEl.innerHTML = state.savedGameIds.map(id => {
          const g = getGameById(id);
          return `
            <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div class="flex items-center gap-3 min-w-0 flex-1">
                <img src="${g.image}" alt="${g.title}" class="w-14 h-11 rounded-xl object-cover border border-slate-200 shrink-0" />
                <div class="min-w-0 flex-1">
                  <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 break-words leading-snug">${g.title}</h4>
                  <p class="text-[11px] text-slate-500">${g.ageRangeText} • ${g.skill} • ${g.duration} phút</p>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" data-j-open="${g.id}" class="btn-j-open px-3 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-bold">
                  Mở
                </button>
                <button type="button" data-j-unsave="${g.id}" class="btn-j-unsave px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-rose-600 text-xs font-bold">
                  ✕
                </button>
              </div>
            </div>
          `;
        }).join('');
      }

      savedListEl.querySelectorAll('.btn-j-open').forEach(btn => {
        btn.addEventListener('click', () => openGameModal(btn.getAttribute('data-j-open')));
      });
      savedListEl.querySelectorAll('.btn-j-unsave').forEach(btn => {
        btn.addEventListener('click', () => toggleSaveGame(btn.getAttribute('data-j-unsave')));
      });

      const compListEl = document.getElementById('completed-games-list');
      document.getElementById('journal-completed-count').textContent = `${state.completedGameIds.length} trò chơi`;

      if (state.completedGameIds.length === 0) {
        compListEl.innerHTML = `
          <p class="text-xs text-slate-500 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            Chưa có trò chơi nào được đánh dấu hoàn thành. Hãy chơi cùng bé và bấm "Đánh dấu đã chơi" nhé!
          </p>
        `;
      } else {
        compListEl.innerHTML = state.completedGameIds.map(id => {
          const g = getGameById(id);
          return `
            <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
              <div class="flex items-center gap-3 min-w-0 flex-1">
                <img src="${g.image}" alt="${g.title}" class="w-14 h-11 rounded-xl object-cover border border-emerald-200 shrink-0" />
                <div class="min-w-0 flex-1">
                  <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 break-words leading-snug">${g.title}</h4>
                  <p class="text-[11px] text-emerald-700 font-medium">${g.ageRangeText} • Kỹ năng: ${g.skill}</p>
                </div>
              </div>
              <button type="button" data-j-open-comp="${g.id}" class="btn-j-open-comp shrink-0 whitespace-nowrap px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-bold">
                Xem lại
              </button>
            </div>
          `;
        }).join('');
      }

      compListEl.querySelectorAll('.btn-j-open-comp').forEach(btn => {
        btn.addEventListener('click', () => openGameModal(btn.getAttribute('data-j-open-comp')));
      });

      // Skill breakdown bars across all 8 categories
      const skills = [
        'Giác quan',
        'Vận động tinh',
        'Vận động thô',
        'Ngôn ngữ',
        'Tư duy',
        'Khoa học & STEM',
        'Sáng tạo',
        'Dân gian & EQ'
      ];
      const counts = {};
      skills.forEach(s => { counts[s] = 0; });
      state.completedGameIds.forEach(id => {
        const g = getGameById(id);
        if (counts[g.skill] !== undefined) counts[g.skill] += 1;
        if (counts[g.secondarySkill] !== undefined) counts[g.secondarySkill] += 0.5;
      });
      const maxVal = Math.max(3, ...Object.values(counts));

      document.getElementById('skill-bars-container').innerHTML = skills.map(skill => {
        const val = counts[skill];
        const pct = Math.min(100, Math.round((val / maxVal) * 100));
        return `
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-bold text-slate-700">
              <span>${skill}</span>
              <span class="text-orange-600">${val} điểm hoạt động</span>
            </div>
            <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-orange-400 to-amber-500 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      }).join('');

      const selectEl = document.getElementById('note-game-select');
      selectEl.innerHTML = GAMES_DB.map(g => `<option value="${g.title}">${g.emoji} ${g.title} (${g.ageRangeText})</option>`).join('');

      const notesListEl = document.getElementById('memory-notes-list');
      notesListEl.innerHTML = state.memoryNotes.map(note => `
        <div class="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1">
          <div class="flex items-center justify-between text-xs">
            <span class="font-extrabold text-amber-900">👶 ${note.childName}</span>
            <span class="text-[11px] text-amber-700 font-semibold">${note.date}</span>
          </div>
          <p class="text-xs font-bold text-orange-700">🎲 Trò chơi: ${note.gameTitle}</p>
          <p class="text-xs text-slate-700 leading-relaxed">${note.content}</p>
        </div>
      `).join('');
    }

    // =========================================================
    // 8. MODAL & INTERACTIVE PLAY TIMER
    // =========================================================
    function formatSeconds(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function stopPlayTimer() {
      if (state.timerIntervalId) {
        clearInterval(state.timerIntervalId);
        state.timerIntervalId = null;
      }
      state.timerRunning = false;
    }

    function openGameModal(gameId) {
      stopPlayTimer();
      const game = getGameById(gameId);
      state.activeModalGameId = game.id;
      state.timerTotalSeconds = game.duration * 60;
      state.timerSecondsLeft = state.timerTotalSeconds;

      playToneEffect('pop');
      renderModalContent();
      document.getElementById('game-detail-modal').classList.remove('hidden');
    }

    function closeGameModal() {
      stopPlayTimer();
      state.activeModalGameId = null;
      document.getElementById('game-detail-modal').classList.add('hidden');
    }

    function renderModalContent() {
      if (!state.activeModalGameId) return;
      const game = getGameById(state.activeModalGameId);
      const ageInfo = getAgeGroupInfo(game.ageGroup);
      const isCompleted = state.completedGameIds.includes(game.id);
      const isSaved = state.savedGameIds.includes(game.id);

      const modalBody = document.getElementById('modal-body-content');
      modalBody.innerHTML = `
        <div class="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${ageInfo.badgeBg}">
                ${ageInfo.icon} ${game.ageRangeText}
              </span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-800">
                ${game.emoji} Thể loại: ${game.skill} & ${game.secondarySkill}
              </span>
            </div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-800">
              ${game.title}
            </h2>
            <p class="text-xs sm:text-sm text-slate-500 font-medium">${game.subtitle}</p>
          </div>
          <button
            type="button"
            id="btn-close-modal"
            class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        </div>

        <!-- Interactive Play Timer Bar -->
        <div class="my-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-white border border-orange-200 flex items-center justify-center text-2xl shadow-sm">
              ⏰
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-orange-700 block">
                Đồng hồ bấm giờ chơi cùng bé
              </span>
              <div class="flex items-baseline gap-2">
                <span id="modal-timer-display" class="text-2xl font-extrabold text-slate-800 tabular-nums">
                  ${formatSeconds(state.timerSecondsLeft)}
                </span>
                <span class="text-xs text-slate-500">(Gợi ý: ${game.duration} phút)</span>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              id="btn-timer-start-pause"
              class="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition shadow-sm"
            >
              ${state.timerRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu bấm giờ'}
            </button>
            <button
              type="button"
              id="btn-timer-reset"
              class="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition"
            >
              🔄 Đặt lại
            </button>
          </div>
        </div>

        <!-- Illustration + Visual Diagram -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div class="md:col-span-5 rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3]">
            <img src="${game.image}" alt="${game.title}" class="w-full h-full object-cover max-w-full" />
          </div>
          <div class="md:col-span-7 space-y-3">
            <div class="bg-orange-50/80 border-l-4 border-orange-400 rounded-r-2xl p-3.5">
              <span class="text-xs font-extrabold uppercase text-orange-700 block mb-1">
                💬 Lời thoại mẫu gợi mở cho ba mẹ:
              </span>
              <p class="text-xs sm:text-sm italic font-medium text-slate-800 leading-relaxed">
                ${game.parentScript}
              </p>
            </div>
            <div class="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-900">
              <strong>🛡️ Lưu ý an toàn:</strong> ${game.safety}
            </div>
          </div>
        </div>

        <div class="my-4">
          ${buildVisualSetupSvg(game)}
        </div>

        <!-- Materials + Steps -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div class="md:col-span-5 bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2.5">
            <h4 class="text-sm font-extrabold text-slate-800">🎒 Vật dụng cần chuẩn bị</h4>
            ${game.materials.map((m, idx) => {
              const key = `${game.id}_${idx}`;
              const checked = !!state.checkedMaterials[key];
              return `
                <label class="flex items-start gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" data-modal-mat="${key}" ${checked ? 'checked' : ''} class="chk-modal-mat mt-0.5 accent-orange-500" />
                  <span class="${checked ? 'line-through text-slate-400' : ''}">${m}</span>
                </label>
              `;
            }).join('')}
          </div>

          <div class="md:col-span-7 space-y-2.5">
            <h4 class="text-sm font-extrabold text-slate-800">📋 Các bước tiến hành chi tiết</h4>
            ${game.steps.map((s, idx) => `
              <div class="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700">
                <span class="w-6 h-6 rounded-lg bg-orange-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  ${idx + 1}
                </span>
                <span class="leading-relaxed">${s}</span>
              </div>
            `).join('')}
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900">
              <strong>🚀 Biến tấu nâng cao:</strong> ${game.variation}
            </div>
          </div>
        </div>

        <!-- Modal Footer Actions -->
        <div class="pt-4 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              id="btn-modal-complete"
              class="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                isCompleted
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
              }"
            >
              ${isCompleted ? '✅ Đã hoàn thành cùng bé' : '🌟 Đánh dấu hoàn thành'}
            </button>
            <button
              type="button"
              id="btn-modal-save"
              class="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition ${
                isSaved ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-white text-slate-700 border-slate-200'
              }"
            >
              ${isSaved ? '❤️ Đã lưu yêu thích' : '🤍 Lưu trò chơi'}
            </button>
          </div>
          <button
            type="button"
            id="btn-modal-close-bottom"
            class="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm transition"
          >
            Đóng cửa sổ
          </button>
        </div>
      `;

      document.getElementById('btn-close-modal').addEventListener('click', closeGameModal);
      document.getElementById('btn-modal-close-bottom').addEventListener('click', closeGameModal);

      document.getElementById('btn-timer-start-pause').addEventListener('click', () => {
        if (state.timerRunning) {
          stopPlayTimer();
          document.getElementById('btn-timer-start-pause').textContent = '▶ Tiếp tục bấm giờ';
        } else {
          state.timerRunning = true;
          playToneEffect('pop');
          document.getElementById('btn-timer-start-pause').textContent = '⏸ Tạm dừng';
          state.timerIntervalId = setInterval(() => {
            if (state.timerSecondsLeft > 0) {
              state.timerSecondsLeft -= 1;
              const disp = document.getElementById('modal-timer-display');
              if (disp) disp.textContent = formatSeconds(state.timerSecondsLeft);
            } else {
              stopPlayTimer();
              playToneEffect('bell');
              showToast('Hết giờ chơi gợi ý rồi! Ba mẹ và bé giỏi lắm!', '🎉');
              const btn = document.getElementById('btn-timer-start-pause');
              if (btn) btn.textContent = '▶ Bắt đầu lại';
            }
          }, 1000);
        }
      });

      document.getElementById('btn-timer-reset').addEventListener('click', () => {
        stopPlayTimer();
        state.timerSecondsLeft = state.timerTotalSeconds;
        const disp = document.getElementById('modal-timer-display');
        if (disp) disp.textContent = formatSeconds(state.timerSecondsLeft);
        const btn = document.getElementById('btn-timer-start-pause');
        if (btn) btn.textContent = '▶ Bắt đầu bấm giờ';
      });

      document.getElementById('btn-modal-complete').addEventListener('click', () => {
        toggleCompleteGame(game.id);
        renderModalContent();
      });

      document.getElementById('btn-modal-save').addEventListener('click', () => {
        toggleSaveGame(game.id);
        renderModalContent();
      });

      modalBody.querySelectorAll('.chk-modal-mat').forEach(chk => {
        chk.addEventListener('change', () => {
          const key = chk.getAttribute('data-modal-mat');
          state.checkedMaterials[key] = chk.checked;
          saveStateToStorage();
          renderModalContent();
          renderDailyView();
        });
      });
    }

    // =========================================================
    // 9. STATE MUTATION HANDLERS
    // =========================================================
    function toggleSaveGame(gameId) {
      const idx = state.savedGameIds.indexOf(gameId);
      const game = getGameById(gameId);
      if (idx === -1) {
        state.savedGameIds.push(gameId);
        playToneEffect('pop');
        showToast(`Đã lưu "${game.title}" vào danh sách yêu thích!`, '❤️');
      } else {
        state.savedGameIds.splice(idx, 1);
        showToast(`Đã bỏ lưu "${game.title}".`, '🤍');
      }
      saveStateToStorage();
      renderAll();
    }

    function toggleCompleteGame(gameId) {
      const idx = state.completedGameIds.indexOf(gameId);
      const game = getGameById(gameId);
      if (idx === -1) {
        state.completedGameIds.push(gameId);
        playToneEffect('success');
        showToast(`Tuyệt vời! Đã hoàn thành "${game.title}" cùng bé!`, '🌟');
      } else {
        state.completedGameIds.splice(idx, 1);
        showToast(`Đã bỏ đánh dấu hoàn thành "${game.title}".`, '↩️');
      }
      saveStateToStorage();
      renderAll();
    }

    function renderAll() {
      renderHeaderCounts();
      renderNavigationTabs();
      renderAgeGroupPills();
      renderDailyView();
      renderLibraryView();
      renderJournalView();
    }

    // =========================================================
    // 10. INITIALIZATION & GLOBAL EVENT LISTENERS
    // =========================================================
    window.addEventListener('DOMContentLoaded', () => {
      loadStateFromStorage();
      initDefaultWeeklyPlan();

      // Top navigation buttons
      document.getElementById('nav-daily').addEventListener('click', () => {
        state.activeTab = 'daily';
        playToneEffect('pop');
        renderAll();
      });
      document.getElementById('nav-library').addEventListener('click', () => {
        state.activeTab = 'library';
        playToneEffect('pop');
        renderAll();
      });
      document.getElementById('nav-journal').addEventListener('click', () => {
        state.activeTab = 'journal';
        playToneEffect('pop');
        renderAll();
      });

      // Sound toggle
      document.getElementById('btn-sound-toggle').addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        if (state.soundEnabled) playToneEffect('pop');
        saveStateToStorage();
        renderHeaderCounts();
      });

      // Exact age slider
      const slider = document.getElementById('exact-age-slider');
      slider.addEventListener('input', () => {
        const months = parseInt(slider.value, 10);
        document.getElementById('exact-age-display').textContent = formatMonthsToText(months);
        const mapped = mapMonthsToAgeGroup(months);
        document.getElementById('exact-age-milestone').textContent = mapped.milestone;
        if (state.selectedAgeGroup !== mapped.id) {
          state.selectedAgeGroup = mapped.id;
          saveStateToStorage();
          renderAll();
        }
      });

      // Shuffle current day game
      document.getElementById('btn-shuffle-day').addEventListener('click', () => {
        const groupGames = GAMES_DB.filter(g => g.ageGroup === state.selectedAgeGroup);
        const usedIds = new Set(state.weeklyPlan[state.selectedAgeGroup]);
        const candidates = groupGames.filter(g => !usedIds.has(g.id));
        const nextGame = candidates[Math.floor(Math.random() * candidates.length)] || groupGames[0];
        state.weeklyPlan[state.selectedAgeGroup][state.selectedDayIndex] = nextGame.id;
        playToneEffect('pop');
        saveStateToStorage();
        showToast(`Đã đổi sang trò "${nextGame.title}" cho ${WEEK_DAYS[state.selectedDayIndex].full}!`, '🎲');
        renderDailyView();
      });

      // Shuffle entire week (7 distinct games in random order)
      document.getElementById('btn-shuffle-week').addEventListener('click', () => {
        const groupGames = [...GAMES_DB.filter(g => g.ageGroup === state.selectedAgeGroup)];
        for (let i = groupGames.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const temp = groupGames[i];
          groupGames[i] = groupGames[j];
          groupGames[j] = temp;
        }
        state.weeklyPlan[state.selectedAgeGroup] = groupGames.slice(0, 7).map(g => g.id);
        playToneEffect('success');
        saveStateToStorage();
        showToast('Đã xáo trộn lịch 7 trò chơi khác nhau cho cả tuần!', '🔄');
        renderDailyView();
      });

      // Library filters
      const searchInput = document.getElementById('library-search-input');
      const clearBtn = document.getElementById('btn-clear-search');
      searchInput.addEventListener('input', () => {
        state.searchQuery = searchInput.value;
        clearBtn.classList.toggle('hidden', !state.searchQuery);
        renderLibraryView();
      });
      clearBtn.addEventListener('click', () => {
        state.searchQuery = '';
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        renderLibraryView();
      });

      document.getElementById('library-age-filter').addEventListener('change', (e) => {
        state.ageFilter = e.target.value;
        if (state.ageFilter !== 'all') {
          state.selectedAgeGroup = state.ageFilter;
        }
        renderAll();
      });

      document.getElementById('library-skill-filter').addEventListener('change', (e) => {
        state.skillFilter = e.target.value;
        renderLibraryView();
      });
      document.getElementById('library-space-filter').addEventListener('change', (e) => {
        state.spaceFilter = e.target.value;
        renderLibraryView();
      });
      document.getElementById('btn-reset-filters').addEventListener('click', () => {
        state.searchQuery = '';
        state.ageFilter = 'all';
        state.skillFilter = 'all';
        state.spaceFilter = 'all';
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        document.getElementById('library-age-filter').value = 'all';
        document.getElementById('library-skill-filter').value = 'all';
        document.getElementById('library-space-filter').value = 'all';
        renderLibraryView();
      });

      // Parent memory note form
      document.getElementById('memory-note-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const childName = document.getElementById('note-child-name').value.trim();
        const gameTitle = document.getElementById('note-game-select').value;
        const content = document.getElementById('note-content').value.trim();
        if (!childName || !content) return;

        state.memoryNotes.unshift({
          id: 'note-' + Date.now(),
          childName,
          gameTitle,
          content,
          date: new Date().toLocaleDateString('vi-VN')
        });
        document.getElementById('note-content').value = '';
        playToneEffect('success');
        saveStateToStorage();
        showToast('Đã lưu khoảnh khắc đáng nhớ vào nhật ký của bé!', '📝');
        renderJournalView();
      });

      // Close modal when clicking backdrop or pressing Escape key
      document.getElementById('game-detail-modal').addEventListener('click', (e) => {
        if (e.target.id === 'game-detail-modal') {
          closeGameModal();
        }
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && state.activeModalGameId) {
          closeGameModal();
        }
      });

      renderAll();
    });
