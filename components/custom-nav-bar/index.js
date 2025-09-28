Component({
  properties: {
    title: {
      type: String,
      value: '爱宠记录'
    },
    showBack: {
      type: Boolean,
      value: false
    },
    bgColor: {
      type: String,
      value: '#ffffff'
    },
    textColor: {
      type: String,
      value: '#333333'
    },
    customStyle: {
      type: String,
      value: ''
    }
  },
  
  data: {
    statusBarHeight: 0,
    navBarHeight: 0
  },
  
  lifetimes: {
    attached() {
      // 获取状态栏高度
      const systemInfo = wx.getSystemInfoSync();
      const statusBarHeight = systemInfo.statusBarHeight;
      
      // 导航栏高度，根据机型可能不同，这里设置为固定值
      const navBarHeight = 44; // iPhone的导航栏高度是44px
      
      this.setData({
        statusBarHeight,
        navBarHeight
      });
    }
  },
  
  methods: {
    // 返回上一页
    onBack() {
      if (this.data.showBack) {
        wx.navigateBack({
          delta: 1
        });
      }
      
      this.triggerEvent('back');
    },
    
    // 点击标题
    onTitleTap() {
      this.triggerEvent('titleclick');
    }
  }
})
