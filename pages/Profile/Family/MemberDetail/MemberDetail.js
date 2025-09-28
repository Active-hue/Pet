  // pages/Profile/Family/MemberDetail/MemberDetail.js
  Page({

    /**
     * 页面的初始数据
     */
    data: {
      petInfo: {
        id: '',
        name: 'hh',
        breed: '阿富汗猎犬',
        avatar: '',
        coOwners: 1,
        friendGroups: 0
      },
      ownerInfo: {
        name: '本本11118976',
        role: '金主',
        avatar: ''
      },
      stats: {
        addRecords: 2,
        completeReminders: 0
      },
      currentTab: 'coOwners' // 'coOwners' 或 'friendGroups'
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      console.log('MemberDetail页面加载，参数:', options);
      
      // 获取传递的宠物ID
      const petId = options.petId;
      if (petId) {
        this.loadPetDetail(petId);
      } else {
        // 如果没有传递petId，使用第一个宠物或默认值
        this.loadPetDetail(null);
      }
      
      // 加载用户信息
      this.loadUserInfo();
    },

    /**
     * 加载宠物详细信息
     */
    loadPetDetail(petId) {
      try {
        // 从本地存储获取宠物列表
        const petList = wx.getStorageSync('petList') || [];
        const pet = petList.find(p => p.id == petId) || petList[0]; // 如果找不到就用第一个
        
        if (pet) {
          const petName = pet.name || 'hh';
          this.setData({
            'petInfo.id': pet.id,
            'petInfo.name': petName,
            'petInfo.breed': pet.breed || '阿富汗猎犬',
            'petInfo.avatar': pet.avatar || pet.avatarUrl || '',
            'petInfo.coOwners': 1,
            'petInfo.friendGroups': 0
          });
          
          // 动态设置导航栏标题
          wx.setNavigationBarTitle({
            title: `${petName}的家`
          });
          
          // 加载统计数据
          this.loadStats(pet.id);
        }
      } catch (error) {
        console.error('加载宠物详情失败:', error);
        // 出错时设置默认标题
        wx.setNavigationBarTitle({
          title: 'hh的家'
        });
      }
    },

    /**
     * 加载用户信息
     */
    loadUserInfo() {
      try {
        const userProfile = wx.getStorageSync('userProfile') || {};
        this.setData({
          'ownerInfo.name': userProfile.username || '本本11118976',
          'ownerInfo.avatar': userProfile.avatarUrl || ''
        });
      } catch (error) {
        console.error('加载用户信息失败:', error);
      }
    },

    /**
     * 加载统计数据
     */
    loadStats(petId) {
      // 这里可以根据实际需求从本地存储或服务器获取统计数据
      // 暂时使用模拟数据
      this.setData({
        'stats.addRecords': 2,
        'stats.completeReminders': 0
      });
    },

    /**
     * 切换标签页
     */
    switchTab(e) {
      const tab = e.currentTarget.dataset.tab;
      this.setData({
        currentTab: tab
      });
    },

    /**
     * 邀请家人
     */
    inviteFamily() {
      wx.showToast({
        title: '邀请家人功能开发中',
        icon: 'none',
        duration: 2000
      });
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