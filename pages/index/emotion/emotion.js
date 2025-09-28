// pages/index/emotion/emotion.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 当前选中的宠物
    currentPet: null,
    currentPetIndex: 0,
    petList: [],
    
    // 固定显示7天数据
    timeRange: '7days',
    
    // 今日数据
    todayMood: '开心',
    todayMoodEmoji: '😄',
    todayActivity: 75, // 固定活跃度为75%
    
    // 趋势数据 (模拟数据) - 提高整体活跃度
    activityTrend: [75, 80, 92, 70, 85, 88, 82], // 7天活跃度
    chartPoints: [], // 折线图数据点
    chartLabels: [], // 图表标签
    lineSegments: [], // 连接线段
    moodDistribution: [
      { name: '开心', value: 40, color: '#FFD700', emoji: '😄' },
      { name: '平静', value: 35, color: '#87CEEB', emoji: '😌' },
      { name: '兴奋', value: 15, color: '#FF6347', emoji: '🤩' },
      { name: '疲惫', value: 10, color: '#DDA0DD', emoji: '😴' }
    ],
    
    // 详细记录
    records: [
      {
        id: 1,
        time: '10:20',
        activity: '玩耍',
        duration: '20分钟',
        mood: '开心',
        emoji: '😄',
        description: '在客厅追逐小球，表现得非常活跃'
      },
      {
        id: 2,
        time: '15:00',
        activity: '午休',
        duration: '1小时',
        mood: '平静',
        emoji: '😴',
        description: '在阳台晒太阳睡觉，看起来很安详'
      },
      {
        id: 3,
        time: '19:30',
        activity: '散步',
        duration: '30分钟',
        mood: '精力充沛',
        emoji: '🏃',
        description: '在公园里跑来跑去，遇到其他狗狗很兴奋'
      }
    ],
    
    // 智能建议
    suggestions: [
      {
        type: 'activity',
        title: '今天活动量偏少',
        content: '建议带它多散步20分钟，增加户外活动时间',
        icon: '🚶'
      },
      {
        type: 'nutrition',
        title: '注意营养补充',
        content: '今天运动量较大，记得补充水分和营养',
        icon: '🥤'
      }
    ],
    
    // 弹窗控制
    showAddRecord: false,
    
    // 新增记录表单
    newRecord: {
      time: '',
      activity: '',
      duration: '',
      mood: '开心',
      description: ''
    },
    
    // 活动类型选项
    activityOptions: ['玩耍', '散步', '进食', '睡觉', '训练', '洗澡', '其他'],
    moodOptions: [
      { name: '开心', emoji: '😄' },
      { name: '平静', emoji: '😌' },
      { name: '兴奋', emoji: '🤩' },
      { name: '疲惫', emoji: '😴' },
      { name: '焦虑', emoji: '😰' },
      { name: '生气', emoji: '😠' }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 获取传递过来的宠物索引
    const petIndex = options.petIndex ? parseInt(options.petIndex) : 0;
    this.setData({
      currentPetIndex: petIndex
    });
    
    this.loadPetData();
    this.initCurrentTime();
    this.generateChartData();
  },

  /**
   * 加载宠物数据
   */
  loadPetData() {
    const petList = wx.getStorageSync('petList') || [];
    if (petList.length === 0) {
      // 如果没有宠物，返回上一页
      wx.showModal({
        title: '提示',
        content: '请先添加宠物后再查看情绪与活跃度',
        showCancel: false,
        success: () => {
          wx.navigateBack();
        }
      });
      return;
    }
    
    // 确保索引在有效范围内
    let petIndex = this.data.currentPetIndex || 0;
    if (petIndex >= petList.length) {
      petIndex = 0;
    }
    
    this.setData({
      petList: petList,
      currentPetIndex: petIndex,
      currentPet: petList[petIndex]
    });
    
    console.log('🐾 情绪页面加载宠物数据:', {
      petIndex: petIndex,
      petName: petList[petIndex]?.name,
      totalPets: petList.length
    });
    
    // 加载宠物的情绪数据
    this.loadEmotionData();
  },

  /**
   * 加载情绪数据
   */
  loadEmotionData() {
    // 从本地存储获取数据
    const emotionData = wx.getStorageSync(`emotion_${this.data.currentPet.id}`) || {
      todayMood: '开心',
      todayActivity: 75, // 固定活跃度为75%
      records: this.data.records
    };
    
    // 為舊記錄添加日期（如果沒有的話）
    const records = (emotionData.records || this.data.records).map(record => {
      if (!record.date) {
        record.date = new Date().toDateString(); // 預設為今天
      }
      return record;
    });
    
    this.setData({
      todayMood: emotionData.todayMood,
      todayActivity: emotionData.todayActivity,
      records: records
    });
    
    // 重新計算今日統計
    this.updateTodayStats(records);
  },

  /**
   * 初始化当前时间
   */
  initCurrentTime() {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    this.setData({
      'newRecord.time': timeStr
    });
  },


  /**
   * 生成图表数据
   */
  generateChartData() {
    const { activityTrend, timeRange } = this.data;
    
    // 生成折线图数据点
    const chartPoints = activityTrend.map((value, index) => {
      const x = index * (100 / (activityTrend.length - 1)); // X座標百分比位置
      const y = value; // Y座標直接使用百分比值（CSS bottom 屬性）
      
      return {
        x: x,
        y: y,
        value: value
      };
    });
    
    // 生成连接线段
    const lineSegments = [];
    
    for (let i = 0; i < chartPoints.length - 1; i++) {
      const point1 = chartPoints[i];
      const point2 = chartPoints[i + 1];
      
      // 計算兩點之間的距離和角度
      const deltaX = point2.x - point1.x; // X方向差值（百分比）
      const deltaY = point2.y - point1.y; // Y方向差值（百分比）
      
      // 使用更直接的計算方式
      // 直接計算百分比距離，然後轉換為像素
      const deltaXPercent = Math.abs(deltaX);
      const deltaYPercent = Math.abs(deltaY);
      
      // 假設圖表寬度為螢幕寬度的80%，約600rpx
      // 高度為280rpx（根據CSS設定）
      const pixelPerPercentX = 6; // 每1%對應6rpx
      const pixelPerPercentY = 2.8; // 每1%對應2.8rpx
      
      const deltaXRpx = deltaX * pixelPerPercentX;
      const deltaYRpx = -deltaY * pixelPerPercentY; // 負號因為CSS座標向下為正
      
      const lengthRpx = Math.sqrt(deltaXRpx * deltaXRpx + deltaYRpx * deltaYRpx);
      const angle = Math.atan2(deltaYRpx, deltaXRpx) * (180 / Math.PI);
      
      // 調整線段長度，讓它剛好連接到下一個點
      const adjustedLength = lengthRpx + 3; // 只增加3rpx的固定長度
      
      lineSegments.push({
        x1: point1.x,
        y1: point1.y,
        x2: point2.x,
        y2: point2.y,
        lengthRpx: Math.round(adjustedLength),
        angle: Math.round(angle * 100) / 100, // 保留兩位小數
        originalLength: Math.round(lengthRpx) // 保存原始長度用於調試
      });
    }
    
    // 生成7天图表标签
    const chartLabels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    
    this.setData({
      chartPoints: chartPoints,
      chartLabels: chartLabels,
      lineSegments: lineSegments
    });
    
    console.log('原始數據:', activityTrend);
    console.log('圖表點:', chartPoints);
    console.log('線段數據:', lineSegments);
    
    // 詳細調試每條線段
    lineSegments.forEach((segment, index) => {
      console.log(`線段${index}: 從(${segment.x1}%, ${segment.y1}%) 到 (${segment.x2}%, ${segment.y2}%), 長度: ${segment.lengthRpx}rpx, 角度: ${segment.angle}°`);
    });
  },

  /**
   * 加载趋势数据
   */
  loadTrendData() {
    // 固定加载7天数据 - 提高活跃度数值
    const activityTrend = [75, 80, 92, 70, 85, 88, 82];
    
    this.setData({
      activityTrend: activityTrend
    });
    
    // 重新生成图表数据
    this.generateChartData();
  },


  /**
   * 显示添加记录弹窗
   */
  showAddRecordModal() {
    this.initCurrentTime();
    this.setData({
      showAddRecord: true
    });
  },

  /**
   * 关闭添加记录弹窗
   */
  closeAddRecordModal() {
    // 重置表單數據
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    this.setData({
      showAddRecord: false,
      newRecord: {
        time: timeStr, // 重置為當前時間
        activity: '',
        duration: '',
        mood: '开心',
        description: ''
      }
    });
  },

  /**
   * 阻止事件冒泡
   */
  stopPropagation() {
    // 空函數，用於阻止事件冒泡
  },

  /**
   * 表单输入处理
   */
  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    let value = e.detail.value;
    
    this.setData({
      [`newRecord.${field}`]: value
    });
  },

  /**
   * 時長輸入失去焦點時處理
   */
  onDurationBlur(e) {
    const value = e.detail.value;
    const formattedValue = this.formatDuration(value);
    
    this.setData({
      'newRecord.duration': formattedValue
    });
  },

  /**
   * 格式化时长输入
   */
  formatDuration(input) {
    if (!input) return '';
    
    // 如果已经包含单位，直接返回
    if (input.includes('分钟') || input.includes('小时') || input.includes('秒')) {
      return input;
    }
    
    // 提取数字
    const numbers = input.replace(/[^\d]/g, '');
    
    if (numbers === '') return input;
    
    // 如果输入的是纯数字，自动添加"分钟"
    if (/^\d+$/.test(input.trim())) {
      return numbers + '分钟';
    }
    
    // 如果包含数字但还有其他字符，保持原样
    return input;
  },

  /**
   * 选择活动类型
   */
  onActivitySelect(e) {
    const activity = e.currentTarget.dataset.activity;
    this.setData({
      'newRecord.activity': activity
    });
  },

  /**
   * 选择情绪
   */
  onMoodSelect(e) {
    const mood = e.currentTarget.dataset.mood;
    this.setData({
      'newRecord.mood': mood
    });
  },

  /**
   * 保存记录
   */
  saveRecord() {
    const { newRecord } = this.data;
    
    // 驗證必填字段
    if (!newRecord.activity) {
      wx.showToast({
        title: '请选择活动类型',
        icon: 'none'
      });
      return;
    }
    
    if (!newRecord.time) {
      wx.showToast({
        title: '请选择时间',
        icon: 'none'
      });
      return;
    }
    
    // 驗證時間格式
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(newRecord.time)) {
      wx.showToast({
        title: '时间格式不正确',
        icon: 'none'
      });
      return;
    }
    
    // 創建新記錄
    const record = {
      id: Date.now(),
      time: newRecord.time,
      activity: newRecord.activity,
      duration: newRecord.duration || '未知',
      mood: newRecord.mood,
      emoji: this.data.moodOptions.find(m => m.name === newRecord.mood)?.emoji || '😄',
      description: newRecord.description || `进行了${newRecord.activity}活动`,
      date: new Date().toDateString() // 添加日期用於過濾今日記錄
    };
    
    const updatedRecords = [record, ...this.data.records];
    
    // 限制記錄數量，只保留最近50條記錄
    const limitedRecords = updatedRecords.slice(0, 50);
    
    // 更新今日情緒和活躍度
    this.updateTodayStats(limitedRecords);
    
    this.setData({
      records: limitedRecords
    });
    
    // 保存到本地存储
    this.saveEmotionData();
    
    // 通知其他页面数据已更新
    wx.setStorageSync('activityDataUpdated', Date.now());
    
    this.closeAddRecordModal();
    
    wx.showToast({
      title: '记录已保存',
      icon: 'success'
    });
  },

  /**
   * 更新今日統計數據
   */
  updateTodayStats(records) {
    const today = new Date().toDateString();
    const todayRecords = records.filter(record => record.date === today);
    
    if (todayRecords.length > 0) {
      // 更新今日情緒（使用最新的記錄）
      const latestRecord = todayRecords[0];
      const moodEmoji = this.data.moodOptions.find(m => m.name === latestRecord.mood)?.emoji || '😄';
      
      // 固定活跃度为75%，不再动态计算
      this.setData({
        todayMood: latestRecord.mood,
        todayMoodEmoji: moodEmoji,
        todayActivity: 75  // 固定为75%
      });
    }
  },

  /**
   * 获取宠物基础活跃度（每个宠物不同）
   */
  getPetBaseActivity(mood) {
    const pet = this.data.currentPet;
    if (!pet) return 50;
    
    // 根据宠物名字生成基础活跃度（40-60之间）
    let baseActivity = 40;
    const nameHash = this.hashString(pet.name || '默认');
    baseActivity += (nameHash % 21); // 0-20的随机值
    
    // 根据情绪调整基础活跃度
    const moodBonus = {
      '开心': 10,
      '兴奋': 15,
      '平静': 5,
      '疲惫': -5,
      '焦虑': 0,
      '生气': -3
    };
    
    baseActivity += (moodBonus[mood] || 0);
    
    // 确保在合理范围内
    return Math.max(35, Math.min(65, baseActivity));
  },

  /**
   * 简单字符串哈希函数
   */
  hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 转换为32位整数
    }
    return Math.abs(hash);
  },

  /**
   * 保存情绪数据
   */
  saveEmotionData() {
    const emotionData = {
      todayMood: this.data.todayMood,
      todayActivity: this.data.todayActivity,
      records: this.data.records,
      lastUpdate: new Date().toISOString()
    };
    
    wx.setStorageSync(`emotion_${this.data.currentPet.id}`, emotionData);
    
    // 强制设置一个全局的最新活跃度
    wx.setStorageSync('latestActivity', {
      activity: this.data.todayActivity,
      petId: this.data.currentPet.id,
      timestamp: Date.now()
    });
    
    console.log('💾 保存活跃度数据:', this.data.todayActivity);
  },

  /**
   * 分享功能
   */
  shareReport() {
    wx.showToast({
      title: '分享功能开发中',
      icon: 'none'
    });
  },

  /**
   * 设置提醒
   */
  setReminder() {
    wx.showToast({
      title: '提醒设置功能开发中',
      icon: 'none'
    });
  },

  /**
   * 切换到上一只宠物
   */
  switchToPreviousPet() {
    const petList = this.data.petList;
    if (petList.length <= 1) return;
    
    let newIndex = this.data.currentPetIndex - 1;
    if (newIndex < 0) {
      newIndex = petList.length - 1;
    }
    
    this.switchToPet(newIndex);
  },

  /**
   * 切换到下一只宠物
   */
  switchToNextPet() {
    const petList = this.data.petList;
    if (petList.length <= 1) return;
    
    let newIndex = this.data.currentPetIndex + 1;
    if (newIndex >= petList.length) {
      newIndex = 0;
    }
    
    this.switchToPet(newIndex);
  },

  /**
   * 切换到指定宠物
   */
  switchToPet(petIndex) {
    const petList = this.data.petList;
    if (petIndex < 0 || petIndex >= petList.length) return;
    
    this.setData({
      currentPetIndex: petIndex,
      currentPet: petList[petIndex]
    });
    
    console.log('🔄 切换宠物到:', {
      petIndex: petIndex,
      petName: petList[petIndex]?.name
    });
    
    // 重新加载该宠物的情绪数据
    this.loadEmotionData();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 重新加载数据
    this.loadPetData();
  }
});