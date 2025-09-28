// pages/Profile/record/Allrecords/Allrecords.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      records: [], // 所有记录列表
      userName: '' // 用户名，从本地存储获取
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      console.log('🚀 Allrecords页面 onLoad 被调用');
      this.loadUserName();
      this.loadAllRecords();
    },
  
    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {
      console.log('🚀 Allrecords页面 onShow 被调用');
      // 页面显示时重新加载数据和用户名，确保获取最新信息
      this.loadUserName();
      this.loadAllRecords();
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
     * 加载所有记录
     */
    loadAllRecords() {
      console.log('📋 loadAllRecords 被调用');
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
        
        // 将宠物数据转换为大事记记录格式
        const petRecords = petList.map(pet => {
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
  
        // 从宠物数据生成体重记录
        const weightRecords = this.generateWeightRecordsFromPets(petList);
  
        // 合并记录，确保体重记录在对应宠物的大事记下面
        const allRecords = [];
        petRecords.forEach(petRecord => {
          allRecords.push(petRecord); // 先添加大事记
          // 找到对应的体重记录
          const correspondingWeightRecord = weightRecords.find(weight => 
            weight.petName === petRecord.petName
          );
          if (correspondingWeightRecord) {
            allRecords.push(correspondingWeightRecord); // 再添加体重记录
          }
        });
  
        // 如果有多余的体重记录（没有对应大事记的），添加到最后
        weightRecords.forEach(weightRecord => {
          const hasCorrespondingPet = petRecords.some(pet => 
            pet.petName === weightRecord.petName
          );
          if (!hasCorrespondingPet) {
            allRecords.push(weightRecord);
          }
        });
  
        this.setData({
          records: allRecords
        });
  
        console.log('加载的记录:', allRecords);
      } catch (error) {
        console.error('加载记录失败:', error);
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        });
      }
    },
  
    /**
     * 从宠物数据生成体重记录
     */
    generateWeightRecordsFromPets(petList) {
      return petList.map(pet => {
        // 计算宠物月龄 - 优先使用出生日期
        const birthDate = pet.birth_date || pet.birthDate;
        const petAge = this.calculatePetAge(birthDate);
        
        // 使用宠物的原始创建时间
        const recordTime = this.getPetRecordTime(pet);
        const recordDate = pet.createTime || new Date().toISOString();
        
        // 获取宠物体重（如果有的话，否则使用默认值）
        let petWeight = pet.weight || '3.6';
        // 确保体重有单位
        if (!petWeight.includes('kg')) {
          petWeight += 'kg';
        }
        
        return {
          id: 'weight_' + pet.id || Date.now().toString(),
          type: 'weight',
          typeLabel: '体重',
          time: recordTime,
          date: recordDate,
          month: petAge,
          petName: pet.name,
          petAvatar: pet.avatar,
          weight: petWeight,
          userName: this.data.userName,
          likes: 0,
          comments: 0,
          isLiked: false
        };
      });
    },
  
    /**
     * 计算宠物月龄 - 精确显示月份和天数
     */
    calculatePetAge(birthDateStr) {
      if (!birthDateStr) {
        return '1个月';
      }
      
      try {
        const birthDate = new Date(birthDateStr);
        const today = new Date();
        
        if (isNaN(birthDate.getTime())) {
          console.warn('无法解析出生日期:', birthDateStr);
          return '1个月';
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
        
        // 计算总月数和剩余天数
        const totalMonths = years * 12 + months;
        
        // 生成精确的年龄显示
        let result;
        if (totalMonths <= 0) {
          // 小于1个月，显示天数
          if (days <= 0) {
            result = '1天';
          } else {
            result = `${days}天`;
          }
        } else if (days === 0) {
          // 整月数，只显示月份
          result = `${totalMonths}个月`;
        } else {
          // 有余天，显示月份+天数
          result = `${totalMonths}个月${days}天`;
        }
        
        console.log('计算月龄结果:', {
          输入: birthDateStr,
          出生日期: birthDate.toLocaleDateString(),
          今天: today.toLocaleDateString(),
          年: years,
          月: months,
          天: days,
          总月数: totalMonths,
          结果: result
        });
        
        return result;
      } catch (error) {
        console.error('计算宠物年龄失败:', error);
        return '1个月';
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
      this.loadAllRecords();
      wx.stopPullDownRefresh();
    },
  
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {
      return {
        title: '我的宠物记录',
        path: '/pages/Profile/record/Allrecords/Allrecords'
      };
    }
  })