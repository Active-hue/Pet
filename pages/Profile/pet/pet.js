// pages/Profile/pet/pet.js
Page({
    data: {
      currentTab: 'mine', // 默认选中"我的"
      followedPets: [], // 关注的宠物列表，默认为空
      minePets: [], // 我的宠物列表，默认为空
      underlineLeft: 0, // 指示横杠的left值
      underlineWidth: 0, // 指示横杠的宽度
      tabItemWidth: 0, // 缓存选项卡宽度
      showActionSheet: false, // 控制底部弹窗显示
      selectedPetId: null // 当前选中的宠物ID
    },
  
    onLoad() {
      // 计算并缓存选项卡宽度
      wx.getSystemInfo({
        success: (res) => {
          const tabItemWidth = res.windowWidth / 2; // 假设两个选项卡均分屏幕宽度
          this.setData({
            tabItemWidth: tabItemWidth
          });
        }
      });
    },
  
    onReady() {
      this.getUnderlinePosition();
    },
  
    onShow() {
      // 从本地存储获取宠物列表
      this.loadPetData();
    },

    // 加载宠物数据的方法
    loadPetData() {
      // 从本地存储获取宠物列表
      const petList = wx.getStorageSync('petList') || [];
      
      // 获取关注的宠物数据（暂时为空，可以后续扩展）
      const followedPets = [];
      
      this.setData({
        minePets: petList,
        followedPets: followedPets
      });
    },
  
    getUnderlinePosition() {
      const { currentTab, tabItemWidth } = this.data;
      const targetWidth = tabItemWidth * 0.6; // 横杠宽度为选项卡宽度的60%
  
      let targetLeft = 0;
      if (currentTab === 'mine') {
        targetLeft = 0; // 第一个选项卡
      } else if (currentTab === 'followed') {
        targetLeft = tabItemWidth; // 第二个选项卡
      }
  
      // 横杠居中
      targetLeft += (tabItemWidth - targetWidth) / 2;
  
      this.setData({
        underlineLeft: targetLeft,
        underlineWidth: targetWidth
      });
    },
  
    // 切换tab
    switchTab(e) {
      const tab = e.currentTarget.dataset.tab;
      this.setData({
        currentTab: tab
      }, () => {
        this.getUnderlinePosition(); // 切换tab后重新计算横杠位置
      });
    },
  
    // 跳转到添加宠物页面
    navigateToAddPet() {
      wx.navigateTo({
        url: '/pages/index/add/add' // 假设这是添加宠物的页面路径
      });
    },

    // 显示操作菜单弹窗
    showPetOptions(e) {
      const petId = e.currentTarget.dataset.petId;
      this.setData({
        showActionSheet: true,
        selectedPetId: petId
      });
    },

    // 隐藏操作菜单弹窗
    hideActionSheet() {
      this.setData({
        showActionSheet: false,
        selectedPetId: null
      });
    },

    // 编辑档案（暂时只显示提示）
    editPetProfile() {
      this.hideActionSheet();
      wx.showToast({
        title: '编辑功能开发中',
        icon: 'none'
      });
    },

    // 删除宠物档案
    deletePetProfile() {
      const { selectedPetId } = this.data;
      if (!selectedPetId) return;

      wx.showModal({
        title: '确认删除',
        content: '删除后将无法恢复，确定要删除这个宠物档案吗？',
        confirmText: '删除',
        confirmColor: '#ff4444',
        success: (res) => {
          if (res.confirm) {
            // 从本地存储中删除宠物数据
            let petList = wx.getStorageSync('petList') || [];
            petList = petList.filter(pet => pet.id !== selectedPetId);
            wx.setStorageSync('petList', petList);

            // 更新页面数据
            this.loadPetData();
            this.hideActionSheet();

            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
        }
      });
    }
  });