// pages/profile/profile.js
const userStore = require('../../utils/userStore');
const themeStore = require('../../utils/themeStore');

Page({
    data: {
      avatarUrl: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0', // 修改为本地的通用默认头像
      username: '本本11118976',
      petCount: 0, // 根据您最新的图片，这里是0
      recordCount: 0, // 根据您最新的图片，这里是0
      reminderCount: 0
    },
  
  onLoad() {
    // 页面加载时的初始化操作
    this.loadUserProfile();
    this.updatePetCount();
    this.updateRecordCount();
    
    // 设置自定义tabBar选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 3 // 设置选中项，3为我的页面
      });
    }
    
    // Profile页面固定使用明亮主题
    this.setData({
      themeClass: 'light-theme',
      isDarkMode: false
    });
  },

  // 加载用户资料
  loadUserProfile() {
    // 从本地存储获取用户信息
    const userProfile = wx.getStorageSync('userProfile') || {};
    if (userProfile.username) {
      this.setData({
        username: userProfile.username,
        avatarUrl: userProfile.avatarUrl || this.data.avatarUrl
      });
    }
  },

  // 保存用户资料
  saveUserProfile() {
    const userProfile = {
      username: this.data.username,
      avatarUrl: this.data.avatarUrl
    };
    // 使用全局用户存储工具保存并同步数据
    userStore.saveUserInfo(userProfile);
    console.log('用户资料已保存并同步:', userProfile);
  },
  
    onShow() {
      // 确保TabBar状态正确
      this.ensureTabBarState();
      
      // 重新加载用户资料信息
      this.loadUserProfile();
      
      // 更新宠物数量和记录数量
      this.updatePetCount();
      this.updateRecordCount();
      
      // Profile页面固定使用明亮主题
      this.setData({
        themeClass: 'light-theme',
        isDarkMode: false
      });
    },

    // 页面卸载时的清理工作
    onUnload() {
      // Profile页面不使用主题监听器，无需清理
    },

    // 更新宠物数量的方法
    updatePetCount() {
      // 从本地存储获取宠物列表
      const petList = wx.getStorageSync('petList') || [];
      this.setData({
        petCount: petList.length
      });
    },

    // 更新记录数量的方法
    updateRecordCount() {
      // 从本地存储获取宠物列表
      const petList = wx.getStorageSync('petList') || [];
      // 每个宠物生成2条记录：大事记 + 体重记录
      const recordCount = petList.length * 2;
      this.setData({
        recordCount: recordCount
      });
      console.log('📊 Profile页面记录数量更新:', {
        宠物数量: petList.length,
        记录数量: recordCount
      });
    },
  
    // 切换账号
    switchAccount() {
      wx.showToast({
        title: '切换账号功能开发中',
        icon: 'none'
      });
    },
  
  // 跳转到铲屎官主页
  navigateToNurseryOfficial() {
    wx.navigateTo({
      url: '/pages/Profile/person/person'
    });
  },
  
  // 跳转到宠物页面
  navigateToPetPage() {
    wx.navigateTo({
      url: '/pages/Profile/pet/pet'
    });
  },

  // 跳转到记录页面
  navigateToRecord() {
    wx.navigateTo({
      url: '/pages/Profile/record/record'
    });
  },

  // 跳转到提醒页面
  navigateToReminder() {
    wx.navigateTo({
      url: '/pages/Profile/Remind/Remind'
    });
  },

  // 跳转到家庭页面
  navigateToFamily() {
    wx.navigateTo({
      url: '/pages/Profile/Family/Family'
    });
  },

  // 跳转到消息页面
  navigateToMessage() {
    wx.navigateTo({
      url: '/pages/Profile/Message/Message'
    });
  },

  // 跳转到养宠知识页面
  navigateToKnowledge() {
    wx.navigateTo({
      url: '/pages/Profile/Knowledge/Knowledge'
    });
  },

  // 跳转到设置页面
  navigateToSettings() {
    wx.navigateTo({
      url: '/pages/Profile/Setting/Setting'
    });
  },
  
  // 昵称输入事件
  onNicknameInput(e) {
    this.setData({
      username: e.detail.value
    }, () => {
      // 输入完成后自动保存
      this.saveUserProfile();
    });
  },

  // 微信原生头像选择回调
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    console.log('微信原生头像选择成功', avatarUrl);
    this.setData({
      avatarUrl: avatarUrl
    }, () => {
      // 头像设置完成后自动保存
      this.saveUserProfile();
    });
    wx.showToast({
      title: '头像已设置',
      icon: 'success'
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
  