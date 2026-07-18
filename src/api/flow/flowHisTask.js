import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowHisTaskApprovalRecordPageApi = query => {
    return request({
        url: '/admin/flow/task/approvalRecord',
        method: 'get',
        params: query,
        isLoading: true
    });
};
