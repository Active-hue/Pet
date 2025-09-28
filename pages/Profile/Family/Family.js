// pages/Profile/Family/Family.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    familyMembers: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadPetData();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 每次显示页面时重新加载宠物数据，以防有新添加的宠物
    this.loadPetData();
  },

  /**
   * 加载宠物数据并转换为家庭成员
   */
  loadPetData() {
    try {
      // 从本地存储获取宠物列表
      const petList = wx.getStorageSync('petList') || [];
      console.log('加载的宠物列表:', petList);
      
      // 将宠物数据转换为家庭成员数据
      const familyMembers = petList.map((pet, index) => ({
        id: pet.id || index + 1,
        petName: pet.name || '未命名宠物',
        avatar: pet.avatar || pet.avatarUrl || '', // 使用宠物头像
        coOwners: 1, // 共养家人默认为1
        friendGroups: 0 // 亲友团默认为0
      }));
      
      this.setData({
        familyMembers: familyMembers
      });
      
      console.log('转换后的家庭成员数据:', familyMembers);
    } catch (error) {
      console.error('加载宠物数据失败:', error);
      // 如果加载失败，设置空数组
      this.setData({
        familyMembers: []
      });
    }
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
   * 邀请亲友
   */
  inviteFriends() {
    wx.showToast({
      title: '邀请亲友功能开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 点击家庭成员卡片
   */
  onMemberTap(e) {
    const petId = e.currentTarget.dataset.petId;
    console.log('点击家庭成员，宠物ID:', petId);
    
    if (petId) {
      wx.navigateTo({
        url: `/pages/Profile/Family/MemberDetail/MemberDetail?petId=${petId}`
      });
    }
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