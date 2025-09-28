// API配置
// 关闭离线模式，连接真实后端数据库
const USE_OFFLINE_MODE = false; // 设置为 false 连接真实后端API

const API_BASE_URL = (() => {
  if (USE_OFFLINE_MODE) {
    return null; // 离线模式
  }
  
  // 获取当前环境信息
  try {
    const accountInfo = wx.getAccountInfoSync();
    const envVersion = accountInfo.miniProgram.envVersion;
    
    // 开发版、体验版使用本地服务器，正式版使用生产服务器
    if (envVersion === 'develop' || envVersion === 'trial') {
      return 'http://localhost:3000/api';
    } else {
      // 生产环境域名，您需要替换为实际的服务器域名
      return 'https://your-production-domain.com/api';
    }
  } catch (error) {
    console.error('获取环境信息失败，使用离线模式', error);
    return null;
  }
})();

// 通用请求方法
function request(url, options = {}) {
  return new Promise((resolve, reject) => {
    // 如果启用离线模式，直接返回模拟数据
    if (USE_OFFLINE_MODE || !API_BASE_URL) {
      console.log(`🔌 离线模式: ${options.method || 'GET'} ${url}`);
      return handleOfflineRequest(url, options, resolve, reject);
    }
    
    // 添加请求日志
    console.log(`🚀 发起API请求: ${options.method || 'GET'} ${API_BASE_URL}${url}`);
    
    wx.request({
      url: `${API_BASE_URL}${url}`,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        ...options.header
      },
      success: (res) => {
        console.log(`✅ API请求成功: ${options.method || 'GET'} ${url}`, res.data);
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          console.error(`❌ API响应错误: 状态码 ${res.statusCode}`, res.data);
          reject(new Error(res.data.message || `请求失败，状态码: ${res.statusCode}`));
        }
      },
      fail: (err) => {
        console.error(`❌ API请求失败: ${options.method || 'GET'} ${url}`, err);
        
        // 网络失败时自动切换到离线模式
        console.log('🔄 网络失败，切换到离线模式');
        handleOfflineRequest(url, options, resolve, reject);
      }
    });
  });
}

