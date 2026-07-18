import request from '@/api/request';

/**
 * 所属组织的群组
 * @param {*} query 参数
 * @returns
 */
export const chatGroupListByOrgIdApi = query => {
    return request({
        url: '/admin/im/chat/group/listByOrgId',
        method: 'get',
        params: query,
        isLoading: true
    });
};
