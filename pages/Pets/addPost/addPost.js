// pages/Pets/addPost/addPost.js
const userStore = require('../../../utils/userStore');

Page({
  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      name: '我',
      avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'
    },
    postContent: '',
    imageList: [],
    tagList: [
      { id: 1, name: '猫咪日常', selected: false },
      { id: 2, name: '狗狗生活', selected: false },
      { id: 3, name: '宠物健康', selected: false },
      { id: 4, name: '宠物训练', selected: false },
      { id: 5, name: '宠物美食', selected: false },
      { id: 6, name: '萌宠分享', selected: false },
      { id: 7, name: '宠物用品', selected: false },
      { id: 8, name: '宠物医疗', selected: false }
    ],
    allowComments: true,
    allowShare: true,
    canPublish: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadUserInfo();
    this.checkCanPublish();
  },

  /**
   * 从Profile页面加载用户信息
   */
  loadUserInfo() {
    // 使用全局用户存储工具获取用户信息
    const userInfo = userStore.formatForDisplay();
    
    this.setData({
      userInfo: userInfo
    });
    
    console.log('加载用户信息:', this.data.userInfo);
  },


  /**
   * 内容输入处理
   */
  onContentInput(e) {
    this.setData({
      postContent: e.detail.value
    });
    this.checkCanPublish();
  },

  /**
   * 检查是否可以发布
   */
  checkCanPublish() {
    const canPublish = this.data.postContent.trim().length > 0 || this.data.imageList.length > 0;
    this.setData({
      canPublish
    });
  },

  /**
   * 选择图片
   */
  chooseImage() {
    const that = this;
    wx.chooseMedia({
      count: 9 - this.data.imageList.length,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success(res) {
        const tempFiles = res.tempFiles.map(file => file.tempFilePath);
        that.setData({
          imageList: [...that.data.imageList, ...tempFiles]
        });
        that.checkCanPublish();
      },
      fail(err) {
        console.error('选择图片失败：', err);
        wx.showToast({
          title: '选择图片失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 预览图片
   */
  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      current: this.data.imageList[index],
      urls: this.data.imageList
    });
  },

  /**
   * 删除图片
   */
  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const imageList = [...this.data.imageList];
    imageList.splice(index, 1);
    this.setData({
      imageList
    });
    this.checkCanPublish();
  },

  /**
   * 切换标签选择状态
   */
  toggleTag(e) {
    const index = e.currentTarget.dataset.index;
    const tagList = [...this.data.tagList];
    tagList[index].selected = !tagList[index].selected;
    this.setData({
      tagList
    });
  },

  /**
   * 评论开关变化
   */
  onCommentSwitchChange(e) {
    this.setData({
      allowComments: e.detail.value
    });
  },

  /**
   * 分享开关变化
   */
  onShareSwitchChange(e) {
    this.setData({
      allowShare: e.detail.value
    });
  },

  /**
   * 发布帖子
   */
  publishPost() {
    if (!this.data.canPublish) {
      return;
    }

    const selectedTags = this.data.tagList.filter(tag => tag.selected).map(tag => tag.name);
    
    // 显示发布中提示
    wx.showLoading({
      title: '发布中...'
    });

    // 模拟发布过程
    setTimeout(() => {
      wx.hideLoading();
      
      // 创建新帖子数据
      const newPost = {
        id: Date.now(), // 使用时间戳作为唯一ID
        userName: this.data.userInfo.name,
        userAvatar: this.data.userInfo.avatar,
        time: this.formatTime(new Date()),
        title: this.generateTitle(this.data.postContent), // 从内容生成标题
        content: this.data.postContent,
        images: this.data.imageList,
        tags: selectedTags,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        isFollowed: false,
        allowComments: this.data.allowComments,
        allowShare: this.data.allowShare,
        createTime: new Date().toISOString()
      };

      // 获取现有帖子列表
      const existingPosts = wx.getStorageSync('communityPosts') || [];
      
      // 将新帖子添加到列表顶部
      existingPosts.unshift(newPost);
      
      // 保存到本地存储
      wx.setStorageSync('communityPosts', existingPosts);
      
      console.log('发布帖子成功：', newPost);

      // 发布成功提示
      wx.showToast({
        title: '发布成功',
        icon: 'success',
        duration: 2000,
        success() {
          // 延迟返回上一页
          setTimeout(() => {
            wx.navigateBack();
          }, 1000);
        }
      });
    }, 1500);
  },

  /**
   * 格式化时间显示
   */
  formatTime(date) {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffMins < 1) {
      return '刚刚';
    } else if (diffMins < 60) {
      return `${diffMins}分钟前`;
    } else if (diffHours < 24) {
      return `${diffHours}小时前`;
    } else {
      const month = date.getMonth() + 1;
      const day = date.getDate();
      const hour = date.getHours().toString().padStart(2, '0');
      const minute = date.getMinutes().toString().padStart(2, '0');
      return `${month}:${day} ${hour}:${minute}`;
    }
  },

  /**
   * 从内容生成标题（取前20个字符）
   */
  generateTitle(content) {
    if (!content || content.trim().length === 0) {
      return '分享生活中的美好时光';
    }
    
    const cleanContent = content.trim();
    if (cleanContent.length <= 20) {
      return cleanContent;
    }
    
    return cleanContent.substring(0, 20) + '...';
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 重新加载用户信息，确保数据同步
    this.loadUserInfo();
    // 可以在这里重新检查发布状态
    this.checkCanPublish();
  }
})