import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const smsCaptchaLogPageApi = query => {
    return request({
        url: '/admin/log/sms/captcha/log/page',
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
export const smsCaptchaLogDetailApi = query => {
    return request({
        url: '/admin/log/sms/captcha/log/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};
