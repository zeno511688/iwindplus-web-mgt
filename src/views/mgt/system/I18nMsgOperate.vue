<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="项目名称：" prop="projectId">
        <el-select
            v-model="form.projectId"
            placeholder="请填写项目名称"
            v-if="projectList !== undefined && projectList.length > 0"
            class="handle-select mr10"
            clearable
            filterable
        >
          <el-option
              v-for="item in projectList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="编码" prop="code">
        <el-input
            v-model="form.code"
            placeholder="请填写编码"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="值" prop="value">
        <el-input
            v-model="form.value"
            placeholder="请填写值"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="是否内置" prop="buildInFlag">
        <el-switch v-model="form.buildInFlag" active-color="#13ce66"/>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input
            size="small"
            v-model="form.remark"
            placeholder="请填写备注"
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit
            maxlength="99"
        ></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" @click="saveEdit">保存</el-button>
        <el-button size="small" @click="goBack">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import {
  i18nMsgDetailApi,
  i18nMsgEditApi,
  i18nMsgSaveApi,
} from "../../../api/mgt/system/i18nMsg";
import {createObjectBase, deepCopy} from "@/utils";

import {i18nProjectListEnabledApi} from "@/api/mgt/system/i18nProject";

const obj = {
  id: "",
  code: "",
  value: "",
  projectId: "",
  buildInFlag: false,
  remark: ""
};

export default {
  data() {
    return {
      form: deepCopy(obj),
      projectList: [],
      rules: {
        code: [
          {required: true, message: "请填写编码", trigger: "change"},
          {max: 50, message: "长度不能超过50个字符", trigger: "change"},
        ],
        value: [
          {required: true, message: "请填写值", trigger: "change"},
          {max: 50, message: "长度不能超过50个字符", trigger: "change"},
        ],
        projectId: {required: true, message: "请填写项目名称", trigger: "change"},
        remark: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
      },
    };
  },
  methods: {
    getI18nProjectList() {
      i18nProjectListEnabledApi().then((res) => {
        this.projectList = res.bizData;
      });
    },
    getDetail(id) {
      if (!id) {
        if (this.$refs.form != undefined) {
          this.$refs['form'].resetFields();
        }
      } else {
        i18nMsgDetailApi({id}).then((res) => {
          const data = deepCopy(res?.bizData);
          this.form = data;
        });
      }
    },
    saveEdit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          const data = createObjectBase(this.form, Object.keys(obj));
          const {id} = data;
          const fn = id ? i18nMsgEditApi : i18nMsgSaveApi;
          fn(data).then((res) => {
            this.goBack();
          });
        } else {
          return false;
        }
      });
    },
    goBack() {
      this.$router.goPage({
        path: "/i18nMsg/page",
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    this.getI18nProjectList();
    this.getDetail(id);
  },
};
</script>

<style scoped>
.cm-keyword {
  color: blue;
}

.cm-string {
  color: green;
}

.cm-comment {
  color: gray;
}
</style>
