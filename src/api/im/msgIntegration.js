import request from '@/api/request';

/**
 * 获取消息
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const msgIntegrationGetMsgApi = query => {
    return request({
        url: '/admin/im/msg/integration/getMsg',
        method: 'get',
        params: query,
        isLoading: true
    });
};
