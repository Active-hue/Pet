// pages/index/health/health.js
Page({
    data: {
      currentTab: '养宠测评',
      tabs: ['养宠测评', '宠物健康', '疾病百科', '宠物案例'],
      articles: {
        '养宠测评': [
          {
            id: 1,
            title: '蓝氏超能奶盾猫粮深度测评（乳鸽配方）',
            date: '2025-09-08',
            image: 'https://gd-hbimg.huaban.com/d00ebf02e6a2120ce5c31e125b018e45e660728171dc-DHqXoA_fw480webp',
            views: 9
          },
          {
            id: 2,
            title: '【狗粮深度测评】派膳师火鸡西葫芦犬...',
            date: '2025-07-30',
            image: 'https://gd-hbimg.huaban.com/98121f17c65ee423308f946068b2e53def69b4cb3bab0-zoboHP_fw480webp',
            views: 87
          },
          {
            id: 3,
            title: '不吹不黑，网易严选新品鲜肉猫粮测评...',
            date: '2025-08-20',
            image: 'https://gd-hbimg.huaban.com/b18a224426e282176820abafd666a5d0a7305dd11559e-mG07If_fw480webp',
            views: 204
          },
          {
            id: 4,
            title: '拒绝毒猫粮！宠率H4-2幼猫猫粮到底怎么样?',
            date: '2025-08-14',
            image: 'https://gd-hbimg.huaban.com/934a82e9ec08e636b872b4c9529c4bfb7fbe4306112a8-UuNuLH_fw480webp',
            views: 71
          },
          {
            id: 5,
            title: '酥醒猫粮质量过关吗？鲜肉烘焙猫粮...',
            date: '2025-09-01',
            image: 'https://gd-hbimg.huaban.com/b803732ce3592c32de90329866274d805be04e0739322-48yW2r_fw480webp',
            views: 96
          }
        ],
        '宠物健康': [
          {
            id: 1,
            title: '猫咪绝育后，它知道自己"被喂了"吗?',
            date: '2025-09-08',
            image: 'https://gd-hbimg.huaban.com/497849669a7653e489f1a9c93fa714c50382f16fb699-aITm4p_fw480webp',
            views: 6
          },
          {
            id: 2,
            title: '猫咪被揍了之后会记仇吗?',
            date: '2025-07-24',
            image: 'https://gd-hbimg.huaban.com/711be48cd1f670d4c1735f6b55fcf0efafd69d08af5a5-kVsHLQ_fw480webp',
            views: 893
          },
          {
            id: 3,
            title: '幼犬犬瘟热转阴后怎么预防抽搐?',
            date: '2025-08-12',
            image: 'https://t9.baidu.com/it/u=1300657557,3304835250&fm=217&app=126&size=r101,100&q=100&n=0&g=6n&f=JPEG&fmt=auto&maxorilen2heic=2000000?s=DC2AA6576E2158091295E8710300607B',
            views: 248
          },
          {
            id: 4,
            title: '凌晨5点被狗叫吵醒?从行为逻辑破解狗狗夜间吠叫...',
            date: '2025-07-29',
            image: 'https://t8.baidu.com/it/u=3587393717,2596417842&fm=3035&app=3035&size=re3,2&q=75&n=0&g=4n&f=JPEG&fmt=auto&maxorilen2heic=2000000?s=32ABFA05CE0161551E88E5EB03006013',
            views: 474
          },
          {
            id: 5,
            title: '猫咪总是一惊一乍到处乱窜昨天回事?',
            date: '2025-08-18',
            image: 'https://t8.baidu.com/it/u=2282859449,1221188593&fm=3035&app=3035&size=re3,2&q=75&n=0&g=4n&f=JPEG&fmt=auto&maxorilen2heic=2000000?s=8A1211C504132BD6521D50A90300D040',
            views: 556
          }
        ],
        '疾病百科': [
          {
            id: 1,
            title: '犬猫淋巴肉瘤',
            description: '犬猫淋巴肉瘤的类型包括多中心型、消化道型以及胸腺型淋巴肉瘤，是一种源于淋巴结或其他淋巴组织...',
            tags: ['宠物肿瘤'],
            date: '2021-08-31',
            views: '2w+'
          },
          {
            id: 2,
            title: '犬猫沙门菌病',
            description: '犬猫沙门菌病也称作副伤寒(paratyphoid)，是一种由沙门菌引起的急性败血症，前期症状表现为腹泻、...',
            tags: ['犬猫沙门菌病'],
            date: '2021-06-09',
            views: '2412'
          },
          {
            id: 3,
            title: '犬猫维生素D缺乏症',
            description: '犬猫长期生活在阴暗的地方或者长期食用缺乏维生素D的日粮会导致体内维生素D严重不足，容易影响犬...',
            tags: ['狗维生素缺乏症', '猫缺乏维生素'],
            date: '2021-07-21',
            views: '4049'
          },
          {
            id: 4,
            title: '犬猫脾脏肿瘤',
            description: '犬猫脾脏肿瘤一般有原发性肿瘤和其他位置的转移性肿瘤。体内有脾脏肿瘤的患犬最初并无症状，一般...',
            tags: ['宠物肿瘤'],
            date: '2021-08-25',
            views: '1.5w+'
          }
        ],
        '宠物案例': [
          {
            id: 1,
            title: '五岁猫咪肠胃炎进食少已治愈',
            tags: [],
            medicine: '维普达阿莫西林、普西丁、IGY抗特力',
            date: '2021-08-06',
            views: '3280'
          },
          {
            id: 2,
            title: '狗狗皮炎掉毛，患处红肿已治愈',
            tags: ['狗癣', '狗皮肤病', '狗狗皮炎'],
            medicine: '皮普特皮肤喷剂、复方酮康唑软膏',
            date: '2021-08-14',
            views: '2w+'
          },
          {
            id: 3,
            title: '4岁公猫尿道感染尿血已治愈',
            tags: ['猫尿血', '猫下尿路感染'],
            medicine: '氨氯喹啶片、头孢羟氨苄片',
            date: '2021-08-30',
            views: '4481'
          },
          {
            id: 4,
            title: '2月大猫咪结膜炎已治愈',
            tags: ['猫结膜炎', '猫眼睛红', '猫眼睛发炎'],
            medicine: '头孢、硫酸新霉素滴眼液',
            date: '2021-09-14',
            views: '2w+'
          }
        ]
      }
    },
  
    // 切换标签
    switchTab(e) {
      const tab = e.currentTarget.dataset.tab;
      this.setData({
        currentTab: tab
      });
    },
  
    // 向医师提问
    consultDoctor() {
      wx.navigateTo({
        url: '/pages/consult/doctor'
      });
    },
  
    // 在线咨询
    onlineConsult() {
      wx.navigateTo({
        url: '/pages/consult/online'
      });
    },
  
    // 查看文章详情
    viewArticleDetail(e) {
      const articleId = e.currentTarget.dataset.id;
      wx.navigateTo({
        url: `/pages/article-detail/article-detail?id=${articleId}`
      });
    },
  
    onLoad(options) {
      // 页面加载时默认选中养宠测评
    },
  
    onPullDownRefresh() {
      // 下拉刷新
      wx.stopPullDownRefresh();
    }
  })