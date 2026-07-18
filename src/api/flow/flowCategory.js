import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowCategoryPageApi = query => {
    return request({
        url: '/admin/flow/category/page',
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
export const flowCategoryListEnabledApi = query => {
    return request({
        url: '/admin/flow/category/listEnabled',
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
export const flowCategoryDetailApi = query => {
    return request({
        url: '/admin/flow/category/getDetail',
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
export const flowCategorySaveApi = query => {
    return request({
        url: '/admin/flow/category/save',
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
export const flowCategoryEditApi = query => {
    return request({
        url: '/admin/flow/category/edit',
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
export const flowCategoryEditStatusApi = query => {
    return request({
        url: '/admin/flow/category/editStatus',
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
export const flowCategoryEditBuildInApi = query => {
    return request({
        url: '/admin/flow/category/editBuildIn',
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
export const flowCategoryRemoveApi = query => {
    return request({
        url: '/admin/flow/category/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
