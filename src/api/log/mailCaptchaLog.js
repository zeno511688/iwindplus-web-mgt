import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailCaptchaLogPageApi = query => {
    return request({
        url: '/admin/log/mail/captcha/log/page',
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
export const mailCaptchaLogDetailApi = query => {
    return request({
        url: '/admin/log/mail/captcha/log/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};
