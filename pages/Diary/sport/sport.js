Page({
    data: {
      dailyTarget: 60, // 每日运动目标（分钟）
      doneSport: 0, // 已完成运动（分钟）
      doneCalories: 0, // 已消耗热量（千卡）
      remainingSport: 60, // 剩余需要运动（分钟）
      sportHeight: 0, // 运动进度百分比
      showModal: false, // 是否显示添加运动模态框
      inputTime: '', // 输入的运动时间
      calculatedCalories: 0, // 计算的热量消耗
      sportRecords: [], // 运动记录数组
      todayDate: '', // 今日日期
      currentTime: '', // 当前时间
      currentWeekday: 'WEDNESDAY', // 当前星期几（英文）
      showFixedBtn: true, // 控制固定按钮显示
      caloriePerMinute: 6.78 // 每分钟消耗热量（407千卡/60分钟 ≈ 6.78千卡/分钟）
    },
  
    onLoad: function () {
      this.initData();
    },
  
    onReady: function () {
      this.drawProgressCircle();
      this.drawWaveChart();
    },
  
    onShow: function () {
      // 更新当前星期几，确保实时准确
      const today = new Date();
      const weekdays = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
      const currentWeekday = weekdays[today.getDay()];
      
      this.setData({
        currentWeekday: currentWeekday,
        showFixedBtn: true // 页面显示时显示固定按钮
      });
      
      this.loadSportData();
    },
  
    onHide: function () {
      // 页面隐藏时隐藏固定按钮，防止在其他页面显示
      this.setData({
        showFixedBtn: false
      });
    },
  
    // 初始化数据
    initData() {
      const today = new Date();
      const todayStr = today.getFullYear() + '-' + 
                      String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                      String(today.getDate()).padStart(2, '0');
      
      const currentTime = today.getHours().toString().padStart(2, '0') + ':' + 
                         today.getMinutes().toString().padStart(2, '0');
      
      // 获取当前星期几
      const weekdays = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
      const currentWeekday = weekdays[today.getDay()];
      
      this.setData({
        todayDate: todayStr,
        currentTime: currentTime,
        currentWeekday: currentWeekday
      });
      
      this.loadSportData();
    },
  
    // 加载运动数据
    loadSportData() {
      try {
        const sportData = wx.getStorageSync('sportData_' + this.data.todayDate);
        if (sportData) {
          const doneSport = sportData.doneSport || 0;
          const doneCalories = sportData.doneCalories || 0;
          const remainingSport = Math.max(0, this.data.dailyTarget - doneSport);
          const sportHeight = Math.min(100, (doneSport / this.data.dailyTarget) * 100);
          const records = sportData.records || [];
          
          this.setData({
            doneSport: doneSport,
            doneCalories: doneCalories,
            remainingSport: remainingSport,
            sportHeight: sportHeight,
            sportRecords: records
          });
        } else {
          // 初始化数据
          this.setData({
            doneSport: 0,
            doneCalories: 0,
            remainingSport: this.data.dailyTarget,
            sportHeight: 0,
            sportRecords: []
          });
        }
        
        // 重新绘制进度圆环
        this.drawProgressCircle();
      } catch (error) {
        console.error('加载运动数据失败:', error);
      }
    },
  
    // 保存运动数据
    saveSportData() {
      try {
        const sportData = {
          doneSport: this.data.doneSport,
          doneCalories: this.data.doneCalories,
          records: this.data.sportRecords,
          date: this.data.todayDate
        };
        wx.setStorageSync('sportData_' + this.data.todayDate, sportData);
      } catch (error) {
        console.error('保存运动数据失败:', error);
        wx.showToast({
          title: '保存失败',
          icon: 'error'
        });
      }
    },
  
    // 绘制进度圆环
    drawProgressCircle() {
      const ctx = wx.createCanvasContext('progressCanvas', this);
      const centerX = 75; // 圆心X坐标
      const centerY = 75; // 圆心Y坐标
      const radius = 60; // 半径
      const lineWidth = 8; // 线条宽度
  
      // 清除画布
      ctx.clearRect(0, 0, 150, 150);
  
      // 绘制背景圆环
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.setStrokeStyle('#E5E5E5');
      ctx.setLineWidth(lineWidth);
      ctx.stroke();
  
      // 绘制进度圆环
      const progress = this.data.sportHeight / 100;
      const startAngle = -Math.PI / 2; // 从顶部开始
      const endAngle = startAngle + 2 * Math.PI * progress;
  
      if (progress > 0) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.setStrokeStyle('#4ECDC4');
        ctx.setLineWidth(lineWidth);
        ctx.setLineCap('round');
        ctx.stroke();
      }
  
      ctx.draw();
    },
  
    // 绘制波浪图表
    drawWaveChart() {
      const ctx = wx.createCanvasContext('waveCanvas', this);
      const canvasWidth = 520; // 画布宽度（rpx转换后）
      const canvasHeight = 220; // 画布高度（rpx转换后）
      
      // 清除画布
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      
      // 绘制橙色波浪线
      ctx.beginPath();
      ctx.moveTo(180, 120);
      
      // 贝塞尔曲线创建波浪效果
      ctx.bezierCurveTo(250, 80, 320, 160, 390, 130);
      ctx.bezierCurveTo(430, 115, 470, 140, 500, 125);
      
      ctx.setStrokeStyle('#4ECDC4');
      ctx.setLineWidth(4);
      ctx.stroke();
      
      // 绘制绿色波浪线
      ctx.beginPath();
      ctx.moveTo(180, 140);
      
      ctx.bezierCurveTo(240, 100, 300, 180, 370, 150);
      ctx.bezierCurveTo(410, 135, 450, 160, 480, 145);
      ctx.bezierCurveTo(490, 140, 500, 135, 510, 130);
      
      ctx.setStrokeStyle('#4ECDC4');
      ctx.setLineWidth(4);
      ctx.stroke();
      
      ctx.draw();
    },
  
    // 显示添加运动模态框
    showAddSportModal() {
      this.setData({
        showModal: true,
        inputTime: '',
        calculatedCalories: 0
      });
    },
  
    // 隐藏模态框
    hideModal() {
      this.setData({
        showModal: false,
        inputTime: '',
        calculatedCalories: 0
      });
    },
  
    // 阻止事件冒泡
    stopPropagation() {
      // 空函数，用于阻止事件冒泡
    },
  
    // 输入时间
    onTimeInput(e) {
      const time = parseFloat(e.detail.value) || 0;
      const calories = Math.round(time * this.data.caloriePerMinute * 10) / 10; // 保留1位小数
      this.setData({
        inputTime: e.detail.value,
        calculatedCalories: calories
      });
    },
  
    // 快速选择时间
    selectQuickTime(e) {
      const time = e.currentTarget.dataset.time;
      const calories = Math.round(time * this.data.caloriePerMinute * 10) / 10; // 保留1位小数
      this.setData({
        inputTime: time,
        calculatedCalories: calories
      });
    },
  
    // 确认添加运动
    confirmAddSport() {
      const exerciseTime = parseFloat(this.data.inputTime);
      
      if (!exerciseTime || exerciseTime <= 0) {
        wx.showToast({
          title: '请输入有效的运动时间',
          icon: 'none'
        });
        return;
      }
      
      if (exerciseTime > 300) {
        wx.showToast({
          title: '单次运动时间不能超过300分钟',
          icon: 'none'
        });
        return;
      }
      
      // 计算消耗的热量
      const calories = Math.round(exerciseTime * this.data.caloriePerMinute * 10) / 10;
      
      // 获取当前时间
      const now = new Date();
      const currentTime = now.getHours().toString().padStart(2, '0') + ':' + 
                         now.getMinutes().toString().padStart(2, '0');
      
      // 添加运动记录
      const newRecord = {
        id: Date.now(),
        exerciseTime: exerciseTime,
        calories: calories,
        time: currentTime,
        timestamp: Date.now()
      };
      
      const newDoneSport = this.data.doneSport + exerciseTime;
      const newDoneCalories = this.data.doneCalories + calories;
      const newRemainingSport = Math.max(0, this.data.dailyTarget - newDoneSport);
      const newSportHeight = Math.min(100, (newDoneSport / this.data.dailyTarget) * 100);
      
      // 更新数据
      this.setData({
        doneSport: newDoneSport,
        doneCalories: newDoneCalories,
        remainingSport: newRemainingSport,
        sportHeight: newSportHeight,
        sportRecords: [...this.data.sportRecords, newRecord],
        showModal: false,
        inputTime: '',
        calculatedCalories: 0,
        currentTime: currentTime
      });
      
      // 保存数据
      this.saveSportData();
      
      // 重新绘制进度圆环
      this.drawProgressCircle();
      
      // 显示成功提示
      wx.showToast({
        title: `已记录${exerciseTime}分钟，消耗${calories}千卡`,
        icon: 'success'
      });
    },
  
    // 跳转到更多记录页面
    goToMoreRecords() {
      wx.showToast({
        title: '功能开发中',
        icon: 'none'
      });
    },
  
    // 触摸开始
    onTouchStart(e) {
      this.touchStartX = e.touches[0].clientX;
      this.touchStartY = e.touches[0].clientY;
      const records = this.data.sportRecords.map(item => ({
        ...item,
        transition: false
      }));
      this.setData({ sportRecords: records });
    },
  
    // 触摸移动
    onTouchMove(e) {
      const moveX = e.touches[0].clientX - this.touchStartX;
      const moveY = e.touches[0].clientY - this.touchStartY;
      const index = e.currentTarget.dataset.index;
      
      if (Math.abs(moveX) > Math.abs(moveY) && Math.abs(moveX) > 10) {
        const translateX = moveX < 0 ? Math.max(moveX, -100) : 0;
        const records = [...this.data.sportRecords];
        records[index] = { ...records[index], translateX: translateX, transition: false };
        this.setData({ sportRecords: records });
      }
    },
  
    // 触摸结束
    onTouchEnd(e) {
      const index = e.currentTarget.dataset.index;
      const record = this.data.sportRecords[index];
      if (!record) return;
      
      const records = [...this.data.sportRecords];
      if (record.translateX < -50) {
        records[index] = { ...records[index], translateX: -100, transition: true };
      } else {
        records[index] = { ...records[index], translateX: 0, transition: true };
      }
      this.setData({ sportRecords: records });
    },
  
    // 删除记录
    deleteRecord(e) {
      const { id, time, calories } = e.currentTarget.dataset;
      
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这条运动记录吗？',
        success: (res) => {
          if (res.confirm) {
            const recordIndex = this.data.sportRecords.findIndex(record => record.id === id);
            if (recordIndex === -1) return;
            
            const deletedTime = parseFloat(time);
            const deletedCalories = parseFloat(calories);
            const newDoneSport = Math.max(0, this.data.doneSport - deletedTime);
            const newDoneCalories = Math.max(0, this.data.doneCalories - deletedCalories);
            const newRemainingSport = Math.max(0, this.data.dailyTarget - newDoneSport);
            const newSportHeight = Math.min(100, (newDoneSport / this.data.dailyTarget) * 100);
            
            const newRecords = [...this.data.sportRecords];
            newRecords.splice(recordIndex, 1);
            
            const resetRecords = newRecords.map(item => ({ ...item, translateX: 0, transition: false }));
            
            this.setData({
              sportRecords: resetRecords,
              doneSport: newDoneSport,
              doneCalories: newDoneCalories,
              remainingSport: newRemainingSport,
              sportHeight: newSportHeight
            });
            
            this.saveSportData();
            this.drawProgressCircle();
            
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
        }
      });
    },
  
    // 图片加载成功回调
    onChartImageLoad(e) {
      console.log('运动图表加载成功', e.detail);
    },
  
    // 图片加载失败回调
    onChartImageError(e) {
      console.error('运动图表加载失败', e.detail);
      wx.showToast({
        title: '图表加载失败',
        icon: 'none'
      });
    }
  });