
// 纯前端模拟接口，返回 Promise
import store from '@/store'

// 模拟延迟
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export function uplink(data) {
  return new Promise(async (resolve, reject) => {
    await delay(800 + Math.random() * 1000); // 模拟网络延迟和共识时间
    
    // 生成随机交易哈希
    const txid = '0x' + Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    const blockHeight = 12000 + Math.floor(Math.random() * 500);
    
    // 将数据存入 Vuex (模拟数据库)
    store.dispatch('app/addTraceData', {
      ...data,
      txid,
      timestamp: new Date().toLocaleString(),
      blockHeight
    })

    resolve({
      code: 200,
      message: '上链成功',
      txid: txid,
      traceability_code: data.traceability_code
    })
  })
}

export function getFruitList() {
  return new Promise(async resolve => {
    await delay(300);
    const list = store.getters.traceData || [];
    resolve({
      code: 200,
      data: list
    })
  })
}

export function getFruitInfo(code) {
  return new Promise(async resolve => {
    await delay(500);
    const list = store.getters.traceData || [];
    const item = list.find(i => i.traceability_code === code);
    resolve({
      code: item ? 200 : 404,
      data: item
    })
  })
}

export function ipfsUpload(formData) {
  return new Promise(async resolve => {
    await delay(1500); // 模拟大文件上传
    const cid = 'Qm' + Array(44).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    resolve({
      code: 200,
      cid: cid,
      message: 'IPFS Hash Generated'
    })
  })
}