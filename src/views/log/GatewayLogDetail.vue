<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="手机：">
        <div v-text="form.mobile"></div>
      </el-form-item>
      <el-form-item label="请求唯一标识：">
        <div v-text="form.requestId"></div>
      </el-form-item>
      <el-form-item label="跟踪号：">
        <div v-text="form.bizTraceId"></div>
      </el-form-item>
      <el-form-item label="平台类型：">
        <div v-text="form.platformName"></div>
      </el-form-item>
      <el-form-item label="系统名称：">
        <div v-text="form.osName"></div>
      </el-form-item>
      <el-form-item label="系统版本：">
        <div v-text="form.osVersion"></div>
      </el-form-item>
      <el-form-item label="浏览器名称：">
        <div v-text="form.browserName"></div>
      </el-form-item>
      <el-form-item label="浏览器版本：">
        <div v-text="form.browserVersion"></div>
      </el-form-item>
      <el-form-item label="设备号：">
        <div v-text="form.deviceNumber"></div>
      </el-form-item>
      <el-form-item label="设备版本：">
        <div v-text="form.deviceVersion"></div>
      </el-form-item>
      <el-form-item label="设备指纹：">
        <div v-text="form.deviceFingerprint"></div>
      </el-form-item>
      <el-form-item label="访问实例：">
        <div v-text="form.targetServer"></div>
      </el-form-item>
      <el-form-item label="请求协议：">
        <div v-text="form.requestSchema"></div>
      </el-form-item>
      <el-form-item label="请求路径：">
        <div v-text="form.requestPath"></div>
      </el-form-item>
      <el-form-item label="请求方式：">
        <div v-text="form.requestMethod"></div>
      </el-form-item>
      <el-form-item label="请求时间：">
        <div v-text="form.requestTime"></div>
      </el-form-item>
      <el-form-item label="响应时间：">
        <div v-text="form.responseTime"></div>
      </el-form-item>
      <el-form-item label="执行时间（ms）：">
        <div v-text="form.executeTime"></div>
      </el-form-item>
      <el-form-item label="响应状态码：">
        <div v-text="form.responseStatus"></div>
      </el-form-item>
      <el-form-item label="响应错误码：">
        <div v-text="form.responseErrorCode"></div>
      </el-form-item>
      <el-form-item label="响应错误信息：">
        <div v-text="form.responseErrorMessage"></div>
      </el-form-item>
      <el-form-item label="请求参数：">
        <div v-text="form.requestParam"></div>
      </el-form-item>
      <el-form-item label="请求头：">
        <el-input
            size="small"
            v-model="form.requestHeaders"
            type="textarea"
            :autosize="{ minRows: 20, maxRows: 100 }"
            readonly
        ></el-input>
      </el-form-item>
      <el-form-item label="请求体：">
        <el-input
            size="small"
            v-model="form.requestBody"
            type="textarea"
            :autosize="{ minRows: 20, maxRows: 100 }"
            readonly
        ></el-input>
      </el-form-item>
      <el-form-item label="响应头：">
        <el-input
            size="small"
            v-model="form.responseHeaders"
            type="textarea"
            :autosize="{ minRows: 20, maxRows: 100 }"
            readonly
        ></el-input>
      </el-form-item>
      <el-form-item label="响应体：">
        <el-input
            size="small"
            v-model="form.responseBody"
            type="textarea"
            :autosize="{ minRows: 20, maxRows: 100 }"
            readonly
        ></el-input>
      </el-form-item>
      <el-form-item label="IP：">
        <div v-text="form.ip"></div>
      </el-form-item>
      <el-form-item label="所在省份：">
        <div v-text="form.province"></div>
      </el-form-item>
      <el-form-item label="所在城市：">
        <div v-text="form.city"></div>
      </el-form-item>
      <el-form-item label="备注：">
        <div v-text="form.remark"></div>
      </el-form-item>
      <el-form-item label="创建时间：">
        <div v-text="$dateFormat.formatTime(form.createdTimestamp)"></div>
      </el-form-item>
      <el-form-item label="更新时间：">
        <div v-text="$dateFormat.formatTime(form.modifiedTimestamp)"></div>
      </el-form-item>

      <el-form-item>
        <el-button size="small" @click="goBack">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>

import {gatewayLogDetailApi} from "../../api/log/gatewayLog";

export default {
  data() {
    return {
      form: {},
    };
  },
  methods: {
    // 编辑操作
    getDetail(id) {
      gatewayLogDetailApi({id}).then((res) => {
        this.form = res?.bizData;
      });
    },
    goBack() {
      this.$router.goPage({
        path: "/gateway/log/page",
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
