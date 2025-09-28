// 全局主题管理工具 - 简化版
var themeStore = {
  listeners: [],
  currentTheme: 'light',
  
  // 初始化
  init: function() {
    try {
      var settings = wx.getStorageSync('appSettings') || {};
      var generalSettings = settings.generalSettings || {};
      this.currentTheme = generalSettings.darkMode ? 'dark' : 'light';
    } catch (error) {
      console.warn('初始化主题失败:', error);
      this.currentTheme = 'light';
    }
  },
  
  // 添加监听器
  addListener: function(callback) {
    if (typeof callback === 'function') {
      this.listeners.push(callback);
    }
  },
  
  // 移除监听器
  removeListener: function(callback) {
    var index = this.listeners.indexOf(callback);
    if (index > -1) {
      this.listeners.splice(index, 1);
    }
  },
  
  // 通知所有监听器
  notifyListeners: function(theme) {
    for (var i = 0; i < this.listeners.length; i++) {
      try {
        this.listeners[i](theme);
      } catch (error) {
        console.warn('通知监听器失败:', error);
      }
    }
  },
  
  // 获取当前主题
  getCurrentTheme: function() {
    return this.currentTheme;
  },
  
  // 设置主题
  setTheme: function(theme) {
    this.currentTheme = theme;
    this.saveThemeToStorage(theme);
    this.applyTheme(theme);
    this.notifyListeners(theme);
    console.log('主题已切换为:', theme);
  },
  
  // 保存主题到本地存储
  saveThemeToStorage: function(theme) {
    try {
      var settings = wx.getStorageSync('appSettings') || {};
      if (!settings.generalSettings) {
        settings.generalSettings = {};
      }
      settings.generalSettings.darkMode = (theme === 'dark');
      wx.setStorageSync('appSettings', settings);
    } catch (error) {
      console.warn('保存主题设置失败:', error);
    }
  },
  
  // 应用主题到页面
  applyTheme: function(theme) {
    try {
      var pages = getCurrentPages();
      if (pages && pages.length > 0) {
        var currentPage = pages[pages.length - 1];
        if (currentPage && currentPage.setData) {
          currentPage.setData({
            themeClass: theme === 'dark' ? 'dark-theme' : 'light-theme',
            isDarkMode: theme === 'dark'
          });
        }
      }
    } catch (error) {
      console.warn('应用主题时出错:', error);
    }
  },
  
  // 初始化页面主题
  initPageTheme: function(page) {
    try {
      if (page && page.setData) {
        page.setData({
          themeClass: this.currentTheme === 'dark' ? 'dark-theme' : 'light-theme',
          isDarkMode: this.currentTheme === 'dark'
        });
      }
    } catch (error) {
      console.warn('初始化页面主题失败:', error);
    }
  },
  
  // 判断是否为暗色模式
  isDarkMode: function() {
    return this.currentTheme === 'dark';
  }
};

// 初始化主题
themeStore.init();

module.exports = themeStore;