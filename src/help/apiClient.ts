import type { Action } from '../routes';

// utils/api.js
class ApiClient {
  // baseOptions: RequestInit;
  // constructor(baseOptions: RequestInit = {}) {
  //   this.baseOptions = {
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //     ...baseOptions,
  //   };
  // }

  async request(action: Action, data = {}, options: RequestInit = {}) {
    let { url } = action;
    const { method } = action;
    const requestOptions = {
      method: method || 'GET',
      ...options,
      headers: {
        ...options.headers,
      },
    };

    // 对于 GET 请求，将参数拼接到 URL 上
    if (method === 'GET' && data && Object.keys(data).length > 0) {
      const params = new URLSearchParams(data).toString();
      url = `${url}?${params}`;
    } else if (method !== 'GET' && data) {
      // 检查是否为 FormData 实例
      if (data instanceof FormData) {
        requestOptions.body = data;
      } else {
        requestOptions.headers = {
          ...requestOptions.headers,
          'Content-Type': 'application/json',
        };
        requestOptions.body = JSON.stringify(data);
      }
    }

    try {
      const response = await fetch(url, requestOptions);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      return await response.blob();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // 快捷方法
  get(action: Action, data = {}, options = {}) {
    return this.request({ ...action, method: 'GET' }, data, options);
  }

  post(action: Action, data = {}, options = {}) {
    return this.request({ ...action, method: 'POST' }, data, options);
  }

  put(action: Action, data = {}, options = {}) {
    return this.request({ ...action, method: 'PUT' }, data, options);
  }

  delete(action: Action, data = {}, options = {}) {
    return this.request({ ...action, method: 'DELETE' }, data, options);
  }
}

// 创建实例
export const apiClient = new ApiClient();

// 或者导出类以便自定义
export default ApiClient;
