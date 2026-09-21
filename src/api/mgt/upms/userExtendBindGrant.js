import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userExtendBindGrantPageApi = query => {
    return request({
        url: '/admin/mgt/userExtendBindGrant/page',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 绑定用户
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userExtendBindGrantEditUserApi = query => {
    return request({
        url: '/admin/mgt/userExtendBindGrant/editUser',
        method: 'put',
        data: query,
        isLoading: true
    });
};

/**
 * 详情
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userExtendBindGrantDetailApi = query => {
    return request({
        url: '/admin/mgt/userExtendBindGrant/getDetail',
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
export const userExtendBindGrantRemoveApi = query => {
    return request({
        url: '/admin/mgt/userExtendBindGrant/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
