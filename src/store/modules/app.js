
const state = {
  sidebar: {
    opened: true,
    withoutAnimation: false
  },
  device: 'desktop',
  // 预置一些演示数据，防止演示时列表为空
  traceData: [
    {
      traceability_code: 'TR20260111001',
      productName: '阿克苏冰糖心苹果',
      origin: '新疆阿克苏红旗坡农场',
      farmer: '王建国',
      plantTime: '2025-04-10',
      pickingTime: '2025-10-20',
      status: '已销售',
      txid: '0x8f2d3a...',
      timestamp: '2025-10-25 14:20:00',
      logistics: '顺丰冷链',
      temperature: '4℃',
      quality: '一级/优'
    },
    {
      traceability_code: 'TR20260111002',
      productName: '赣南脐橙',
      origin: '江西省赣州市信丰县',
      farmer: '李大牛',
      plantTime: '2025-03-15',
      pickingTime: '2025-11-05',
      status: '运输中',
      txid: '0x7e1b2c...',
      timestamp: '2025-11-06 09:30:00',
      logistics: '京东物流',
      temperature: '5℃',
      quality: '特级'
    }
  ]
}

const mutations = {
  TOGGLE_SIDEBAR: state => {
    state.sidebar.opened = !state.sidebar.opened
  },
  CLOSE_SIDEBAR: (state, withoutAnimation) => {
    state.sidebar.opened = false
    state.sidebar.withoutAnimation = withoutAnimation
  },
  ADD_TRACE_DATA: (state, data) => {
    // 模拟插入数据库，放在数组最前面
    state.traceData.unshift(data)
  }
}

const actions = {
  toggleSideBar({ commit }) {
    commit('TOGGLE_SIDEBAR')
  },
  closeSideBar({ commit }, { withoutAnimation }) {
    commit('CLOSE_SIDEBAR', withoutAnimation)
  },
  addTraceData({ commit }, data) {
    commit('ADD_TRACE_DATA', data)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}