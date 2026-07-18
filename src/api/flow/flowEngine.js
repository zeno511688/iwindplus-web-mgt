import request from '@/api/request';

/**
 * 发起流程
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowEngineStartApi = query => {
    return request({
        url: '/admin/flow/engine/start',
        method: 'post',
        data: query,
        isLoading: true
    });
};

/**
 * 撤销流程
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowEngineRevokeApi = query => {
    return request({
        url: '/admin/flow/engine/revoke',
        method: 'post',
        params: query,
        isLoading: true
    });
};

/**
 * 审批通过
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowEngineApproveApi = query => {
    return request({
        url: '/admin/flow/engine/approve',
        method: 'post',
        data: query,
        isLoading: true
    });
};

/**
 * 驳回
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowEngineRejectApi = query => {
    return request({
        url: '/admin/flow/engine/reject',
        method: 'post',
        data: query,
        isLoading: true
    });
};

