import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const tccGlobalTxPageApi = query => {
    return request({
        url: '/admin/dtx/globalTx/page',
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
export const tccGlobalTxDetailApi = query => {
    return request({
        url: '/admin/dtx/globalTx/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 删除
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const tccGlobalTxRemoveApi = query => {
    return request({
        url: '/admin/dtx/globalTx/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
