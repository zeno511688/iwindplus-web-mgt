import request from '@/api/request';

/**
 * 获取最新登录信息接口.
 * @param {*} query
 * @returns
 */
 export const loginLogGetLoginInfoApi = query => {
    return request({
        url: '/admin/log/login/log/getLoginInfo',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 分页（search after方式）
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const loginLogPageByAfterApi = query => {
    return request({
        url: '/admin/log/login/log/pageByAfter',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 详情
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const loginLogDetailApi = query => {
    return request({
        url: '/admin/log/login/log/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};
