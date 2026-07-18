import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowModelPageApi = query => {
    return request({
        url: '/admin/flow/model/page',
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
export const flowModelDetailApi = query => {
    return request({
        url: '/admin/flow/model/getDetail',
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
export const flowModelSaveApi = query => {
    return request({
        url: '/admin/flow/model/save',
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
export const flowModelEditApi = query => {
    return request({
        url: '/admin/flow/model/edit',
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
export const flowModelEditStatusApi = query => {
    return request({
        url: '/admin/flow/model/editStatus',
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
export const flowModelEditBuildInApi = query => {
    return request({
        url: '/admin/flow/model/editBuildIn',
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
export const flowModelRemoveApi = query => {
    return request({
        url: '/admin/flow/model/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
