import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const tccBranchTxPageApi = query => {
    return request({
        url: '/admin/dtx/branchTx/page',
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
export const tccBranchTxDetailApi = query => {
    return request({
        url: '/admin/dtx/branchTx/getDetail',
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
export const tccBranchTxRemoveApi = query => {
    return request({
        url: '/admin/dtx/branchTx/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
