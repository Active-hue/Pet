Page({
    data: {
      records: [],
      weight: 0, // 最新体重，初始为0
      weightInit: 0, // 初始体重（从宠物数据读取）
      weightTarget: 0, // 目标体重（从宠物数据读取）
      percent: 0, // 进度百分比
      showWeightPicker: false,
      pickerType: "init", // 'init' or 'target'
      pickerValue: 0,
      rulerMin: 0,
      rulerMax: 50,
      rulerStep: 0.1,
      rulerList: [],
      rulerScrollLeft: 0,
      rulerMinWidth: 0,
      petList: [], // 宠物列表
      currentPetIndex: 0, // 当前选中的宠物索引
      
      // 从add页面复制的体重弹窗相关数据
      selectedWeight: "0.0", // 当前选中的体重
      rulerNumbers: [], // 刻度尺数字
      scrollLeft: 0, // 刻度尺滚动位置
      petWeight: 0.0, // 保存的宠物体重
      isSelectingTargetWeight: false, // 是否正在选择目标体重
      
      // 饮水相关数据
      dailyTarget: 2256, // 每日饮水目标
      drunkWater: 0, // 已饮用水量
      remainingWater: 2256, // 剩余需饮用水量
      waterHeight: 0, // 小水杯的水位高度百分比
      todayDate: '', // 今日日期
      
      // 运动相关数据
      caloriesDailyTarget: 1000, // 每日热量消耗目标（千卡）
      doneCalories: 0, // 已消耗热量（千卡）
      remainingCalories: 1000 // 剩余需要消耗热量（千卡）
    },
  
    onLoad: function () {
      this.loadPetData(); // 加载宠物数据
      this.getRecords();
      this.initRuler();
      this.generateRulerNumbers(); // 添加刻度尺数字生成
      this.initWaterData(); // 初始化饮水数据
      this.initSportData(); // 初始化运动数据
      
      // 设置自定义tabBar选中状态
      if (typeof this.getTabBar === 'function' && this.getTabBar()) {
        this.getTabBar().setData({
          selected: 2 // 设置选中项，2为记录页
        });
      }
    },
  
    onShow: function () {
      // 确保TabBar状态正确
      this.ensureTabBarState();
      
      // 页面显示时重新加载宠物数据，确保数据最新
      this.loadPetData();
      // 重新计算进度
      this.calculateWeightProgress();
      // 重新加载饮水数据
      this.loadWaterData();
      // 重新加载运动数据
      this.loadSportData();
    },
  
    // 加载宠物数据
    loadPetData: function () {
      const petList = wx.getStorageSync('petList') || [];
      
      if (petList.length > 0) {
        // 有宠物时，使用第一个宠物的数据（或者可以根据需要选择特定宠物）
        const currentPet = petList[this.data.currentPetIndex] || petList[0];
        
        const weightInit = parseFloat(currentPet.weight) || 0;
        const weightTarget = parseFloat(currentPet.targetWeight) || 0;
        const weight = 0; // 最新体重初始为0，可以后续通过记录更新
        
        // 计算进度百分比（使用新的计算方法）
        const percent = this.calculateProgressPercent(weightInit, weight, weightTarget);
        
        this.setData({
          petList: petList,
          weightInit: weightInit,
          weightTarget: weightTarget,
          weight: weight,
          percent: percent
        });
      } else {
        // 没有宠物时，重置为0
        this.setData({
          petList: [],
          weightInit: 0,
          weightTarget: 0,
          weight: 0,
          percent: 0
        });
      }
    },
  
    getRecords: function () {
      // TODO: 获取订单记录数据
      console.log("获取记录数据...");
    },
  
    /**
     * 初始化刻度尺数据
     */
    initRuler() {
      const { rulerMin, rulerMax, rulerStep } = this.data;
      const rulerList = [];
  
      // 计算总刻度数量
      const totalSteps = Math.round(
        ((rulerMax - rulerMin) / rulerStep).toFixed(5)
      );
  
      // 遍历生成刻度数据
      for (let i = 0; i <= totalSteps; i++) {
        // 计算当前刻度值，保留一位小数并转为数字
        const value = parseFloat((rulerMin + i * rulerStep).toFixed(1));
        // 主刻度：每隔10个短刻度（即每隔1.0kg）
        const isMajor = i % 10 === 0;
        rulerList.push({
          value: value.toFixed(1),
          isMajor: isMajor,
          showNumber: isMajor, // 只有主刻度显示数值
        });
      }
  
      // 计算刻度尺的总宽度
      const screenWidth = wx.getSystemInfoSync().windowWidth;
      const screenWidthRpx = (screenWidth * 750) / wx.getSystemInfoSync().windowWidth;
      const paddingWidthRpx = screenWidthRpx / 2;
      const totalTicks = rulerList.length;
      const rulerTotalScrollWidth = totalTicks * 16 + paddingWidthRpx * 2;
  
      this.setData({
        rulerList: rulerList,
        rulerMinWidth: rulerTotalScrollWidth,
      });
  
      setTimeout(() => {
        this.scrollToValue(this.data.pickerValue);
      }, 100);
    },
  
    /**
     * 滚动到指定体重值
     * @param {number} value - 目标体重值
     */
    scrollToValue: function (value) {
      const { rulerMin, rulerStep, rulerMinWidth } = this.data;
      const screenWidth = wx.getSystemInfoSync().windowWidth; // px
      const rpx2px = screenWidth / 750;
      const tickWidthPx = 16 * rpx2px;
      
      // 修正：根据实际测试调整偏移值
      // 指针在0公斤但显示0.4公斤，需要向右偏移4个刻度
      const offsetCorrection = 4 * tickWidthPx;
  
      // 计算目标值对应的刻度索引
      const index = (parseFloat(value) - rulerMin) / rulerStep;
      
      // 计算滚动距离，并应用修正值
      const scrollDistance = index * tickWidthPx + offsetCorrection;
      
      // 限制滚动范围
      const maxScrollLeft = rulerMinWidth * rpx2px - screenWidth;
      const finalScrollLeft = Math.max(0, Math.min(scrollDistance, maxScrollLeft));
  
      this.setData({
        rulerScrollLeft: finalScrollLeft,
      });
    },
  
    /**
     * 刻度尺滚动事件
     * @param {Object} e - 事件对象
     */
    onRulerScroll(e) {
      const { rulerMin, rulerStep } = this.data;
      const screenWidth = wx.getSystemInfoSync().windowWidth; // px
      const rpx2px = screenWidth / 750;
      const tickWidthPx = 16 * rpx2px; // 每个刻度的宽度（px）
      const scrollLeft = e.detail.scrollLeft;
      
      // 修正：与scrollToValue中的偏移保持一致
      const offsetCorrection = 4 * tickWidthPx;
  
      // 计算刻度索引，考虑偏移修正
      // (scrollLeft - offsetCorrection) 抵消了设置时的偏移
      const exactIndex = (scrollLeft - offsetCorrection) / tickWidthPx;
      const nearestIndex = Math.round(Math.max(0, exactIndex));
      
      // 根据索引计算实际的体重值
      const selectedWeight = rulerMin + nearestIndex * rulerStep;
      const formattedWeight = Math.max(rulerMin, Math.min(this.data.rulerMax, selectedWeight)).toFixed(1);
  
      this.setData({ pickerValue: formattedWeight });
    },
  
    // 显示当前体重选择器
    showCurrentWeightPicker() {
      const currentWeight = parseFloat(this.data.weight) || 0;
      this.setData({
        showWeightPicker: true,
        selectedWeight: currentWeight.toFixed(1),
        isSelectingTargetWeight: false // 标记当前选择的是最新体重
      });
      
      // 滚动到当前体重值的位置
      setTimeout(() => {
        this.scrollToWeightValue(currentWeight);
      }, 100);
    },
  
    onEditWeight(e) {
      const type = e.currentTarget.dataset.type;
      
      // 只允许编辑目标体重
      if (type !== "target") {
        return;
      }
      
      // 调用新的目标体重选择器
      this.showTargetWeightPicker();
    },
  
    onSaveWeight() {
      // 只处理目标体重的保存
      if (this.data.pickerType === "target") {
        this.setData({ weightTarget: Number(this.data.pickerValue) });
        
        // 保存目标体重到本地存储
        this.saveTargetWeightToStorage(Number(this.data.pickerValue));
      }
      
      this.setData({ showWeightPicker: false });
      console.log(`保存目标体重: ${this.data.pickerValue} 公斤`);
    },
  
    // 保存目标体重到本地存储
    saveTargetWeightToStorage(targetWeight) {
      const petList = wx.getStorageSync('petList') || [];
      if (petList.length > 0) {
        const currentPetIndex = this.data.currentPetIndex;
        const currentPet = petList[currentPetIndex] || petList[0];
        
        // 更新目标体重
        currentPet.targetWeight = targetWeight;
        
        // 保存回本地存储
        wx.setStorageSync('petList', petList);
        
        console.log('目标体重已保存到本地存储');
      }
    },
  
    // 保存最新体重到本地存储
    saveCurrentWeightToStorage(currentWeight) {
      const petList = wx.getStorageSync('petList') || [];
      if (petList.length > 0) {
        const currentPetIndex = this.data.currentPetIndex;
        const currentPet = petList[currentPetIndex] || petList[0];
        
        // 更新当前体重（可以存储在weight字段中）
        currentPet.currentWeight = currentWeight;
        
        // 保存回本地存储
        wx.setStorageSync('petList', petList);
        
        console.log('最新体重已保存到本地存储');
      }
    },
  
    onClosePicker() {
      this.setData({ showWeightPicker: false });
    },
  
  
    // 计算体重进度百分比
    calculateProgressPercent(weightInit, currentWeight, weightTarget) {
      // 转换为数字类型
      weightInit = parseFloat(weightInit) || 0;
      currentWeight = parseFloat(currentWeight) || 0;
      weightTarget = parseFloat(weightTarget) || 0;
      
      // 如果数据不完整，返回0
      if (!weightInit || !weightTarget || weightInit === weightTarget) {
        return 0;
      }
  
      // 如果当前体重为0，返回0
      if (!currentWeight) {
        return 0;
      }
  
      let percent = 0;
      
      if (weightTarget > weightInit) {
        // 目标是增重
        if (currentWeight <= weightInit) {
          percent = 0; // 还没开始增重
        } else if (currentWeight >= weightTarget) {
          percent = 100; // 已达到或超过目标
        } else {
          percent = Math.round(((currentWeight - weightInit) / (weightTarget - weightInit)) * 100);
        }
      } else if (weightTarget < weightInit) {
        // 目标是减重
        if (currentWeight >= weightInit) {
          percent = 0; // 还没开始减重
        } else if (currentWeight <= weightTarget) {
          percent = 100; // 已达到或超过目标
        } else {
          percent = Math.round(((weightInit - currentWeight) / (weightInit - weightTarget)) * 100);
        }
      }
  
      return Math.max(0, Math.min(100, percent));
    },
  
    // 重新计算并更新体重进度
    calculateWeightProgress() {
      const { weightInit, weight, weightTarget } = this.data;
      const percent = this.calculateProgressPercent(weightInit, weight, weightTarget);
      
      this.setData({
        percent: percent
      });
    },
  
    // 从add页面复制的体重弹窗相关方法
    generateRulerNumbers() {
      const numbers = [];
      // 假设每个刻度代表0.1kg，最大体重50kg，所以需要501个刻度 (0-500)
      for (let i = 0; i <= 500; i++) {
        numbers.push(i);
      }
      this.setData({
        rulerNumbers: numbers
      });
    },
  
    onRulerScrollAdd(e) {
      const scrollLeft = e.detail.scrollLeft;
      
      // 使用rpx到px的转换比例
      // 在微信小程序中，1rpx = 屏幕宽度/750px
      const systemInfo = wx.getSystemInfoSync();
      const rpxToPx = systemInfo.windowWidth / 750;
      const itemWidthPx = 16 * rpxToPx; // 将16rpx转换为px
      
      // 计算刻度索引，考虑居中对齐
      const index = Math.round(scrollLeft / itemWidthPx);
      const selectedWeight = index / 10; // 每10个刻度代表1kg
      
      this.setData({
        selectedWeight: Math.max(0, selectedWeight).toFixed(1) // 保留一位小数，最小为0
      });
    },
  
    saveSelectedWeight() {
      const { selectedWeight, isSelectingTargetWeight } = this.data;
      const weightType = isSelectingTargetWeight ? '目标体重' : '最新体重';
      
      wx.showModal({
        title: '确认',
        content: `是否保存${weightType} ${selectedWeight} kg？`,
        success: (res) => {
          if (res.confirm) {
            if (isSelectingTargetWeight) {
              // 保存目标体重
              this.setData({
                weightTarget: parseFloat(selectedWeight),
                showWeightPicker: false,
                isSelectingTargetWeight: false
              });
              
              // 保存目标体重到本地存储
              this.saveTargetWeightToStorage(Number(selectedWeight));
              
              // 重新计算进度百分比
              this.calculateWeightProgress();
            } else {
              // 保存最新体重
              this.setData({
                weight: parseFloat(selectedWeight),
                showWeightPicker: false
              });
              
              // 保存最新体重到本地存储（可选）
              this.saveCurrentWeightToStorage(Number(selectedWeight));
              
              // 重新计算进度百分比
              this.calculateWeightProgress();
            }
          }
        }
      });
    },
  
    showAddWeightPicker() {
      this.setData({
        showWeightPicker: true,
        selectedWeight: this.data.petWeight || 0.0, // 如果已经有保存的体重，则从petWeight初始化
        isSelectingTargetWeight: false
      });
    },
  
    hideAddWeightPicker() {
      this.setData({
        showWeightPicker: false,
        isSelectingTargetWeight: false // 重置标记
      });
    },
  
    // 显示目标体重选择器 - 修改原有的onEditWeight方法
    showTargetWeightPicker() {
      const currentWeight = parseFloat(this.data.weightTarget) || 0;
      this.setData({
        showWeightPicker: true,
        selectedWeight: currentWeight.toFixed(1), // 如果已经有保存的目标体重，则从weightTarget初始化
        isSelectingTargetWeight: true // 标记当前选择的是目标体重
      });
      
      // 滚动到当前体重值的位置
      setTimeout(() => {
        this.scrollToWeightValue(currentWeight);
      }, 100);
    },
  
    // 滚动到指定体重值
    scrollToWeightValue: function (value) {
      const systemInfo = wx.getSystemInfoSync();
      const rpxToPx = systemInfo.windowWidth / 750;
      const itemWidthPx = 16 * rpxToPx;
      
      // 计算目标值对应的刻度索引（每个刻度代表0.1kg）
      const index = parseFloat(value) * 10;
      
      // 计算滚动距离，考虑居中对齐
      const scrollDistance = Math.max(0, index * itemWidthPx);
      
      this.setData({
        scrollLeft: scrollDistance
      });
    },
  
    // 初始化饮水数据
    initWaterData() {
      const today = new Date();
      const todayStr = today.getFullYear() + '-' + 
                      String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                      String(today.getDate()).padStart(2, '0');
      
      this.setData({
        todayDate: todayStr
      });
      
      this.loadWaterData();
    },
  
    // 加载饮水数据
    loadWaterData() {
      try {
        // 重新获取今日日期，确保数据同步
        const today = new Date();
        const todayStr = today.getFullYear() + '-' + 
                        String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                        String(today.getDate()).padStart(2, '0');
        
        const waterData = wx.getStorageSync('waterData_' + todayStr);
        if (waterData) {
          const drunkWater = waterData.drunkWater || 0;
          const remainingWater = Math.max(0, this.data.dailyTarget - drunkWater);
          // 小水杯的水位高度，最小值设为5%，防止看不出有水
          const waterHeight = drunkWater > 0 ? Math.max(5, Math.min(100, (drunkWater / this.data.dailyTarget) * 100)) : 0;
          
          this.setData({
            drunkWater: drunkWater,
            remainingWater: remainingWater,
            waterHeight: waterHeight,
            todayDate: todayStr
          });
        } else {
          // 没有数据时重置为初始状态
          this.setData({
            drunkWater: 0,
            remainingWater: this.data.dailyTarget,
            waterHeight: 0,
            todayDate: todayStr
          });
        }
      } catch (error) {
        console.error('加载饮水数据失败:', error);
      }
    },
  
    // 跳转到饮水记录页面
    navigateToWater() {
      wx.navigateTo({
        url: '/pages/diary/water/water'
      });
    },
  
    // 初始化运动数据
    initSportData() {
      const today = new Date();
      const todayStr = today.getFullYear() + '-' + 
                      String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                      String(today.getDate()).padStart(2, '0');
      
      this.setData({
        todayDate: todayStr
      });
      
      this.loadSportData();
    },
  
    // 加载运动数据
    loadSportData() {
      try {
        const today = new Date();
        const todayStr = today.getFullYear() + '-' + 
                        String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                        String(today.getDate()).padStart(2, '0');
        
        const sportData = wx.getStorageSync('sportData_' + todayStr);
        if (sportData) {
          // 从运动页面获取热量数据，如果没有则使用默认值0
          const doneCalories = sportData.doneCalories || 0;
          const remainingCalories = Math.max(0, this.data.caloriesDailyTarget - doneCalories);
          
          this.setData({
            doneCalories: doneCalories,
            remainingCalories: remainingCalories,
            todayDate: todayStr
          });
        } else {
          // 没有数据时重置为初始状态
          this.setData({
            doneCalories: 0,
            remainingCalories: this.data.caloriesDailyTarget,
            todayDate: todayStr
          });
        }
      } catch (error) {
        console.error('加载运动数据失败:', error);
      }
    },
  
    // 跳转到运动记录页面
    navigateToSport() {
      wx.navigateTo({
        url: '/pages/diary/sport/sport'
      });
    },

    // 确保TabBar状态正确的方法
    ensureTabBarState() {
      if (typeof this.getTabBar === 'function' && this.getTabBar()) {
        // 立即同步
        this.getTabBar().syncTabBarState();
        // 多次延迟同步，确保在各种情况下都能正确设置
        setTimeout(() => {
          if (typeof this.getTabBar === 'function' && this.getTabBar()) {
            this.getTabBar().syncTabBarState();
          }
        }, 50);
        setTimeout(() => {
          if (typeof this.getTabBar === 'function' && this.getTabBar()) {
            this.getTabBar().syncTabBarState();
          }
        }, 200);
      }
    }
  });
  