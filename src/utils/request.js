
// 因为我们这里没有真后台，这个文件主要用于保持项目结构完整性，或者做统一错误拦截
import axios from 'axios'
const service = axios.create({ baseURL: '', timeout: 5000 })
export default service