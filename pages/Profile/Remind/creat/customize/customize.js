// pages/Profile/Remind/creat/customize/customize.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      selectedPet: '请先添加宠物',
      reminderName: '',
      selectedReminderType: '',
      selectedDate: '', // 将在onLoad中动态设置为今天
      selectedCycle: '单次计划',
      timeType: 'custom', // 'today' 或 'custom'
      selectedTime: '19:00',
      selectedAdvanceDays: '当天', // 提前天数选择
      
      // 宠物选择弹框相关
      showPetSelector: false,
      petList: [],
      selectedPets: [], // 改为数组支持多选
      
      // 提醒类型选择弹框相关
      showReminderTypeSelector: false,
      selectedReminderTypeData: null,
      reminderTypeOptions: [],
      reminderTypePickerValue: [0],
      
      // 日期选择弹框相关
      showDateSelector: false,
      yearOptions: [],
      monthOptions: [],
      dayOptions: [],
      datePickerValue: [0, 0, 0],
      
      // 周期选择弹框相关
      showCycleSelector: false,
      cycleOptions: [],
      cyclePickerValue: [0],
      
      // 提前天数选择弹框相关
      showAdvanceDaysSelector: false,
      advanceDaysOptions: ['当天', '提前1天', '提前2天', '提前3天', '提前4天', '提前5天', '提前6天', '提前7天'],
      advanceDaysPickerValue: [0],
      
      // 时间选择弹框相关
      showTimeSelector: false,
      hourOptions: [],
      minuteOptions: [],
      timePickerValue: [7, 0], // 默认14:00 (小时索引7对应14点，分钟索引0对应00分)
      
      // 提醒类型数据（从creat页面获取）
      dailyItems: [
        { id: 1, name: '体重', icon: 'icon-chongwu' },
        { id: 2, name: '饮食', icon: 'icon-meishi' },
        { id: 5, name: '喂冻干', icon: 'icon-meishi' },
        { id: 6, name: '喂保健品', icon: 'icon-weiyao' },
        { id: 7, name: '喝水', icon: 'icon-jiankangqingjie' },
        { id: 8, name: '铲屎', icon: 'icon-jiazhengqingjie' }
      ],
      healthItems: [
        { id: 9, name: '驱虫', icon: 'icon-quchong' },
        { id: 12, name: '抗体检测', icon: 'icon-hesuanhekangtijiancechaxun-01' },
        { id: 13, name: '疫苗', icon: 'icon-a-yongyaolan' },
        { id: 15, name: '体检', icon: 'icon-tijianbaogao' },
        { id: 16, name: '看病', icon: 'icon-chakanbingli' },
        { id: 17, name: '用药', icon: 'icon-zhuyuanxiyao' },
        { id: 18, name: '打针', icon: 'icon-a-yichang3' },
        { id: 19, name: '手术', icon: 'icon-yiliao_shoushuzhong' }
      ],
      careItems: [
        { id: 20, name: '洗澡', icon: 'icon-xishouye' },
        { id: 21, name: '剪指甲', icon: 'icon-bianji' },
        { id: 22, name: '刷牙', icon: 'icon-jiankangqingjie' },
        { id: 23, name: '清洁耳朵', icon: 'icon-maoshapenqingjie' },
        { id: 24, name: '梳毛', icon: 'icon-maoshakabeifen' },
        { id: 25, name: '美容', icon: 'icon-zhuyuanpeihu' }
      ],
      
      // 选项数据（已移到cycleOptions中动态生成）
    },
  
    /**
     * 选择宠物
     */
    selectPet() {
      // 显示宠物选择弹框
      this.setData({
        showPetSelector: true
      });
    },
  
    /**
     * 关闭宠物选择弹框
     */
    closePetSelector() {
      this.setData({
        showPetSelector: false
      });
    },
  
    /**
     * 选择特定宠物（支持多选）
     */
    selectSpecificPet(e) {
      const petData = e.currentTarget.dataset.pet;
      let selectedPets = [...this.data.selectedPets];
      
      // 检查是否已经选中
      const existingIndex = selectedPets.findIndex(pet => pet.name === petData.name);
      
      if (existingIndex > -1) {
        // 如果已选中，则取消选择
        selectedPets.splice(existingIndex, 1);
      } else {
        // 如果未选中，则添加到选中列表
        selectedPets.push(petData);
      }
      
      // 更新宠物列表的选中状态
      const updatedPetList = this.data.petList.map(pet => ({
        ...pet,
        isSelected: selectedPets.some(selectedPet => selectedPet.name === pet.name)
      }));
      
      // 更新显示的宠物名称
      const petNames = selectedPets.map(pet => pet.name).join(', ');
      
      this.setData({
        selectedPets: selectedPets,
        selectedPet: petNames || '请先添加宠物', // 如果没有选中任何宠物，显示默认值
        petList: updatedPetList
      });
    },
  
    /**
     * 确认选择宠物
     */
    confirmPetSelection() {
      this.setData({
        showPetSelector: false
      });
    },
  
    /**
     * 跳转到添加宠物页面
     */
    goToAddPet() {
      // 关闭弹框
      this.setData({
        showPetSelector: false
      });
      
      // 跳转到添加宠物页面
      wx.navigateTo({
        url: '/pages/index/add/add'
      });
    },
  
    /**
     * 加载宠物列表
     */
    loadPetList() {
      try {
        const petList = wx.getStorageSync('petList') || [];
        console.log('加载的宠物列表:', petList);
        
        // 为每个宠物添加isSelected属性
        const petListWithSelection = petList.map(pet => ({
          ...pet,
          isSelected: false
        }));
        
        this.setData({
          petList: petListWithSelection
        });
        
        // 如果没有宠物数据，显示默认提示
        if (petList.length === 0) {
          this.setData({
            selectedPet: '请先添加宠物'
          });
        }
      } catch (error) {
        console.error('加载宠物列表失败:', error);
        // 如果加载失败，设置空列表
        this.setData({
          petList: [],
          selectedPet: '请先添加宠物'
        });
      }
    },
  
    /**
     * 输入提醒名称
     */
    onReminderNameInput(e) {
      this.setData({
        reminderName: e.detail.value
      });
    },
  
    /**
     * 选择提醒类型
     */
    selectReminderType() {
      // 准备选项数组
      const allOptions = ['不选择', ...this.data.dailyItems.map(item => item.name), ...this.data.healthItems.map(item => item.name), ...this.data.careItems.map(item => item.name)];
      
      // 找到当前选中项的索引
      let currentIndex = 0;
      if (this.data.selectedReminderType) {
        const index = allOptions.indexOf(this.data.selectedReminderType);
        if (index > -1) {
          currentIndex = index;
        }
      }
      
      this.setData({
        showReminderTypeSelector: true,
        reminderTypeOptions: allOptions,
        reminderTypePickerValue: [currentIndex]
      });
    },
  
    /**
     * 关闭提醒类型选择弹框
     */
    closeReminderTypeSelector() {
      this.setData({
        showReminderTypeSelector: false
      });
    },
  
    /**
     * picker-view滚动事件
     */
    onReminderTypePickerChange(e) {
      this.setData({
        reminderTypePickerValue: e.detail.value
      });
    },
  
    /**
     * 阻止事件冒泡
     */
    stopPropagation() {
      // 阻止事件冒泡
    },
  
    /**
     * 确认选择提醒类型
     */
    confirmReminderTypeSelection() {
      const selectedIndex = this.data.reminderTypePickerValue[0];
      const selectedName = this.data.reminderTypeOptions[selectedIndex];
      
      // 处理"不选择"的情况
      if (selectedName === '不选择') {
        this.setData({
          selectedReminderTypeData: null,
          selectedReminderType: '',
          showReminderTypeSelector: false
        });
        return;
      }
      
      // 查找对应的数据项
      let selectedItem = null;
      const allItems = [...this.data.dailyItems, ...this.data.healthItems, ...this.data.careItems];
      selectedItem = allItems.find(item => item.name === selectedName);
      
      this.setData({
        selectedReminderTypeData: selectedItem,
        selectedReminderType: selectedName,
        // 移除自动填充提醒名称，让用户自己输入
        showReminderTypeSelector: false
      });
    },
  
    /**
     * 选择日期
     */
    selectDate() {
      this.initDateOptions();
      this.setData({
        showDateSelector: true
      });
    },
  
    /**
     * 初始化日期选项（只包含今天及以后的日期）
     */
    initDateOptions() {
      const today = new Date();
      const currentYear = today.getFullYear();
      const currentMonth = today.getMonth() + 1;
      const currentDay = today.getDate();
      
      // 生成年份选项（当前年到未来10年）
      const yearOptions = [];
      for (let year = currentYear; year <= currentYear + 10; year++) {
        yearOptions.push(year);
      }
      
      // 生成月份选项（从当前月开始，如果是当前年的话）
      const monthOptions = [];
      const startMonth = currentMonth; // 总是从当前月开始
      for (let month = startMonth; month <= 12; month++) {
        monthOptions.push(month);
      }
      
      // 生成日期选项（从今天开始）
      const dayOptions = [];
      const selectedYear = yearOptions[0]; // 当前年
      const selectedMonth = monthOptions[0]; // 当前月
      const startDay = currentDay; // 从今天开始
      const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();
      
      for (let day = startDay; day <= daysInMonth; day++) {
        dayOptions.push(day);
      }
      
      // 设置默认选中今天的日期
      const todayIndex = [0, 0, 0]; // 年份[0]=当前年，月份[0]=当前月，日期[0]=今天
      
      // 同时设置默认显示的日期为今天
      const todayFormatted = `${currentYear}.${currentMonth.toString().padStart(2, '0')}.${currentDay.toString().padStart(2, '0')}`;
      
      this.setData({
        yearOptions,
        monthOptions,
        dayOptions,
        datePickerValue: todayIndex,
        selectedDate: todayFormatted // 默认显示今天的日期
      });
    },
  
    /**
     * 日期picker滚动事件
     */
    onDatePickerChange(e) {
      const [yearIndex, monthIndex, dayIndex] = e.detail.value;
      const selectedYear = this.data.yearOptions[yearIndex];
      const selectedMonth = this.data.monthOptions[monthIndex];
      
      // 重新计算日期选项
      this.updateDayOptions(selectedYear, selectedMonth, dayIndex);
      
      this.setData({
        datePickerValue: e.detail.value
      });
    },
  
    /**
     * 更新日期选项
     */
    updateDayOptions(selectedYear, selectedMonth, currentDayIndex) {
      const today = new Date();
      const currentYear = today.getFullYear();
      const currentMonth = today.getMonth() + 1;
      const currentDay = today.getDate();
      
      // 计算该月的日期范围
      const startDay = (selectedYear === currentYear && selectedMonth === currentMonth) ? currentDay : 1;
      const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();
      
      const dayOptions = [];
      for (let day = startDay; day <= daysInMonth; day++) {
        dayOptions.push(day);
      }
      
      // 调整当前选中的日期索引
      let newDayIndex = currentDayIndex;
      if (newDayIndex >= dayOptions.length) {
        newDayIndex = dayOptions.length - 1;
      }
      
      this.setData({
        dayOptions,
        [`datePickerValue[2]`]: newDayIndex
      });
    },
  
    /**
     * 关闭日期选择弹框
     */
    closeDateSelector() {
      this.setData({
        showDateSelector: false
      });
    },
  
    /**
     * 确认选择日期
     */
    confirmDateSelection() {
      const [yearIndex, monthIndex, dayIndex] = this.data.datePickerValue;
      const selectedYear = this.data.yearOptions[yearIndex];
      const selectedMonth = this.data.monthOptions[monthIndex];
      const selectedDay = this.data.dayOptions[dayIndex];
      
      // 格式化日期显示
      const formattedDate = `${selectedYear}.${selectedMonth.toString().padStart(2, '0')}.${selectedDay.toString().padStart(2, '0')}`;
      
      this.setData({
        selectedDate: formattedDate,
        showDateSelector: false
      });
    },
  
    /**
     * 选择周期
     */
    selectCycle() {
      this.initCycleOptions();
      this.setData({
        showCycleSelector: true
      });
    },
  
    /**
     * 初始化周期选项
     */
    initCycleOptions() {
      const cycleOptions = ['单次计划'];
      
      // 添加1天一次到30天一次
      for (let day = 1; day <= 30; day++) {
        cycleOptions.push(`${day}天一次`);
      }
      
      // 添加1月一次到11月一次
      for (let month = 1; month <= 11; month++) {
        cycleOptions.push(`${month}月一次`);
      }
      
      // 添加1年一次
      cycleOptions.push('1年一次');
      
      // 找到当前选中项的索引
      let currentIndex = 0;
      if (this.data.selectedCycle) {
        const index = cycleOptions.indexOf(this.data.selectedCycle);
        if (index > -1) {
          currentIndex = index;
        }
      }
      
      this.setData({
        cycleOptions,
        cyclePickerValue: [currentIndex]
      });
    },
  
    /**
     * 周期picker滚动事件
     */
    onCyclePickerChange(e) {
      this.setData({
        cyclePickerValue: e.detail.value
      });
    },
  
    /**
     * 关闭周期选择弹框
     */
    closeCycleSelector() {
      this.setData({
        showCycleSelector: false
      });
    },
  
    /**
     * 确认选择周期
     */
    confirmCycleSelection() {
      const selectedIndex = this.data.cyclePickerValue[0];
      const selectedCycle = this.data.cycleOptions[selectedIndex];
      
      this.setData({
        selectedCycle: selectedCycle,
        showCycleSelector: false
      });
    },
  
    /**
     * 选择时间类型
     */
    selectTimeType(e) {
      const type = e.currentTarget.dataset.type;
      if (type === 'custom') {
        // 显示时间选择弹窗
        this.showTimeSelector();
      } else if (type === 'today') {
        // 点击"当天"按钮，显示提前天数选择弹窗
        this.showAdvanceDaysSelector();
      } else {
        this.setData({
          timeType: type
        });
      }
    },
  
    /**
     * 显示提前天数选择弹框
     */
    showAdvanceDaysSelector() {
      // 找到当前选中项的索引
      let currentIndex = 0;
      if (this.data.selectedAdvanceDays) {
        const index = this.data.advanceDaysOptions.indexOf(this.data.selectedAdvanceDays);
        if (index > -1) {
          currentIndex = index;
        }
      }
      
      this.setData({
        showAdvanceDaysSelector: true,
        advanceDaysPickerValue: [currentIndex]
      });
    },
  
    /**
     * 关闭提前天数选择弹框
     */
    closeAdvanceDaysSelector() {
      this.setData({
        showAdvanceDaysSelector: false
      });
    },
  
    /**
     * 提前天数picker滚动事件
     */
    onAdvanceDaysPickerChange(e) {
      this.setData({
        advanceDaysPickerValue: e.detail.value
      });
    },
  
    /**
     * 确认选择提前天数
     */
    confirmAdvanceDaysSelection() {
      const selectedIndex = this.data.advanceDaysPickerValue[0];
      const selectedAdvanceDays = this.data.advanceDaysOptions[selectedIndex];
      
      this.setData({
        selectedAdvanceDays: selectedAdvanceDays,
        timeType: 'today', // 设置为当天模式
        showAdvanceDaysSelector: false
      });
    },
  
    /**
     * 显示时间选择弹框
     */
    showTimeSelector() {
      this.initTimeOptions();
      this.setData({
        showTimeSelector: true
      });
    },
  
    /**
     * 初始化时间选项
     */
    initTimeOptions() {
      // 生成小时选项 (0-23)
      const hourOptions = [];
      for (let hour = 0; hour < 24; hour++) {
        hourOptions.push(hour.toString().padStart(2, '0'));
      }
      
      // 生成分钟选项 (0, 10, 20, 30, 40, 50)
      const minuteOptions = ['00', '10', '20', '30', '40', '50'];
      
      // 根据当前选中的时间设置picker的初始值
      const currentTime = this.data.selectedTime.split(':');
      const currentHour = parseInt(currentTime[0]);
      const currentMinute = parseInt(currentTime[1]);
      
      // 找到对应的索引
      const hourIndex = currentHour;
      const minuteIndex = Math.floor(currentMinute / 10); // 0,10,20,30,40,50 对应索引 0,1,2,3,4,5
      
      this.setData({
        hourOptions,
        minuteOptions,
        timePickerValue: [hourIndex, minuteIndex]
      });
    },
  
    /**
     * 关闭时间选择弹框
     */
    closeTimeSelector() {
      this.setData({
        showTimeSelector: false
      });
    },
  
    /**
     * 时间picker滚动事件
     */
    onTimePickerChange(e) {
      this.setData({
        timePickerValue: e.detail.value
      });
    },
  
    /**
     * 确认选择时间
     */
    confirmTimeSelection() {
      const [hourIndex, minuteIndex] = this.data.timePickerValue;
      const selectedHour = this.data.hourOptions[hourIndex];
      const selectedMinute = this.data.minuteOptions[minuteIndex];
      
      const selectedTime = `${selectedHour}:${selectedMinute}`;
      
      this.setData({
        selectedTime: selectedTime,
        timeType: 'custom', // 设置为自定义时间模式
        showTimeSelector: false
      });
    },
  
    /**
     * 保存提醒
     */
    saveReminder() {
      // 验证必填项
      if (!this.data.reminderName.trim()) {
        wx.showToast({
          title: '请填写提醒名称',
          icon: 'none'
        });
        return;
      }
  
      if (!this.data.selectedReminderType) {
        wx.showToast({
          title: '请选择提醒类型',
          icon: 'none'
        });
        return;
      }
  
      if (this.data.selectedPets.length === 0) {
        wx.showToast({
          title: '请选择提醒宠物',
          icon: 'none'
        });
        return;
      }
  
      // 构建提醒数据
      const reminderData = {
        id: Date.now(), // 使用时间戳作为唯一ID
        name: this.data.reminderName.trim(),
        type: this.data.selectedReminderType,
        typeData: this.data.selectedReminderTypeData,
        pets: this.data.selectedPets,
        date: this.data.selectedDate,
        cycle: this.data.selectedCycle,
        timeType: this.data.timeType,
        selectedTime: this.data.selectedTime,
        advanceDays: this.data.selectedAdvanceDays,
        createdAt: new Date().toISOString(),
        isCompleted: false
      };
  
      // 获取现有提醒列表
      const existingReminders = wx.getStorageSync('reminderList') || [];
      
      // 添加新提醒到列表
      existingReminders.push(reminderData);
      
      // 保存到本地存储
      wx.setStorageSync('reminderList', existingReminders);
  
      console.log('保存的提醒数据:', reminderData);
  
      // 保存成功
      wx.showToast({
        title: '保存成功',
        icon: 'success',
        duration: 2000
      });
  
      // 返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 2000);
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      // 设置导航栏标题
      wx.setNavigationBarTitle({
        title: '自定义'
      });
      
      // 初始化今天的日期
      this.initTodayDate();
    },
  
    /**
     * 初始化今天的日期显示
     */
    initTodayDate() {
      const today = new Date();
      const currentYear = today.getFullYear();
      const currentMonth = today.getMonth() + 1;
      const currentDay = today.getDate();
      
      const todayFormatted = `${currentYear}.${currentMonth.toString().padStart(2, '0')}.${currentDay.toString().padStart(2, '0')}`;
      
      this.setData({
        selectedDate: todayFormatted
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
      // 每次显示页面时加载宠物列表
      this.loadPetList();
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