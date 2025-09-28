// 调试工具
const debugUtils = {
  // 检查本地存储中的宠物数据
  checkPetData() {
    const petList = wx.getStorageSync('petList') || [];
    console.log('=== 宠物数据调试信息 ===');
    console.log('📊 宠物数量:', petList.length);
    console.log('📋 宠物列表:', petList);
    
    if (petList.length === 0) {
      console.log('❌ 没有找到宠物数据');
      console.log('💡 可能的原因:');
      console.log('1. 数据保存失败');
      console.log('2. 存储key不匹配');
      console.log('3. 数据被清除');
    } else {
      petList.forEach((pet, index) => {
        console.log(`🐾 宠物 ${index + 1}:`, {
          name: pet.name,
          breed: pet.breed,
          id: pet.id,
          birthDate: pet.birthDate || pet.birth_date,
          homeDate: pet.homeDate || pet.adopt_date
        });
      });
    }
    
    return petList;
  },

  // 清除所有宠物数据
  clearPetData() {
    wx.removeStorageSync('petList');
    wx.removeStorageSync('userPets');
    console.log('🗑️ 已清除所有宠物数据');
  },

  // 添加测试宠物数据
  addTestPet() {
    const testPet = {
      id: Date.now(),
      name: '测试小白',
      breed: '金毛',
      birthDate: '2022-01-01',
      homeDate: '2022-03-01',
      ageText: '2岁6个月',
      daysTogether: 300,
      constellation: '摩羯座',
      avatar: 'https://gd-hbimg.huaban.com/be6bb2020ee279f7c51694664e0e71ce83cd38f42835-67Bkpo_fw480webp',
      created_at: new Date().toISOString()
    };

    let petList = wx.getStorageSync('petList') || [];
    petList.push(testPet);
    wx.setStorageSync('petList', petList);
    
    console.log('✅ 已添加测试宠物:', testPet);
    return testPet;
  },

  // 检查页面数据绑定
  checkPageData(pageInstance) {
    if (pageInstance && pageInstance.data) {
      console.log('=== 页面数据调试信息 ===');
      console.log('📱 页面宠物数量:', pageInstance.data.petList?.length || 0);
      console.log('📱 页面宠物列表:', pageInstance.data.petList);
      console.log('📱 当前宠物索引:', pageInstance.data.currentPetIndex);
    } else {
      console.log('❌ 无法获取页面实例');
    }
  },

  // 强制刷新首页数据
  refreshIndexPage() {
    const pages = getCurrentPages();
    const currentPage = pages[pages.length - 1];
    
    if (currentPage.route === 'pages/index/index') {
      console.log('🔄 强制刷新首页数据');
      if (typeof currentPage.loadPetData === 'function') {
        currentPage.loadPetData();
      } else if (typeof currentPage.loadLocalPetData === 'function') {
        currentPage.loadLocalPetData();
      }
    } else {
      console.log('❌ 当前不在首页');
    }
  }
};

// 在控制台暴露调试工具
if (typeof getApp === 'function') {
  const app = getApp();
  app.debug = debugUtils;
}

module.exports = debugUtils;
