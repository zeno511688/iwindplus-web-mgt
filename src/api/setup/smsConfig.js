import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const smsConfigPageApi = query => {
    return request({
        url: '/admin/setup/sms/config/page',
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
export const smsConfigDetailApi = query => {
    return request({
        url: '/admin/setup/sms/config/getDetail',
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
export const smsConfigListEnabledApi = query => {
    return request({
        url: '/admin/setup/sms/config/listEnabled',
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
export const smsConfigSaveApi = query => {
    return request({
        url: '/admin/setup/sms/config/save',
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
export const smsConfigEditApi = query => {
    return request({
        url: '/admin/setup/sms/config/edit',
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
export const smsConfigEditStatusApi = query => {
    return request({
        url: '/admin/setup/sms/config/editStatus',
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
export const smsConfigRemoveApi = query => {
    return request({
        url: '/admin/setup/sms/config/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};

/**
 * 导出模版
 * @returns 返回Promise对象
 */
export const smsConfigExportTemplateApi = () => {
    return request({
        url: '/admin/setup/sms/config/exportTemplate',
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
export const smsConfigImportByTemplateApi = query => {
    return request({
        url: '/admin/setup/sms/config/importByTemplate',
        method: 'post',
        data: query,
        responseType: 'blob',
        isLoading: true
    });
};
