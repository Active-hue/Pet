// pages/Profile/Setting/Setting.js
const userStore = require('../../../utils/userStore');
const themeStore = require('../../../utils/themeStore');

Page({
  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      username: '本本11118976',
      avatarUrl: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'
    },
    // 通知设置
    notificationSettings: {
      pushNotifications: true,
      soundEnabled: true,
      vibrationEnabled: true,
      feedReminder: true,
      healthReminder: true,
      medicineReminder: false
    },
    // 隐私设置
    privacySettings: {
      profileVisible: true,
      petsVisible: true,
      locationVisible: false,
      allowSearch: true
    },
    // 通用设置
    generalSettings: {
      autoSave: true,
      dataSync: true,
      highQualityImages: false,
      darkMode: false,
      language: 'zh-CN'
    },
    // 版本信息
    appInfo: {
      version: '1.0.0',
      buildNumber: '20241225',
      lastUpdate: '2024-12-25'
    },
    // 控制弹窗显示
    showLanguageModal: false,
    showLogoutModal: false,
    showClearCacheModal: false,
    
    // 语言选项
    languageOptions: [
      { value: 'zh-CN', label: '简体中文' },
      { value: 'zh-TW', label: '繁體中文' },
      { value: 'en-US', label: 'English' }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadUserInfo();
    this.loadSettings();
    
    // 初始化主题
    try {
      if (themeStore && themeStore.initPageTheme) {
        themeStore.initPageTheme(this);
      }
      
      // 添加主题变化监听器
      this.themeListener = (theme) => {
        console.log('收到主题变化通知:', theme);
        this.setData({
          themeClass: theme === 'dark' ? 'dark-theme' : 'light-theme',
          isDarkMode: theme === 'dark',
          'generalSettings.darkMode': theme === 'dark'
        });
      };
      
      if (themeStore && themeStore.addListener) {
        themeStore.addListener(this.themeListener);
      }
    } catch (error) {
      console.warn('初始化主题功能失败:', error);
    }
  },

  /**
   * 加载用户信息
   */
  loadUserInfo() {
    const userInfo = userStore.getUserInfo();
    this.setData({
      userInfo: userInfo
    });
  },

  /**
   * 加载设置信息
   */
  loadSettings() {
    // 从本地存储加载设置
    const settings = wx.getStorageSync('appSettings') || {};
    
    if (settings.notificationSettings) {
      this.setData({
        notificationSettings: { ...this.data.notificationSettings, ...settings.notificationSettings }
      });
    }
    
    if (settings.privacySettings) {
      this.setData({
        privacySettings: { ...this.data.privacySettings, ...settings.privacySettings }
      });
    }
    
    if (settings.generalSettings) {
      this.setData({
        generalSettings: { ...this.data.generalSettings, ...settings.generalSettings }
      });
    }
  },

  /**
   * 保存设置
   */
  saveSettings() {
    const settings = {
      notificationSettings: this.data.notificationSettings,
      privacySettings: this.data.privacySettings,
      generalSettings: this.data.generalSettings,
      lastUpdated: new Date().toISOString()
    };
    
    wx.setStorageSync('appSettings', settings);
    console.log('设置已保存:', settings);
  },

  /**
   * 通知设置开关变化
   */
  onNotificationSwitchChange(e) {
    const { type } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    this.setData({
      [`notificationSettings.${type}`]: value
    });
    
    this.saveSettings();
    
    // 显示操作反馈
    wx.showToast({
      title: value ? '已开启' : '已关闭',
      icon: 'success',
      duration: 1000
    });
  },

  /**
   * 隐私设置开关变化
   */
  onPrivacySwitchChange(e) {
    const { type } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    this.setData({
      [`privacySettings.${type}`]: value
    });
    
    this.saveSettings();
    
    wx.showToast({
      title: value ? '已开启' : '已关闭',
      icon: 'success',
      duration: 1000
    });
  },

  /**
   * 通用设置开关变化
   */
  onGeneralSwitchChange(e) {
    const { type } = e.currentTarget.dataset;
    const value = e.detail.value;
    
    this.setData({
      [`generalSettings.${type}`]: value
    });
    
    this.saveSettings();
    
    // 特殊处理暗色模式
    if (type === 'darkMode') {
      try {
        // 使用主题管理器切换主题
        const newTheme = value ? 'dark' : 'light';
        if (themeStore && themeStore.setTheme) {
          themeStore.setTheme(newTheme);
        }
        
        wx.showToast({
          title: value ? '暗色模式已开启' : '暗色模式已关闭',
          icon: 'success',
          duration: 1500
        });
      } catch (error) {
        console.warn('切换主题失败:', error);
        wx.showToast({
          title: value ? '暗色模式已开启' : '暗色模式已关闭',
          icon: 'success',
          duration: 1500
        });
      }
    } else {
      wx.showToast({
        title: value ? '已开启' : '已关闭',
        icon: 'success',
        duration: 1000
      });
    }
  },

  /**
   * 显示语言选择弹窗
   */
  showLanguageSelector() {
    this.setData({
      showLanguageModal: true
    });
  },

  /**
   * 关闭语言选择弹窗
   */
  closeLanguageModal() {
    this.setData({
      showLanguageModal: false
    });
  },

  /**
   * 选择语言
   */
  selectLanguage(e) {
    const { value } = e.currentTarget.dataset;
    const selectedLang = this.data.languageOptions.find(lang => lang.value === value);
    
    this.setData({
      'generalSettings.language': value,
      showLanguageModal: false
    });
    
    this.saveSettings();
    
    wx.showToast({
      title: `已切换至${selectedLang.label}`,
      icon: 'success',
      duration: 1500
    });
  },

  /**
   * 清除缓存
   */
  clearCache() {
    this.setData({
      showClearCacheModal: true
    });
  },

  /**
   * 确认清除缓存
   */
  confirmClearCache() {
    wx.showLoading({
      title: '清除中...'
    });
    
    // 模拟清除过程
    setTimeout(() => {
      wx.hideLoading();
      this.setData({
        showClearCacheModal: false
      });
      
      wx.showToast({
        title: '缓存清除成功',
        icon: 'success',
        duration: 2000
      });
    }, 1500);
  },

  /**
   * 取消清除缓存
   */
  cancelClearCache() {
    this.setData({
      showClearCacheModal: false
    });
  },

  /**
   * 检查更新
   */
  checkUpdate() {
    wx.showLoading({
      title: '检查中...'
    });
    
    // 模拟检查更新
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '已是最新版本',
        icon: 'success',
        duration: 2000
      });
    }, 2000);
  },

  /**
   * 意见反馈
   */
  feedback() {
    wx.showToast({
      title: '感谢您的反馈',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 关于我们
   */
  aboutUs() {
    wx.showModal({
      title: '关于宠物助手',
      content: '宠物助手 v1.0.0\n\n专业的宠物健康管理应用\n帮助您更好地照顾毛孩子\n\n开发团队：Pet Care Studio\n联系邮箱：support@petcare.com',
      confirmText: '知道了',
      showCancel: false
    });
  },

  /**
   * 隐私政策
   */
  privacyPolicy() {
    wx.showToast({
      title: '隐私政策页面开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 用户协议
   */
  userAgreement() {
    wx.showToast({
      title: '用户协议页面开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 显示退出登录确认弹窗
   */
  showLogoutConfirm() {
    this.setData({
      showLogoutModal: true
    });
  },

  /**
   * 确认退出登录
   */
  confirmLogout() {
    wx.showLoading({
      title: '退出中...'
    });
    
    // 清除用户数据
    setTimeout(() => {
      wx.clearStorageSync();
      wx.hideLoading();
      
      wx.showToast({
        title: '已退出登录',
        icon: 'success',
        duration: 2000,
        success() {
          // 返回到登录页面或首页
          wx.reLaunch({
            url: '/pages/index/index'
          });
        }
      });
    }, 1500);
  },

  /**
   * 取消退出登录
   */
  cancelLogout() {
    this.setData({
      showLogoutModal: false
    });
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 重新加载用户信息，确保数据同步
    this.loadUserInfo();
    
    // 确保主题状态正确
    themeStore.initPageTheme(this);
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    // 移除主题监听器
    if (this.themeListener) {
      themeStore.removeListener(this.themeListener);
    }
  }
});