import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailTplPageApi = query => {
    return request({
        url: '/admin/integr/mail/tpl/page',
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
export const mailTplDetailApi = query => {
    return request({
        url: '/admin/integr/mail/tpl/getDetail',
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
export const mailTplSaveApi = query => {
    return request({
        url: '/admin/integr/mail/tpl/save',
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
export const mailTplEditApi = query => {
    return request({
        url: '/admin/integr/mail/tpl/edit',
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
export const mailTplEditStatusApi = query => {
    return request({
        url: '/admin/integr/mail/tpl/editStatus',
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
export const mailTplRemoveApi = query => {
    return request({
        url: '/admin/integr/mail/tpl/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};

/**
 * 启用的列表.
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailTplListEnabledApi = query => {
    return request({
        url: '/admin/integr/mail/tpl/listEnabled',
        method: 'get',
        params: query,
        isLoading: true
    });
};
