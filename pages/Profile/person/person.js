// pages/Profile/person/person.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0', // 默认头像，使用Profile页面相同的头像
      nickname: '本本11118976',
      location: ''
    },
    followedPets: [] // 关注的宠物列表
  },

  /**
   * 编辑资料
   */
  onEditProfile() {
    wx.navigateTo({
      url: '/pages/Profile/person/edit/edit'
    });
  },

  /**
   * 查看关注的宠物
   */
  onViewFollowedPets() {
    wx.navigateTo({
      url: '/pages/Profile/FollowedPets/FollowedPets'
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadUserInfo();
    this.loadFollowedPets();
  },

  /**
   * 加载用户信息
   */
  loadUserInfo() {
    // 从Profile页面的存储获取用户信息
    const userProfile = wx.getStorageSync('userProfile');
    if (userProfile) {
      this.setData({
        'userInfo.avatar': userProfile.avatarUrl || 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0',
        'userInfo.nickname': userProfile.username || '本本11118976',
        'userInfo.location': userProfile.location || ''
      });
    }
  },

  /**
   * 加载关注的宠物列表
   */
  loadFollowedPets() {
    // 这里应该从服务器获取关注的宠物数据
    // 暂时使用模拟数据
    this.setData({
      followedPets: []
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
    // 每次显示页面时重新加载用户信息，确保与Profile页面同步
    this.loadUserInfo();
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