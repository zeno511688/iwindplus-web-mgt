import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const ossConfigPageApi = query => {
    return request({
        url: '/admin/setup/oss/config/page',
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
export const ossConfigDetailApi = query => {
    return request({
        url: '/admin/setup/oss/config/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 启用的列表.
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const ossConfigListEnabledApi = query => {
    return request({
        url: '/admin/setup/oss/config/listEnabled',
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
export const ossConfigSaveApi = query => {
    return request({
        url: '/admin/setup/oss/config/save',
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
export const ossConfigEditApi = query => {
    return request({
        url: '/admin/setup/oss/config/edit',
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
export const ossConfigEditStatusApi = query => {
    return request({
        url: '/admin/setup/oss/config/editStatus',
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
export const ossConfigRemoveApi = query => {
    return request({
        url: '/admin/setup/oss/config/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};

/**
 * 导出模版
 * @returns 返回Promise对象
 */
export const ossConfigExportTemplateApi = () => {
    return request({
        url: '/admin/setup/oss/config/exportTemplate',
        method: 'get',
        responseType: 'blob',
        isLoading: true
    });
};

/**
 * 导入
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const ossConfigImportByTemplateApi = query => {
    return request({
        url: '/admin/setup/oss/config/importByTemplate',
        method: 'post',
        data: query,
        responseType: 'blob',
        isLoading: true
    });
};
