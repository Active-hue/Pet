// 暂时注释掉，避免编译错误
// const followStore = require('../../utils/followStore');
const userStore = require('../../utils/userStore');

// 临时的替代功能
const followStore = {
  isFollowing: () => false,
  follow: () => {},
  unfollow: () => {},
  isFollowed: () => false,
  toggleFollow: () => {},
  addListener: () => {},
  removeListener: () => {}
};

Page({  
  onClick(event) {
    wx.showToast({
      title: `点击标签 ${event.detail.name}`,
      icon: 'none',
    });
  },
  data: {
    currentTab: 'community', // 'community' 为社区，'followed' 为关注
    followedUsers: [], // 存储已关注的用户
    // 动态帖子列表，新发布的帖子会添加到这里
    communityPosts: [],
    // 帖子菜单相关
    showDeleteModal: false,
    selectedPostIndex: -1,
    postLinyuIsFollowed: false, // '淋雨的猫' 帖子的关注状态
    postAichishaoIsFollowed: false, // '爱吃烧烤' 帖子的关注状态
    postLinyuLikes: 105, // 淋雨的猫帖子的点赞数
    postLinyuIsLiked: false, // 淋雨的猫帖子的点赞状态
    postLinyuComments: 63, // 淋雨的猫帖子的评论数
    postLinyuShares: 88, // 淋雨的猫帖子的分享数
    postAichishaoLikes: 210, // 爱吃烧烤帖子的点赞数
    postAichishaoIsLiked: false, // 爱吃烧烤帖子的点赞状态
    postAichishaoComments: 95, // 爱吃烧烤帖子的评论数
    postAichishaoShares: 132, // 爱吃烧烤帖子的分享数
    qaCategories: [
      {
        id: 1,
        title: '宠物喂养',
        desc: '宠物爱好者分享喂养经验、饮食建议、营养知...',
        bgColor: '#E6E6FA',
        users: ['https://gd-hbimg.huaban.com/22eef37a76517af1d6c6733a6adccd788c282dfa19444-FlSpmr_fw480webp', 'https://gd-hbimg.huaban.com/726a01ac66c17fce8ae70fd8f6f5d956c67ab53c280c5-dEgBBj_fw480webp', 'https://gd-hbimg.huaban.com/28798ff2437223657794dec62f1eaafff65d740a13f874-VTCDRH_fw480webp'],
        count: '4.5K人参与'
      },
      {
        id: 2,
        title: '宠物训练',
        desc: '宠物训练技巧、行为矫正、社交互动经验分享...',
        bgColor: '#E0FFFF',
        users: ['https://gd-hbimg.huaban.com/f74afec8bcbfae53b1b1fe0c8df7398b8d0bf46a6c3c3-WM9mF1_fw480webp', 'https://gd-hbimg.huaban.com/c4093d0486462105db75a69704e8a6f3ef3bef1ec752f-dm3zg5_fw480webp'],
        count: '2.1K人参与'
      },
      {
        id: 3,
        title: '宠物日记',
        desc: '宠物主人分享日常生活、有趣瞬间、成长记录...',
        bgColor: '#FFE4B5',
        users: ['https://gd-hbimg.huaban.com/9c035ee33506fa06d2371941efeb8503cec774682c15b-7aECpv_fw480webp', 'https://gd-hbimg.huaban.com/ab047d23afda1579f17995c3c13955bb672405d94349c-MmAbFQ_fw480webp'],
        count: '3.2K人参与'
      }
    ],
    // 模拟关注页面的数据，实际开发中这些数据会从后端获取
    followedContent: [
      {
        id: 1,
        type: 'post',
        userName: '淋雨的猫',
        time: '2小时前',
        title: '我家猫咪的第一次洗澡经历，太搞笑了！',
        content: '今天给喵喵洗澡，没想到它居然...', 
        images: ['https://gd-hbimg.huaban.com/c1533cd6d01005c39d4f2b6888e69b7569e9e8b61c3925-8OrBg4_fw480webp'],
        tags: ['猫咪日常', '洗澡体验'],
        likes: 45,
        comments: 89,
        shares: 112,
        isFollowed: false,
        isLiked: false
      }
    ],
    show: true,
    actions: [
      {
        name: '选项',
      },
      {
        name: '选项',
      },
      {
        name: '选项',
        subname: '描述信息',
        openType: 'share',
      },
    ],
    initpanel:[
      {
        url:'/pages/index/index',
        iconfont:"icon-feiji",
        title:"分享",
        count: 88
      },
      {
        url:'/pages/logs/logs',
        iconfont:"icon-zixun2",
        title:"评论",
        count: 63
      },
      {
        url:'/pages/diary/diary',
        iconfont:"icon-qingganshuxing",
        title:"点赞",
        count: 105
      }
    ]
  },
  onLoad: function () {
    // console.log('Pets page loaded');
    
    // 设置自定义tabBar选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 1 // 设置选中项，1为社区页面
      });
    }

    // 初始化关注状态
    this.updateFollowStatus();
    
    // 添加关注状态监听器
    this.followListener = (userName, isFollowed) => {
      this.updateFollowStatus();
    };
    followStore.addListener(this.followListener);
    
    // 添加用户信息变化监听器
    this.userInfoListener = (userInfo) => {
      console.log('收到用户信息更新通知:', userInfo);
      this.loadCommunityPosts(); // 重新加载帖子列表
    };
    userStore.addListener(this.userInfoListener);
  },

  onUnload: function () {
    // 移除监听器
    if (this.followListener) {
      followStore.removeListener(this.followListener);
    }
    if (this.userInfoListener) {
      userStore.removeListener(this.userInfoListener);
    }
  },

  // 更新关注状态
  updateFollowStatus: function () {
    this.setData({
      postLinyuIsFollowed: followStore.isFollowed('淋雨的猫'),
      postAichishaoIsFollowed: followStore.isFollowed('爱吃烧烤')
    });
  },

  onShow: function () {
    // 确保TabBar状态正确
    this.ensureTabBarState();
    
    // 加载新发布的帖子
    this.loadCommunityPosts();
    
    // 同步用户信息，确保头像和昵称是最新的
    this.syncUserInfo();
  },

  /**
   * 同步用户信息
   */
  syncUserInfo: function() {
    // 使用全局用户存储工具获取最新的用户信息
    const currentUserInfo = userStore.formatForDisplay();
    
    // 重新加载帖子列表，因为userStore已经在保存时更新了所有帖子
    this.loadCommunityPosts();
    
    console.log('同步用户信息:', currentUserInfo);
  },

  /**
   * 加载社区帖子列表
   */
  loadCommunityPosts: function() {
    const posts = wx.getStorageSync('communityPosts') || [];
    this.setData({
      communityPosts: posts
    });
    console.log('加载社区帖子:', posts);
  },

  /**
   * 切换动态帖子的点赞状态
   */
  toggleDynamicLike: function(e) {
    const { index } = e.currentTarget.dataset;
    const posts = [...this.data.communityPosts];
    const post = posts[index];
    
    post.isLiked = !post.isLiked;
    post.likes = post.likes + (post.isLiked ? 1 : -1);
    
    this.setData({
      communityPosts: posts
    });
    
    // 保存到本地存储
    wx.setStorageSync('communityPosts', posts);
  },

  /**
   * 切换动态帖子的关注状态
   */
  toggleDynamicFollow: function(e) {
    const { index } = e.currentTarget.dataset;
    const posts = [...this.data.communityPosts];
    const post = posts[index];
    
    post.isFollowed = !post.isFollowed;
    
    this.setData({
      communityPosts: posts
    });
    
    // 保存到本地存储
    wx.setStorageSync('communityPosts', posts);
  },
  onCategoryTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/qa-detail/index?id=${id}`
    });
  },
  onClose() {
    this.setData({ show: false });
  },

  onSelect(event) {
    console.log(event.detail);
  },

  /**
   * 切换社区/关注tab
   */
  switchTab: function (e) {
    const data = e.currentTarget.dataset;
    this.setData({
      currentTab: data.tab
    });
  },

  /**
   * 底部导航栏点击事件
   */
  onBottomNavTap(e) {
    const { url } = e.currentTarget.dataset;
    if (url) {
      wx.navigateTo({
        url: url
      });
    }
  },

  /**
   * 切换关注状态
   */
  toggleFollow(e) {
    const { index, type, postid, username } = e.currentTarget.dataset;
    
    if (postid && username) {
      // 使用全局数据管理关注状态
      followStore.toggleFollow(username);
    } else if (type === 'post' || type === 'question') {
      const key = `followedContent[${index}].isFollowed`;
      this.setData({
        [key]: !this.data.followedContent[index].isFollowed
      });
    }
  },

  /**
   * 切换点赞状态
   */
  toggleLike(e) {
    const { postid, type, index } = e.currentTarget.dataset;
    
    if (postid) {
      // 社区页面的帖子点赞
      const likeKey = `post${postid}Likes`;
      const isLikedKey = `post${postid}IsLiked`;
      
      this.setData({
        [likeKey]: this.data[likeKey] + (this.data[isLikedKey] ? -1 : 1),
        [isLikedKey]: !this.data[isLikedKey]
      });
    } else if (type === 'post' || type === 'question') {
      // 关注页面的帖子点赞
      const key = `followedContent[${index}]`;
      const currentItem = this.data.followedContent[index];
      
      this.setData({
        [`${key}.likes`]: currentItem.likes + (currentItem.isLiked ? -1 : 1),
        [`${key}.isLiked`]: !currentItem.isLiked
      });
    }
  },

  /**
   * 图片加载错误处理
   */
  onImageError(e) {
    // 静默处理图片加载失败，减少控制台警告
    // console.warn('图片加载失败:', e.detail.errMsg);
    
    // 设置默认图片，避免显示破损的图片
    const target = e.currentTarget;
    const { dataset } = target;
    
    // 如果有默认图片，则使用默认图片
    if (dataset.defaultSrc) {
      target.src = dataset.defaultSrc;
    } else {
      // 使用本地默认头像图片
      target.src = '/images/my.png';
    }
  },

  /**
   * 网络请求错误处理
   */
  handleNetworkError(error) {
    console.error('网络请求失败:', error);
    wx.showToast({
      title: '网络连接失败，请稍后重试',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 显示帖子菜单
   */
  showPostMenu: function(e) {
    const { index } = e.currentTarget.dataset;
    this.setData({
      selectedPostIndex: index,
      showDeleteModal: true
    });
  },

  /**
   * 关闭删除弹窗
   */
  closeDeleteModal: function() {
    this.setData({
      showDeleteModal: false,
      selectedPostIndex: -1
    });
  },

  /**
   * 删除帖子
   */
  deletePost: function() {
    const index = this.data.selectedPostIndex;
    if (index >= 0) {
      const posts = [...this.data.communityPosts];
      posts.splice(index, 1);
      
      this.setData({
        communityPosts: posts,
        showDeleteModal: false,
        selectedPostIndex: -1
      });
      
      // 保存到本地存储
      wx.setStorageSync('communityPosts', posts);
      
      wx.showToast({
        title: '删除成功',
        icon: 'success',
        duration: 1500
      });
    }
  },

  /**
   * 添加帖子按钮点击事件
   */
  addPost() {
    wx.navigateTo({
      url: '/pages/Pets/addPost/addPost'
    });
  },

  /**
   * 确保TabBar状态正确的方法
   */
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