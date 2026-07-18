import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowTaskMyPendingPageApi = query => {
    return request({
        url: '/admin/flow/task/myPending',
        method: 'get',
        params: query,
        isLoading: true
    });
};
