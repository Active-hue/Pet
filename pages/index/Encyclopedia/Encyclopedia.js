// pages/index/Encyclopedia/Encyclopedia.js
Page({
    data: {
      searchInput: '',
      tabs: [
        { id: 'basicInfo', name: '基础信息' },
        { id: 'careGuide', name: '养护指南' },
        { id: 'behaviorTraining', name: '行为训练' },
        { id: 'funFacts', name: '趣味知识' },
        { id: 'firstAid', name: '急救手册' }
      ],
      activeTab: 'basicInfo',
      underlineLeft: 0,
      underlineWidth: 0,
      tabItemWidth: 0,
  
      // 基础信息 Tab
      basicInfoCategories: [
        { id: 'all', name: '全部', image: 'https://gd-hbimg.huaban.com/small/4ebf06641cc9ab3eff7e24a37f919af461d6278390627-wKoMwp_fw480webp' },
        { id: 'dog', name: '狗狗', image: 'https://gd-hbimg.huaban.com/small/c9721803da1211a1f7c5d4b1b1e1af04725b981aafd13-zazkHQ_fw480webp' },
        { id: 'cat', name: '猫猫', image: 'https://gd-hbimg.huaban.com/small/508dfd0f7dd1a9957d842c6c326ec56ae31846daa9cc9-Li2m8W_fw480webp' },
        { id: 'rabbit', name: '兔子', image: 'https://gd-hbimg.huaban.com/ba88eb35e3e8a93ce1012486e70a476697a90998e6dd2-PfHjsO_fw480webp' },
        { id: 'bird', name: '鸟类', image: 'https://gd-hbimg.huaban.com/small/e789b0ab9a1201db902227bd8488784f014ff971a8187-bCRwZH_fw480webp' },
        { id: 'reptile', name: '爬宠', image: 'https://gd-hbimg.huaban.com/small/c83d0d431025e21b28e3dd35ee11f5deae930acfa01a4-caP0fZ_fw480webp' }
      ],
      activeBasicInfoCategory: 'all',
      allPets: [
        { id: 1, name: '金毛', breed: '犬类', category: 'dog', description: '金毛犬，也称金毛寻回犬，是一种中大型犬类，性格温顺、聪明。', image: 'https://gd-hbimg.huaban.com/small/6ffcc5616aae697a9924a4d421060a089415d9f76cebe-qIuiqC_fw480webp' },
        { id: 2, name: '暹罗猫', breed: '猫科', category: 'cat', description: '暹罗猫是世界著名的短毛猫，原产于泰国，被誉为“猫中贵族”。', image: 'https://gd-hbimg.huaban.com/c820d6692f120ebd4cb7ecc5439f056648a027869910c-vd6k4c_fw480webp' },
        { id: 3, name: '虎皮鹦鹉', breed: '鸟类', category: 'bird', description: '虎皮鹦鹉是小型攀禽品种，原产于澳大利亚的内陆地区，是全世界最普遍的宠物鸟之一。', image: 'https://gd-hbimg.huaban.com/94116bf3529a7c49c8bd574539b13d0d2ddd92cc223a4-k2Zsaw_fw480webp' },
        { id: 4, name: '拉布拉多', breed: '犬类', category: 'dog', description: '拉布拉多寻回犬是一种中大型犬类，性格忠诚、大气、憨厚。', image: 'https://gd-hbimg.huaban.com/0212faaed587e03ea365b9a7c9c5841c9dd7a9961af12f-lbPQhn_fw480webp' },
        { id: 5, name: '布偶猫', breed: '猫科', category: 'cat', description: '布偶猫是猫中体型和体重最大的猫之一，性格温顺，有“仙女猫”之称。', image: 'https://gd-hbimg.huaban.com/99c4b21048a75ace817423d87a22a5fb5d23f2eb20ba3-6VEH7L_fw480webp' },
        { id: 6, name: '柯基', breed: '犬类', category: 'dog', description: '柯基犬是小型犬，精力充沛，性格开朗，最显著的特征是短腿。', image: 'https://gd-hbimg.huaban.com/548b5e57eac8d93238ac9a1903ab197e558dde42be1c-fcc8wh_fw480webp' },
        { id: 7, name: '英国短毛猫', breed: '猫科', category: 'cat', description: '英国短毛猫体形圆胖，四肢粗短，性格温柔平静。', image: 'https://gd-hbimg.huaban.com/76028c41829d00ddbef89ee91018302075a428196e76-31d9yI_fw480webp' },
        { id: 8, name: '垂耳兔', breed: '兔类', category: 'rabbit', description: '垂耳兔是家兔的一种，因耳朵下垂而得名，性格温顺可爱。', image: 'https://gd-hbimg.huaban.com/fe1d86fce259ffc93553ed5d1e5a45fa9a07a1475166-WGvnM6_fw480webp' },
        { id: 9, name: '侏儒兔', breed: '兔类', category: 'rabbit', description: '侏儒兔是最小的家兔品种之一，体型娇小，性格活泼。', image: 'https://i.mji.rip/2025/09/07/7dbef8431a4e929d55591048baa0e69c.jpeg' },
        { id: 10, name: '荷兰道奇兔', breed: '兔类', category: 'rabbit', description: '荷兰道奇兔以其独特的斑纹而闻名，性格友善，容易训练。', image: 'https://gd-hbimg.huaban.com/d2c61374ae20f4029b7173829ec3cd1e0b6e4dec250fa-mDw8rY_fw480webp' },
        { id: 11, name: '狮子兔', breed: '兔类', category: 'rabbit', description: '狮子兔因其头部周围的毛发像狮子鬃毛而得名，性格温顺。', image: 'https://img1.baidu.com/it/u=2781398943,2584597710&fm=253&fmt=auto&app=138&f=JPEG?w=808&h=500' },
        { id: 12, name: '玄凤鹦鹉', breed: '鸟类', category: 'bird', description: '玄凤鹦鹉是一种中型鹦鹉，善于模仿声音，是非常受欢迎的宠物鸟。', image: 'https://img1.baidu.com/it/u=3462808620,3851464983&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500' },
        { id: 13, name: '金刚鹦鹉', breed: '鸟类', category: 'bird', description: '金刚鹦鹉是体型最大的鹦鹉，羽毛色彩艳丽，智商高，寿命长。', image: 'https://gd-hbimg.huaban.com/661b09f3b22e370a928a29d2d04f23329c53336e2c3fe-dxu5Q2_fw480webp' },
        { id: 14, name: '牡丹鹦鹉', breed: '鸟类', category: 'bird', description: '牡丹鹦鹉是小型鹦鹉，通常成对饲养，感情深厚，被称为“爱情鸟”。', image: 'https://img0.baidu.com/it/u=1621416029,519936036&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500' },
        { id: 15, name: '豹纹守宫', breed: '爬行类', category: 'reptile', description: '豹纹守宫是一种小型壁虎，因其身体上的豹纹图案而得名，是常见的宠物爬行动物。', image: 'https://gd-hbimg.huaban.com/a3453c2e525a2296bb38dc918e3d387b50541a3f2ed22-QqbbKd_fw480webp' },
        { id: 16, name: '角蛙', breed: '两栖类', category: 'reptile', description: '角蛙是一种大型两栖动物，以其宽大的嘴巴和独特的外形而受到爬宠爱好者的喜爱。', image: 'https://gd-hbimg.huaban.com/205cd8fc89bacac43e31fc25f1dbaa05b11bc23414076-rYJnCb_fw480webp' },
        { id: 17, name: '玉米蛇', breed: '爬行类', category: 'reptile', description: '玉米蛇是无毒的游蛇，因其身体上的玉米粒状斑纹而得名，是初学者饲养的理想选择。', image: 'https://gd-hbimg.huaban.com/f3745a7677930ca025a522055d627e061a280bdcd708-WHrEeP_fw480webp' },
        { id: 18, name: '鬃狮蜥', breed: '爬行类', category: 'reptile', description: '鬃狮蜥是原产于澳大利亚的沙漠蜥蜴，性格温顺，易于饲养，是热门的宠物蜥蜴。', image: 'https://gd-hbimg.huaban.com/63a4cceafa82cc3c7db35119e85c9c5c8b358a1142bb4-Hk4pj0_fw480webp' },
        { id: 19, name: '贵宾犬', breed: '犬类', category: 'dog', description: '贵宾犬，也称泰迪，是一种非常聪明活泼的犬类，毛发卷曲，造型多变。', image: 'https://gd-hbimg.huaban.com/d89c6e5a68be80b3f93436d2e83914996ade6d869098-VoxMBt_fw480webp' },
        { id: 20, name: '法国斗牛犬', breed: '犬类', category: 'dog', description: '法国斗牛犬是一种小型犬，性格活泼开朗，肌肉发达，是优秀的伴侣犬。', image: 'https://gd-hbimg.huaban.com/76e57e17ce0e286ba4e107e6a652d0e2a7f695831ffded-jUPg5W_fw480webp' },
        { id: 21, name: '柴犬', breed: '犬类', category: 'dog', description: '柴犬是日本的国宝犬，性格独立，忠诚，笑容具有治愈性。', image: 'https://gd-hbimg.huaban.com/0b7098a8b95a0a3bdaa0c5c9a9391f86b7cfe521c080-3VCuC7_fw480webp' },
        { id: 22, name: '波斯猫', breed: '猫科', category: 'cat', description: '波斯猫是世界上最著名的长毛猫之一，温文尔雅，举止高贵。', image: 'https://img2.baidu.com/it/u=3413372835,3669231314&fm=253&fmt=auto&app=138&f=JPEG?w=750&h=500' },
        { id: 23, name: '加菲猫', breed: '猫科', category: 'cat', description: '异国短毛猫，也称加菲猫，性格温顺，安静，容易饲养。', image: 'https://img1.baidu.com/it/u=750779466,4233874522&fm=253&fmt=auto&app=138&f=JPEG?w=689&h=500' },
        { id: 24, name: '孟买猫', breed: '猫科', category: 'cat', description: '孟买猫因其全身乌黑的毛发和金色眼睛而得名，有“小黑豹”之称。', image: 'https://t13.baidu.com/it/u=3703872048,2852088280&fm=224&app=112&f=JPEG?w=500&h=500' }
      ],
      filteredPets: [],
  
      // 养护指南 Tab
      careGuide: {
        diet: [
          { title: '能吃食物', content: '狗粮、猫粮、水煮鸡胸肉、部分蔬菜水果（如胡萝卜、苹果）。' },
          { title: '不能吃食物', content: '巧克力、葡萄、洋葱、酒精、生肉、高盐高糖食物。' },
        ],
        dailyCare: [
          { image: 'https://gd-hbimg.huaban.com/small/99130df538515bded0529ac70f014fb9dd1a1e6333a8c-E2BT6f_fw480webp', text: '定期洗澡，保持宠物清洁。' },
          { image: 'https://gd-hbimg.huaban.com/f7df7298c19a09c7b453dbb6b2bb3a26fa2687ac6426-9csdSj_fw480webp', text: '每日梳理毛发，特别是长毛宠物，防止打结。' },
          { image: 'https://gd-hbimg.huaban.com/small/62f9b106ae444d72f546195df07b911acdbab2fe671a0-hmvi7F_fw480webp', text: '定期修剪指甲，避免过长影响行走或造成伤害。' },
        ],
        diseasePrevention: [
          { title: '常见疾病', content: '犬瘟热、细小病毒、猫瘟、猫鼻支、耳螨、皮肤病等。' },
          { title: '疫苗驱虫日历', content: '根据宠物年龄和生活环境，制定合理的疫苗接种和体内外驱虫计划。' },
        ],
      },
  
      // 行为训练 Tab
      behaviorTraining: {
        interpretation: [
          { title: '狗狗摇尾巴', content: '通常表示开心或友好，但也要注意尾巴摆动的方向和速度。' },
          { title: '猫咪呼噜', content: '通常表示放松和满足，但有时也可能在不适时发出。' },
          { title: '狗狗刨地', content: '可能是在藏食物，也可能是在散热或寻求关注。' },
        ],
        techniques: [
          { image: 'https://i.mji.rip/2025/09/07/ea38ab4515bb9e6c74b663f43de32233.png', title: '狗狗握手' },
          { image: 'https://i.mji.rip/2025/09/07/b6882408f1ba7fd7b61647aa07e54a74.png', title: '猫咪用猫砂' },
          { image: 'https://i.mji.rip/2025/09/07/ea0693e7e49c0e684a82ab681e18366b.png', title: '定点排泄' },
        ],
        emotionObservation: [
          { title: '狗狗情绪', content: '通过耳朵、尾巴、身体姿态、眼神判断，如飞机耳、夹尾巴。' },
          { title: '猫咪情绪', content: '通过尾巴、耳朵、毛发、瞳孔变化判断，如炸毛、瞳孔放大。' },
        ],
      },
  
      // 趣味知识 Tab
      funFacts: {
        coldKnowledge: [
          '猫咪的胡须是它们的导航系统，不能随意剪掉。',
          '狗狗的鼻子纹路就像人类的指纹，独一无二。',
          '世界上最小的狗是吉娃娃，最大的狗是爱尔兰猎狼犬。',
          '猫咪睡觉的时间占一天的三分之二。',
        ],
        rankings: [
          { title: '世界最长寿猫', content: 'Creme Puff，活了38岁零3天。' },
          { title: '最聪明狗狗', content: '边境牧羊犬通常被认为是狗中最聪明的。' },
        ],
        recommendations: [
          { image: 'https://i.mji.rip/2025/09/07/281e496f5160c175dcdcef74929286d9.png', title: '如何与宠物建立亲密关系', source: '宠物之家' },
          { image: 'https://i.mji.rip/2025/09/07/e8721e181e57296b5a28ca92b06cc2c0.png', title: '宠物营养学基础', source: '萌宠研究所' },
        ],
      },
  
      // 急救手册 Tab
      firstAid: {
        poisoning: [
          { title: '巧克力中毒', content: '少量无碍，大量可致兴奋、呕吐、腹泻、抽搐，立即送医。' },
          { title: '葡萄中毒', content: '可能引起肾衰竭，即使少量也应避免，立即送医。' },
        ],
        woundCare: [
          { image: 'https://i.mji.rip/2025/09/07/ed92d41710bf58b5e8aa899a1233f9e3.png', text: '清洁伤口，用生理盐水冲洗，涂抹宠物专用药，包扎。' },
          { image: 'https://i.mji.rip/2025/09/07/a6dbd4a6145f5bd5ea8e59053bbc0c70.png', text: '止血，用干净纱布按压伤口，如果出血不止立即送医。' },
        ],
        emergencySteps: [
          { title: '窒息', content: '检查口腔异物，尝试海姆立克法，立即送医。' },
          { title: '呕吐', content: '观察呕吐物，禁食禁水数小时，如果持续呕吐或有其他症状立即送医。' },
          { title: '中暑', content: '迅速转移到阴凉处，用冷水擦拭身体降温，补充水分，立即送医。' },
        ],
      },
    },
  
    onLoad() {
      this.getTabItemWidth();
      this.filterPets();
    },
  
    onShow() {
      this.getUnderlinePosition();
    },
  
    getTabItemWidth() {
      wx.getSystemInfo({
        success: (res) => {
          const tabItemWidth = res.windowWidth / this.data.tabs.length;
          this.setData({
            tabItemWidth: tabItemWidth,
          });
        },
      });
    },
  
    getUnderlinePosition() {
      const { activeTab, tabItemWidth, tabs } = this.data;
      const activeIndex = tabs.findIndex(tab => tab.id === activeTab);
      if (activeIndex !== -1) {
        const targetLeft = activeIndex * tabItemWidth;
        const targetWidth = tabItemWidth;
        this.setData({
          underlineLeft: targetLeft,
          underlineWidth: targetWidth,
        });
      }
    },
  
    onSearchInput(e) {
      this.setData({
        searchInput: e.detail.value
      }, () => {
        this.filterPets();
      });
    },
  
    onTabTap(e) {
      const id = e.currentTarget.dataset.id;
      this.setData({
        activeTab: id,
        searchInput: '' // 切换 Tab 时清空搜索框
      }, () => {
        this.getUnderlinePosition();
        if (id === 'basicInfo') {
          this.filterPets(); // 只有基础信息 Tab 需要宠物过滤
        }
      });
    },
  
    onBasicInfoCategoryTap(e) {
      const id = e.currentTarget.dataset.id;
      this.setData({
        activeBasicInfoCategory: id,
        searchInput: '' // 切换分类时清空搜索框
      }, () => {
        this.filterPets();
      });
    },
  
    filterPets() {
      const { allPets, activeBasicInfoCategory, searchInput } = this.data;
      let tempPets = allPets;
  
      if (activeBasicInfoCategory !== 'all') {
        tempPets = tempPets.filter(pet => pet.category === activeBasicInfoCategory);
      }
  
      if (searchInput) {
        tempPets = tempPets.filter(pet => 
          pet.name.includes(searchInput) || 
          pet.breed.includes(searchInput) || 
          (pet.description && pet.description.includes(searchInput))
        );
      }
  
      this.setData({
        filteredPets: tempPets
      });
    },
  
    onPetCardTap(e) {
      const petId = e.currentTarget.dataset.id;
      wx.showToast({
        title: `查看宠物 ${petId} 详情`,
        icon: 'none'
      });
    }
  });