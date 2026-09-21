import {createRouter, createWebHistory} from "vue-router";
import store from '@/store'
import Home from "../views/Home.vue";

const routes = [
    {
        path: '/',
        redirect: '/dashboard'
    }, {
        path: "/",
        name: "Home",
        component: Home,
        children: [
            {
                path: '/403',
                meta: {
                    title: '没有权限'
                },
                component: () => import('../views/error/403.vue')
            }, {
                path: '/:pathMatch(.*)*',
                meta: {
                    title: '找不到页面'
                },
                component: () => import('../views/error/404.vue')
            },
            {
                path: "/dashboard",
                meta: {
                    title: '工作台'
                },
                component: () => import("../views/Dashboard.vue")
            }, {
                path: "/system/page",
                meta: {
                    title: '系统管理'
                },
                component: () => import("../views/mgt/upms/SystemList.vue")
            }, {
                path: "/system/operate",
                meta: {
                    title: '系统操作'
                },
                component: () => import("../views/mgt/upms/SystemOperate.vue")
            }, {
                path: "/client/page",
                meta: {
                    title: '客户端管理'
                },
                component: () => import("../views/mgt/system/ClientList.vue")
            }, {
                path: "/client/operate",
                meta: {
                    title: '客户端操作'
                },
                component: () => import("../views/mgt/system/ClientOperate.vue")
            }, {
                path: "/i18nProject/page",
                meta: {
                    title: '国际化项目'
                },
                component: () => import("../views/mgt/system/I18nProjectList.vue")
            }, {
                path: "/i18nProject/operate",
                meta: {
                    title: '国际化项目操作'
                },
                component: () => import("../views/mgt/system/I18nProjectOperate.vue")
            }, {
                path: "/i18nMsg/page",
                meta: {
                    title: '国际化消息'
                },
                component: () => import("../views/mgt/system/I18nMsgList.vue")
            }, {
                path: "/i18nMsg/operate",
                meta: {
                    title: '国际化消息操作'
                },
                component: () => import("../views/mgt/system/I18nMsgOperate.vue")
            }, {
                path: "/globalTx/page",
                meta: {
                    title: 'tcc全局事务'
                },
                component: () => import("../views/dtx/TccGlobalTxList.vue")
            }, {
                path: "/branchTx/page",
                meta: {
                    title: 'tcc分支事务'
                },
                component: () => import("../views/dtx/TccBranchTxList.vue")
            }, {
                path: "/apiWhiteList/page",
                meta: {
                    title: 'API白名单'
                },
                component: () => import("../views/mgt/system/ApiWhiteListList.vue")
            }, {
                path: "/apiWhiteList/operate",
                meta: {
                    title: 'API白名单操作'
                },
                component: () => import("../views/mgt/system/ApiWhiteListOperate.vue")
            }, {
                path: "/ipBlackList/page",
                meta: {
                    title: 'IP黑名单'
                },
                component: () => import("../views/mgt/system/IpBlackListList.vue")
            }, {
                path: "/ipBlackList/operate",
                meta: {
                    title: 'IP黑名单操作'
                },
                component: () => import("../views/mgt/system/IpBlackListOperate.vue")
            }, {
                path: "/appCert/page",
                meta: {
                    title: '应用凭证'
                },
                component: () => import("../views/mgt/system/AppCertList.vue")
            }, {
                path: "/appCert/operate",
                meta: {
                    title: '应用凭证操作'
                },
                component: () => import("../views/mgt/system/AppCertOperate.vue")
            }, {
                path: "/userExtendBindGrant/page",
                meta: {
                    title: '绑定授权管理'
                },
                component: () => import("../views/mgt/system/UserExtendBindGrantList.vue")
            }, {
                path: "/user/extendBindGrant/detail",
                meta: {
                    title: '绑定授权管理详情'
                },
                component: () => import("../views/mgt/system/UserExtendBindGrantDetail.vue")
            }, {
                path: "/user/page",
                meta: {
                    title: '用户管理'
                },
                component: () => import("../views/mgt/upms/UserList.vue")
            }, {
                path: "/user/operate",
                meta: {
                    title: '用户操作'
                },
                component: () => import("../views/mgt/upms/UserOperate.vue")
            }, {
                path: "/user/extendYubikey",
                meta: {
                    title: 'yubikey'
                },
                component: () => import("../views/mgt/upms/UserExtendYubikeyList.vue")
            }, {
                path: "/user/extendYubikey/operate",
                meta: {
                    title: 'yubikey'
                },
                component: () => import("../views/mgt/upms/UserExtendYubikeyOperate.vue")
            }, {
                path: "/role/page",
                meta: {
                    title: '角色管理'
                },
                component: () => import("../views/mgt/upms/RoleList.vue")
            }, {
                path: "/role/operate",
                meta: {
                    title: '角色操作'
                },
                component: () => import("../views/mgt/upms/RoleOperate.vue")
            }, {
                path: "/menu/list",
                meta: {
                    title: '菜单管理'
                },
                component: () => import("../views/mgt/upms/MenuList.vue")
            }, {
                path: "/resource/page",
                meta: {
                    title: '资源管理'
                },
                component: () => import("../views/mgt/upms/ResourceList.vue")
            }, {
                path: "/department/list",
                meta: {
                    title: '部门管理'
                },
                component: () => import("../views/mgt/upms/DepartmentList.vue")
            }, {
                path: "/position/page",
                meta: {
                    title: '职位管理'
                },
                component: () => import("../views/mgt/upms/PositionList.vue")
            }, {
                path: "/userGroup/page",
                meta: {
                    title: '用户组'
                },
                component: () => import("../views/mgt/upms/UserGroupList.vue")
            }, {
                path: "/userGroup/operate",
                meta: {
                    title: '用户组操作'
                },
                component: () => import("../views/mgt/upms/UserGroupOperate.vue")
            }, {
                path: "/org/page",
                meta: {
                    title: '组织管理'
                },
                component: () => import("../views/mgt/upms/OrgList.vue")
            }, {
                path: "/org/operate",
                meta: {
                    title: '组织操作'
                },
                component: () => import("../views/mgt/upms/OrgOperate.vue")
            }, {
                path: "/org/department",
                meta: {
                    title: '组织部门'
                },
                component: () => import("../views/mgt/upms/OrgDepartment.vue")
            }, {
                path: "/region/list",
                meta: {
                    title: '省市区管理'
                },
                component: () => import("../views/mgt/system/RegionList.vue")
            }, {
                path: "/oss/tpl/page",
                meta: {
                    title: '对象存储模板配置'
                },
                component: () => import("../views/integr/OssTplList.vue")
            }, {
                path: "/oss/tpl/operate",
                meta: {
                    title: '对象存储模板配置操作'
                },
                component: () => import("../views/integr/OssTplOperate.vue")
            }, {
                path: "/sms/tpl/page",
                meta: {
                    title: '短信模板配置'
                },
                component: () => import("../views/integr/SmsTplList.vue")
            }, {
                path: "/sms/tpl/operate",
                meta: {
                    title: '短信模板配置操作'
                },
                component: () => import("../views/integr/SmsTplOperate.vue")
            }, {
                path: "/flow/category/page",
                meta: {
                    title: '流程分类'
                },
                component: () => import("../views/flow/FlowCategoryList.vue")
            }, {
                path: "/flow/category/operate",
                meta: {
                    title: '流程分类操作'
                },
                component: () => import("../views/flow/FlowCategoryOperate.vue")
            }, {
                path: "/flow/form/page",
                meta: {
                    title: '流程表单'
                },
                component: () => import("../views/flow/FlowFormList.vue")
            }, {
                path: "/flow/form/operate",
                meta: {
                    title: '流程表单操作'
                },
                component: () => import("../views/flow/FlowFormOperate.vue")
            }, {
                path: "/flow/model/page",
                meta: {
                    title: '流程模型'
                },
                component: () => import("../views/flow/FlowModelList.vue")
            }, {
                path: "/flow/model/operate",
                meta: {
                    title: '流程模型操作'
                },
                component: () => import("../views/flow/FlowModelOperate.vue")
            }, {
                path: "/flow/instance/todoPage",
                meta: {
                    title: '我的待办'
                },
                component: () => import("../views/flow/FlowTaskByMyPending.vue")
            }, {
                path: "/flow/instance/myStartPage",
                meta: {
                    title: '我的发起'
                },
                component: () => import("../views/flow/FlowInstanceByMyInitiated.vue")
            }, {
                path: "flow/instance/myCompletedPage",
                meta: {
                    title: '我的已办'
                },
                component: () => import("../views/flow/FlowInstanceByMyDone.vue")
            }, {
                path: "/flow/instance/ccMePage",
                meta: {
                    title: '抄送我的'
                },
                component: () => import("../views/flow/FlowInstanceByMyCc.vue")
            }, {
                path: "/mail/tpl/page",
                meta: {
                    title: '邮箱模板配置'
                },
                component: () => import("../views/integr/MailTplList.vue")
            }, {
                path: "/mail/tpl/operate",
                meta: {
                    title: '邮箱模板配置操作'
                },
                component: () => import("../views/integr/MailTplOperate.vue")
            }, {
                path: "/gateway/log/page",
                meta: {
                    title: '网关日志'
                },
                component: () => import("../views/log/GatewayLogList.vue")
            }, {
                path: "/gateway/log/detail",
                meta: {
                    title: '网关日志详情'
                },
                component: () => import("../views/log/GatewayLogDetail.vue")
            }, {
                path: "/login/log/page",
                meta: {
                    title: '登录日志'
                },
                component: () => import("../views/log/LoginLogList.vue")
            }, {
                path: "/login/log/detail",
                meta: {
                    title: '登录日志详情'
                },
                component: () => import("../views/log/LoginLogDetail.vue")
            }, {
                path: "/operation/log/page",
                meta: {
                    title: '操作日志'
                },
                component: () => import("../views/log/OperationLogList.vue")
            }, {
                path: "/operation/log/detail",
                meta: {
                    title: '操作日志详情'
                },
                component: () => import("../views/log/OperationLogDetail.vue")
            }, {
                path: "/mail/log/page",
                meta: {
                    title: '邮箱日志'
                },
                component: () => import("../views/log/MailLogList.vue")
            }, {
                path: "/mail/log/detail",
                meta: {
                    title: '邮箱日志详情'
                },
                component: () => import("../views/log/MailLogDetail.vue")
            }, {
                path: "/mail/captcha/log/page",
                meta: {
                    title: '邮箱验证码日志'
                },
                component: () => import("../views/log/MailCaptchaLogList.vue")
            }, {
                path: "/sms/captcha/log/page",
                meta: {
                    title: '短信验证码日志'
                },
                component: () => import("../views/log/SmsCaptchaLogList.vue")
            }, {
                path: "/binlog/alert/page",
                meta: {
                    title: 'binlog告警日志'
                },
                component: () => import("../views/log/BinlogAlertList.vue")
            }, {
                path: "/binlog/alert/detail",
                meta: {
                    title: 'binlog告警日志详情'
                },
                component: () => import("../views/log/BinlogAlertDetail.vue")
            }, {
                path: "/message",
                meta: {
                    title: '消息'
                },
                component: () => import("../views/Message.vue")
            }, {
                path: "/mail/send",
                meta: {
                    title: '邮件发送'
                },
                component: () => import("../views/util/MailSend.vue")
            }, {
                path: "/ws/send",
                meta: {
                    title: '消息推送'
                },
                component: () => import("../views/util/WsSend.vue")
            }
        ]
    }, {
        path: "/login",
        meta: {
            title: '登录'
        },
        component: () => import("../views/Login.vue")
    }, {
        path: "/bindUser",
        meta: {
            title: '绑定用户'
        },
        component: () => import("../views/BindUser.vue")
    }, {
        path: "/joinChatGroup",
        meta: {
            title: '扫码加群'
        },
        component: () => import("../views/im/JoinChatGroup.vue")
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    document.title = `${to.meta.title}`;
    const userToken = localStorage.getItem('userToken');
    if (to.path === '/bindUser') {
        next();
    } else if (!userToken && to.path !== '/login') { // 为登陆拦截，当本地存储没有数据当时候 跳转到登陆
        next('/login');
    } else {
        next();
    }
});

// 进入某一页 并关闭当前tag
router.goPage = function () {
    router.push(...arguments)
    closeTag();
}

// 返回上一页 并关闭当前标签页
router.goBack = function () {
    router.back()
    closeTag();
}

function closeTag() {
    store.commit("closeCurrentTag", {
        $router: router.getRoutes(),
        $route: router.currentRoute.value
    });
}

export default router;
