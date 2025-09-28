// logs.js
// 暂时注释掉，避免编译错误
// const util = require('../../utils/util.js')

// 临时的替代功能
const util = {
  formatTime: (date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();
    const second = date.getSeconds();
    
    return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
  }
};

Page({
  data: {
    logs: []
  },
  onLoad() {
    this.setData({
      logs: (wx.getStorageSync('logs') || []).map(log => {
        return {
          date: util.formatTime(new Date(log)),
          timeStamp: log
        }
      })
    })
  }
})
