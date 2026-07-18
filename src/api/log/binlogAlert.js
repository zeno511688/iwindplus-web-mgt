import request from '@/api/request';

/**
 * 分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const binlogAlertPageApi = query => {
    return request({
        url: '/admin/log/binlog/alert/page',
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
export const binlogAlertDetailApi = query => {
    return request({
        url: '/admin/log/binlog/alert/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};
