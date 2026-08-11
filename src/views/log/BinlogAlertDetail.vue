<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="数据库名：">
        <div v-text="form.db"></div>
      </el-form-item>
      <el-form-item label="表名：">
        <div v-text="form.table"></div>
      </el-form-item>
      <el-form-item label="数据主键：">
        <div v-text="form.dataId"></div>
      </el-form-item>
      <el-form-item label="文件名：">
        <div v-text="form.file"></div>
      </el-form-item>
      <el-form-item label="文件位置：">
        <div v-text="form.pos"></div>
      </el-form-item>
      <el-form-item label="操作类型：">
        <div v-text="form.actionType"></div>
      </el-form-item>
      <el-form-item label="告警信息：">
        <div v-text="form.message"></div>
      </el-form-item>
      <el-form-item label="操作前数据：">
        <el-input
            size="small"
            v-model="form.before"
            type="textarea"
            :autosize="{ minRows: 20, maxRows: 100 }"
            readonly
        ></el-input>
      </el-form-item>
      <el-form-item label="操作后数据：">
        <el-input
            size="small"
            v-model="form.after"
            type="textarea"
            :autosize="{ minRows: 20, maxRows: 100 }"
            readonly
        ></el-input>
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

import {binlogAlertDetailApi} from "../../api/log/binlogAlert";

export default {
  data() {
    return {
      form: {},
    };
  },
  methods: {
    // 编辑操作
    getDetail(id) {
      binlogAlertDetailApi({id}).then((res) => {
        this.form = res?.bizData;
      });
    },
    goBack() {
      this.$router.goPage({
        path: "/binlog/alert/page",
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
