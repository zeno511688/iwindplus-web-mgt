import request from '@/api/request';

/**
 * 我的发起分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowHisInstanceByMyInitiatedApi = query => {
    return request({
        url: '/admin/flow/hisInstance/myInitiated',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 我的已办分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowHisInstanceByMyDoneApi = query => {
    return request({
        url: '/admin/flow/hisInstance/myDone',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 抄送我的分页
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowHisInstanceByMyCcApi = query => {
    return request({
        url: '/admin/flow/hisInstance/myCc',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 所有流程列表
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const flowHisInstancePageApi = query => {
    return request({
        url: '/admin/flow/hisInstance/all',
        method: 'get',
        params: query,
        isLoading: true
    });
};

