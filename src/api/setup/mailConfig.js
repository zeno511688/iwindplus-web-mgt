import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailConfigPageApi = query => {
    return request({
        url: '/admin/setup/mail/config/page',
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
export const mailConfigDetailApi = query => {
    return request({
        url: '/admin/setup/mail/config/getDetail',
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
export const mailConfigListEnabledApi = query => {
    return request({
        url: '/admin/setup/mail/config/listEnabled',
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
export const mailConfigSaveApi = query => {
    return request({
        url: '/admin/setup/mail/config/save',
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
export const mailConfigEditApi = query => {
    return request({
        url: '/admin/setup/mail/config/edit',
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
export const mailConfigEditStatusApi = query => {
    return request({
        url: '/admin/setup/mail/config/editStatus',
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
export const mailConfigRemoveApi = query => {
    return request({
        url: '/admin/setup/mail/config/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};

/**
 * 导出模版
 * @returns 返回Promise对象
 */
export const mailConfigExportTemplateApi = () => {
    return request({
        url: '/admin/setup/mail/config/exportTemplate',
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
export const mailConfigImportByTemplateApi = query => {
    return request({
        url: '/admin/setup/mail/config/importByTemplate',
        method: 'post',
        data: query,
        responseType: 'blob',
        isLoading: true
    });
};
