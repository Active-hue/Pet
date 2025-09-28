// pages/Profile/Remind/creat/creat.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      // 日常事项
      dailyItems: [
        { id: 1, name: '称体重', icon: 'icon-chongwu' },
        { id: 2, name: '喂干粮', icon: 'icon-meishi' },
        { id: 3, name: '喂罐头', icon: 'icon-PetBox' },
        { id: 4, name: '喂零食', icon: 'icon-wanju' },
        { id: 5, name: '喂冻干', icon: 'icon-meishi' },
        { id: 6, name: '喂保健品', icon: 'icon-weiyao' },
        { id: 7, name: '喂水', icon: 'icon-jiankangqingjie' },
        { id: 8, name: '铲屎', icon: 'icon-jiazhengqingjie' }
      ],
      // 健康事项
      healthItems: [
        { id: 9, name: '体外驱虫', icon: 'icon-quchong' },
        { id: 10, name: '体内驱虫', icon: 'icon-xiaodu' },
        { id: 11, name: '体内外同驱', icon: 'icon-zizhu-xiaodu' },
        { id: 12, name: '抗体检测', icon: 'icon-hesuanhekangtijiancechaxun-01' },
        { id: 13, name: '狂犬疫苗', icon: 'icon-a-yongyaolan' },
        { id: 14, name: '传染病疫苗', icon: 'icon-a-yongyaolan' },
        { id: 15, name: '体检', icon: 'icon-tijianbaogao' },
        { id: 16, name: '看病/复诊', icon: 'icon-chakanbingli' },
        { id: 17, name: '用药', icon: 'icon-zhuyuanxiyao' },
        { id: 18, name: '打针', icon: 'icon-a-yichang3' },
        { id: 19, name: '手术', icon: 'icon-yiliao_shoushuzhong' }
      ],
      // 洗护事项
      careItems: [
        { id: 20, name: '洗澡', icon: 'icon-xishouye' },
        { id: 21, name: '剪指甲', icon: 'icon-bianji' },
        { id: 22, name: '刷牙', icon: 'icon-jiankangqingjie' },
        { id: 23, name: '清洁耳朵', icon: 'icon-maoshapenqingjie' },
        { id: 24, name: '梳毛', icon: 'icon-maoshakabeifen' },
        { id: 25, name: '美容', icon: 'icon-zhuyuanpeihu' }
      ]
    },
  
    /**
     * 选择提醒事项
     */
    selectReminder(e) {
      const item = e.currentTarget.dataset.item;
      console.log('选择的提醒事项:', item);
      
      // 这里可以跳转到设置具体提醒时间的页面
      // 或者直接在当前页面显示时间设置
      wx.showModal({
        title: '设置提醒',
        content: `您选择了"${item.name}"提醒，是否继续设置提醒时间？`,
        success: (res) => {
          if (res.confirm) {
            // 可以跳转到时间设置页面或显示时间选择器
            this.showTimePicker(item);
          }
        }
      });
    },
  
    /**
     * 显示时间选择器
     */
    showTimePicker(item) {
      wx.showToast({
        title: '时间设置功能开发中',
        icon: 'none',
        duration: 2000
      });
    },
  
    /**
     * 添加自定义提醒
     */
    addCustomReminder() {
      wx.navigateTo({
        url: '/pages/Profile/Remind/creat/customize/customize'
      });
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
  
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