// 离线请求处理
function handleOfflineRequest(url, options, resolve, reject) {
  // 模拟网络延迟
  setTimeout(() => {
    try {
      if (options.method === 'POST' && url === '/pets') {
        // 创建宠物
        const petData = options.data;
        
        // 计算年龄和相伴天数
        const birthDate = new Date(petData.birth_date);
        const adoptDate = new Date(petData.adopt_date);
        const today = new Date();
        
        const ageYears = today.getFullYear() - birthDate.getFullYear();
        const ageMonths = today.getMonth() - birthDate.getMonth();
        const daysTogether = Math.ceil((today - adoptDate) / (1000 * 60 * 60 * 24));
        
        const newPet = {
          id: Date.now(),
          ...petData,
          // 添加兼容字段
          birthDate: petData.birth_date,
          homeDate: petData.adopt_date,
          breed: petData.breed,
          category: petData.breed, // 简化处理
          age_text: `${Math.max(0, ageYears)}岁${Math.max(0, ageMonths)}个月`,
          daysTogether: Math.max(1, daysTogether),
          constellation: getConstellation(birthDate),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        
        // 保存到本地存储（避免重复）
        let petList = wx.getStorageSync('petList') || [];
        
        // 检查是否已存在相同的宠物（根据名字和时间戳判断）
        const isDuplicate = petList.some(existingPet => 
          existingPet.name === newPet.name && 
          Math.abs(existingPet.id - newPet.id) < 10000 // 10秒内的相同名字认为是重复
        );
        
        if (!isDuplicate) {
          petList.push(newPet);
          wx.setStorageSync('petList', petList);
          console.log('✅ 新宠物已保存，当前总数:', petList.length);
        } else {
          console.log('⚠️ 检测到重复宠物，跳过保存');
        }
        
        // 立即更新缓存（使用wx.setStorageSync直接保存）
        wx.setStorageSync('userPets', petList);
        
        console.log('✅ 离线模式：宠物已保存', newPet);
        console.log('📋 当前宠物列表:', petList);
        
        resolve({
          success: true,
          data: newPet,
          message: '宠物创建成功（离线模式）'
        });
      } else if (options.method === 'GET' && url.includes('/pets/user/')) {
        // 获取用户宠物列表
        const petList = wx.getStorageSync('petList') || [];
        
        // 为每个宠物补充计算属性
        const processedPetList = petList.map(pet => {
          const birthDate = pet.birth_date || pet.birthDate;
          const adoptDate = pet.adopt_date || pet.homeDate;
          
          if (birthDate && adoptDate) {
            return {
              ...pet,
              birthDate,
              homeDate: adoptDate,
              ageText: pet.age_text || calculateAge(birthDate),
              daysTogether: pet.daysTogether || calculateDaysTogether(adoptDate),
              constellation: pet.constellation || getConstellation(new Date(birthDate))
            };
          }
          return pet;
        });
        
        console.log('📋 离线模式：获取宠物列表', processedPetList);
        
        resolve({
          success: true,
          data: processedPetList,
          message: '获取宠物列表成功（离线模式）'
        });
      } else if (url === '/locations/provinces') {
        // 离线模式 - 省份数据
        const provinces = [
          { id: 1, name: '北京市' },
          { id: 2, name: '天津市' },
          { id: 3, name: '河北省' },
          { id: 19, name: '广东省' },
          { id: 10, name: '江苏省' },
          { id: 11, name: '浙江省' },
          { id: 15, name: '山东省' },
          { id: 16, name: '河南省' },
          { id: 17, name: '湖北省' },
          { id: 18, name: '湖南省' }
        ];
        resolve({
          success: true,
          data: provinces,
          message: '获取省份列表成功（离线模式）'
        });
      } else if (url.includes('/locations/cities/')) {
        // 离线模式 - 城市数据
        const provinceId = url.split('/').pop();
        let cities = [];
        
        if (provinceId === '3') { // 河北省
          cities = [
            { id: 3, name: '石家庄市' },
            { id: 4, name: '唐山市' },
            { id: 5, name: '秦皇岛市' },
            { id: 6, name: '邯郸市' },
            { id: 7, name: '邢台市' },
            { id: 8, name: '保定市' },
            { id: 9, name: '张家口市' },
            { id: 10, name: '承德市' },
            { id: 11, name: '沧州市' },
            { id: 12, name: '廊坊市' },
            { id: 13, name: '衡水市' }
          ];
        } else if (provinceId === '19') { // 广东省
          cities = [
            { id: 85, name: '广州市' },
            { id: 86, name: '韶关市' },
            { id: 87, name: '深圳市' },
            { id: 88, name: '珠海市' },
            { id: 89, name: '汕头市' },
            { id: 90, name: '佛山市' },
            { id: 91, name: '江门市' },
            { id: 92, name: '湛江市' },
            { id: 93, name: '茂名市' },
            { id: 94, name: '肇庆市' },
            { id: 95, name: '惠州市' },
            { id: 96, name: '梅州市' },
            { id: 97, name: '汕尾市' },
            { id: 98, name: '河源市' },
            { id: 99, name: '阳江市' },
            { id: 100, name: '清远市' },
            { id: 101, name: '东莞市' },
            { id: 102, name: '中山市' },
            { id: 103, name: '潮州市' },
            { id: 104, name: '揭阳市' },
            { id: 105, name: '云浮市' }
          ];
        } else if (provinceId === '1') { // 北京市
          cities = [{ id: 1, name: '北京市' }];
        } else {
          cities = [
            { id: parseInt(provinceId) * 10, name: '市区' },
            { id: parseInt(provinceId) * 10 + 1, name: '郊区' }
          ];
        }
        
        resolve({
          success: true,
          data: cities,
          message: '获取城市列表成功（离线模式）'
        });
      } else if (url.includes('/locations/districts/')) {
        // 离线模式 - 区县数据
        const cityId = url.split('/').pop();
        let districts = [];
        
        if (cityId === '1') { // 北京市
          districts = [
            { id: 1, name: '东城区' },
            { id: 2, name: '西城区' },
            { id: 3, name: '朝阳区' },
            { id: 4, name: '丰台区' },
            { id: 5, name: '石景山区' },
            { id: 6, name: '海淀区' },
            { id: 7, name: '门头沟区' },
            { id: 8, name: '房山区' },
            { id: 9, name: '通州区' },
            { id: 10, name: '顺义区' },
            { id: 11, name: '昌平区' },
            { id: 12, name: '大兴区' },
            { id: 13, name: '怀柔区' },
            { id: 14, name: '平谷区' },
            { id: 15, name: '密云区' },
            { id: 16, name: '延庆区' }
          ];
        } else if (cityId === '85') { // 广州市
          districts = [
            { id: 101, name: '荔湾区' },
            { id: 102, name: '越秀区' },
            { id: 103, name: '海珠区' },
            { id: 104, name: '天河区' },
            { id: 105, name: '白云区' },
            { id: 106, name: '黄埔区' },
            { id: 107, name: '番禺区' },
            { id: 108, name: '花都区' },
            { id: 109, name: '南沙区' },
            { id: 110, name: '从化区' },
            { id: 111, name: '增城区' }
          ];
        } else {
          districts = [
            { id: parseInt(cityId) * 10, name: '市辖区' },
            { id: parseInt(cityId) * 10 + 1, name: '城区' },
            { id: parseInt(cityId) * 10 + 2, name: '郊区' }
          ];
        }
        
        resolve({
          success: true,
          data: districts,
          message: '获取区县列表成功（离线模式）'
        });
      } else {
        // 其他请求
        resolve({
          success: true,
          data: [],
          message: '请求成功（离线模式）'
        });
      }
    } catch (error) {
      reject(new Error('离线模式处理失败: ' + error.message));
    }
  }, 200); // 模拟200ms延迟
}

// 工具函数：计算年龄
function calculateAge(birthDateStr) {
  const birthDate = new Date(birthDateStr);
  const today = new Date();
  
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  if (years > 0) {
    return `${years}岁${months}个月`;
  } else {
    return `${months}个月`;
  }
}

// 工具函数：计算相伴天数
function calculateDaysTogether(homeDateStr) {
  const homeDate = new Date(homeDateStr);
  const today = new Date();
  const diffTime = Math.abs(today - homeDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

// 工具函数：获取星座
function getConstellation(birthDate) {
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return '白羊座';
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return '金牛座';
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) {
    return '双子座';
  } else if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) {
    return '巨蟹座';
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return '狮子座';
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return '处女座';
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) {
    return '天秤座';
  } else if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) {
    return '天蝎座';
  } else if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) {
    return '射手座';
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return '摩羯座';
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return '水瓶座';
  } else {
    return '双鱼座';
  }
}

