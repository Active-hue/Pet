// 引入API工具函数
const { petAPI, userUtils, errorUtils, cacheUtils } = require('../../utils/api');
const debugUtils = require('../../utils/debug');

  Page({
      data: {
        reminders: [],
        petList: [],
        currentPetIndex: 0, // 当前显示的宠物索引
        currentPetActivity: 75 // 当前宠物活跃度，固定为75%
      },
    
      navigateToAddPet() {
        wx.navigateTo({
          url: '/pages/index/add/add'
        });
      },
      
      navigateToPetDetail(e) {
        const petId = e.currentTarget.dataset.petId;
        wx.navigateTo({
          url: `/pages/pets/pets?id=${petId}`
        });
      },
    
      navigateToEncyclopedia() {
        wx.navigateTo({
          url: '/pages/index/Encyclopedia/Encyclopedia'
        });
      },

      // 跳转到提醒页面
      navigateToReminders() {
        wx.navigateTo({
          url: '/pages/Profile/Remind/Remind'
        });
      },

      // 跳转到情绪与活跃度页面
      navigateToEmotion() {
        // 检查是否有宠物
        const petList = wx.getStorageSync('petList') || [];
        if (petList.length === 0) {
          wx.showModal({
            title: '提示',
            content: '请先添加宠物后再查看情绪与活跃度',
            confirmText: '去添加',
            cancelText: '取消',
            success: (res) => {
              if (res.confirm) {
                wx.navigateTo({
                  url: '/pages/index/add/add'
                });
              }
            }
          });
          return;
        }
        
        // 传递当前宠物索引到情绪页面
        wx.navigateTo({
          url: `/pages/index/emotion/emotion?petIndex=${this.data.currentPetIndex}`
        });
      },
    
      // 处理宠物滑动切换
      onPetSwiperChange(e) {
        const current = e.detail.current;
        this.setData({
          currentPetIndex: current
        });
      },
    
      // 点击顶部宠物名字切换宠物
      switchToPet(e) {
        const index = parseInt(e.currentTarget.dataset.index);
        this.setData({
          currentPetIndex: index
        });
      },
      
      // 计算宠物年龄（几个月几天）- 精确显示
      calculateAge(birthDateStr) {
        if (!birthDateStr) {
          return '1天';
        }
        
        try {
          const birthDate = new Date(birthDateStr);
          const today = new Date();
          
          if (isNaN(birthDate.getTime())) {
            console.warn('主页-无法解析出生日期:', birthDateStr);
            return '1天';
          }
          
          let years = today.getFullYear() - birthDate.getFullYear();
          let months = today.getMonth() - birthDate.getMonth();
          let days = today.getDate() - birthDate.getDate();
          
          // 调整月份和天数
          if (days < 0) {
            months--;
            // 获取上个月的天数
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
          }
          
          if (months < 0) {
            years--;
            months += 12;
          }
          
          // 计算总月数
          const totalMonths = years * 12 + months;
          
          console.log('🏠 主页月龄计算详情:', {
            输入: birthDateStr,
            出生日期: birthDate.toLocaleDateString(),
            今天: today.toLocaleDateString(),
            原始计算: { 年: years, 月: months, 天: days },
            总月数: totalMonths,
            调整后天数: days
          });
          
          // 精确显示年龄
          let result;
          if (totalMonths >= 12) {
            // 1年以上，显示年和月
            const displayYears = Math.floor(totalMonths / 12);
            const displayMonths = totalMonths % 12;
            if (days === 0) {
              result = displayMonths > 0 ? `${displayYears}岁${displayMonths}个月` : `${displayYears}岁`;
            } else {
              result = displayMonths > 0 ? `${displayYears}岁${displayMonths}个月${days}天` : `${displayYears}岁${days}天`;
            }
          } else if (totalMonths > 0) {
            // 1年以下，显示月和天
            if (days === 0) {
              result = `${totalMonths}个月`;
            } else {
              result = `${totalMonths}个月${days}天`;
            }
          } else {
            // 小于1个月，只显示天数
            result = days > 0 ? `${days}天` : '1天';
          }
          
          console.log('🏠 主页月龄最终结果:', {
            总月数: totalMonths,
            天数: days,
            结果: result
          });
          
          return result;
        } catch (error) {
          console.error('主页计算宠物年龄失败:', error);
          return '1天';
        }
      },
      
      // 计算与宠物一起生活的天数
      calculateDaysTogether(homeDateStr) {
        const homeDate = new Date(homeDateStr);
        const today = new Date();
        
        // 计算相差的毫秒数
        const diffTime = Math.abs(today - homeDate);
        // 转换为天数
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return diffDays;
      },
      
      // 根据出生日期获取星座
      getConstellation(birthDateStr) {
        const birthDate = new Date(birthDateStr);
        const month = birthDate.getMonth() + 1; // 月份从0开始
        const day = birthDate.getDate();
        
        // 星座判断
        if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
          return '白羊座';
        } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
          return '金牛座';
        } else if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) {
          return '双子座';
        } else if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) {
          return '巨蟹座';
        } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
          return '狮子座';
        } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
          return '处女座';
        } else if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) {
          return '天秤座';
        } else if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) {
          return '天蝎座';
        } else if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) {
          return '射手座';
        } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
          return '摩羯座';
        } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
          return '水瓶座';
        } else {
          return '双鱼座';
        }
      },
      
      // 从后端加载宠物数据
      async loadPetData() {
        try {
          // 显示加载中
          errorUtils.showLoading('加载中...');
          
          const userId = userUtils.getUserId();
          const result = await petAPI.getUserPets(userId);
          
          if (result.success) {
            const processedPetList = result.data.map(pet => {
              // 处理日期格式和计算属性
              const birthDate = pet.birth_date || pet.birthDate;
              const adoptDate = pet.adopt_date || pet.homeDate;
              
              return {
                ...pet,
                // 保持兼容性的字段映射
                birthDate,
                homeDate: adoptDate,
                ageText: this.calculateAge(birthDate), // 强制重新计算年龄
                daysTogether: pet.daysTogether || this.calculateDaysTogether(adoptDate),
                constellation: pet.constellation || this.getConstellation(birthDate)
              };
            });
            
            // 更新本地缓存
            cacheUtils.cachePets(processedPetList);
            wx.setStorageSync('petList', processedPetList);
            
            // 确保当前宠物索引有效
            let currentIndex = this.data.currentPetIndex;
            if (processedPetList.length === 0) {
              currentIndex = 0;
            } else if (currentIndex >= processedPetList.length) {
              currentIndex = processedPetList.length - 1;
            }

            this.setData({
              petList: processedPetList,
              currentPetIndex: currentIndex
            });
            
            console.log('✅ 页面数据已更新:', {
              petListLength: processedPetList.length,
              currentIndex: currentIndex,
              petList: processedPetList
            });
          } else {
            // 后端失败，使用本地缓存
            this.loadLocalPetData();
            errorUtils.showError('无法连接服务器，显示本地数据');
          }
        } catch (error) {
          console.error('加载宠物数据失败:', error);
          // 网络错误，使用本地缓存
          this.loadLocalPetData();
          
          if (error.message && error.message.includes('网络')) {
            console.log('网络连接失败，使用本地数据');
          } else {
            errorUtils.showError('加载失败：' + error.message);
          }
        } finally {
          errorUtils.hideLoading();
        }
      },

      // 处理本地宠物数据（兼容旧逻辑）
      loadLocalPetData() {
        const petList = wx.getStorageSync('petList') || [];
        
        // 为每个宠物添加计算属性
        const processedPetList = petList.map(pet => {
          const birthDate = pet.birth_date || pet.birthDate;
          const homeDate = pet.adopt_date || pet.homeDate;
          
          return {
            ...pet,
            birthDate,
            homeDate,
            ageText: this.calculateAge(birthDate), // 强制重新计算年龄
            daysTogether: pet.daysTogether || this.calculateDaysTogether(homeDate),
            constellation: pet.constellation || this.getConstellation(birthDate)
          };
        });
        
        // 确保当前宠物索引有效
        let currentIndex = this.data.currentPetIndex;
        if (processedPetList.length === 0) {
          currentIndex = 0;
        } else if (currentIndex >= processedPetList.length) {
          currentIndex = processedPetList.length - 1;
        }

        this.setData({
          petList: processedPetList,
          currentPetIndex: currentIndex
        });
        
        console.log('✅ 本地数据已更新到页面:', {
          petListLength: processedPetList.length,
          currentIndex: currentIndex,
          firstPet: processedPetList[0]?.name
        });
      },
    
      onLoad() {
        // 加载宠物数据（从后端获取）
        this.loadPetData();
        
        // 加载提醒数据
        this.loadReminders();
        
        // 设置自定义tabBar选中状态
        if (typeof this.getTabBar === 'function' && this.getTabBar()) {
          this.getTabBar().setData({
            selected: 0 // 设置选中项，0为首页
          });
        }
        
        // 加载当前宠物活跃度
        this.loadCurrentPetActivity();
      },
      
    onShow() {
      console.log('🔄 首页 onShow 被调用');
      
      // 确保TabBar状态正确
      this.ensureTabBarState();
      
      // 调试：检查本地存储数据
      debugUtils.checkPetData();
      
      // 检查活跃度数据是否被其他页面更新
      const lastUpdate = wx.getStorageSync('activityDataUpdated') || 0;
      const currentTime = Date.now();
      
      // 如果数据在最近5秒内更新过，强制刷新
      if (currentTime - lastUpdate < 5000) {
        console.log('🔔 检测到活跃度数据更新，强制刷新');
        setTimeout(() => {
          this.loadCurrentPetActivity();
        }, 50);
      }
      
      // 立即从本地存储加载数据，确保显示最新
      this.forceRefreshData();
      
      // 重新加载提醒数据
      this.loadReminders();
      
      // 延迟加载活跃度数据，确保宠物数据已经加载完成
      setTimeout(() => {
        this.loadCurrentPetActivity();
      }, 200); // 增加延迟时间
    },

    // 强制刷新数据的方法
    forceRefreshData() {
      console.log('🚀 强制刷新数据');
      
      // 直接从本地存储读取
      const localPetList = wx.getStorageSync('petList') || [];
      console.log('📊 本地存储宠物数量:', localPetList.length);
      
      if (localPetList.length > 0) {
        // 去除重复宠物（根据名字和品种）
        const uniquePetList = [];
        const seenPets = new Set();
        
        localPetList.forEach(pet => {
          const petKey = `${pet.name}_${pet.breed || ''}`;
          if (!seenPets.has(petKey)) {
            seenPets.add(petKey);
            uniquePetList.push(pet);
            console.log('保留宠物:', pet.name, pet.breed);
          } else {
            console.log('移除重复宠物:', pet.name, pet.breed);
          }
        });
        
        // 如果发现重复，更新本地存储
        if (uniquePetList.length !== localPetList.length) {
          wx.setStorageSync('petList', uniquePetList);
          console.log('✅ 已清理重复数据，从', localPetList.length, '减少到', uniquePetList.length);
        }
        
        // 处理宠物数据
        const processedPetList = uniquePetList.map(pet => {
          const birthDate = pet.birth_date || pet.birthDate;
          const homeDate = pet.adopt_date || pet.homeDate;
          
          return {
            ...pet,
            birthDate,
            homeDate,
            ageText: this.calculateAge(birthDate), // 强制重新计算年龄
            daysTogether: pet.daysTogether || this.calculateDaysTogether(homeDate),
            constellation: pet.constellation || this.getConstellation(birthDate)
          };
        });

        // 立即更新页面数据
        this.setData({
          petList: processedPetList,
          currentPetIndex: 0
        });

        console.log('✅ 强制刷新完成，宠物数量:', processedPetList.length);
        console.log('🐾 第一个宠物:', processedPetList[0]?.name);
        
        // 数据更新完成后，延迟加载活跃度确保数据同步
        setTimeout(() => {
          this.loadCurrentPetActivity();
        }, 100);
      } else {
        console.log('❌ 没有宠物数据，保持空状态');
        this.setData({
          petList: [],
          currentPetIndex: 0
        });
      }
    },

    // 加载当前宠物活跃度数据
    loadCurrentPetActivity() {
      // 直接设置为固定的75%
      console.log('🎯 设置固定活跃度: 75%');
      this.setData({
        currentPetActivity: 75
      });
    },

    // 切换宠物时更新活跃度
    switchToPet(e) {
      const index = e.currentTarget.dataset.index;
      this.setData({
        currentPetIndex: index
      });
      // 更新活跃度数据
      this.loadCurrentPetActivity();
    },

    // 滑动切换宠物
    onPetSwiperChange(e) {
      this.setData({
        currentPetIndex: e.detail.current
      });
      // 更新活跃度数据
      this.loadCurrentPetActivity();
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
    },

    /**
     * 加载提醒数据
     */
    loadReminders() {
      const reminderList = wx.getStorageSync('reminderList') || [];
      console.log('加载的提醒列表:', reminderList);
      
      // 获取今天的日期
      const today = new Date();
      const todayStr = `${today.getFullYear()}.${(today.getMonth() + 1).toString().padStart(2, '0')}.${today.getDate().toString().padStart(2, '0')}`;
      
      // 筛选今天的提醒
      const todayReminders = reminderList.filter(reminder => {
        // 检查是否是今天的提醒
        if (reminder.date === todayStr) {
          return true;
        }
        
        // 检查是否是周期性提醒且到期了
        if (reminder.cycle !== '单次计划') {
          return this.checkCyclicReminder(reminder, today);
        }
        
        return false;
      }).map(reminder => {
        return {
          id: reminder.id,
          text: `${reminder.name} - ${reminder.pets.map(pet => pet.name).join(', ')}`,
          time: this.formatReminderTime(reminder),
          icon: this.getReminderIcon(reminder.type),
          priority: this.getReminderPriority(reminder),
          completed: reminder.isCompleted || false
        };
      });
      
      console.log('今日提醒:', todayReminders);
      
      this.setData({
        reminders: todayReminders
      });
    },

    /**
     * 检查周期性提醒是否到期
     */
    checkCyclicReminder(reminder, today) {
      const reminderDate = new Date(reminder.date.replace(/\./g, '/'));
      const diffTime = today.getTime() - reminderDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (reminder.cycle.includes('天一次')) {
        const days = parseInt(reminder.cycle.replace('天一次', ''));
        return diffDays % days === 0;
      } else if (reminder.cycle.includes('月一次')) {
        const months = parseInt(reminder.cycle.replace('月一次', ''));
        const monthsDiff = (today.getFullYear() - reminderDate.getFullYear()) * 12 + 
                          (today.getMonth() - reminderDate.getMonth());
        return monthsDiff % months === 0 && today.getDate() === reminderDate.getDate();
      } else if (reminder.cycle === '1年一次') {
        const yearsDiff = today.getFullYear() - reminderDate.getFullYear();
        return yearsDiff >= 1 && 
               today.getMonth() === reminderDate.getMonth() && 
               today.getDate() === reminderDate.getDate();
      }
      
      return false;
    },

    /**
     * 格式化提醒时间显示
     */
    formatReminderTime(reminder) {
      if (reminder.timeType === 'today') {
        return reminder.advanceDays || '当天';
      } else {
        return reminder.selectedTime || '19:00';
      }
    },

    /**
     * 获取提醒类型对应的图标
     */
    getReminderIcon(type) {
      const iconMap = {
        '体重': 'icon-chongwu',
        '饮食': 'icon-meishi',
        '喂冻干': 'icon-meishi',
        '喂保健品': 'icon-weiyao',
        '喝水': 'icon-jiankangqingjie',
        '铲屎': 'icon-jiazhengqingjie',
        '驱虫': 'icon-quchong',
        '抗体检测': 'icon-hesuanhekangtijiancechaxun-01',
        '疫苗': 'icon-a-yongyaolan',
        '体检': 'icon-tijianbaogao',
        '看病': 'icon-chakanbingli',
        '用药': 'icon-zhuyuanxiyao',
        '打针': 'icon-a-yichang3',
        '手术': 'icon-yiliao_shoushuzhong',
        '洗澡': 'icon-xishouye',
        '剪指甲': 'icon-bianji',
        '刷牙': 'icon-jiankangqingjie',
        '清洁耳朵': 'icon-maoshapenqingjie',
        '梳毛': 'icon-maoshakabeifen',
        '美容': 'icon-zhuyuanpeihu'
      };
      
      return iconMap[type] || 'icon-ok';
    },

    /**
     * 获取提醒优先级
     */
    getReminderPriority(reminder) {
      // 健康相关的提醒设为高优先级
      const highPriorityTypes = ['驱虫', '疫苗', '体检', '看病', '用药', '打针', '手术'];
      return highPriorityTypes.includes(reminder.type) ? 'high' : 'normal';
    }
    });
    