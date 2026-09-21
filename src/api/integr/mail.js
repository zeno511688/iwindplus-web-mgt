import request from '@/api/request';

/**
 * 发送邮箱验证码（邮箱）.
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailSendCaptchaApi = query => {
    return request({
        url: '/admin/integr/mailbox/sendCaptcha',
        method: 'post',
        params: query,
        isLoading: true
    });
};

/**
 * 发送邮箱验证码（用户主键）.
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailSendCaptchaByUserIdApi = query => {
    return request({
        url: '/admin/integr/mailbox/sendCaptchaByUserId',
        method: 'post',
        params: query,
        isLoading: true
    });
};

/**
 * 发送邮件.
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const mailSendApi = query => {
    return request({
        url: '/admin/integr/mailbox/send',
        method: 'post',
        data: query,
        isLoading: true
    });
};


