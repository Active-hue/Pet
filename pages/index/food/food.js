// pages/index/food/food.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      searchKeyword: '',
      functionCategories: ['日常餐', '补钙餐', '增肥餐', '低脂餐', '特殊护理餐'],
      activeFunctionCategory: '日常餐',
      toView: 'tab-0', // 重新添加该属性
      todayRecommended: [
        {
          id: 1,
          image: 'https://gd-hbimg.huaban.com/b82cc0297032c39e9705ae9891e6dfe06f190ab12e309-PPnEQu_fw480webp',
          name: '鸡胸肉蔬菜拌饭',
          petType: '狗',
          tags: ['日常', '健康']
        },
        {
          id: 2,
          image: 'https://gd-hbimg.huaban.com/3df07aa06a0a7109c29b0a55a8e4a8d152fcedf2c31b-I0B0ly_fw480webp',
          name: '三文鱼拌猫粮',
          petType: '猫',
          tags: ['补钙', '增肥']
        },
        {
          id: 6,
          image: 'https://gd-hbimg.huaban.com/small/f993ac51ec97427f4ae34a3188a2e3ee95fb754877d33-m5MDGy_fw480webp',
          name: '营养蔬菜鸡肉羹',
          petType: '狗',
          tags: ['日常', '营养']
        }
      ],
      hotRecipes: [
        {
          id: 3,
          image: 'https://gd-hbimg.huaban.com/dc8a88ddadd21e73cc85b59375a44d7de32b77042a006-Dh48SK_fw480webp',
          name: '胡萝卜鸡肉泥',
          petType: '狗',
          tags: ['日常', '易消化']
        },
        {
          id: 5,
          image: 'https://gd-hbimg.huaban.com/876959aefa2c19eee2a5a42ffca50739f71cd5f02e284-C16upf_fw480webp',
          name: '牛肉蔬菜汤',
          petType: '狗',
          tags: ['补血', '增强']
        },
        {
          id: 4,
          image: 'https://gd-hbimg.huaban.com/9a67c9994bb7a92ae01e333a1a76a1e753824c2f3ca89-AYAKgL_fw480webp',
          name: '南瓜鸡肉饭',
          petType: '狗',
          tags: ['健脾', '易消化']
        }
      ],
      recipeList: [
        {
          id: 4,
          cover: 'https://gd-hbimg.huaban.com/9a67c9994bb7a92ae01e333a1a76a1e753824c2f3ca89-AYAKgL_fw480webp',
          name: '南瓜鸡肉饭',
          functionTags: ['健脾', '易消化'],
          description: '适合肠胃敏感的小型犬'
        },
        {
          id: 5,
          cover: 'https://gd-hbimg.huaban.com/876959aefa2c19eee2a5a42ffca50739f71cd5f02e284-C16upf_fw480webp',
          name: '牛肉蔬菜汤',
          functionTags: ['补血'],
          description: '增强体质，适合产后恢复'
        }
      ],
      // 补钙餐的推荐食谱
      calciumRecommended: [
        {
          id: 6,
          image: 'https://gd-hbimg.huaban.com/9ed2119b8234d25a8832db55e1312fdd0b57569b3d56a-SCLA85_fw480webp',
          name: '鱼骨钙粉拌饭',
          petType: '狗',
          tags: ['补钙', '骨骼健康']
        },
        {
          id: 7,
          image: 'https://gd-hbimg.huaban.com/95cd85573f40ad4ad2af6d30c8a269fe9f44e1251c913-xGDYwl_fw480webp',
          name: '奶酪鸡肉泥',
          petType: '猫',
          tags: ['补钙', '营养']
        },
        {
          id: 8,
          image: 'https://gd-hbimg.huaban.com/70a30b564a68f3f935758e9e9282f018b742459310b9e-h60g1s_fw480webp',
          name: '虾仁蛋黄饭',
          petType: '狗',
          tags: ['补钙', '增强']
        }
      ],
      // 补钙餐的热门菜谱
      calciumHotRecipes: [
        {
          id: 9,
          image: 'https://gd-hbimg.huaban.com/f31ffc096b22adf4569616ed384dadd01c590dcb17c57-mwqHW7_fw480webp',
          name: '鲑鱼钙粉饭',
          petType: '狗',
          tags: ['补钙', '深海鱼']
        },
        {
          id: 10,
          image: 'https://gd-hbimg.huaban.com/dd6d578888d038f68954639461947218d1333461e6eb-hWUU4R_fw480webp',
          name: '鸡蛋豆腐羹',
          petType: '猫',
          tags: ['补钙', '易消化']
        },
        {
          id: 11,
          image: 'https://gd-hbimg.huaban.com/33ed47678e521f72d2c86ea70f02279dabee87401ad24-aQ2xHB_fw1200webp',
          name: '牛奶鸡肉粥',
          petType: '狗',
          tags: ['补钙', '幼犬']
        }
      ],
      // 补钙餐的综合食谱
      calciumRecipeList: [
        {
          id: 12,
          cover: 'https://gd-hbimg.huaban.com/69db8f9768a6e4c2f2cee5992893d93750ca9f6084b68a-Uxp1bS_fw480webp',
          name: '鱼肝油拌饭',
          functionTags: ['补钙', '增强免疫'],
          description: '适合骨骼发育期的幼犬'
        },
        {
          id: 13,
          cover: 'https://gd-hbimg.huaban.com/cddb49ada98b24cd6fd8eab7e85517caf2fdd4441ac3fe-Bs0O4H_fw480webp',
          name: '蛋黄钙粉餐',
          functionTags: ['补钙', '营养均衡'],
          description: '全面补充钙质和蛋白质'
        }
      ],
      // 增肥餐的推荐食谱
      weightGainRecommended: [
        {
          id: 14,
          image: 'https://gd-hbimg.huaban.com/0d88d974eabd72fe1b5a48f63dd6f727d7130b583cf5f-OzxWWs_fw480webp',
          name: '高蛋白鸡肉饭',
          petType: '狗',
          tags: ['增肥', '高蛋白']
        },
        {
          id: 15,
          image: 'https://gd-hbimg.huaban.com/48076acc9da83d153195c9dadae19132eda29c1796cfe-Xj78s0_fw480webp',
          name: '奶油三文鱼',
          petType: '猫',
          tags: ['增肥', '营养']
        },
        {
          id: 16,
          image: 'https://gd-hbimg.huaban.com/b4ee7cdbd39825a90a7f9b999fb386424185eb0e1ed13-ROHZ32_fw480webp',
          name: '肉松鸡蛋饭',
          petType: '狗',
          tags: ['增肥', '美味']
        }
      ],
      // 增肥餐的热门菜谱
      weightGainHotRecipes: [
        {
          id: 17,
          image: 'https://gd-hbimg.huaban.com/0c1b0df7f498a6da0d85c3e3953014b08151ecc8ac95-Ac2hqV_fw480webp',
          name: '牛肉芝士饭',
          petType: '狗',
          tags: ['增肥', '高热量']
        },
        {
          id: 18,
          image: 'https://gd-hbimg.huaban.com/3074e61c4a5d87353267e8d72642f7967f65b75448f1e-JwU0Ss_fw480webp',
          name: '鸡蛋奶油泥',
          petType: '猫',
          tags: ['增肥', '软嫩']
        },
        {
          id: 19,
          image: 'https://gd-hbimg.huaban.com/a0d48de15aedbfa96d4e9f07a25d30f40313ec16734e5-3W73ZT_fw480webp',
          name: '鸭肉坚果饭',
          petType: '狗',
          tags: ['增肥', '丰富']
        }
      ],
      // 增肥餐的综合食谱
      weightGainRecipeList: [
        {
          id: 20,
          cover: 'https://gd-hbimg.huaban.com/2ac946566c4f7528301ae62e9153a0c2f9aef2a811b7207-nNJB6F_fw480webp',
          name: '高热量鸡肉羹',
          functionTags: ['增肥', '营养均衡'],
          description: '适合体重过轻的宠物'
        },
        {
          id: 21,
          cover: 'https://gd-hbimg.huaban.com/small/ab6abe1341bdf01d58ce47186fdcb68155d80b35b6ffd-wh4BHB_fw480webp',
          name: '坚果鱼肉饭',
          functionTags: ['增肥', '能量补充'],
          description: '全面提升体重和活力'
        }
      ],
      // 低脂餐的推荐食谱
      lowFatRecommended: [
        {
          id: 22,
          image: 'https://gd-hbimg.huaban.com/ea6b631c5a007d5bee2c5fc4409eea9149fda5dd47fa4-vbzeck_fw480webp',
          name: '蔬菜鸡胸肉',
          petType: '狗',
          tags: ['低脂', '健康']
        },
        {
          id: 23,
          image: 'https://gd-hbimg.huaban.com/small/2659f9ad1b7f3f2e30e31bcd42450062ea8bfad234103-KZQ3JI_fw480webp',
          name: '白肉鱼蒸饭',
          petType: '猫',
          tags: ['低脂', '轻食']
        },
        {
          id: 24,
          image: 'https://gd-hbimg.huaban.com/b82cc0297032c39e9705ae9891e6dfe06f190ab12e309-PPnEQu_fw480webp',
          name: '蒸鸡肉蔬菜',
          petType: '狗',
          tags: ['低脂', '清淡']
        }
      ],
      // 低脂餐的热门菜谱
      lowFatHotRecipes: [
        {
          id: 25,
          image: 'https://gd-hbimg.huaban.com/d2b4fcb9a8e2d9328be3a258d2f38797e6dd8dfa11f94f3-wSJUC9_fw480webp',
          name: '鸡胸肉沙拉',
          petType: '狗',
          tags: ['低脂', '轻食']
        },
        {
          id: 26,
          image: 'https://gd-hbimg.huaban.com/e0332a4dc190e15ca49a3d5551d620278241aff05b6992-SHT018_fw480webp',
          name: '蒸鱼瘦肉饭',
          petType: '猫',
          tags: ['低脂', '减肥']
        },
        {
          id: 27,
          image: 'https://gd-hbimg.huaban.com/11db9c66ffcaa9822cd3dfd4e62a8a4878668f516892b-f8ltZR_fw480webp',
          name: '蔬菜基围虾',
          petType: '狗',
          tags: ['低脂', '健康']
        }
      ],
      // 低脂餐的综合食谱
      lowFatRecipeList: [
        {
          id: 28,
          cover: 'https://gd-hbimg.huaban.com/d0c535f2b1cd5784192d549279657ce3d53b161e56d9d-zzzL5g_fw480webp',
          name: '低脂鸡肉蔬菜汤',
          functionTags: ['低脂', '瘦身'],
          description: '适合肥胖或需要控制体重的宠物'
        },
        {
          id: 29,
          cover: 'https://gd-hbimg.huaban.com/416a9fc1ed2fba48fbb35097d2e5b7a9524a866a2d34a-P0P8sY_fw480webp',
          name: '白肉蔬菜饭',
          functionTags: ['低脂', '清淡'],
          description: '轻盈饮食，保持健康体型'
        }
      ],
      // 特殊护理餐的推荐食谱
      specialCareRecommended: [
        {
          id: 30,
          image: 'https://gd-hbimg.huaban.com/adb35ef4265040f656db7bc6c5ee02b68119f62f9368-6UazjD_fw480webp',
          name: '术后恢复餐',
          petType: '狗',
          tags: ['特殊护理', '术后']
        },
        {
          id: 31,
          image: 'https://gd-hbimg.huaban.com/d9d535130c71f6831a8290ec66f4db94fbaa7534110e9b-oEMK9C_fw480webp',
          name: '孕期营养餐',
          petType: '猫',
          tags: ['特殊护理', '孕期']
        },
        {
          id: 32,
          image: 'https://gd-hbimg.huaban.com/e6caa9b3b8672d6ae8418412c36883124dc2111a6527d-mnRdv6_fw480webp',
          name: '老年犬餐',
          petType: '狗',
          tags: ['特殊护理', '老年']
        }
      ],
      // 特殊护理餐的热门菜谱
      specialCareHotRecipes: [
        {
          id: 33,
          image: 'https://gd-hbimg.huaban.com/8aa531766658b436d20aadd045f83e17d908ae4c1849a-NOXOkC_fw480webp',
          name: '肝肾保护餐',
          petType: '狗',
          tags: ['特殊护理', '器官保护']
        },
        {
          id: 34,
          image: 'https://gd-hbimg.huaban.com/460784129bfa2d4ee10bccbe403cc4389e80fd022ff47-huKGKr_fw480webp',
          name: '关节修复餐',
          petType: '猫',
          tags: ['特殊护理', '关节']
        },
        {
          id: 35,
          image: 'https://gd-hbimg.huaban.com/c8ad52997fa424bbc6318889c106c3f796c4985f2b705-q4KmoG_fw480webp',
          name: '免疫增强餐',
          petType: '狗',
          tags: ['特殊护理', '免疫']
        }
      ],
      // 特殊护理餐的综合食谱
      specialCareRecipeList: [
        {
          id: 36,
          cover: 'https://gd-hbimg.huaban.com/4656fac81a43bcb07a55ab41a583e9089932f2bb22ba1-h0PNCm_fw480webp',
          name: '糖尿病调理餐',
          functionTags: ['护理', '血糖控制'],
          description: '专为糖尿病宠物设计的营养餐'
        },
        {
          id: 37,
          cover: 'https://gd-hbimg.huaban.com/460eac39923fa25c1fa94569299e4a1ebbd5e8282f324-YT1aDB_fw480webp',
          name: '肿瘤患者营养餐',
          functionTags: ['护理', '抗肿瘤'],
          description: '为患病宠物提供全面营养支持'
        }
      ],
      hotSearches: ['鸡胸肉', '低脂', '增肥'],
      relatedRecommendations: ['宠物零食 DIY', '生骨肉喂养指南']
    },
  
    onSearchInput(e) {
      this.setData({
        searchKeyword: e.detail.value
      });
      // 这里可以添加搜索逻辑
      console.log('搜索关键词:', this.data.searchKeyword);
    },
  
    // onPetCategoryChange(e) {
    //   const category = e.currentTarget.dataset.category;
    //   this.setData({
    //     activePetCategory: category
    //   });
    //   // 这里可以添加筛选逻辑
    //   console.log('选择宠物类别:', this.data.activePetCategory);
    // },
  
    onFunctionCategoryChange(e) {
      const category = e.currentTarget.dataset.category;
      const index = e.currentTarget.dataset.index;
      
      this.setData({
        activeFunctionCategory: category,
        toView: `tab-${index}`, // 重新添加该属性的更新
      });
    },
  
    viewRecipeDetail(e) {
      const recipeId = e.currentTarget.dataset.id;
      console.log('查看食谱详情:', recipeId);
      // 这里可以跳转到食谱详情页面
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
  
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