import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailLogPageApi = query => {
    return request({
        url: '/admin/log/mail/log/page',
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
export const mailLogDetailApi = query => {
    return request({
        url: '/admin/log/mail/log/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};
