<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="所属短信配置" prop="configId">
        <el-select
            v-model="form.configId"
            placeholder="请选择所属短信配置"
            class="handle-select mr10"
            filterable
        >
          <el-option
              v-for="item in smsConfigList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input
            v-model="form.name"
            placeholder="请填写名称"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="签名" prop="signName">
        <el-input
            v-model="form.signName"
            placeholder="请填写签名"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="模板内容" prop="templateContent">
        <el-input
            v-model="form.templateContent"
            placeholder="请填写模板内容"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="验证码有效时间" prop="captchaTimeout">
        <el-input
            v-model.number="form.captchaTimeout"
            placeholder="请填写数字"
            oninput="value=value.replace(/^\.+|[^\d.]/g,'')"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="验证码长度" prop="captchaLength">
        <el-input
            v-model.number="form.captchaLength"
            placeholder="请填写数字"
            oninput="value=value.replace(/^\.+|[^\d.]/g,'')"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="每天发送次数" prop="limitCountDay">
        <el-input
            v-model.number="form.limitCountDay"
            placeholder="请填写数字"
            oninput="value=value.replace(/^\.+|[^\d.]/g,'')"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="每小时发送次数" prop="limitCountHour">
        <el-input
            v-model.number="form.limitCountHour"
            placeholder="请填写数字"
            oninput="value=value.replace(/^\.+|[^\d.]/g,'')"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="每分钟发送次数" prop="limitCountMinute">
        <el-input
            v-model.number="form.limitCountMinute"
            placeholder="请填写数字"
            oninput="value=value.replace(/^\.+|[^\d.]/g,'')"
            clearable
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
            :autosize="{ minRows: 10, maxRows: 20 }"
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
  smsTplDetailApi,
  smsTplEditApi,
  smsTplSaveApi,
} from "../../api/setup/smsTpl";
import {createObjectBase, deepCopy} from "@/utils";
import {smsConfigListEnabledApi} from "@/api/setup/smsConfig";

const obj = {
  id: "",
  configId: "",
  status: "ENABLE",
  name: "",
  signName: "",
  templateContent: "",
  captchaTimeout: "",
  captchaLength: "",
  limitCountDay: "",
  limitCountHour: "",
  limitCountMinute: "",
  remark: ""
};

export default {
  data() {
    return {
      form: deepCopy(obj),
      smsConfigList: [],
      rules: {
        configId: [
          {required: true, message: "请选择邮箱所属配置", trigger: "change"},
        ],
        name: [
          {required: true, message: "请填写名称", trigger: "change"},
          {max: 20, message: "长度不能超过20个字符", trigger: "change"},
        ],
        signName: [
          {required: false, message: "请填写签名", trigger: "change"},
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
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
    getSmsConfigList() {
      smsConfigListEnabledApi().then((res) => {
        this.smsConfigList = res?.bizData;
      });
    },
    // 编辑操作
    getDetail(id) {
      if (!id) {
        if (this.$refs.form != undefined) {
          this.$refs['form'].resetFields();
        }
      } else {
        smsTplDetailApi({id}).then((res) => {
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
          const fn = id ? smsTplEditApi : smsTplSaveApi;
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
        path: "/sms/tpl/page",
      });
    },
  },
  created() {
    this.getSmsConfigList();

    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
