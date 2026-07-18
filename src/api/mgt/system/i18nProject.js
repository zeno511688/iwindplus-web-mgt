import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const i18nProjectPageApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/page',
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
export const i18nProjectDetailApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/getDetail',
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
export const i18nProjectSaveApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/save',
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
export const i18nProjectEditApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/edit',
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
export const i18nProjectEditStatusApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/editStatus',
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
export const i18nProjectEditBuildInApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/editBuildIn',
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
export const i18nProjectRemoveApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};

/**
 * 推送数据
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const i18nProjectPushDataApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/pushData',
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
export const i18nProjectListEnabledApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/listEnabled',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 下载
 * @returns 返回Promise对象
 */
export const i18nProjectDownloadApi = query => {
    return request({
        url: '/admin/mgt/i18nProject/download',
        method: 'get',
        params: query,
        responseType: 'blob',
        isLoading: true
    });
};

