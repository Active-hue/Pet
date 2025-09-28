// pages/index/Interaction/Interaction.js
Page({
    data: {
      // 当前选中的宠物
      currentPetIndex: 0,
      pets: [], // 初始为空数组，表示暂未添加宠物
      
      // 今日目标清单
      todayGoals: [
        {
          id: 1,
          title: '晨间散步',
          description: '户外散步30分钟',
          type: 'exercise',
          duration: 30,
          completed: true,
          isCustom: false,
          icon: '🚶‍♂️'
        },
        {
          id: 2,
          title: '玩球游戏',
          description: '与主人玩球15分钟',
          type: 'play',
          duration: 15,
          completed: false,
          isCustom: false,
          icon: '🏀'
        },
        {
          id: 3,
          title: '刷牙护理',
          description: '清洁口腔卫生',
          type: 'care',
          duration: 5,
          completed: false,
          isCustom: true,
          icon: '🦷'
        },
        {
          id: 4,
          title: '训练坐下',
          description: '基础服从训练',
          type: 'training',
          duration: 10,
          completed: false,
          isCustom: true,
          icon: '🎯'
        }
      ],
      
      // 互动建议
      suggestions: [
        {
          id: 1,
          title: '室内互动推荐',
          description: '今日有雨，推荐室内活动',
          activities: ['逗猫棒游戏', '益智玩具', '藏食游戏'],
          weather: 'rainy',
          icon: '🏠'
        },
        {
          id: 2,
          title: '健康建议',
          description: '最近体重略有增加，建议增加运动',
          activities: ['延长散步时间', '增加游戏强度', '控制零食'],
          type: 'health',
          icon: '💪'
        }
      ],
      
      // 统计数据
      statistics: {
        todayExerciseTime: 45, // 今日已运动时间（分钟）
        targetExerciseTime: 60, // 目标运动时间
        playCount: 3, // 今日玩耍次数
        targetPlayCount: 5, // 目标玩耍次数
        completionRate: 75, // 本周完成率
        streak: 7 // 连续打卡天数
      },
      
      // 提醒设置
      reminders: [
        {
          id: 1,
          title: '晚饭后散步',
          time: '19:00',
          enabled: true,
          repeat: ['周一', '周二', '周三', '周四', '周五']
        },
        {
          id: 2,
          title: '睡前刷牙',
          time: '21:30',
          enabled: true,
          repeat: ['每天']
        }
      ],
      
      // 新增目标弹窗显示状态
      showAddGoal: false,
      newGoalTitle: '',
      newGoalDescription: '',
      newGoalDuration: '10', // 使用字符串类型
      
      // 添加宠物弹窗显示状态
      showAddPet: false,
      newPetName: '',
      newPetBreed: '',
      newPetAge: 1,
      newPetWeight: 5.0,
      petTypes: ['狗狗', '猫咪', '兔子', '鸟类', '其他']
    },
  
    // 切换宠物
    switchPet(e) {
      const index = e.currentTarget.dataset.index;
      this.setData({
        currentPetIndex: index
      });
      // 重新加载该宠物的数据
      this.loadPetData();
    },
  
    // 加载宠物数据
    loadPetData() {
      // 从本地存储读取宠物列表
      const petList = wx.getStorageSync('petList') || [];
      
      // 为每个宠物添加年龄计算
      const processedPets = petList.map(pet => {
        return {
          ...pet,
          age: this.calculateAge(pet.birthDate)
        };
      });
      
      // 确保当前选中的宠物索引有效
      let currentIndex = this.data.currentPetIndex;
      if (processedPets.length === 0) {
        currentIndex = 0;
      } else if (currentIndex >= processedPets.length) {
        currentIndex = processedPets.length - 1;
      }
      
      this.setData({
        pets: processedPets,
        currentPetIndex: currentIndex
      });
      
      // 如果有宠物数据，则加载该宠物的数据
      if (processedPets.length > 0) {
        console.log('加载宠物数据:', processedPets[currentIndex].name);
      }
    },
  
    // 计算宠物年龄
    calculateAge(birthDateStr) {
      if (!birthDateStr) return 0;
      
      const birthDate = new Date(birthDateStr.replace(/\./g, '/'));
      const today = new Date();
      
      let years = today.getFullYear() - birthDate.getFullYear();
      let months = today.getMonth() - birthDate.getMonth();
      
      // 调整年龄计算
      if (months < 0 || (months === 0 && today.getDate() < birthDate.getDate())) {
        years--;
      }
      
      return Math.max(0, years);
    },
  
    // 切换目标完成状态
    toggleGoalComplete(e) {
      const goalId = e.currentTarget.dataset.id;
      const goals = this.data.todayGoals.map(goal => {
        if (goal.id === goalId) {
          goal.completed = !goal.completed;
          // 播放完成动画或音效
          if (goal.completed) {
            this.showSuccessToast(goal.title);
          }
        }
        return goal;
      });
      
      this.setData({
        todayGoals: goals
      });
      
      // 重新计算统计数据
      this.updateStatistics();
    },
  
    // 显示成功提示
    showSuccessToast(goalTitle) {
      wx.showToast({
        title: `${goalTitle} 完成！`,
        icon: 'success',
        duration: 2000
      });
    },
  
    // 更新统计数据
    updateStatistics() {
      const completedGoals = this.data.todayGoals.filter(goal => goal.completed);
      
      // 计算运动时长 - 包括 exercise 类型的目标
      const totalExerciseTime = completedGoals
        .filter(goal => goal.type === 'exercise')
        .reduce((total, goal) => total + goal.duration, 0);
      
      // 计算玩耍次数 - 包括 play 类型的目标
      const playCount = completedGoals.filter(goal => goal.type === 'play').length;
      
      // 计算完成率
      const completionRate = Math.round((completedGoals.length / this.data.todayGoals.length) * 100);
      
      console.log('更新统计数据:', {
        运动时长: totalExerciseTime,
        玩耍次数: playCount,
        完成率: completionRate,
        已完成目标: completedGoals.map(g => `${g.title}(${g.type}): ${g.duration}分钟`)
      });
      
      this.setData({
        'statistics.todayExerciseTime': totalExerciseTime,
        'statistics.playCount': playCount,
        'statistics.completionRate': completionRate
      });
    },
  
    // 显示添加目标弹窗
    showAddGoalModal() {
      this.setData({
        showAddGoal: true
      });
    },
  
    // 阻止事件冒泡，防止点击输入框时关闭弹窗
    preventClose() {
      // 仅阻止事件冒泡，不做其他操作
      return;
    },
  
    // 隐藏添加目标弹窗
    hideAddGoalModal() {
      this.setData({
        showAddGoal: false,
        newGoalTitle: '',
        newGoalDescription: '',
        newGoalDuration: '10' // 使用字符串类型
      });
    },
  
    // 输入新目标标题
    inputGoalTitle(e) {
      this.setData({
        newGoalTitle: e.detail.value
      });
    },
  
    // 输入新目标描述
    inputGoalDescription(e) {
      this.setData({
        newGoalDescription: e.detail.value
      });
    },
  
    // 输入新目标时长
    inputGoalDuration(e) {
      // 直接使用输入的值，不进行parseInt转换
      // 这样可以保留用户正在输入的数字，而不会强制转换
      const inputValue = e.detail.value;
      
      this.setData({
        newGoalDuration: inputValue
      });
    },
  
    // 添加自定义目标
    addCustomGoal() {
      if (!this.data.newGoalTitle.trim()) {
        wx.showToast({
          title: '请输入目标标题',
          icon: 'none'
        });
        return;
      }
  
      // 根据目标名称判断类型
      let type = 'custom';
      let icon = '✨';
      
      // 判断目标类型
      const title = this.data.newGoalTitle.toLowerCase();
      if (title.includes('跑步') || title.includes('散步') || title.includes('运动') || 
          title.includes('锻炼') || title.includes('健身') || title.includes('走路')) {
        type = 'exercise';
        icon = '🏃‍♂️';
      } else if (title.includes('玩') || title.includes('游戏') || title.includes('球')) {
        type = 'play';
        icon = '🎾';
      } else if (title.includes('训练') || title.includes('学习') || title.includes('技能')) {
        type = 'training';
        icon = '🎯';
      } else if (title.includes('护理') || title.includes('清洁') || title.includes('洗澡')) {
        type = 'care';
        icon = '🧼';
      }
  
      // 确保时长是数字
      const duration = parseInt(this.data.newGoalDuration) || 10;
      
      const newGoal = {
        id: Date.now(),
        title: this.data.newGoalTitle,
        description: this.data.newGoalDescription || '自定义目标',
        type: type,
        duration: duration, // 使用转换后的数字
        completed: false,
        isCustom: true,
        icon: icon
      };
  
      const updatedGoals = [...this.data.todayGoals, newGoal];
      
      this.setData({
        todayGoals: updatedGoals
      });
  
      this.hideAddGoalModal();
      
      // 立即更新统计数据
      this.updateStatistics();
      
      wx.showToast({
        title: '目标添加成功',
        icon: 'success'
      });
    },
  
    // 删除自定义目标
    deleteGoal(e) {
      const goalId = e.currentTarget.dataset.id;
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这个目标吗？',
        success: (res) => {
          if (res.confirm) {
            const goals = this.data.todayGoals.filter(goal => goal.id !== goalId);
            this.setData({
              todayGoals: goals
            });
            
            // 删除目标后更新统计数据
            this.updateStatistics();
            
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
        }
      });
    },
  
    // 设置提醒
    setReminder(e) {
      const reminderId = e.currentTarget.dataset.id;
      // 这里可以跳转到提醒设置页面或显示时间选择器
      wx.showToast({
        title: '提醒设置功能开发中',
        icon: 'none'
      });
    },
  
    // 跳转到添加宠物页面
    showAddPetModal() {
      // 跳转到添加宠物页面，而不是显示弹窗
      wx.navigateTo({
        url: '/pages/index/add/add',
        fail: (err) => {
          console.error('导航到添加宠物页面失败:', err);
          wx.showToast({
            title: '页面跳转失败',
            icon: 'none',
            duration: 2000
          });
        }
      });
    },
  
    // 隐藏添加宠物弹窗
    hideAddPetModal() {
      this.setData({
        showAddPet: false,
        newPetName: '',
        newPetBreed: '',
        newPetAge: 1,
        newPetWeight: 5.0
      });
    },
  
    // 输入宠物名称
    inputPetName(e) {
      this.setData({
        newPetName: e.detail.value
      });
    },
  
    // 输入宠物品种
    inputPetBreed(e) {
      this.setData({
        newPetBreed: e.detail.value
      });
    },
  
    // 输入宠物年龄
    inputPetAge(e) {
      this.setData({
        newPetAge: parseInt(e.detail.value) || 1
      });
    },
  
    // 输入宠物体重
    inputPetWeight(e) {
      this.setData({
        newPetWeight: parseFloat(e.detail.value) || 5.0
      });
    },
  
    // 添加宠物
    addPet() {
      if (!this.data.newPetName.trim()) {
        wx.showToast({
          title: '请输入宠物名称',
          icon: 'none'
        });
        return;
      }
  
      if (!this.data.newPetBreed.trim()) {
        wx.showToast({
          title: '请输入宠物品种',
          icon: 'none'
        });
        return;
      }
  
      const newPet = {
        id: Date.now(),
        name: this.data.newPetName,
        breed: this.data.newPetBreed,
        age: this.data.newPetAge,
        weight: this.data.newPetWeight,
        avatar: '/images/pet-default.png' // 默认头像
      };
  
      const pets = [...this.data.pets, newPet];
      this.setData({
        pets: pets,
        currentPetIndex: pets.length - 1 // 选中新添加的宠物
      });
  
      this.hideAddPetModal();
      this.loadPetData(); // 重新加载数据
      
      wx.showToast({
        title: '宠物添加成功',
        icon: 'success'
      });
    },
  
    // 查看详细统计
    viewDetailStats() {
      // 检查是否已经创建了统计页面
      try {
        wx.navigateTo({
          url: '/pages/statistics/statistics',
          fail: (err) => {
            console.error('导航到统计页面失败:', err);
            wx.showToast({
              title: '统计功能开发中',
              icon: 'none',
              duration: 2000
            });
          }
        });
      } catch (e) {
        console.error('统计页面导航错误:', e);
        wx.showToast({
          title: '统计功能开发中',
          icon: 'none',
          duration: 2000
        });
      }
    },
  
    onLoad(options) {
      // 页面加载时初始化数据
      this.loadPetData();
    },
  
    onShow() {
      // 页面显示时刷新数据
      this.loadPetData(); // 重新加载宠物数据
      this.updateStatistics();
    },
  
    onPullDownRefresh() {
      // 下拉刷新
      this.loadPetData();
      wx.stopPullDownRefresh();
    }
  });