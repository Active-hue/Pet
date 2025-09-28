// pages/Profile/record/record.js
Page({
    data: {
      currentType: 'all', // 当前选中的记录类型
      records: [], // 记录列表
      healthTypes: {
        supplement: '喂保健品',
        abnormal: '异常',
        deworming: '驱虫',
        vaccine: '疫苗',
        antibody: '抗体水平',
        checkup: '体检',
        illness: '看病',
        medicine: '给药'
      }
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      this.loadRecords();
    },
  
    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {
      // 页面显示时重新加载数据
      this.loadRecords();
    },
  
    /**
     * 选择记录类型
     */
    selectType(e) {
      const type = e.currentTarget.dataset.type;
      
      // 根据类型跳转到对应的页面
      if (type === 'all') {
        wx.navigateTo({
          url: '/pages/Profile/record/Allrecords/Allrecords'
        });
      } else if (type === 'casual') {
        wx.navigateTo({
          url: '/pages/Profile/record/casually/casually'
        });
      } else if (type === 'important') {
        wx.navigateTo({
          url: '/pages/Profile/record/Chronicle/Chronicle'
        });
      } else {
        // 如果是其他类型，保持原有的筛选逻辑
        this.setData({
          currentType: type
        });
        this.loadRecords();
      }
    },
  
    /**
     * 跳转到健康记录页面
     */
    navigateToHealthCategory(e) {
      const category = e.currentTarget.dataset.category;
      const healthCategories = {
        health: '喂保健品',
        abnormal: '异常',
        deworming: '驱虫',
        vaccine: '疫苗',
        antibody: '抗体水平',
        checkup: '体检',
        illness: '看病',
        medicine: '给药',
        hospital: '住院',
        surgery: '手术'
      };
      const categoryName = healthCategories[category];
      
      wx.showToast({
        title: `跳转到${categoryName}记录`,
        icon: 'none',
        duration: 1500
      });
      
      // TODO: 实现跳转到具体的健康记录页面
      // wx.navigateTo({
      //   url: `/pages/health/${category}/${category}?category=${category}&categoryName=${categoryName}`
      // });
    },
  
    /**
     * 跳转到清洁记录页面
     */
    navigateToCleanCategory(e) {
      const category = e.currentTarget.dataset.category;
      const cleanCategories = {
        disinfect: '消毒',
        clean: '清洁',
        litter: '换猫砂',
        litterbox: '洗猫砂盆',
        foodbowl: '洗食盆',
        waterbowl: '洗水盆',
        toys: '洗玩具',
        cage: '洗笼子',
        filter: '换滤芯',
        desiccant: '换干燥剂'
      };
      const categoryName = cleanCategories[category];
      
      wx.showToast({
        title: `跳转到${categoryName}记录`,
        icon: 'none',
        duration: 1500
      });
      
      // TODO: 实现跳转到具体的清洁记录页面
      // wx.navigateTo({
      //   url: `/pages/clean/${category}/${category}?category=${category}&categoryName=${categoryName}`
      // });
    },
  
    /**
     * 加载记录数据
     */
    loadRecords() {
      // 模拟数据，实际开发中应该从后端API获取
      const mockRecords = [
        {
          id: 1,
          date: '2024-03-15',
          content: '小白今天打了疫苗，状态良好',
          type: 'important',
          typeName: '大事记',
          healthType: 'vaccine'
        },
        {
          id: 2,
          date: '2024-03-14',
          content: '给小花喂了保健品',
          type: 'casual',
          typeName: '随手记',
          healthType: 'supplement'
        },
        {
          id: 3,
          date: '2024-03-13',
          content: '小白体检结果正常',
          type: 'important',
          typeName: '大事记',
          healthType: 'checkup'
        }
      ];
  
      // 根据当前选择的类型筛选记录
      let filteredRecords = mockRecords;
      if (this.data.currentType !== 'all') {
        filteredRecords = mockRecords.filter(record => record.type === this.data.currentType);
      }
  
      this.setData({
        records: filteredRecords
      });
    },
  
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh() {
      this.loadRecords();
      wx.stopPullDownRefresh();
    },
  
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {
      return {
        title: '宠物健康记录',
        path: '/pages/Profile/record/record'
      };
    }
  })