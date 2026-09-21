import request from '@/api/request';

/**
 * 微信扫码登录（获取二维码）.
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
 export const getWechatMpQrCodeApi = query => {
    return request({
        url: '/admin/integr/wechat/getWechatMpQrCode',
        method: 'get',
        params: query,
        isLoading: true
    });
};

