Component({
    data: {
      selected: 0,
      color: "#666",
      selectedColor: "#59c9bc",
      backgroundColor: "#ffffff",
      homeClicked: false,
      exchangeClicked: false,
      homeBouncing: false,
      list: [{
        pagePath: "pages/index/index",
        iconPath: "/images/index.png",
        selectedIconPath: "/images/indexx.png",
        text: "首页",
        icon: "home"
      }, {
        pagePath: "pages/Pets/Pets", 
        iconPath: "/images/familly.png",
        selectedIconPath: "/images/familyy.png",
        text: "社区",
        icon: "wallet"
      }, {
        pagePath: "pages/Diary/Diary",
        iconPath: "/images/Diary.png", 
        selectedIconPath: "/images/Diaryy.png",
        text: "记录",
        icon: "markets",
        isCenter: false
      }, {
        pagePath: "pages/Profile/Profile",
        iconPath: "/images/my.png",
        selectedIconPath: "/images/myy.jpg", 
        text: "我的",
        icon: "profile"
      }]
    },
    
    attached() {
      // 组件挂载时初始化
      this.initTabBar()
    },
    
    ready() {
      // 组件完全准备好时确认状态
      this.syncTabBarState()
    },
    
    show() {
      // 每次显示时立即同步状态
      this.syncTabBarState()
      // 延迟同步确保稳定
      setTimeout(() => {
        this.syncTabBarState()
      }, 100)
      // 再次延迟同步，确保图标正确显示
      setTimeout(() => {
        this.syncTabBarState()
      }, 300)
    },
    
    
    methods: {
      // 初始化TabBar
      initTabBar() {
        // 获取当前页面路径
        const pages = getCurrentPages()
        if (pages.length > 0) {
          const currentPage = pages[pages.length - 1]
          const currentRoute = currentPage.route
          
          // 根据当前路径设置选中状态
          const selectedIndex = this.getSelectedIndexByRoute(currentRoute)
          if (selectedIndex !== -1) {
            console.log('🚀 初始化TabBar状态:', currentRoute, '选中索引:', selectedIndex)
            this.setData({
              selected: selectedIndex
            })
          } else {
            // 如果找不到匹配的路由，默认设置为首页
            console.log('⚠️ 未找到匹配路由，默认设置为首页')
            this.setData({
              selected: 0
            })
          }
        } else {
          // 如果没有页面，默认设置为首页
          this.setData({
            selected: 0
          })
        }
      },
      
      // 同步TabBar状态
      syncTabBarState() {
        // 获取当前页面信息重新设置状态
        const pages = getCurrentPages()
        if (pages.length > 0) {
          const currentPage = pages[pages.length - 1]
          const currentRoute = currentPage.route
          const correctIndex = this.getSelectedIndexByRoute(currentRoute)
          
          console.log('TabBar状态检查:', {
            当前路由: currentRoute,
            当前选中索引: this.data.selected,
            应该选中索引: correctIndex
          })
          
          if (correctIndex !== -1) {
            if (correctIndex !== this.data.selected) {
              console.log('🔄 同步TabBar状态:', currentRoute, '从', this.data.selected, '到', correctIndex)
              this.setData({
                selected: correctIndex
              })
            }
          } else {
            // 如果找不到匹配的路由，但当前不是首页，设置为首页
            if (this.data.selected !== 0) {
              console.log('⚠️ 未找到匹配路由，设置为首页')
              this.setData({
                selected: 0
              })
            }
          }
        }
      },
      
      // 根据路由获取选中索引
      getSelectedIndexByRoute(route) {
        const routeMap = {
          'pages/index/index': 0,
          'pages/Pets/Pets': 1,     // 映射到实际的页面路径
          'pages/Diary/Diary': 2,   // 映射到实际的页面路径  
          'pages/Profile/Profile': 3 // 映射到实际的页面路径
        }
        return routeMap[route] !== undefined ? routeMap[route] : -1
      },
      
    switchTab(e) {
      const data = e.currentTarget.dataset
      const url = data.path
      const index = parseInt(data.index)
      const isCenter = data.center
      
      // 检查是否是当前页面，避免重复跳转
      if (this.data.selected === index) {
        console.log('已在当前页面，无需跳转')
        return
      }
      
      console.log('TabBar点击跳转:', url, '选中索引:', index)
      
      // 如果是Exchange按钮（中心按钮），添加特殊的弹动效果
      if (isCenter === 'true') {
        this.setData({
          exchangeClicked: true
        })
        setTimeout(() => {
          this.setData({
            exchangeClicked: false
          })
        }, 600)
      }
      
      // 直接跳转，不预设状态，让页面自己处理状态同步
      wx.switchTab({
        url: `/${url}`,
        success: () => {
          console.log('TabBar跳转成功:', url)
        },
        fail: (error) => {
          console.error('TabBar跳转失败:', error)
        }
      })
    },
      
      // 触发首页跳动动画的独立方法
      triggerHomeBounce() {
        console.log('🏠 触发首页图标跳动')
        
        // 添加轻微触觉反馈
        wx.vibrateShort({
          type: 'light'
        })
        
        // 立即触发动画，避免复杂的状态切换
        this.setData({
          homeBouncing: true
        })
        
        // 动画结束后重置状态 (0.5秒动画)
        setTimeout(() => {
          this.setData({
            homeBouncing: false
          })
          console.log('✨ 首页图标跳动完成')
        }, 500)
      },
      
      // 提供给页面调用的方法，用于设置选中状态（已废弃，保留兼容性）
      setSelectedIndex(index) {
        console.log('setSelectedIndex方法已废弃，TabBar状态由组件自动管理')
        // 直接调用同步方法，让组件自动处理
        this.syncTabBarState()
      },
      
      // 强制更新TabBar状态（用于解决状态同步问题）
      forceUpdateTabBar(index) {
        console.log('强制更新TabBar状态为索引:', index)
        this.setData({
          selected: index
        })
      }
    }
  })
  