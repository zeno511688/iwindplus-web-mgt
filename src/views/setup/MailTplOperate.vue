<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="所属邮箱配置" prop="configId">
        <el-select
            v-model="form.configId"
            placeholder="请选择所属邮箱配置"
            class="handle-select mr10"
            filterable
        >
          <el-option
              v-for="item in mailConfigList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input
            v-model="form.name"
            placeholder="请填名称"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="模板内容" prop="templateContent">
        <el-input
            size="small"
            v-model="form.templateContent"
            placeholder="请填写模板内容"
            type="textarea"
            :autosize="{ minRows: 10, maxRows: 20 }"
            show-word-limit
            maxlength="999"
        ></el-input>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
            v-model="form.status"
            placeholder="请填写状态"
            class="handle-select mr10"
            clearable
        >
          <el-option
              v-for="item in $enum.getMapItems('status')"
              :key="item.value"
              :label="item.name"
              :value="item.value"
          ></el-option>
        </el-select>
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
        <el-button type="primary" size="small" @click="saveEdit"
        >保存
        </el-button
        >
        <el-button size="small" @click="goBack">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
import {
  mailTplDetailApi,
  mailTplEditApi,
  mailTplSaveApi
} from "../../api/setup/mailTpl";
import {createObjectBase, deepCopy} from "@/utils";
import {mailConfigListEnabledApi} from "@/api/setup/mailConfig";

const obj = {
  id: "",
  configId: "",
  status: "ENABLE",
  name: "",
  templateContent: "",
  remark: ""
};

export default {
  data() {
    return {
      form: deepCopy(obj),
      mailConfigList: [],
      rules: {
        configId: [
          {required: true, message: "请选择邮箱所属配置", trigger: "change"},
        ],
        name: [
          {required: true, message: "请填写名称", trigger: "change"},
          {max: 20, message: "长度不能超过20个字符", trigger: "change"},
        ],
        templateContent: [
          {required: true, message: "请填写模板内容", trigger: "change"},
          {max: 999, message: "长度不能超过999个字符", trigger: "change"},
        ],
        remark: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
      },
    };
  },
  methods: {
    getMailConfigList() {
      mailConfigListEnabledApi().then((res) => {
        this.mailConfigList = res?.bizData;
      });
    },
    // 编辑操作
    getDetail(id) {
      if (!id) {
        if (this.$refs.form != undefined) {
          this.$refs['form'].resetFields();
        }
      } else {
        mailTplDetailApi({id}).then((res) => {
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
          const fn = id ? mailTplEditApi : mailTplSaveApi;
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
        path: "/mail/tpl/page",
      });
    },
  },
  created() {
    this.getMailConfigList();

    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
