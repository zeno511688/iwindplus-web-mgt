import request from '@/api/request';

/**
 * 分页（search after方式）
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const gatewayLogPageByAfterApi = query => {
    return request({
        url: '/admin/log/gateway/log/pageByAfter',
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
export const gatewayLogDetailApi = query => {
    return request({
        url: '/admin/log/gateway/log/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};
