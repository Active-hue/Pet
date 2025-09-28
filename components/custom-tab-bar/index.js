Component({
  data: {
    selected: 0,
    color: "#999999",
    selectedColor: "#59c9bc",
    backgroundColor: "#ffffff",
    list: [{
      pagePath: "/pages/index/index",
      iconPath: "/images/index.png",
      selectedIconPath: "/images/indexx.png",
      text: "首页"
    }, {
      pagePath: "/pages/Pets/Pets",
      iconPath: "/images/familly.png",
      selectedIconPath: "/images/familyy.png",
      text: "社区"
    }, {
      pagePath: "/pages/Diary/Diary",
      iconPath: "/images/Diary.png",
      selectedIconPath: "/images/Diaryy.png",
      text: "记录"
    }, {
      pagePath: "/pages/Profile/Profile",
      iconPath: "/images/my.png",
      selectedIconPath: "/images/myy.jpg",
      text: "我的"
    }]
  },
  methods: {
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      const index = parseInt(data.index)
      
      // 检查是否是当前页面，避免重复跳转
      if (this.data.selected === index) {
        console.log('已在当前页面，无需跳转')
        return
      }
      
      // 立即更新TabBar状态，避免状态闪烁
      this.setData({
        selected: index
      })
      
      wx.switchTab({
        url,
        success: () => {
          console.log('TabBar跳转成功:', url, '选中索引:', index)
        },
        fail: (error) => {
          console.error('TabBar跳转失败:', error)
        }
      })
    }
  }
})
