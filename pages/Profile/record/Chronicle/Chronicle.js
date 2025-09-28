// pages/Profile/record/Chronicle/Chronicle.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      records: [], // 大事记记录列表
      userName: '' // 用户名，从本地存储获取
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      console.log('🚀 Chronicle页面 onLoad 被调用');
      this.loadUserName();
      this.loadChronicleRecords();
    },
  
    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {
      console.log('🚀 Chronicle页面 onShow 被调用');
      // 页面显示时重新加载数据和用户名，确保获取最新信息
      this.loadUserName();
      this.loadChronicleRecords();
    },
  
    /**
     * 加载用户名
     */
    loadUserName() {
      console.log('👤 loadUserName 被调用');
      const userProfile = wx.getStorageSync('userProfile') || {};
      const userName = userProfile.username || '本本11118976'; // 如果没有保存的用户名，使用默认值
      this.setData({
        userName: userName
      });
      console.log('✅ 加载的用户名:', userName);
    },
  
    /**
     * 加载大事记记录（只加载宠物出生记录）
     */
    loadChronicleRecords() {
      console.log('📋 loadChronicleRecords 被调用');
      try {
        // 调试：检查本地存储中的所有键
        const storage = wx.getStorageInfoSync();
        console.log('💾 本地存储信息:', storage);
        
        // 从本地存储获取宠物列表
        const petList = wx.getStorageSync('petList') || [];
        console.log('📊 加载宠物列表:', petList.length, petList);
        
        // 如果宠物列表为空，显示空状态信息
        if (petList.length === 0) {
          console.log('⚠️ 宠物列表为空，显示空状态');
          this.setData({
            records: []
          });
          return;
        }
        
        // 将宠物数据转换为大事记记录格式（只包含出生记录）
        const chronicleRecords = petList.map(pet => {
          // 格式化日期
          const adoptDate = this.formatDate(pet.adopt_date || pet.selectedDate);
          
          // 使用宠物的原始创建时间
          const recordTime = this.getPetRecordTime(pet);
          console.log('🐾 处理宠物:', pet.name, '使用时间:', recordTime);
          
          return {
            id: pet.id || Date.now().toString(),
            type: 'birth', // 记录类型：出生记录
            typeLabel: '大事记',
            time: recordTime,
            date: adoptDate,
            petName: pet.name,
            petAvatar: pet.avatar,
            content: `今天${pet.name}出生啦`,
            userName: this.data.userName,
            likes: 0,
            comments: 0,
            isLiked: false
          };
        });
  
        this.setData({
          records: chronicleRecords
        });
  
        console.log('加载的大事记记录:', chronicleRecords);
      } catch (error) {
        console.error('加载大事记记录失败:', error);
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        });
      }
    },
  
    /**
     * 格式化日期
     */
    formatDate(dateStr) {
      if (!dateStr) return '';
      
      // 处理不同的日期格式
      let date;
      if (dateStr.includes('.')) {
        date = new Date(dateStr.replace(/\./g, '-'));
      } else {
        date = new Date(dateStr);
      }
      
      if (isNaN(date.getTime())) {
        return dateStr; // 如果无法解析，返回原字符串
      }
      
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      
      return `${year}.${month}.${day}`;
    },
  
    /**
     * 获取当前时间
     */
    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes}`;
    },
  
    /**
     * 格式化记录时间 - 支持多种时间格式
     */
    formatRecordTime(timeStr) {
      if (!timeStr) return this.getCurrentTime();
      
      try {
        let date;
        
        // 处理数据库格式：2025-09-18 15:18:22
        if (typeof timeStr === 'string' && timeStr.includes(' ') && timeStr.includes(':')) {
          date = new Date(timeStr);
        }
        // 处理ISO格式：2025-09-18T15:18:22.000Z
        else if (typeof timeStr === 'string' && (timeStr.includes('T') || timeStr.includes('-'))) {
          date = new Date(timeStr);
        }
        // 处理时间戳
        else if (!isNaN(timeStr)) {
          date = new Date(parseInt(timeStr));
        }
        // 直接尝试解析
        else {
          date = new Date(timeStr);
        }
        
        if (isNaN(date.getTime())) {
          console.warn('无法解析时间:', timeStr);
          return this.getCurrentTime();
        }
        
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const result = `${hours}:${minutes}`;
        
        console.log('✅ 时间格式化:', timeStr, '->', result);
        return result;
      } catch (error) {
        console.error('格式化记录时间失败:', timeStr, error);
        return this.getCurrentTime();
      }
    },
  
    /**
     * 获取宠物记录时间 - 优先使用创建时间，否则根据ID推断
     */
    getPetRecordTime(pet) {
      try {
        console.log('🕐 获取宠物记录时间:', pet.name, {
          createTime: pet.createTime,
          created_at: pet.created_at,
          id: pet.id
        });
        
        // 优先使用数据库的created_at字段
        if (pet.created_at) {
          const result = this.formatRecordTime(pet.created_at);
          console.log('✅ 使用created_at:', pet.created_at, '->', result);
          return result;
        }
        
        // 其次使用createTime字段
        if (pet.createTime) {
          const result = this.formatRecordTime(pet.createTime);
          console.log('✅ 使用createTime:', pet.createTime, '->', result);
          return result;
        }
        
        // 如果ID是时间戳格式，尝试从ID推断时间
        if (pet.id && !isNaN(pet.id) && pet.id.toString().length >= 13) {
          try {
            const timestamp = parseInt(pet.id);
            const date = new Date(timestamp);
            if (!isNaN(date.getTime()) && date.getFullYear() > 2020) {
              const result = this.formatRecordTime(date.toISOString());
              console.log('✅ 从ID推断时间:', pet.id, '->', result);
              return result;
            }
          } catch (error) {
            console.log('❌ 无法从ID推断时间:', pet.id, error);
          }
        }
        
        // 都没有的话，使用当前时间作为兜底
        const result = this.getCurrentTime();
        console.log('⏰ 使用当前时间作为兜底:', result);
        return result;
      } catch (error) {
        console.error('❌ getPetRecordTime出错:', error);
        return this.getCurrentTime();
      }
    },
  
    /**
     * 点赞功能
     */
    toggleLike(e) {
      const index = e.currentTarget.dataset.index;
      const records = this.data.records;
      const record = records[index];
      
      record.isLiked = !record.isLiked;
      record.likes += record.isLiked ? 1 : -1;
      
      this.setData({
        [`records[${index}]`]: record
      });
      
      wx.showToast({
        title: record.isLiked ? '已点赞' : '取消点赞',
        icon: 'none',
        duration: 1000
      });
    },
  
    /**
     * 评论功能
     */
    showComments(e) {
      const index = e.currentTarget.dataset.index;
      wx.showToast({
        title: '评论功能开发中',
        icon: 'none'
      });
    },
  
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh() {
      this.loadChronicleRecords();
      wx.stopPullDownRefresh();
    },
  
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {
      return {
        title: '我的宠物大事记',
        path: '/pages/Profile/record/Chronicle/Chronicle'
      };
    }
  })