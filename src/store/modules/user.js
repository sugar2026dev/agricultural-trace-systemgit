
import { setToken, removeToken } from '@/utils/auth'

const state = {
  token: '',
  name: '',
  roles: []
}

const mutations = {
  SET_TOKEN: (state, token) => { state.token = token },
  SET_NAME: (state, name) => { state.name = name },
  SET_ROLES: (state, roles) => { state.roles = roles }
}

const actions = {
  login({ commit }, userInfo) {
    const { username } = userInfo
    return new Promise((resolve) => {
      // 模拟登录成功
      commit('SET_TOKEN', 'admin-token')
      commit('SET_NAME', username)
      setToken('admin-token')
      resolve()
    })
  },
  logout({ commit }) {
    return new Promise((resolve) => {
      commit('SET_TOKEN', '')
      commit('SET_ROLES', [])
      removeToken()
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}