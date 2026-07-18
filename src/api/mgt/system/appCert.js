import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const appCertPageApi = query => {
    return request({
        url: '/admin/mgt/appCert/page',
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
export const appCertDetailApi = query => {
    return request({
        url: '/admin/mgt/appCert/getDetail',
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
export const appCertSaveApi = query => {
    return request({
        url: '/admin/mgt/appCert/save',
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
export const appCertEditApi = query => {
    return request({
        url: '/admin/mgt/appCert/edit',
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
export const appCertEditStatusApi = query => {
    return request({
        url: '/admin/mgt/appCert/editStatus',
        method: 'put',
        params: query,
        isLoading: true
    });
};

/**
 * 重置密匙
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const appCertEditSecretApi = query => {
    return request({
        url: '/admin/mgt/appCert/editSecret',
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
export const appCertEditBuildInApi = query => {
    return request({
        url: '/admin/mgt/appCert/editBuildIn',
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
export const appCertRemoveApi = query => {
    return request({
        url: '/admin/mgt/appCert/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
