<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="名称" prop="name">
        <el-input
            v-model="form.name"
            placeholder="请填写名称"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="类型" prop="type">
        <el-select
            v-model="form.type"
            placeholder="请填写类型"
            class="handle-select mr10"
            clearable
        >
          <el-option
              v-for="item in $enum.getMapItems('smsType')"
              :key="item.value"
              :label="item.name"
              :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="访问key" prop="accessKey">
        <el-input
            v-model="form.accessKey"
            placeholder="请填写访问key"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="密匙" prop="secretKey">
        <el-input
            v-model="form.secretKey"
            placeholder="请填写密匙"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="sts地域节点" prop="ossEndpoint">
        <el-input
            v-model="form.stsEndpoint"
            placeholder="请填写sts地域节点"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="RAM角色" prop="roleArn">
        <el-input
            v-model="form.roleArn"
            placeholder="请填写RAM角色"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="RAM权限策略" prop="policy">
        <el-input
            v-model="form.policy"
            placeholder="请填写RAM权限策略"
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
  smsConfigDetailApi,
  smsConfigEditApi,
  smsConfigSaveApi,
} from "../../api/setup/smsConfig";
import {createObjectBase, deepCopy} from "@/utils";

const obj = {
  id: "",
  status: "ENABLE",
  name: "",
  type: "",
  accessKey: "",
  secretKey: "",
  stsEndpoint: "",
  roleArn: "",
  policy: "",
  remark: ""
};

export default {
  data() {
    return {
      form: deepCopy(obj),
      rules: {
        name: [
          {required: true, message: "请填写名称", trigger: "change"},
          {max: 20, message: "长度不能超过20个字符", trigger: "change"},
        ],
        type: [
          {required: true, message: "请填写类型", trigger: "change"},
        ],
        accessKey: [
          {required: true, message: "请填写访问key", trigger: "change"},
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        secretKey: [
          {required: true, message: "请填写密匙", trigger: "change"},
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        remark: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
      },
    };
  },
  methods: {
    // 编辑操作
    getDetail(id) {
      if (!id) {
        if (this.$refs.form != undefined) {
          this.$refs['form'].resetFields();
        }
      } else {
        smsConfigDetailApi({id}).then((res) => {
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
          const fn = id ? smsConfigEditApi : smsConfigSaveApi;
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
        path: "/sms/config/page",
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
