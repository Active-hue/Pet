// 全局用户信息管理工具
class UserStore {
  constructor() {
    this.listeners = []; // 监听器数组，用于页面状态同步
    this.defaultUserInfo = {
      username: '本本11118976',
      avatarUrl: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'
    };
  }

  // 添加监听器
  addListener(callback) {
    this.listeners.push(callback);
  }

  // 移除监听器
  removeListener(callback) {
    const index = this.listeners.indexOf(callback);
    if (index > -1) {
      this.listeners.splice(index, 1);
    }
  }

  // 通知所有监听器
  notifyListeners(userInfo) {
    this.listeners.forEach(callback => {
      callback(userInfo);
    });
  }

  // 获取用户信息
  getUserInfo() {
    const userProfile = wx.getStorageSync('userProfile') || {};
    return {
      username: userProfile.username || this.defaultUserInfo.username,
      avatarUrl: userProfile.avatarUrl || this.defaultUserInfo.avatarUrl
    };
  }

  // 保存用户信息
  saveUserInfo(userInfo) {
    wx.setStorageSync('userProfile', userInfo);
    
    // 通知所有监听器
    this.notifyListeners(userInfo);
    
    // 更新所有相关的帖子数据
    this.updateUserInfoInAllPosts(userInfo);
    
    console.log('用户信息已保存并同步:', userInfo);
  }

  // 更新所有帖子中的用户信息
  updateUserInfoInAllPosts(userInfo) {
    const posts = wx.getStorageSync('communityPosts') || [];
    let hasUpdates = false;
    
    const updatedPosts = posts.map(post => {
      // 检查是否是当前用户的帖子
      if (this.isUserPost(post, userInfo)) {
        hasUpdates = true;
        return {
          ...post,
          userName: userInfo.username,
          userAvatar: userInfo.avatarUrl
        };
      }
      return post;
    });
    
    if (hasUpdates) {
      wx.setStorageSync('communityPosts', updatedPosts);
      console.log('已更新帖子中的用户信息');
    }
  }

  // 判断是否是用户自己的帖子
  isUserPost(post, userInfo) {
    // 通过多种方式判断是否是用户自己的帖子
    return (
      post.userName === '本本11118976' || 
      post.userName === userInfo.username ||
      post.userName === this.defaultUserInfo.username ||
      (post.userAvatar && post.userAvatar.includes('icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg'))
    );
  }

  // 格式化用户信息为显示格式
  formatForDisplay() {
    const userInfo = this.getUserInfo();
    return {
      name: userInfo.username,
      avatar: userInfo.avatarUrl
    };
  }
}

// 创建全局实例
const userStore = new UserStore();

module.exports = userStore;
