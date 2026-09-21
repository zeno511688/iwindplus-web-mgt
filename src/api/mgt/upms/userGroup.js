import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userGroupPageApi = query => {
    return request({
        url: '/admin/mgt/userGroup/page',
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
export const userGroupDetailExtendApi = query => {
    return request({
        url: '/admin/mgt/userGroup/getDetailExtend',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 获取列表
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userGroupListByUserIdApi = query => {
    return request({
        url: '/admin/mgt/userGroup/listByUserId',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 获取列表-通过角色
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userGroupListByRoleIdApi = query => {
    return request({
        url: '/admin/mgt/userGroup/listByRoleId',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 添加
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userGroupSaveApi = query => {
    return request({
        url: '/admin/mgt/userGroup/save',
        method: 'post',
        data: query,
        isLoading: true
    });
};

/**
 * 编辑
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userGroupEditApi = query => {
    return request({
        url: '/admin/mgt/userGroup/edit',
        method: 'put',
        data: query,
        isLoading: true
    });
};

/**
 * 编辑状态
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userGroupEditStatusApi = query => {
    return request({
        url: '/admin/mgt/userGroup/editStatus',
        method: 'put',
        params: query,
        isLoading: true
    });
};

/**
 * 删除
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userGroupRemoveApi = query => {
    return request({
        url: '/admin/mgt/userGroup/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
