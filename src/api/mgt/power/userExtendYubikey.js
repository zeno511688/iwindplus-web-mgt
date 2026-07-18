import request from '@/api/request';

/**
 * 分页.
 * @param {*} query 参数
 * @returns
 */
export const userExtendYubikeyPageByUserIdApi = query => {
    return request({
        url: '/admin/mgt/userExtendYubikey/pageByUserId',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 详情
 * @param {*} query 参数
 * @returns
 */
export const userExtendYubikeyDetailApi = query => {
    return request({
        url: '/admin/mgt/userExtendYubikey/getDetail',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 用户的yubikey
 * @param {*} query 参数
 * @returns
 */
export const userExtendYubikeyGetByUserIdApi = query => {
    return request({
        url: '/admin/mgt/userExtendYubikey/getByUserId',
        method: 'get',
        params: query,
        isLoading: true
    });
};

/**
 * 添加
 * @param {*} query 参数
 * @returns
 */
export const userExtendYubikeySaveApi = query => {
    return request({
        url: '/admin/mgt/userExtendYubikey/save',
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
export const userExtendYubikeyEditApi = query => {
    return request({
        url: '/admin/mgt/userExtendYubikey/edit',
        method: 'put',
        data: query,
        isLoading: true
    });
};

/**
 * 删除
 * @param {*} query 参数
 * @returns 返回Promise对象
 */
export const userExtendYubikeyRemoveApi = query => {
    return request({
        url: '/admin/mgt/userExtendYubikey/removeByIds',
        method: 'delete',
        params: query,
        isLoading: true
    });
};



