import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const systemPageApi = query => {
    return request({
        url: '/admin/mgt/system/page',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 列表
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const systemListCheckedByOrgIdApi = query => {
    return request({
        url: '/admin/mgt/system/listCheckedByOrgId',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 启用的列表
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const systemListEnabledApi = query => {
    return request({
        url: '/admin/mgt/system/listEnabled',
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
export const systemDetailExtendApi = query => {
    return request({
        url: '/admin/mgt/system/getDetailExtend',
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
export const systemSaveApi = query => {
    return request({
        url: '/admin/mgt/system/save',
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
export const systemEditApi = query => {
    return request({
        url: '/admin/mgt/system/edit',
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
export const systemEditStatusApi = query => {
    return request({
        url: '/admin/mgt/system/editStatus',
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
export const systemRemoveApi = query => {
    return request({
        url: '/admin/mgt/system/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
