// pages/Diary/water/water.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      // 每日饮水目标 (ml)
      dailyTarget: 2256,
      // 已饮用水量 (ml)
      drunkWater: 0,
      // 剩余需饮用水量 (ml)
      remainingWater: 2256,
      // 杯子中水位高度百分比 (0-100)
      waterHeight: 0,
      // 是否显示添加饮水弹窗
      showModal: false,
      // 输入的饮水量
      inputAmount: '',
      // 饮水记录列表
      waterRecords: [],
      // 今日日期
      todayDate: '',
      // 当前时间
      currentTime: '14:18'
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      this.initData();
      this.loadWaterData();
    },
  
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady() {
      this.drawProgressCircle();
    },
  
    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {
      // 每次显示页面时刷新数据
      this.loadWaterData();
    },
  
    /**
     * 初始化数据
     */
    initData() {
      const today = new Date();
      const todayStr = today.getFullYear() + '-' + 
                      String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                      String(today.getDate()).padStart(2, '0');
      
      this.setData({
        todayDate: todayStr
      });
    },
  
    /**
     * 加载饮水数据
     */
    loadWaterData() {
      try {
        const waterData = wx.getStorageSync('waterData_' + this.data.todayDate);
        if (waterData) {
          const drunkWater = waterData.drunkWater || 0;
          const remainingWater = Math.max(0, this.data.dailyTarget - drunkWater);
          const waterHeight = Math.min(100, (drunkWater / this.data.dailyTarget) * 100);
          
          // 如果有记录，更新当前时间为最新一条记录的时间
          const records = waterData.records || [];
          let currentTime = this.data.currentTime;
          if (records.length > 0) {
            currentTime = records[records.length - 1].time;
          }
          
          this.setData({
            drunkWater: drunkWater,
            remainingWater: remainingWater,
            waterHeight: waterHeight,
            waterRecords: records,
            currentTime: currentTime
          });
          
          // 重新绘制进度圆环
          this.drawProgressCircle();
        }
      } catch (error) {
        console.error('加载饮水数据失败:', error);
      }
    },
  
    /**
     * 保存饮水数据
     */
    saveWaterData() {
      try {
        const waterData = {
          drunkWater: this.data.drunkWater,
          records: this.data.waterRecords,
          date: this.data.todayDate
        };
        wx.setStorageSync('waterData_' + this.data.todayDate, waterData);
      } catch (error) {
        console.error('保存饮水数据失败:', error);
        wx.showToast({
          title: '保存失败',
          icon: 'error'
        });
      }
    },
  
    /**
     * 绘制圆形进度条
     */
    drawProgressCircle() {
      const ctx = wx.createCanvasContext('progressCanvas', this);
      const centerX = 50; // 画布中心X
      const centerY = 50; // 画布中心Y
      const radius = 35;  // 半径
      const progress = this.data.drunkWater / this.data.dailyTarget;
      
      // 清空画布
      ctx.clearRect(0, 0, 100, 100);
      
      // 绘制背景圆环
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.setStrokeStyle('#f0f0f0');
      ctx.setLineWidth(8);
      ctx.stroke();
      
      // 绘制进度圆环
      if (progress > 0) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * progress);
        ctx.setStrokeStyle('#4ECDC4');
        ctx.setLineWidth(8);
        ctx.setLineCap('round');
        ctx.stroke();
      }
      
      ctx.draw();
    },
  
    /**
     * 显示添加饮水弹窗
     */
    showAddWaterModal() {
      this.setData({
        showModal: true,
        inputAmount: ''
      });
    },
  
    /**
     * 隐藏弹窗
     */
    hideModal() {
      this.setData({
        showModal: false
      });
    },
  
    /**
     * 阻止事件冒泡
     */
    stopPropagation() {
      // 空函数，用于阻止事件冒泡
    },
  
    /**
     * 输入饮水量
     */
    onAmountInput(e) {
      this.setData({
        inputAmount: e.detail.value
      });
    },
  
    /**
     * 选择快捷饮水量
     */
    selectQuickAmount(e) {
      const amount = e.currentTarget.dataset.amount;
      this.setData({
        inputAmount: amount.toString()
      });
    },
  
    /**
     * 确认添加饮水记录
     */
    confirmAddWater() {
      const amount = parseInt(this.data.inputAmount);
      
      if (!amount || amount <= 0) {
        wx.showToast({
          title: '请输入有效的饮水量',
          icon: 'none'
        });
        return;
      }
      
      if (amount > 2000) {
        wx.showToast({
          title: '单次饮水量不能超过2000ml',
          icon: 'none'
        });
        return;
      }
      
      // 获取当前时间
      const now = new Date();
      const currentTime = now.getHours().toString().padStart(2, '0') + ':' + 
                         now.getMinutes().toString().padStart(2, '0');
      
      // 添加饮水记录
      const newRecord = {
        id: Date.now(),
        amount: amount,
        time: currentTime,
        timestamp: Date.now()
      };
      
      const newDrunkWater = this.data.drunkWater + amount;
      const newRemainingWater = Math.max(0, this.data.dailyTarget - newDrunkWater);
      const newWaterHeight = Math.min(100, (newDrunkWater / this.data.dailyTarget) * 100);
      
      // 更新数据
      this.setData({
        drunkWater: newDrunkWater,
        remainingWater: newRemainingWater,
        waterHeight: newWaterHeight,
        waterRecords: [...this.data.waterRecords, newRecord],
        showModal: false,
        inputAmount: '',
        currentTime: currentTime
      });
      
      // 保存数据
      this.saveWaterData();
      
      // 重新绘制进度圆环
      this.drawProgressCircle();
      
      // 显示成功提示
      wx.showToast({
        title: `已记录${amount}ml`,
        icon: 'success'
      });
      
      // 检查是否完成今日目标
      if (newDrunkWater >= this.data.dailyTarget) {
        setTimeout(() => {
          wx.showModal({
            title: '恭喜！',
            content: '您已完成今日饮水目标！继续保持哦～',
            showCancel: false,
            confirmText: '知道了'
          });
        }, 1000);
      }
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
     * 触摸开始
     */
    onTouchStart(e) {
      this.touchStartX = e.touches[0].clientX;
      this.touchStartY = e.touches[0].clientY;
      
      // 重置所有项的transition
      const records = this.data.waterRecords.map(item => ({
        ...item,
        transition: false
      }));
      this.setData({
        waterRecords: records
      });
    },
  
    /**
     * 触摸移动
     */
    onTouchMove(e) {
      const moveX = e.touches[0].clientX - this.touchStartX;
      const moveY = e.touches[0].clientY - this.touchStartY;
      const index = e.currentTarget.dataset.index;
      
      // 如果是水平滑动
      if (Math.abs(moveX) > Math.abs(moveY) && Math.abs(moveX) > 10) {
        const translateX = moveX < 0 ? Math.max(moveX, -100) : 0;
        
        const records = [...this.data.waterRecords];
        records[index] = {
          ...records[index],
          translateX: translateX,
          transition: false
        };
        
        this.setData({
          waterRecords: records
        });
      }
    },
  
    /**
     * 触摸结束
     */
    onTouchEnd(e) {
      const index = e.currentTarget.dataset.index;
      const record = this.data.waterRecords[index];
      
      if (!record) return;
      
      const records = [...this.data.waterRecords];
      
      // 如果滑动距离超过50rpx，则显示删除按钮，否则回弹
      if (record.translateX < -50) {
        records[index] = {
          ...records[index],
          translateX: -100,
          transition: true
        };
      } else {
        records[index] = {
          ...records[index],
          translateX: 0,
          transition: true
        };
      }
      
      this.setData({
        waterRecords: records
      });
    },
    
    /**
     * 删除记录
     */
    deleteRecord(e) {
      const { id, amount } = e.currentTarget.dataset;
      
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这条饮水记录吗？',
        success: (res) => {
          if (res.confirm) {
            // 找到要删除的记录索引
            const recordIndex = this.data.waterRecords.findIndex(record => record.id === id);
            if (recordIndex === -1) return;
            
            // 更新总饮水量和剩余饮水量
            const deletedAmount = parseInt(amount);
            const newDrunkWater = Math.max(0, this.data.drunkWater - deletedAmount);
            const newRemainingWater = Math.max(0, this.data.dailyTarget - newDrunkWater);
            const newWaterHeight = Math.min(100, (newDrunkWater / this.data.dailyTarget) * 100);
            
            // 更新记录列表，重置所有项的滑动状态
            const newRecords = [...this.data.waterRecords];
            newRecords.splice(recordIndex, 1);
            
            // 重置所有剩余记录的滑动状态
            const resetRecords = newRecords.map(item => ({
              ...item,
              translateX: 0,
              transition: false
            }));
            
            // 更新数据
            this.setData({
              waterRecords: resetRecords,
              drunkWater: newDrunkWater,
              remainingWater: newRemainingWater,
              waterHeight: newWaterHeight
            });
            
            // 保存数据
            this.saveWaterData();
            
            // 重新绘制进度圆环
            this.drawProgressCircle();
            
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
        }
      });
    },
  
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh() {
      this.loadWaterData();
      wx.stopPullDownRefresh();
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
      return {
        title: '我的饮水记录',
        path: '/pages/diary/water/water'
      };
    },
    
    /**
     * 跳转到更多饮水记录页面
     */
    goToMoreRecords() {
      wx.showToast({
        title: '功能开发中',
        icon: 'none'
      });
      // 后续可以添加跳转到详细记录页面的逻辑
      // wx.navigateTo({
      //   url: '/pages/diary/water/records/records',
      // });
    }
  })