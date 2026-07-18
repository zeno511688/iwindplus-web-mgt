import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const apiWhiteListPageApi = query => {
    return request({
        url: '/admin/mgt/apiWhiteList/page',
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
export const apiWhiteListDetailApi = query => {
    return request({
        url: '/admin/mgt/apiWhiteList/getDetail',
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
export const apiWhiteListSaveApi = query => {
    return request({
        url: '/admin/mgt/apiWhiteList/save',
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
export const apiWhiteListEditApi = query => {
    return request({
        url: '/admin/mgt/apiWhiteList/edit',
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
export const apiWhiteListEditStatusApi = query => {
    return request({
        url: '/admin/mgt/apiWhiteList/editStatus',
        method: 'put',
        params: query,
        isLoading: true
    });
};

/**
 * 编辑设为内置
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const apiWhiteListEditBuildInApi = query => {
    return request({
        url: '/admin/mgt/apiWhiteList/editBuildIn',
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
export const apiWhiteListRemoveApi = query => {
    return request({
        url: '/admin/mgt/apiWhiteList/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