// 宠物相关API
const petAPI = {
  // 获取用户的宠物列表
  getUserPets(userId) {
    return request(`/pets/user/${userId}`);
  },

  // 获取所有宠物
  getAllPets(userId = null) {
    const params = userId ? `?user_id=${userId}` : '';
    return request(`/pets${params}`);
  },

  // 根据ID获取宠物信息
  getPetById(id) {
    return request(`/pets/${id}`);
  },

  // 创建新宠物
  createPet(petData) {
    return request('/pets', {
      method: 'POST',
      data: petData
    });
  },

  // 更新宠物信息
  updatePet(id, petData) {
    return request(`/pets/${id}`, {
      method: 'PUT',
      data: petData
    });
  },

  // 删除宠物
  deletePet(id) {
    return request(`/pets/${id}`, {
      method: 'DELETE'
    });
  },

  // 搜索宠物
  searchPets(keyword, userId = null) {
    const params = userId ? `?user_id=${userId}` : '';
    return request(`/pets/search/${keyword}${params}`);
  }
};

// 地区相关API
const locationAPI = {
  // 获取所有省份
  getProvinces() {
    return request('/locations/provinces');
  },

  // 获取省份下的城市
  getCities(provinceId) {
    return request(`/locations/cities/${provinceId}`);
  },

  // 获取城市下的区县
  getDistricts(cityId) {
    return request(`/locations/districts/${cityId}`);
  },

  // 获取完整地区数据
  getAllLocations() {
    return request('/locations/all');
  },

  // 搜索地区
  searchLocations(keyword) {
    return request(`/locations/search/${keyword}`);
  },

  // 获取完整地址信息
  getAddressInfo(type, id) {
    return request(`/locations/address/${type}/${id}`);
  }
};

// 用户工具函数
const userUtils = {
  // 获取用户唯一标识（这里使用模拟ID，实际项目中可以使用微信openid）
  getUserId() {
    let userId = wx.getStorageSync('user_id');
    if (!userId) {
      // 生成临时用户ID（实际项目中应该通过微信登录获取openid）
      userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      wx.setStorageSync('user_id', userId);
    }
    return userId;
  },

  // 清除用户数据
  clearUserData() {
    wx.removeStorageSync('user_id');
    wx.removeStorageSync('userPets');
  }
};

// 数据缓存工具
const cacheUtils = {
  // 缓存宠物数据
  cachePets(pets) {
    wx.setStorageSync('userPets', pets);
  },

  // 获取缓存的宠物数据
  getCachedPets() {
    return wx.getStorageSync('userPets') || [];
  },

  // 清除宠物缓存
  clearPetsCache() {
    wx.removeStorageSync('userPets');
  }
};

// 错误处理工具
const errorUtils = {
  // 显示错误提示
  showError(message) {
    wx.showToast({
      title: message || '操作失败',
      icon: 'error',
      duration: 2000
    });
  },

  // 显示成功提示
  showSuccess(message) {
    wx.showToast({
      title: message || '操作成功',
      icon: 'success',
      duration: 2000
    });
  },

  // 显示加载中
  showLoading(message = '加载中...') {
    wx.showLoading({
      title: message,
      mask: true
    });
  },

  // 隐藏加载
  hideLoading() {
    wx.hideLoading();
  }
};

// 导出所有工具
module.exports = {
  petAPI,
  locationAPI,
  userUtils,
  cacheUtils,
  errorUtils,
  API_BASE_URL
};
