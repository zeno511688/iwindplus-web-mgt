import request from '@/api/request';

/**
 * 分页（search after方式）
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const operationLogPageByAfterApi = query => {
    return request({
        url: '/admin/log/operation/log/pageByAfter',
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
export const operationLogDetailApi = query => {
    return request({
        url: '/admin/log/operation/log/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};
