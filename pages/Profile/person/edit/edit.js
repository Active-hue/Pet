// pages/Profile/person/edit/edit.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatar: '',
      nickname: '',
      birthday: '',
      gender: '',
      location: '',
      id: '',
      phone: ''
    },
    showGenderModal: false,
    selectedGender: '',
    genderOptions: ['男', '女'],
    pickerValue: [0],
    showBirthdayModal: false,
    selectedBirthday: '',
    yearOptions: [],
    monthOptions: [],
    dayOptions: [],
    birthdayPickerValue: [0, 0, 0],
    showLocationModal: false,
    selectedLocation: '',
    provinceOptions: [],
    cityOptions: [],
    districtOptions: [],
    locationPickerValue: [0, 0, 0],
    locationData: {},
    isLoadingLocation: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadUserInfo();
    this.initBirthdayOptions();
    this.initLocationData();
  },
  
  /**
   * 调试地区API连接
   */
  debugLocationAPI() {
    const { locationAPI } = require('../../../../utils/api');
    console.log('🔍 开始调试地区API连接...');
    
    locationAPI.getProvinces()
      .then(res => {
        console.log('✅ API连接正常，获取到省份数据:', res);
      })
      .catch(error => {
        console.error('❌ API连接失败:', error);
        wx.showToast({
          title: 'API连接失败，请检查服务器',
          icon: 'error',
          duration: 3000
        });
      });
  },

  /**
   * 加载用户信息
   */
  loadUserInfo() {
    // 从本地存储获取用户信息
    const userProfile = wx.getStorageSync('userProfile');
    if (userProfile) {
      this.setData({
      userInfo: {
        avatar: userProfile.avatarUrl || 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0',
        nickname: userProfile.username || '本本11118976',
        birthday: userProfile.birthday || '',
        gender: userProfile.gender || '',
        location: userProfile.location || '',
        id: userProfile.id || '11118976',
        phone: userProfile.phone || '15267648941'
      }
      });
    } else {
      // 使用默认数据
      this.setData({
        userInfo: {
          avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0',
          nickname: '本本11118976',
          birthday: '',
          gender: '',
          location: '',
          id: '11118976',
          phone: '15267648941'
        }
      });
    }
  },

  /**
   * 微信原生头像选择回调
   */
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    console.log('微信原生头像选择成功', avatarUrl);
    this.setData({
      'userInfo.avatar': avatarUrl
    });
    wx.showToast({
      title: '头像已更新',
      icon: 'success',
      duration: 1500
    });
  },

  /**
   * 编辑昵称
   */
  onEditNickname() {
    wx.showModal({
      title: '编辑昵称',
      editable: true,
      placeholderText: '请输入昵称',
      content: this.data.userInfo.nickname,
      success: (res) => {
        if (res.confirm && res.content.trim()) {
          this.setData({
            'userInfo.nickname': res.content.trim()
          });
        }
      }
    });
  },

  /**
   * 编辑生日
   */
  onEditBirthday() {
    // 获取今天的日期
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1; // getMonth()返回0-11，需要+1
    const currentDay = today.getDate();
    
    let yearIndex = currentYear - 2000; // 年份数组从2000年开始
    let monthIndex = currentMonth - 1; // 月份数组从1开始，picker-view索引从0开始
    let dayIndex = currentDay - 1; // 日期数组从1开始，picker-view索引从0开始
    
    // 如果用户已经设置过生日，则使用用户设置的生日
    const userBirthday = this.data.userInfo.birthday;
    if (userBirthday) {
      const [year, month, day] = userBirthday.split('-');
      yearIndex = parseInt(year) - 2000;
      monthIndex = parseInt(month) - 1;
      dayIndex = parseInt(day) - 1;
    }
    
    this.setData({
      showBirthdayModal: true,
      birthdayPickerValue: [yearIndex, monthIndex, dayIndex]
    });
  },

  /**
   * 初始化生日选项
   */
  initBirthdayOptions() {
    const currentYear = new Date().getFullYear();
    const years = [];
    const months = [];
    const days = [];
    
    // 生成年份选项 (2000-2300)
    for (let i = 2000; i <= 2300; i++) {
      years.push(i);
    }
    
    // 生成月份选项 (1-12)
    for (let i = 1; i <= 12; i++) {
      months.push(i);
    }
    
    // 生成日期选项 (1-31)
    for (let i = 1; i <= 31; i++) {
      days.push(i);
    }
    
    this.setData({
      yearOptions: years,
      monthOptions: months,
      dayOptions: days
    });
  },

  /**
   * 隐藏生日选择弹窗
   */
  hideBirthdayModal() {
    this.setData({
      showBirthdayModal: false
    });
  },

  /**
   * 生日picker滚动选择
   */
  onBirthdayPickerChange(e) {
    const [yearIndex, monthIndex, dayIndex] = e.detail.value;
    const year = this.data.yearOptions[yearIndex];
    const month = this.data.monthOptions[monthIndex];
    const day = this.data.dayOptions[dayIndex];
    
    // 检查日期有效性
    const daysInMonth = new Date(year, month, 0).getDate();
    const validDay = Math.min(day, daysInMonth);
    
    const birthday = `${year}-${String(month).padStart(2, '0')}-${String(validDay).padStart(2, '0')}`;
    
    this.setData({
      selectedBirthday: birthday,
      birthdayPickerValue: e.detail.value
    });
  },

  /**
   * 确认生日选择
   */
  confirmBirthday() {
    const [yearIndex, monthIndex, dayIndex] = this.data.birthdayPickerValue;
    const year = this.data.yearOptions[yearIndex];
    const month = this.data.monthOptions[monthIndex];
    const day = this.data.dayOptions[dayIndex];
    
    // 检查日期有效性
    const daysInMonth = new Date(year, month, 0).getDate();
    const validDay = Math.min(day, daysInMonth);
    
    const birthday = `${year}-${String(month).padStart(2, '0')}-${String(validDay).padStart(2, '0')}`;
    
    this.setData({
      'userInfo.birthday': birthday,
      showBirthdayModal: false
    });
  },

  /**
   * 编辑性别
   */
  onEditGender() {
    // 根据当前性别设置picker初始位置
    const currentGender = this.data.userInfo.gender;
    let pickerIndex = 0;
    if (currentGender === '女') {
      pickerIndex = 1;
    }
    
    this.setData({
      showGenderModal: true,
      selectedGender: currentGender || '男',
      pickerValue: [pickerIndex]
    });
  },

  /**
   * 隐藏性别选择弹窗
   */
  hideGenderModal() {
    this.setData({
      showGenderModal: false
    });
  },

  /**
   * 阻止事件冒泡
   */
  stopPropagation() {
    // 阻止点击弹窗内容区域时关闭弹窗
  },

  /**
   * picker滚动选择
   */
  onPickerChange(e) {
    const index = e.detail.value[0];
    const selectedGender = this.data.genderOptions[index];
    this.setData({
      selectedGender: selectedGender,
      pickerValue: e.detail.value
    });
  },

  /**
   * 确认性别选择
   */
  confirmGender() {
    this.setData({
      'userInfo.gender': this.data.selectedGender,
      showGenderModal: false
    });
  },

  /**
   * 编辑地区
   */
  onEditLocation() {
    // 先加载地区数据
    this.loadLocationData();
    
    // 显示弹窗
    this.setData({
      showLocationModal: true,
      locationPickerValue: [0, 0, 0]
    });
  },

  /**
   * 初始化地区数据
   */
  initLocationData() {
    // 暂时不加载，等用户点击时再加载
    this.setData({
      provinceOptions: [],
      cityOptions: [],
      districtOptions: [],
      isLoadingLocation: false
    });
  },

  /**
   * 加载地区数据（真正的加载）
   */
  loadLocationData() {
    // 如果已经加载过省份数据，就不重复加载
    if (this.data.provinceOptions && this.data.provinceOptions.length > 0) {
      return;
    }

    // 引入地区API
    const { locationAPI, errorUtils } = require('../../../../utils/api');
    
    this.setData({ isLoadingLocation: true });
    
    // 从API获取省份数据
    locationAPI.getProvinces()
      .then(res => {
        if (res.success && res.data) {
          // 将API返回的数据转换为前端需要的格式
          const provinces = res.data.map(province => ({
            id: province.id,
            code: province.code,
            name: province.name
          }));
          
          this.setData({
            provinceOptions: provinces,
            cityOptions: [],
            districtOptions: [],
            isLoadingLocation: false
          });
          
          // 默认加载第一个省份的城市数据
          if (provinces.length > 0) {
            this.loadCitiesByProvinceCode(provinces[0].code);
          }
        } else {
          throw new Error(res.message || '获取省份数据失败');
        }
      })
      .catch(error => {
        console.error('获取省份数据失败:', error);
        errorUtils.showError('网络异常，使用离线数据');
        // 降级到离线数据
        this.initLocationDataOffline();
      });
  },

  /**
   * 离线模式地区数据初始化（作为后备方案）
   */
  initLocationDataOffline() {
    // 完整的省份数据
    const provinces = [
      { id: 1, code: '010000', name: '北京市' },
      { id: 2, code: '020000', name: '天津市' },
      { id: 3, code: '030000', name: '河北省' },
      { id: 4, code: '040000', name: '山西省' },
      { id: 5, code: '050000', name: '内蒙古自治区' },
      { id: 6, code: '060000', name: '辽宁省' },
      { id: 7, code: '070000', name: '吉林省' },
      { id: 8, code: '080000', name: '黑龙江省' },
      { id: 9, code: '090000', name: '上海市' },
      { id: 10, code: '100000', name: '江苏省' },
      { id: 11, code: '110000', name: '浙江省' },
      { id: 12, code: '120000', name: '安徽省' },
      { id: 13, code: '130000', name: '福建省' },
      { id: 14, code: '140000', name: '江西省' },
      { id: 15, code: '150000', name: '山东省' },
      { id: 16, code: '160000', name: '河南省' },
      { id: 17, code: '170000', name: '湖北省' },
      { id: 18, code: '180000', name: '湖南省' },
      { id: 19, code: '190000', name: '广东省' },
      { id: 20, code: '200000', name: '广西壮族自治区' },
      { id: 21, code: '210000', name: '海南省' },
      { id: 22, code: '220000', name: '重庆市' },
      { id: 23, code: '230000', name: '四川省' },
      { id: 24, code: '240000', name: '贵州省' },
      { id: 25, code: '250000', name: '云南省' },
      { id: 26, code: '260000', name: '西藏自治区' },
      { id: 27, code: '270000', name: '陕西省' },
      { id: 28, code: '280000', name: '甘肃省' },
      { id: 29, code: '290000', name: '青海省' },
      { id: 30, code: '300000', name: '宁夏回族自治区' },
      { id: 31, code: '310000', name: '新疆维吾尔自治区' }
    ];
    
    this.setData({
      provinceOptions: provinces,
      cityOptions: [],
      districtOptions: [],
      isLoadingLocation: false
    });
    
    // 默认加载第一个省份的城市数据
    if (provinces.length > 0) {
      this.loadCitiesByProvinceCode(provinces[0].code);
    }
  },

  /**
   * 根据省份代码加载城市
   */
  loadCitiesByProvinceCode(provinceCode) {
    const { locationAPI, errorUtils } = require('../../../../utils/api');
    
    locationAPI.getCities(provinceCode)
      .then(res => {
        if (res.success && res.data) {
          const cities = res.data.map(city => ({
            id: city.id,
            code: city.code,
            name: city.name,
            parent_code: city.parent_code
          }));
          
          this.setData({ cityOptions: cities });
          
          // 默认加载第一个城市的区县数据
          if (cities.length > 0) {
            this.loadDistrictsByCityCode(cities[0].code);
          }
        } else {
          throw new Error(res.message || '获取城市数据失败');
        }
      })
      .catch(error => {
        console.error('获取城市数据失败:', error);
        // 降级到离线数据
        this.loadCitiesOffline(provinceCode);
      });
  },

  /**
   * 根据省份ID加载城市（兼容旧方法）
   */
  loadCitiesByProvinceId(provinceId) {
    // 查找对应的省份代码
    const province = this.data.provinceOptions.find(p => p.id === provinceId);
    if (province && province.code) {
      this.loadCitiesByProvinceCode(province.code);
    } else {
      // 降级到离线数据
      this.loadCitiesOffline(provinceId);
    }
  },

  /**
   * 离线模式加载城市数据
   */
  loadCitiesOffline(provinceId) {
    let cities = [];
    
    if (provinceId === 3) { // 河北省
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
    } else if (provinceId === 19) { // 广东省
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
    } else if (provinceId === 1) { // 北京市
      cities = [{ id: 1, name: '北京市' }];
    } else if (provinceId === 10) { // 江苏省
      cities = [
        { id: 25, name: '南京市' },
        { id: 26, name: '无锡市' },
        { id: 27, name: '徐州市' },
        { id: 28, name: '常州市' },
        { id: 29, name: '苏州市' },
        { id: 30, name: '南通市' },
        { id: 31, name: '连云港市' },
        { id: 32, name: '淮安市' },
        { id: 33, name: '盐城市' },
        { id: 34, name: '扬州市' },
        { id: 35, name: '镇江市' },
        { id: 36, name: '泰州市' },
        { id: 37, name: '宿迁市' }
      ];
    } else if (provinceId === 11) { // 浙江省
      cities = [
        { id: 38, name: '杭州市' },
        { id: 39, name: '宁波市' },
        { id: 40, name: '温州市' },
        { id: 41, name: '嘉兴市' },
        { id: 42, name: '湖州市' },
        { id: 43, name: '绍兴市' },
        { id: 44, name: '金华市' },
        { id: 45, name: '衢州市' },
        { id: 46, name: '舟山市' },
        { id: 47, name: '台州市' },
        { id: 48, name: '丽水市' }
      ];
    } else {
      cities = [
        { id: provinceId * 10, name: '市区' },
        { id: provinceId * 10 + 1, name: '郊区' }
      ];
    }
    
    this.setData({ cityOptions: cities });
    
    // 默认加载第一个城市的区县
    if (cities.length > 0) {
      this.loadDistrictsOffline(cities[0].id);
    }
  },

  /**
   * 根据省份索引加载城市（兼容旧方法）
   */
  loadCitiesByProvince(provinceIndex) {
    const province = this.data.provinceOptions[provinceIndex];
    if (province && province.code) {
      this.loadCitiesByProvinceCode(province.code);
    } else if (province && province.id) {
      this.loadCitiesByProvinceId(province.id);
    }
  },

  /**
   * 根据城市代码加载区县
   */
  loadDistrictsByCityCode(cityCode) {
    const { locationAPI, errorUtils } = require('../../../../utils/api');
    
    locationAPI.getDistricts(cityCode)
      .then(res => {
        if (res.success && res.data) {
          const districts = res.data.map(district => ({
            id: district.id,
            code: district.code,
            name: district.name,
            parent_code: district.parent_code
          }));
          
          this.setData({ districtOptions: districts });
        } else {
          throw new Error(res.message || '获取区县数据失败');
        }
      })
      .catch(error => {
        console.error('获取区县数据失败:', error);
        // 降级到离线数据
        this.loadDistrictsOffline(cityCode);
      });
  },

  /**
   * 根据城市ID加载区县（兼容旧方法）
   */
  loadDistrictsByCityId(cityId) {
    // 查找对应的城市代码
    const city = this.data.cityOptions.find(c => c.id === cityId);
    if (city && city.code) {
      this.loadDistrictsByCityCode(city.code);
    } else {
      // 降级到离线数据
      this.loadDistrictsOffline(cityId);
    }
  },

  /**
   * 离线模式加载区县数据
   */
  loadDistrictsOffline(cityId) {
    let districts = [];
    
    if (cityId === 1) { // 北京市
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
    } else if (cityId === 85) { // 广州市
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
    } else if (cityId === 38) { // 杭州市
      districts = [
        { id: 201, name: '上城区' },
        { id: 202, name: '拱墅区' },
        { id: 203, name: '西湖区' },
        { id: 204, name: '滨江区' },
        { id: 205, name: '萧山区' },
        { id: 206, name: '余杭区' },
        { id: 207, name: '临平区' },
        { id: 208, name: '钱塘区' },
        { id: 209, name: '富阳区' },
        { id: 210, name: '临安区' },
        { id: 211, name: '桐庐县' },
        { id: 212, name: '淳安县' },
        { id: 213, name: '建德市' }
      ];
    } else {
      districts = [
        { id: cityId * 10, name: '市辖区' },
        { id: cityId * 10 + 1, name: '城区' },
        { id: cityId * 10 + 2, name: '郊区' }
      ];
    }
    
    this.setData({ districtOptions: districts });
  },

  /**
   * 根据城市索引加载区县（兼容旧方法）
   */
  loadDistrictsByCity(cityIndex) {
    const city = this.data.cityOptions[cityIndex];
    if (city && city.code) {
      this.loadDistrictsByCityCode(city.code);
    } else if (city && city.id) {
      this.loadDistrictsByCityId(city.id);
    }
  },

  /**
   * 隐藏地区选择弹窗
   */
  hideLocationModal() {
    this.setData({
      showLocationModal: false
    });
  },

  /**
   * 地区picker滚动选择
   */
  onLocationPickerChange(e) {
    const [provinceIndex, cityIndex, districtIndex] = e.detail.value;
    const oldValues = this.data.locationPickerValue;
    
    // 如果省份改变，重新加载城市和区县
    if (provinceIndex !== oldValues[0]) {
      this.loadCitiesByProvince(provinceIndex);
      this.setData({
        locationPickerValue: [provinceIndex, 0, 0]
      });
      return;
    }
    
    // 如果城市改变，重新加载区县
    if (cityIndex !== oldValues[1]) {
      this.loadDistrictsByCity(cityIndex);
      this.setData({
        locationPickerValue: [provinceIndex, cityIndex, 0]
      });
      return;
    }
    
    // 只是区县改变
    this.setData({
      locationPickerValue: e.detail.value
    });
  },

  /**
   * 确认地区选择
   */
  confirmLocation() {
    const [provinceIndex, cityIndex, districtIndex] = this.data.locationPickerValue;
    const province = this.data.provinceOptions[provinceIndex]?.name || '';
    const city = this.data.cityOptions[cityIndex]?.name || '';
    const district = this.data.districtOptions[districtIndex]?.name || '';
    
    const location = `${province} ${city} ${district}`;
    
    this.setData({
      'userInfo.location': location,
      showLocationModal: false
    });
  },

  /**
   * 编辑手机号
   */
  onEditPhone() {
    wx.showModal({
      title: '编辑手机号',
      editable: true,
      placeholderText: '请输入手机号',
      content: this.data.userInfo.phone,
      success: (res) => {
        if (res.confirm && res.content.trim()) {
          // 简单的手机号验证
          const phone = res.content.trim();
          const phoneRegex = /^1[3-9]\d{9}$/;
          if (phoneRegex.test(phone)) {
            this.setData({
              'userInfo.phone': phone
            });
          } else {
            wx.showToast({
              title: '请输入正确的手机号',
              icon: 'none',
              duration: 2000
            });
          }
        }
      }
    });
  },

  /**
   * 保存编辑
   */
  onSave() {
    // 保存到本地存储
    const userProfile = {
      avatarUrl: this.data.userInfo.avatar,
      username: this.data.userInfo.nickname,
      birthday: this.data.userInfo.birthday,
      gender: this.data.userInfo.gender,
      location: this.data.userInfo.location,
      id: this.data.userInfo.id,
      phone: this.data.userInfo.phone
    };

    wx.setStorageSync('userProfile', userProfile);
    
    wx.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 1500,
      success: () => {
        // 延迟返回上一页，让用户看到成功提示
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})