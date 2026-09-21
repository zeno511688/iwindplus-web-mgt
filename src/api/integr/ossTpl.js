import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const ossTplPageApi = query => {
    return request({
        url: '/admin/integr/oss/tpl/page',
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
export const ossTplDetailApi = query => {
    return request({
        url: '/admin/integr/oss/tpl/getDetail',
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
export const ossTplSaveApi = query => {
    return request({
        url: '/admin/integr/oss/tpl/save',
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
export const ossTplEditApi = query => {
    return request({
        url: '/admin/integr/oss/tpl/edit',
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
export const ossTplEditStatusApi = query => {
    return request({
        url: '/admin/integr/oss/tpl/editStatus',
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
export const ossTplRemoveApi = query => {
    return request({
        url: '/admin/integr/oss/tpl/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};
