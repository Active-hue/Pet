// pages/Profile/Remind/Remind.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      reminderList: [], // 提醒列表
      hasReminders: false // 是否有提醒
    },

    /**
     * 加载提醒列表
     */
    loadReminderList() {
      try {
        const reminderList = wx.getStorageSync('reminderList') || [];
        console.log('加载的提醒列表:', reminderList);
        
        this.setData({
          reminderList: reminderList,
          hasReminders: reminderList.length > 0
        });
      } catch (error) {
        console.error('加载提醒列表失败:', error);
        this.setData({
          reminderList: [],
          hasReminders: false
        });
      }
    },

    /**
     * 删除提醒
     */
    deleteReminder(e) {
      const reminderId = e.currentTarget.dataset.id;
      
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这个提醒吗？',
        success: (res) => {
          if (res.confirm) {
            try {
              // 从列表中移除指定提醒
              const updatedList = this.data.reminderList.filter(item => item.id !== reminderId);
              
              // 保存到本地存储
              wx.setStorageSync('reminderList', updatedList);
              
              // 更新页面数据
              this.setData({
                reminderList: updatedList,
                hasReminders: updatedList.length > 0
              });
              
              wx.showToast({
                title: '删除成功',
                icon: 'success'
              });
            } catch (error) {
              console.error('删除提醒失败:', error);
              wx.showToast({
                title: '删除失败',
                icon: 'none'
              });
            }
          }
        }
      });
    },

    /**
     * 编辑提醒
     */
    editReminder(e) {
      const reminderId = e.currentTarget.dataset.id;
      // 可以跳转到编辑页面，传递提醒ID
      wx.navigateTo({
        url: `/pages/Profile/Remind/creat/customize/customize?editId=${reminderId}`
      });
    },

    /**
     * 添加提醒
     */
    addReminder() {
      // 跳转到创建提醒页面
      wx.navigateTo({
        url: '/pages/Profile/Remind/creat/creat'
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
      // 每次显示页面时加载提醒列表
      this.loadReminderList();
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