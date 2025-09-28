// 全局关注状态管理
class FollowStore {
  constructor() {
    this.followedUsers = new Set(); // 使用Set存储已关注的用户
    this.listeners = []; // 监听器数组，用于页面状态同步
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
  notifyListeners(userName, isFollowed) {
    this.listeners.forEach(callback => {
      callback(userName, isFollowed);
    });
  }

  // 关注用户
  followUser(userName) {
    this.followedUsers.add(userName);
    this.notifyListeners(userName, true);
  }

  // 取消关注用户
  unfollowUser(userName) {
    this.followedUsers.delete(userName);
    this.notifyListeners(userName, false);
  }

  // 切换关注状态
  toggleFollow(userName) {
    if (this.isFollowed(userName)) {
      this.unfollowUser(userName);
    } else {
      this.followUser(userName);
    }
  }

  // 检查是否已关注
  isFollowed(userName) {
    return this.followedUsers.has(userName);
  }

  // 获取所有已关注用户
  getAllFollowedUsers() {
    return Array.from(this.followedUsers);
  }
}

// 创建全局实例
const followStore = new FollowStore();

// 初始化一些默认关注用户（根据你的需求调整）
followStore.followUser('淋雨的猫');

module.exports = followStore;
