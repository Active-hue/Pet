// pages/Pets/users/users.js
// 暂时注释掉，避免编译错误
// const followStore = require('../../../utils/followStore');

// 临时的替代功能
const followStore = {
  isFollowing: () => false,
  follow: () => {},
  unfollow: () => {}
};

Page({
    data: {
      post: {
        userName: '淋雨的猫',
        userAvatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
        time: '11:12 12:03',
        isFollowed: true,
        title: '我家猫咪的日常：温柔与调皮的平衡',
        content: '每天和猫咪相处，都是一次奇妙的体验。它们有时温柔得像一缕阳光，有时又调皮得让人哭笑不得。今天，我的猫咪又给我上了一课..',
        images: [
          'https://gd-hbimg.huaban.com/7ae113c0ab399344f03395156ff210e07a0929e7ddf9b-p0OWw9_fw480webp',
          'https://gd-hbimg.huaban.com/2679c858cada3935708de80c59146a283aa7525946db8-UKA2rb_fw480webp'
        ],
        // tags: ['今日打卡', '情感', '个人成长星球'],
        likes: 105,
        comments: 63,
        shares: 88,
        isLiked: false
      },
      activeTab: 'forward', // 默认显示转发
      forwardList: [
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '汪玉京',
          content: '转发微博',
          time: '11-15 17:38'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/a17e2f0b02999b41d4e0ef65bbf38b857eb94ae4c597-zRwQUm_fw480webp',
          username: 'Beautiful-Angel',
          content: '救命，好好看',
          time: '11-15 20:54'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '蘑菇11m',
          content: '博主说得好',
          time: '11-15 14:54'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '羊羊不吃胡',
          content: '好家伙',
          time: '11-14 20:54'
        }
      ],
      commentList: [
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '颜如玉',
          content: '救命，好好看',
          time: '11-15 20:54',
          source: '南京'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/a17e2f0b02999b41d4e0ef65bbf38b857eb94ae4c597-zRwQUm_fw480webp',
          username: '钢筋水泥',
          content: '夕阳是最美的',
          time: '11-15 23:14',
          source: '福建'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '番茄种子',
          content: '文案深入我心',
          time: '11-15 18:24',
          source: '广东'
        }
      ],
      likeList: [
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '荆花雪月',
          description: '首先你要快乐'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/a17e2f0b02999b41d4e0ef65bbf38b857eb94ae4c597-zRwQUm_fw480webp',
          username: '帅到吴彦祖',
          description: '跟里个浪'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '包子先森',
          description: '我的人生准则'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/a17e2f0b02999b41d4e0ef65bbf38b857eb94ae4c597-zRwQUm_fw480webp',
          username: '糖糖爱汤圆',
          description: '太寒了...'
        },
        {
          avatar: 'https://gd-hbimg.huaban.com/18a9c47851e8b8634882e5c51af8d0bae301974dd043-9k8Vv0_fw480webp',
          username: '北京不悲凉',
          description: '暂无介绍'
        }
      ]
    },
    
    onLoad: function (options) {
      // 页面加载时可以根据需要从其他页面传递过来的参数获取帖子ID，然后加载对应帖子数据
      // 目前直接使用默认数据
      
      // 初始化关注状态
      this.updateFollowStatus();
      
      // 添加关注状态监听器
      this.followListener = (userName, isFollowed) => {
        if (userName === this.data.post.userName) {
          this.setData({
            'post.isFollowed': isFollowed
          });
        }
      };
      followStore.addListener(this.followListener);
    },

    onUnload: function() {
      // 移除监听器
      if (this.followListener) {
        followStore.removeListener(this.followListener);
      }
    },

    // 更新关注状态
    updateFollowStatus: function() {
      this.setData({
        'post.isFollowed': followStore.isFollowed(this.data.post.userName)
      });
    },
    
    switchTab(e) {
      const { tab } = e.currentTarget.dataset;
      this.setData({
        activeTab: tab
      });
    },
    
    toggleFollow() {
      // 使用全局数据管理关注状态
      followStore.toggleFollow(this.data.post.userName);
    },
    
    toggleLike() {
      this.setData({
        'post.isLiked': !this.data.post.isLiked,
        'post.likes': this.data.post.likes + (this.data.post.isLiked ? -1 : 1)
      });
    },
    
    onShareAppMessage() {
      // 分享功能
      return {
        title: this.data.post.title,
        path: '/pages/pets/users/users?id=YOUR_POST_ID' // 替换为实际的帖子ID
      };
    }
  });