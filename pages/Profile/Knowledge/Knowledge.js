// pages/Profile/Knowledge/Knowledge.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    knowledgeList: [
      // 猫咪相关知识
      {
        id: 1,
        title: '猫的基本知识',
        description: '新手养猫必须知道的那些事，带你建立对猫咪的基本认识',
        image: 'https://gd-hbimg.huaban.com/fedad5c49961a6257e91352d5d038812aa8c61591d149a-Fusy91_fw480webp',
        category: 'cat',
        petType: '🐱'
      },
      {
        id: 2,
        title: '猫咪的喂养',
        description: '从干粮、湿粮，到生骨肉、营养补充剂，全方面解读关于「吃」的那些事',
        image: 'https://gd-hbimg.huaban.com/583df2ebdeb0d7ef424360709e29082e293d33c716ff0-b6ATzg_fw480webp',
        category: 'cat',
        petType: '🐱'
      },
      {
        id: 3,
        title: '猫咪的起居',
        description: '猫咪的喜好你不要猜！学会这些，给它一个舒适自在的生活环境',
        image: 'https://gd-hbimg.huaban.com/f48dcf04367be8da0f29b65d51bc3bb540dca1fbe8fa2-VfGr64_fw480webp',
        category: 'cat',
        petType: '🐱'
      },
      {
        id: 4,
        title: '猫咪的护理',
        description: '养一只干净健康的猫咪没有多难，掌握这些日常护理要点就够',
        image: 'https://gd-hbimg.huaban.com/a7974b605b6ec59c3fe2424f339f71292ea0e5e58584d-8WjEdq_fw480webp',
        category: 'cat',
        petType: '🐱'
      },
      {
        id: 5,
        title: '猫咪的行为',
        description: '调皮了捣蛋了！猫主子这么做到底啥意思？我们来逐一解读',
        image: 'https://gd-hbimg.huaban.com/557b28c3704cbc7e25487d4bee2714782b48462728680-82LIYq_fw480webp',
        category: 'cat',
        petType: '🐱'
      },
      
      // 狗狗相关知识
      {
        id: 6,
        title: '狗狗基础训练',
        description: '从坐下、握手到定点大小便，教你如何训练出听话的乖狗狗',
        image: 'https://gd-hbimg.huaban.com/81682ba4a1bef1084170af22c26a15ef732b706a17e490-mnYi5N_fw480webp',
        category: 'dog',
        petType: '🐶'
      },
      {
        id: 7,
        title: '狗狗营养指南',
        description: '不同年龄段的狗狗营养需求，选择合适的狗粮和营养补充',
        image: 'https://gd-hbimg.huaban.com/aff6846d0962f819e4db375efd9021697641daad23932c-m7rwRH_fw480webp',
        category: 'dog',
        petType: '🐶'
      },
      {
        id: 8,
        title: '狗狗运动健康',
        description: '每日运动量指导，如何保持狗狗身体健康和心理愉悦',
        image: 'https://gd-hbimg.huaban.com/bb6799132d6c6f9fd954af6a9204557c857086541246c-vfSjAy_fw480webp',
        category: 'dog',
        petType: '🐶'
      },
      {
        id: 9,
        title: '狗狗美容护理',
        description: '洗澡、剪毛、修指甲，让你的狗狗时刻保持最佳状态',
        image: 'https://gd-hbimg.huaban.com/e88cff141f7fd2750e74980d8a363c5164f7b3b8a236-Kyp0qi_fw480webp',
        category: 'dog',
        petType: '🐶'
      },
      
      // 鸟类相关知识
      {
        id: 10,
        title: '鸟类饲养环境',
        description: '鸟笼选择、环境布置，为你的羽毛朋友打造舒适的家',
        image: 'https://gd-hbimg.huaban.com/0ab7d99db1fef59af2c2bce412e75af8d4c84f36314f8-GSDylC_fw480webp',
        category: 'bird',
        petType: '🐦'
      },
      {
        id: 11,
        title: '鸟类饮食营养',
        description: '种子、水果、蔬菜搭配，确保鸟儿营养均衡健康成长',
        image: 'https://gd-hbimg.huaban.com/811ac843a5b9c0963c709b33bc0e826b3212fa1030496-uQYndb_fw480webp',
        category: 'bird',
        petType: '🐦'
      },
      {
        id: 12,
        title: '鸟类行为解读',
        description: '鸟儿的叫声、动作含义，学会与你的羽毛宝贝沟通',
        image: 'https://gd-hbimg.huaban.com/00ea28c1ecb27f2a57caff620f3508cf0edddbdbafc8c-CylJit_fw480webp',
        category: 'bird',
        petType: '🐦'
      },
      
      // 小型宠物知识
      {
        id: 13,
        title: '仓鼠饲养指南',
        description: '仓鼠的生活习性、饮食要求，新手养仓鼠的完整攻略',
        image: 'https://gd-hbimg.huaban.com/a8444c8d10f5f75cfdf7952fde7c1057a0884a899bbe-EwnsIu_fw480webp',
        category: 'hamster',
        petType: '🐹'
      },
      {
        id: 14,
        title: '兔子护理知识',
        description: '兔子的日常护理、饮食禁忌，让你的兔兔健康快乐',
        image: 'https://gd-hbimg.huaban.com/8bb75eaac3fd5376af2f289094e6c7ad19d1c95adbf9-O5xlri_fw480webp',
        category: 'rabbit',
        petType: '🐰'
      },
      {
        id: 15,
        title: '金鱼养护技巧',
        description: '水质管理、喂食技巧，让你的金鱼在鱼缸里快乐游泳',
        image: 'https://gd-hbimg.huaban.com/bde9343cdf37221b03bf38378bc41ab827f5daf610c044-wTZJb1_fw480webp',
        category: 'fish',
        petType: '🐠'
      },
      
      // 通用宠物知识
      {
        id: 16,
        title: '宠物医疗保健',
        description: '疫苗接种、定期体检，预防疾病保障宠物健康',
        image: 'https://gd-hbimg.huaban.com/cf559b51ba553a1ffeb790f87ce44d1225f661544d633-P2mBk2_fw480webp',
        category: 'health',
        petType: '🏥'
      },
      {
        id: 17,
        title: '宠物心理健康',
        description: '识别宠物压力信号，创造积极的心理环境',
        image: 'https://gd-hbimg.huaban.com/d8cbb06bc727a59b4328727e732e4f49f4bdbf665fc7e-3SBAc1_fw480webp',
        category: 'psychology',
        petType: '💚'
      },
      {
        id: 18,
        title: '宠物急救知识',
        description: '突发状况的紧急处理，关键时刻拯救宠物生命',
        image: 'https://gd-hbimg.huaban.com/bcc2ddef160afd19763f4546bf6198e5da7f34baedbc-KI0mJB_fw480webp',
        category: 'emergency',
        petType: '🚑'
      }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  /**
   * 点击知识卡片
   */
  onKnowledgeItemTap(e) {
    const itemId = e.currentTarget.dataset.id;
    const item = this.data.knowledgeList.find(item => item.id === itemId);
    
    wx.showToast({
      title: `查看《${item.title}》`,
      icon: 'none',
      duration: 2000
    });
    
    // 这里可以跳转到具体的知识详情页面
    // wx.navigateTo({
    //   url: `/pages/Profile/Knowledge/Detail/Detail?id=${itemId}`
    // });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})