  // pages/index/add/add.js
  // 引入API工具函数
  const { petAPI, userUtils, errorUtils } = require('../../../utils/api');

  Page({
      data: {
        avatarUrl: 'https://gd-hbimg.huaban.com/be6bb2020ee279f7c51694664e0e71ce83cd38f42835-67Bkpo_fw480webp', // 设置初始头像
        petName: '', // 宠物名称
        gender: 'male', // 默认选中男生
        sterilization: 'unsterilized', // 默认选中未绝育
        showWeightPicker: false, // 控制体重选择弹窗的显示
        selectedWeight: 0.0, // 当前选中的体重
        rulerNumbers: [], // 刻度尺数字
        scrollLeft: 0, // 刻度尺滚动位置
        petWeight: 0.0, // 保存的宠物体重
        targetWeight: 0.0, // 目标体重
        isSelectingTargetWeight: false, // 是否正在选择目标体重
        
        // 日期选择相关
        showDatePicker: false,
        years: [],
        months: [],
        days: [],
        datePickerValue: [0, 0, 0],
        selectedDate: '', // 到家日期
        birthDate: '', // 出生日期
        isSelectingBirthDate: false, // 标记当前是否在选择出生日期
        
        // 宠物品种选择相关
        showPetBreedPicker: false,
        petCategories: ['狗狗', '猫咪', '兔子', '鼠类', '鸟类', '其他'],
        selectedCategory: '狗狗',
        searchBreedText: '',
        selectedBreed: null,
        alphabet: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '#'],
        scrollToView: '',
        petBreeds: [
          // 狗狗品种
          // A
          { category: '狗狗', name: '澳大利亚牧羊犬' },
          { category: '狗狗', name: '阿拉斯加雪橇犬' },
          { category: '狗狗', name: '澳大利亚梗' },
          { category: '狗狗', name: '爱尔兰红白雪达犬' },
          { category: '狗狗', name: '阿富汗猎犬' },
          { category: '狗狗', name: '爱尔兰水猎犬' },
          { category: '狗狗', name: '阿根廷杜高犬' },
          { category: '狗狗', name: '爱尔兰软毛梗' },
          { category: '狗狗', name: '爱尔兰猎狼犬' },
          { category: '狗狗', name: '澳大利亚牧牛犬' },
          { category: '狗狗', name: '阿拉斯加拒咬狼犬' },
          
          // B
          { category: '狗狗', name: '巴哥犬' },
          { category: '狗狗', name: '比熊犬' },
          { category: '狗狗', name: '边境牧羊犬' },
          { category: '狗狗', name: '伯恩山犬' },
          { category: '狗狗', name: '波士顿梗' },
          { category: '狗狗', name: '比利时牧羊犬' },
          { category: '狗狗', name: '巴吉度猎犬' },
          { category: '狗狗', name: '北京犬' },
    
          // C
          { category: '狗狗', name: '柴犬' },
          { category: '狗狗', name: '法国斗牛犬' }, // 法应该分到F，这里暂时放在C，稍后调整pinyinMap
          { category: '狗狗', name: '查理王小猎犬' },
          { category: '狗狗', name: '长须牧羊犬' },
          
          // D
          { category: '狗狗', name: '德国牧羊犬' },
          { category: '狗狗', name: '杜宾犬' },
          { category: '狗狗', name: '大丹犬' },
          { category: '狗狗', name: '大白熊犬' },
    
          // E
          { category: '狗狗', name: '俄罗斯玩具犬' },
          
          // F
          { category: '狗狗', name: '法国斗牛犬' },
          { category: '狗狗', name: '芬兰猎犬' },
          { category: '狗狗', name: '法老王猎犬' },
    
          // G
          { category: '狗狗', name: '贵宾犬' },
          { category: '狗狗', name: '格力犬' },
          { category: '狗狗', name: '古代牧羊犬' },
    
          // H
          { category: '狗狗', name: '哈士奇' },
          { category: '狗狗', name: '蝴蝶犬' },
          { category: '狗狗', name: '惠比特犬' },
    
          // J
          { category: '狗狗', name: '金毛寻回犬' },
          { category: '狗狗', name: '京巴犬' },
          { category: '狗狗', name: '吉娃娃' },
    
          // K
          { category: '狗狗', name: '柯基犬' },
          { category: '狗狗', name: '可卡犬' },
    
          // L
          { category: '狗狗', name: '拉布拉多寻回犬' },
          { category: '狗狗', name: '腊肠犬' },
          { category: '狗狗', name: '罗威纳犬' },
    
          // M
          { category: '狗狗', name: '马尔济斯犬' },
          { category: '狗狗', name: '迷你雪纳瑞' },
    
          // N
          { category: '狗狗', name: '挪威猎鹿犬' },
    
          // P
          { category: '狗狗', name: '葡萄牙水犬' },
          { category: '狗狗', name: '彭布罗克威尔士柯基犬' },
    
          // S
          { category: '狗狗', name: '萨摩耶犬' },
          { category: '狗狗', name: '松狮犬' },
          { category: '狗狗', name: '史宾格犬' },
          { category: '狗狗', name: '苏格兰梗' },
    
          // T
          { category: '狗狗', name: '泰迪犬' },
          { category: '狗狗', name: '藏獒' },
          { category: '狗狗', name: '土佐犬' },
    
          // W
          { category: '狗狗', name: '威尔士梗' },
    
          // X
          { category: '狗狗', name: '喜乐蒂牧羊犬' },
          { category: '狗狗', name: '西施犬' },
    
          // Y
          { category: '狗狗', name: '约克夏梗' },
          { category: '狗狗', name: '意大利灵缇' },
    
          // Z
          { category: '狗狗', name: '中华田园犬' },
          { category: '狗狗', name: '中国冠毛犬' },
    
          // 猫咪品种
          // A
          { category: '猫咪', name: '阿比西尼亚猫' },
          { category: '猫咪', name: '美国短毛猫' },
          { category: '猫咪', name: '安哥拉猫' },
          { category: '猫咪', name: '爱琴海猫' },
    
          // B
          { category: '猫咪', name: '布偶猫' },
          { category: '猫咪', name: '波斯猫' },
          { category: '猫咪', name: '巴厘猫' },
          { category: '猫咪', name: '缅甸猫' },
    
          // C
          { category: '猫咪', name: '纯种家猫' },
          { category: '猫咪', name: '卷耳猫' },
          { category: '猫咪', name: '康瓦尔帝王猫' },
    
          // D
          { category: '猫咪', name: '德文卷毛猫' },
          { category: '猫咪', name: '东奇尼猫' },
          { category: '猫咪', name: '短毛猫' },
    
          // E
          { category: '猫咪', name: '欧洲短毛猫' },
          { category: '猫咪', name: '埃及猫' },
    
          // F
          { category: '猫咪', name: '俄罗斯蓝猫' },
          { category: '猫咪', name: '法国短毛猫' },
          { category: '猫咪', name: '法拉赫猫' },
    
          // G
          { category: '猫咪', name: '国内短毛猫' },
          { category: '猫咪', name: '高地折耳猫' },
          { category: '猫咪', name: '古代暹罗猫' },
    
          // H
          { category: '猫咪', name: '哈瓦那猫' },
          { category: '猫咪', name: '异国短毛猫' },
          { category: '猫咪', name: '喜马拉雅猫' },
    
          // J
          { category: '猫咪', name: '加菲猫' },
          { category: '猫咪', name: '杰西猫' },
          { category: '猫咪', name: '日本短尾猫' },
    
          // K
          { category: '猫咪', name: '科拉特猫' },
          { category: '猫咪', name: '卡利克斯猫' },
          { category: '猫咪', name: '加利福尼亚闪亮猫' },
    
          // L
          { category: '猫咪', name: '褴褛猫' },
          { category: '猫咪', name: '拉邦猫' },
          { category: '猫咪', name: '雷克斯猫' },
    
          // M
          { category: '猫咪', name: '孟加拉猫' },
          { category: '猫咪', name: '曼切堪猫' },
          { category: '猫咪', name: '美国卷耳猫' },
    
          // N
          { category: '猫咪', name: '挪威森林猫' },
          { category: '猫咪', name: '拿破仑猫' },
    
          // P
          { category: '猫咪', name: '彼得秃猫' },
          { category: '猫咪', name: '美国短毛猫' },
          { category: '猫咪', name: '皮特波猫' },
    
          // Q
          { category: '猫咪', name: '暹罗猫' },
          { category: '猫咪', name: '苏格兰折耳猫' },
          { category: '猫咪', name: '卡尔特猫' },
    
          // R
          { category: '猫咪', name: '布偶猫' },
          { category: '猫咪', name: '萨凡纳猫' },
          { category: '猫咪', name: '俄罗斯蓝猫' },
    
          // S
          { category: '猫咪', name: '苏格兰折耳猫' },
          { category: '猫咪', name: '赛尔凯克卷毛猫' },
          { category: '猫咪', name: '斯芬克斯猫' },
    
          // T
          { category: '猫咪', name: '土耳其安哥拉猫' },
          { category: '猫咪', name: '土耳其梵猫' },
          { category: '猫咪', name: '泰迪猫' },
    
          // W
          { category: '猫咪', name: '威尔士猫' },
          { category: '猫咪', name: '新加坡猫' },
    
          // X
          { category: '猫咪', name: '西伯利亚猫' },
          { category: '猫咪', name: '雪鞋猫' },
          { category: '猫咪', name: '夏特尔猫' },
    
          // Y
          { category: '猫咪', name: '英国短毛猫' },
          { category: '猫咪', name: '约克巧克力猫' },
          { category: '猫咪', name: '异国长毛猫' },
    
          // Z
          { category: '猫咪', name: '中华田园猫' },
          { category: '猫咪', name: '重点色短毛猫' },
          
          // 兔子品种
          // A
          { category: '兔子', name: '安哥拉兔' },
          { category: '兔子', name: '阿拉斯加兔' },
          { category: '兔子', name: '美国迷你垂耳兔' },
    
          // B
          { category: '兔子', name: '比利时兔' },
          { category: '兔子', name: '波兰兔' },
          { category: '兔子', name: '不列颠兔' },
          { category: '兔子', name: '宾尼兔' },
          { category: '兔子', name: '白兔' },
    
          // C
          { category: '兔子', name: '垂耳兔' },
          { category: '兔子', name: '查理兔' },
          { category: '兔子', name: '长毛兔' },
    
          // D
          { category: '兔子', name: '道奇兔' },
          { category: '兔子', name: '德国巨兔' },
          { category: '兔子', name: '丹麦白兔' },
    
          // E
          { category: '兔子', name: '英国安哥拉兔' },
          { category: '兔子', name: '英国垂耳兔' },
          { category: '兔子', name: '英国巨兔' },
    
          // F
          { category: '兔子', name: '法国垂耳兔' },
          { category: '兔子', name: '佛莱明巨兔' },
          { category: '兔子', name: '法兰西巨兔' },
    
          // H
          { category: '兔子', name: '荷兰垂耳兔' },
          { category: '兔子', name: '荷兰侏儒兔' },
          { category: '兔子', name: '海棠兔' },
    
          // J
          { category: '兔子', name: '侏儒兔' },
          { category: '兔子', name: '巨型安哥拉兔' },
          { category: '兔子', name: '巨型花明兔' },
    
          // L
          { category: '兔子', name: '莱茵兔' },
          { category: '兔子', name: '拉普兰兔' },
          { category: '兔子', name: '狮子兔' },
    
          // M
          { category: '兔子', name: '迷你垂耳兔' },
          { category: '兔子', name: '美国费斯兔' },
          { category: '兔子', name: '美国绒毛垂耳兔' },
    
          // P
          { category: '兔子', name: '法国蝴蝶兔' },
          { category: '兔子', name: '帕洛米诺兔' },
    
          // R
          { category: '兔子', name: '日本兔' },
          { category: '兔子', name: '法国银兔' },
          { category: '兔子', name: '沙特尔兔' },
    
          // S
          { category: '兔子', name: '萨丁兔' },
          { category: '兔子', name: '三色兔' },
          { category: '兔子', name: '丝光兔' },
    
          // T
          { category: '兔子', name: '特伦特兔' },
          { category: '兔子', name: '坦塔兔' },
          { category: '兔子', name: '台湾本土兔' },
    
          // X
          { category: '兔子', name: '喜马拉雅兔' },
          { category: '兔子', name: '新西兰兔' },
          { category: '兔子', name: '香槟兔' },
    
          // Y
          { category: '兔子', name: '银狐兔' },
          { category: '兔子', name: '英国斑点兔' },
          { category: '兔子', name: '英国短毛垂耳兔' },
    
          // Z
          { category: '兔子', name: '中国白兔' },
          { category: '兔子', name: '中国黑兔' },
          { category: '兔子', name: '中国黄兔' },
          
          // 鼠类品种
          // C
          { category: '鼠类', name: '仓鼠' },
          { category: '鼠类', name: '长尾仓鼠' },
          { category: '鼠类', name: '宠物鼠' },
    
          // D
          { category: '鼠类', name: '德州沙鼠' },
          { category: '鼠类', name: '大白鼠' },
          { category: '鼠类', name: '非洲迷你刺猬' }, // 归类到鼠类下，首字母为F
    
          // G
          { category: '鼠类', name: '荷兰猪' }, // 归类到鼠类下，首字母为H，但拼音为G
          { category: '鼠类', name: '豚鼠' },
          { category: '鼠类', name: '高冠鼠' },
    
          // H
          { category: '鼠类', name: '黑线仓鼠' },
          { category: '鼠类', name: '花枝鼠' },
          { category: '鼠类', name: '金丝熊' }, // 归类到鼠类下，首字母为J
    
          // J
          { category: '鼠类', name: '金花鼠' },
          { category: '鼠类', name: '侏儒仓鼠' }, // 归类到鼠类下，首字母为Z
          { category: '鼠类', name: '颊囊仓鼠' },
    
          // K
          { category: '鼠类', name: '坎贝尔仓鼠' },
          { category: '鼠类', name: '卡利熊' },
          { category: '鼠类', name: '老公公仓鼠' }, // 归类到鼠类下，首字母为L
    
          // L
          { category: '鼠类', name: '罗布罗夫斯基仓鼠' },
          { category: '鼠类', name: '裸鼠' },
          { category: '鼠类', name: '布丁仓鼠' }, // 归类到鼠类下，首字母为B
    
          // M
          { category: '鼠类', name: '美国短毛仓鼠' },
          { category: '鼠类', name: '墨西哥沙鼠' },
          { category: '鼠类', name: '魔王松鼠' },
    
          // N
          { category: '鼠类', name: '奶茶仓鼠' },
          { category: '鼠类', name: '日本小仓鼠' }, // 归类到鼠类下，首字母为R
          { category: '鼠类', name: '南非跳鼠' },
    
          // P
          { category: '鼠类', name: '趴趴鼠' },
          { category: '鼠类', name: '普通仓鼠' },
          { category: '鼠类', name: '银狐仓鼠' }, // 归类到鼠类下，首字母为Y
    
          // Q
          { category: '鼠类', name: '乔治亚沙鼠' },
          { category: '鼠类', name: '巧克力仓鼠' },
          { category: '鼠类', name: '闪电仓鼠' }, // 归类到鼠类下，首字母为S
    
          // S
          { category: '鼠类', name: '三线仓鼠' },
          { category: '鼠类', name: '松鼠' },
          { category: '鼠类', name: '西施熊' }, // 归类到鼠类下，首字母为X
    
          // W
          { category: '鼠类', name: '乌克兰仓鼠' },
          { category: '鼠类', name: '王八鼠' },
          { category: '鼠类', name: '倭仓鼠' },
    
          // X
          { category: '鼠类', name: '小白鼠' },
          { category: '鼠类', name: '小灰鼠' },
          { category: '鼠类', name: '一线仓鼠' }, // 归类到鼠类下，首字母为Y
    
          // Y
          { category: '鼠类', name: '银狐仓鼠' },
          { category: '鼠类', name: '月光仓鼠' },
          { category: '鼠类', name: '尤利娅仓鼠' },
    
          // Z
          { category: '鼠类', name: '紫仓仓鼠' },
          { category: '鼠类', name: '中华仓鼠' },
          { category: '鼠类', name: '芝麻仓鼠' },
    
          // 鸟类品种
          // B
          { category: '鸟类', name: '八哥' },
          { category: '鸟类', name: '百灵' },
    
          // F
          { category: '鸟类', name: '芙蓉鸟' },
    
          // H
          { category: '鸟类', name: '虎皮鹦鹉' },
          { category: '鸟类', name: '画眉' },
          { category: '鸟类', name: '禾雀' },
    
          // J
          { category: '鸟类', name: '金刚鹦鹉' },
          { category: '鸟类', name: '金丝雀' },
    
          // L
          { category: '鸟类', name: '鹩哥' },
    
          // M
          { category: '鸟类', name: '牡丹鹦鹉' },
    
          // Q
          { category: '鸟类', name: '七彩文鸟' },
    
          // S
          { category: '鸟类', name: '十姐妹' },
    
          // T
          { category: '鸟类', name: '太平鸟' },
    
          // W
          { category: '鸟类', name: '文鸟' },
    
          // X
          { category: '鸟类', name: '玄凤鹦鹉' },
          { category: '鸟类', name: '相思鸟' },
          { category: '鸟类', name: '锡嘴雀' },
    
          // Y
          { category: '鸟类', name: '鹦鹉' },
    
          // Z
          { category: '鸟类', name: '珍珠鸟' },
          // 其他品种
          // B
          { category: '其他', name: '巴西龟' }, // B for Brazilian Turtle
          { category: '其他', name: '豹纹守宫' }, // B for Leopard Gecko
          { category: '其他', name: '巴马香猪' }, // B for Bama Xiangzhu
    
          // C
          { category: '其他', name: '茶杯犬' }, // C for Teacup Dog (though it's a dog, it can be considered 'other' due to size)
          { category: '其他', name: '刺猬' }, // C for Hedgehog
          { category: '其他', name: '仓鼠' }, // C for Hamster
    
          // D
          { category: '其他', name: '德州鼠蛇' }, // D for Texas Rat Snake
          { category: '其他', name: '杜宾犬' }, // D for Doberman
          { category: '其他', name: '大白鼠' }, // D for White Rat
    
          // E
          { category: '其他', name: '耳廓狐' }, // E for Fennec Fox
          { category: '其他', name: '鳄龟' }, // E for Alligator Snapping Turtle
          { category: '其他', name: '二趾树懒' }, // E for Two-toed Sloth
    
          // F
          { category: '其他', name: '非洲迷你刺猬' }, // F for African Pygmy Hedgehog
          { category: '其他', name: '法国斗牛犬' }, // F for French Bulldog
          { category: '其他', name: '福寿螺' }, // F for Apple Snail
    
          // G
          { category: '其他', name: '格雷伊犬' }, // G for Greyhound
          { category: '其他', name: '高冠变色龙' }, // G for Veiled Chameleon
          { category: '其他', name: '圭亚那粉趾蜘蛛' }, // G for Guyana Pinktoe Tarantula
    
          // H
          { category: '其他', name: '荷兰猪' }, // H for Guinea Pig
          { category: '其他', name: '红玫瑰蜘蛛' }, // H for Rose Hair Tarantula
          { category: '其他', name: '洪都拉斯卷毛蜘蛛' }, // H for Honduran Curlyhair Tarantula
    
          // J
          { category: '其他', name: '金丝熊' }, // J for Golden Hamster
          { category: '其他', name: '金华猪' }, // J for Jinhua Pig
          { category: '其他', name: '加州王蛇' }, // J for California King Snake
    
          // K
          { category: '其他', name: '柯尔鸭' }, // K for Call Duck
          { category: '其他', name: '孔雀蜘蛛' }, // K for Peacock Tarantula
          { category: '其他', name: '肯尼亚角蛙' }, // K for Pacman Frog
    
          // L
          { category: '其他', name: '龙猫' }, // L for Chinchilla
          { category: '其他', name: '陆龟' }, // L for Tortoise
          { category: '其他', name: '绿鬣蜥' }, // L for Green Iguana
    
          // M
          { category: '其他', name: '迷你猪' }, // M for Mini Pig
          { category: '其他', name: '墨西哥红膝蜘蛛' }, // M for Mexican Redknee Tarantula
          { category: '其他', name: '缅甸蟒' }, // M for Burmese Python
    
          // N
          { category: '其他', name: '奶蛇' }, // N for Milk Snake
          { category: '其他', name: '挪威森林猫' }, // N for Norwegian Forest Cat
          { category: '其他', name: '泥鳅' }, // N for Loach
    
          // P
          { category: '其他', name: '平原巨蜥' }, // P for Savannah Monitor
          { category: '其他', name: '豹龟' }, // B for Leopard Tortoise
          { category: '其他', name: '普通玉米蛇' }, // P for Common Corn Snake
    
          // Q
          { category: '其他', name: '球蟒' }, // Q for Ball Python
          { category: '其他', name: '七彩神仙鱼' }, // Q for Discus Fish
          { category: '其他', name: '奇异鸟' }, // Q for Kiwi Bird
    
          // S
          { category: '其他', name: '蛇' }, // S for Snake
          { category: '其他', name: '蜘蛛' }, // Z for Spider
          { category: '其他', name: '苏卡达陆龟' }, // S for Sulcata Tortoise
    
          // T
          { category: '其他', name: '泰迪熊犬' }, // T for Teddy Bear Dog
          { category: '其他', name: '豚鼠' }, // T for Guinea Pig
          { category: '其他', name: '泰国斗鱼' }, // T for Betta Fish
    
          // W
          { category: '其他', name: '王蛇' }, // W for King Snake
          { category: '其他', name: '文鸟' }, // W for Java Finch
          { category: '其他', name: '乌龟' }, // W for Turtle
    
          // X
          { category: '其他', name: '小型猪' }, // X for Miniature Pig
          { category: '其他', name: '蝎子' }, // X for Scorpion
          { category: '其他', name: '蜥蜴' }, // X for Lizard
    
          // Y
          { category: '其他', name: '鹦鹉' }, // Y for Parrot
          { category: '其他', name: '眼镜蛇' }, // Y for Cobra
          { category: '其他', name: '玉米蛇' }, // Y for Corn Snake
    
          // Z
          { category: '其他', name: '猪' }, // Z for Pig
          { category: '其他', name: '中华田园犬' }, // Z for Chinese Rural Dog
          { category: '其他', name: '蜘蛛' } // Z for Spider
        ],
        // 汉字转拼音首字母简易函数（仅支持常用汉字，未涵盖所有多音字）
        pinyinMap: {
          // A
          '啊': 'A', '爱': 'A', '澳': 'A', '阿': 'A', '安': 'A',
          // B
          '巴': 'B', '比': 'B', '边': 'B', '伯': 'B', '波': 'B', '布': 'B', '白': 'B', '豹': 'B', '北': 'B', '不': 'B',
          // C
          '柴': 'C', '查': 'C', '长': 'C', '纯': 'C', '垂': 'C', '仓': 'C', '茶': 'C', '刺': 'C', '宠': 'C',
          // D
          '德': 'D', '杜': 'D', '大': 'D', '道': 'D', '丹': 'D', '东': 'D',
          // E
          '俄': 'E', '耳': 'E', '鳄': 'E', '二': 'E',
          // F
          '法': 'F', '芬': 'F', '佛': 'F', '非': 'F', '芙': 'F', '福': 'F',
          // G
          '贵': 'G', '格': 'G', '古': 'G', '高': 'G', '圭': 'G', '国': 'G',
          // H
          '哈': 'H', '蝴': 'H', '惠': 'H', '荷': 'H', '海': 'H', '黑': 'H', '花': 'H', '虎': 'H', '画': 'H', '禾': 'H', '红': 'H', '洪': 'H', '黄': 'H',
          // J
          '金': 'J', '京': 'J', '吉': 'J', '加': 'J', '杰': 'J', '巨': 'J', '颊': 'J',
          // K
          '柯': 'K', '可': 'K', '科': 'K', '卡': 'K', '坎': 'K', '肯': 'K', '孔': 'K',
          // L
          '拉': 'L', '腊': 'L', '罗': 'L', '褴': 'L', '雷': 'L', '莱': 'L', '老': 'L', '裸': 'L', '鹩': 'L', '龙': 'L', '陆': 'L', '绿': 'L',
          // M
          '马': 'M', '迷': 'M', '孟': 'M', '曼': 'M', '墨': 'M', '魔': 'M', '牡': 'M', '缅': 'M',
          // N
          '挪': 'N', '拿': 'N', '奶': 'N', '南': 'N', '泥': 'N',
          // O
          '欧': 'O',
          // P
          '葡': 'P', '彭': 'P', '皮': 'P', '帕': 'P', '趴': 'P', '普': 'P', '平': 'P',
          // Q
          '乔': 'Q', '巧': 'Q', '七': 'Q', '球': 'Q', '奇': 'Q',
          // R
          '日': 'R',
          // S
          '萨': 'S', '松': 'S', '史': 'S', '苏': 'S', '赛尔': 'S', '斯': 'S', '三': 'S', '丝': 'S', '闪': 'S', '十': 'S', '蛇': 'S',
          // T
          '泰': 'T', '藏': 'T', '土': 'T', '特': 'T', '坦': 'T', '台': 'T', '太': 'T', '豚': 'T',
          // W
          '威': 'W', '王': 'W', '倭': 'W', '文': 'W', '乌': 'W',
          // X
          '喜': 'X', '西': 'X', '雪': 'X', '夏': 'X', '香': 'X', '玄': 'X', '相': 'X', '锡': 'X', '小': 'X', '蝎': 'X', '蜥': 'X',
          // Y
          '约': 'Y', '意': 'Y', '英': 'Y', '银': 'Y', '一': 'Y', '月': 'Y', '尤': 'Y', '鹦': 'Y', '眼': 'Y', '玉': 'Y', '异': 'Y',
          // Z
          '中': 'Z', '重点': 'Z', '侏': 'Z', '紫': 'Z', '芝': 'Z', '珍': 'Z', '猪': 'Z', '蜘': 'Z',
          '暹': 'X' // Moved from Q to X as it's a cat breed with initial X
          // 可以根据需要添加更多汉字拼音映射
        },
        petIntro: '', // 新增宠物介绍属性
      },
    
      onLoad() {
        // 如果需要在页面加载时执行一些操作
        this.setData({
          avatarUrl: 'https://gd-hbimg.huaban.com/be6bb2020ee279f7c51694664e0e71ce83cd38f42835-67Bkpo_fw480webp'
        });
        this.generateRulerNumbers();
        this.initDatePicker();
        this.initDefaultDates();
      },
    
      initDefaultDates() {
        const today = new Date();
        const formattedToday = this.formatDate(today);
    
        // 只有在没有保存过日期的情况下，才设置默认日期
        this.setData({
          selectedDate: this.data.selectedDate || formattedToday,
          birthDate: this.data.birthDate || formattedToday
        });
      },
    
      formatDate(date) {
        return `${date.getFullYear()}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getDate().toString().padStart(2, '0')}`;
      },
    
      generateRulerNumbers() {
        const numbers = [];
        // 假设每个刻度代表0.1kg，最大体重50kg，所以需要501个刻度 (0-500)
        for (let i = 0; i <= 500; i++) {
          numbers.push(i);
        }
        this.setData({
          rulerNumbers: numbers
        });
      },
    
      onRulerScroll(e) {
        const scrollLeft = e.detail.scrollLeft;
        
        // 使用rpx到px的转换比例
        // 在微信小程序中，1rpx = 屏幕宽度/750px
        const systemInfo = wx.getSystemInfoSync();
        const rpxToPx = systemInfo.windowWidth / 750;
        const itemWidthPx = 16 * rpxToPx; // 将16rpx转换为px
        
        // 计算刻度索引，考虑居中对齐
        const index = Math.round(scrollLeft / itemWidthPx);
        const selectedWeight = index / 10; // 每10个刻度代表1kg
        
        this.setData({
          selectedWeight: Math.max(0, selectedWeight).toFixed(1) // 保留一位小数，最小为0
        });
      },
    
      saveSelectedWeight() {
        const { selectedWeight, isSelectingTargetWeight } = this.data;
        const weightType = isSelectingTargetWeight ? '目标体重' : '体重';
        
        wx.showModal({
          title: '确认',
          content: `是否保存${weightType} ${selectedWeight} kg？`,
          success: (res) => {
            if (res.confirm) {
              if (isSelectingTargetWeight) {
                // 保存目标体重
                this.setData({
                  targetWeight: selectedWeight,
                  showWeightPicker: false,
                  isSelectingTargetWeight: false
                });
              } else {
                // 保存普通体重
                this.setData({
                  petWeight: selectedWeight,
                  showWeightPicker: false
                });
              }
            }
          }
        });
      },
    
      showWeightPicker() {
        this.setData({
          showWeightPicker: true,
          selectedWeight: this.data.petWeight || 0.0 // 如果已经有保存的体重，则从petWeight初始化
        });
      },
    
      hideWeightPicker() {
        this.setData({
          showWeightPicker: false,
          isSelectingTargetWeight: false // 重置标记
        });
      },
    
      // 显示目标体重选择器
      showTargetWeightPicker() {
        this.setData({
          showWeightPicker: true,
          selectedWeight: this.data.targetWeight || 0.0, // 如果已经有保存的目标体重，则从targetWeight初始化
          isSelectingTargetWeight: true // 标记当前选择的是目标体重
        });
      },
    
      initDatePicker() {
        const currentYear = new Date().getFullYear();
        const years = [];
        const months = [];
        const days = [];
    
        // 生成年份（从当前年份往前推10年，到当前年份往后推10年）
        for (let i = currentYear - 10; i <= currentYear + 10; i++) {
          years.push(i);
        }
    
        // 生成月份
        for (let i = 1; i <= 12; i++) {
          months.push(i);
        }
    
        // 生成日期（默认31天）
        for (let i = 1; i <= 31; i++) {
          days.push(i);
        }
    
        this.setData({
          years,
          months,
          days
        });
      },
    
      showDatePicker() {
        const currentDate = new Date(this.data.selectedDate);
        const yearIndex = this.data.years.indexOf(currentDate.getFullYear());
        const monthIndex = currentDate.getMonth();
        const dayIndex = currentDate.getDate() - 1;
    
        this.setData({
          showDatePicker: true,
          datePickerValue: [yearIndex, monthIndex, dayIndex]
        });
      },
    
      hideDatePicker() {
        this.setData({
          showDatePicker: false
        });
      },
    
      onDateChange(e) {
        const value = e.detail.value;
        const selectedYear = this.data.years[value[0]];
        const selectedMonth = this.data.months[value[1]];
        const selectedDay = this.data.days[value[2]];
    
        const formattedDate = `${selectedYear}.${selectedMonth.toString().padStart(2, '0')}.${selectedDay.toString().padStart(2, '0')}`;
    
        this.setData({
          datePickerValue: value
        });
      },
    
      showBirthDatePicker() {
        const currentDate = new Date(this.data.birthDate);
        const yearIndex = this.data.years.indexOf(currentDate.getFullYear());
        const monthIndex = currentDate.getMonth();
        const dayIndex = currentDate.getDate() - 1;
    
        this.setData({
          showDatePicker: true,
          datePickerValue: [yearIndex, monthIndex, dayIndex],
          isSelectingBirthDate: true
        });
      },
    
      confirmDate() {
        const value = this.data.datePickerValue;
        const selectedYear = this.data.years[value[0]];
        const selectedMonth = this.data.months[value[1]];
        const selectedDay = this.data.days[value[2]];
    
        const formattedDate = `${selectedYear}.${selectedMonth.toString().padStart(2, '0')}.${selectedDay.toString().padStart(2, '0')}`;
    
        if (this.data.isSelectingBirthDate) {
          this.setData({
            birthDate: formattedDate,
            showDatePicker: false,
            isSelectingBirthDate: false
          });
        } else {
          this.setData({
            selectedDate: formattedDate,
            showDatePicker: false
          });
        }
      },
    
      // 选择头像
      chooseAvatar() {
        wx.chooseMedia({
          count: 1,
          mediaType: ['image'],
          sourceType: ['album', 'camera'],
          success: (res) => {
            const tempFilePath = res.tempFiles[0].tempFilePath;
            
            // 保存新的头像
            this.setData({
              avatarUrl: tempFilePath
            });
            
            // 可选：上传头像到服务器
            // this.uploadAvatar(tempFilePath);
          },
          fail: (err) => {
            console.error('选择头像失败', err);
            wx.showToast({
              title: '选择头像失败',
              icon: 'none'
            });
          }
        });
      },
    
      // 上传头像到服务器（示例方法，需要根据实际后端接口修改）
      uploadAvatar(tempFilePath) {
        wx.uploadFile({
          url: 'https://your-upload-url.com/upload', // 替换为实际的上传接口
          filePath: tempFilePath,
          name: 'avatar',
          formData: {
            // 可以添加额外的表单数据，如用户ID等
            'user_id': this.data.userId // 假设有用户ID
          },
          success: (res) => {
            const data = JSON.parse(res.data);
            if (data.code === 0) {
              // 上传成功，可能返回服务器存储的图片URL
              this.setData({
                avatarUrl: data.url
              });
              wx.showToast({
                title: '头像上传成功',
                icon: 'success'
              });
            } else {
              wx.showToast({
                title: '头像上传失败',
                icon: 'none'
              });
            }
          },
          fail: (err) => {
            console.error('头像上传失败', err);
            wx.showToast({
              title: '头像上传失败',
              icon: 'none'
            });
          }
        });
      },
    
      selectGender(e) {
        const gender = e.currentTarget.dataset.gender;
        this.setData({
          gender: gender
        });
      },
    
      selectSterilization(e) {
        const sterilization = e.currentTarget.dataset.sterilization;
        this.setData({
          sterilization: sterilization
        });
      },
    
      showPetBreedPicker() {
        console.log('Current selectedBreed before opening picker:', this.data.selectedBreed);
        this.setData({
          showPetBreedPicker: true,
          selectedCategory: '狗狗',
          searchBreedText: ''
        });
        console.log('Current data after opening picker:', this.data);
      },
    
      hidePetBreedPicker() {
        this.setData({
          showPetBreedPicker: false
        });
      },
    
      selectCategory(e) {
        const category = e.currentTarget.dataset.category;
        this.setData({
          selectedCategory: category,
          searchBreedText: '',
          filteredBreedsGrouped: this.getFilteredBreedsGrouped()
        });
      },
    
      searchPetBreed(e) {
        const searchText = e.detail.value;
        this.setData({
          searchBreedText: searchText,
          filteredBreedsGrouped: this.getFilteredBreedsGrouped()
        });
      },
    
      selectBreed(e) {
        const breedName = e.currentTarget.dataset.breedName;
        // console.error('选择的品种名称:', breedName);
        
        const selectedBreed = this.data.petBreeds.find(b => b.name === breedName);
        // console.error('找到的品种对象:', selectedBreed);
        
        if (!selectedBreed) {
          wx.showToast({
            title: '未找到该品种',
            icon: 'none'
          });
          return;
        }
        
        // 使用深拷贝确保数据更新
        const newSelectedBreed = JSON.parse(JSON.stringify(selectedBreed));
        
        // 使用 this.setData 更新数据，并在回调中关闭弹窗
        this.setData({
          selectedBreed: newSelectedBreed,
          showPetBreedPicker: false
        }, () => {
          // console.error('更新后的 selectedBreed:', this.data.selectedBreed);
          // console.error('当前页面数据:', this.data);
        });
      },
    
      scrollToLetter(e) {
        const letter = e.currentTarget.dataset.letter;
        this.setData({
          scrollToView: 'group-' + letter // 确保与wxml中的id匹配
        });
      },
    
      // 汉字转拼音首字母简易函数（仅支持常用汉字，未涵盖所有多音字）
      getPinyinInitial(char) {
        const pinyinMap = this.data.pinyinMap;
        const initial = pinyinMap[char] || '#'; // 默认使用#
        return initial;
      },
    
      // 计算属性，用于分组过滤后的品种列表
      getFilteredBreedsGrouped() {
        const { petBreeds, selectedCategory, searchBreedText } = this.data;
        const filtered = petBreeds.filter(breed => 
          breed.category === selectedCategory && 
          breed.name.includes(searchBreedText)
        );
    
        const grouped = {};
        filtered.forEach(breed => {
          const firstChar = breed.name.charAt(0);
          const firstLetter = this.getPinyinInitial(firstChar);
          if (!grouped[firstLetter]) {
            grouped[firstLetter] = [];
          }
          grouped[firstLetter].push(breed);
        });
    
        const result = [];
        // 确保排序时 # 在最后
        const sortedLetters = Object.keys(grouped).sort((a, b) => {
          if (a === '#') return 1;
          if (b === '#') return -1;
          return a.localeCompare(b);
        });
    
        sortedLetters.forEach(letter => {
          result.push({
            letter: letter,
            breeds: grouped[letter].sort((a, b) => a.name.localeCompare(b.name))
          });
        });
        return result;
      },
    
      // 在data中调用computed属性，或者在需要时手动调用
      onShow() {
        // 确保每次显示页面时都更新分组后的品种列表
        const groupedBreeds = this.getFilteredBreedsGrouped();
        console.log('Filtered and Grouped Breeds:', groupedBreeds);
        this.setData({
          filteredBreedsGrouped: groupedBreeds
        });
        
        // 如果有新的宠物介绍，更新显示
        if (this.data.petIntro) {
          this.setData({
            petIntroText: this.data.petIntro
          });
        }
      },
    
      async onSubmit() {
        // 获取表单数据
        const { 
          avatarUrl, 
          petName, 
          selectedBreed, 
          gender, 
          sterilization, 
          petWeight,
          targetWeight, 
          birthDate, 
          selectedDate,
          petIntro
        } = this.data;
        
        // 表单验证
        if (!petName) {
          errorUtils.showError('请输入宠物名称');
          return;
        }
        
        if (!selectedBreed) {
          errorUtils.showError('请选择宠物品种');
          return;
        }
        
        if (!birthDate) {
          errorUtils.showError('请选择出生日期');
          return;
        }
        
        if (!selectedDate) {
          errorUtils.showError('请选择到家日期');
          return;
        }
        
        // 计算年龄
        const birth = new Date(birthDate.replace(/\./g, '-'));
        const today = new Date();
        let ageYears = today.getFullYear() - birth.getFullYear();
        let ageMonths = today.getMonth() - birth.getMonth();
        
        // 如果月份为负数，从年份中借一年
        if (ageMonths < 0) {
          ageYears--;
          ageMonths += 12;
        }
        
        // 准备API数据
        const apiData = {
          name: petName,
          breed: selectedBreed.name,
          age_years: Math.max(0, ageYears),
          age_months: Math.max(0, ageMonths),
          gender: gender === 'male' ? 'male' : 'female',
          avatar: avatarUrl,
          birth_date: birthDate.replace(/\./g, '-'),
          adopt_date: selectedDate.replace(/\./g, '-'),
          weight: parseFloat(petWeight) || null,
          targetWeight: parseFloat(targetWeight) || null,
          description: petIntro || '',
          sterilization_status: sterilization === 'sterilized',
          user_id: userUtils.getUserId()
        };
        
        console.log('准备发送的API数据:', apiData);

        try {
          // 显示加载中
          errorUtils.showLoading('正在保存...');
          
          // 调用后端API创建宠物
          const result = await petAPI.createPet(apiData);
          
          // 隐藏加载
          errorUtils.hideLoading();
          
          if (result.success) {
            // 更新本地缓存（保持与后端同步，避免重复）
            let petList = wx.getStorageSync('petList') || [];
            
            // 检查是否已存在相同宠物
            const isDuplicate = petList.some(existingPet => 
              existingPet.name === result.data.name && 
              existingPet.breed === result.data.breed
            );
            
            if (!isDuplicate) {
              // 确保本地数据包含targetWeight字段
              const localPetData = {
                ...result.data,
                targetWeight: parseFloat(targetWeight) || 0
              };
              petList.push(localPetData);
              wx.setStorageSync('petList', petList);
              console.log('✅ 宠物已添加到本地缓存，总数:', petList.length);
              console.log('✅ 保存的宠物数据:', localPetData);
            } else {
              console.log('⚠️ 宠物已存在，跳过重复添加');
            }
            
            // 显示成功提示
            errorUtils.showSuccess('宠物添加成功！');
            
            // 返回首页
            setTimeout(() => {
              wx.navigateBack();
            }, 1500);
          } else {
            errorUtils.showError(result.message || '添加失败');
          }
        } catch (error) {
          // 隐藏加载
          errorUtils.hideLoading();
          
          console.error('添加宠物失败:', error);
          
          // 如果网络错误，仍然保存到本地（离线模式）
          if (error.message && error.message.includes('网络')) {
            const localPetData = {
              id: Date.now().toString(),
          name: petName,
          avatar: avatarUrl,
          breed: selectedBreed.name,
          category: selectedBreed.category,
          gender,
          sterilization,
          weight: petWeight,
          targetWeight: targetWeight,
          birthDate,
          homeDate: selectedDate,
          intro: petIntro || '',
          createTime: new Date().toISOString(),
          needSync: true // 标记需要同步到服务器
        };
        
        let petList = wx.getStorageSync('petList') || [];
            petList.push(localPetData);
        wx.setStorageSync('petList', petList);
        
            wx.showModal({
              title: '网络连接失败',
              content: '宠物信息已保存到本地，网络恢复后会自动同步到服务器',
              showCancel: false,
              success: () => {
        setTimeout(() => {
          wx.navigateBack();
                }, 1000);
              }
            });
          } else {
            errorUtils.showError('添加宠物失败：' + error.message);
          }
        }
      },
    
      // 显示宠物介绍输入框
      showPetIntroInput() {
        wx.navigateTo({
          url: '/pages/index/petIntro/petIntro'
        });
      },
    
      // 处理宠物介绍输入
      onPetIntroInput(e) {
        this.setData({
          petIntro: e.detail.value
        });
      },
      
      // 处理宠物名称输入
      inputPetName(e) {
        this.setData({
          petName: e.detail.value
        });
      }
    });