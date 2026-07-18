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
      <el-form-item label="公众号ID" prop="accessKey">
        <el-input
            v-model="form.accessKey"
            placeholder="请填写公众号ID"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="公众号密钥" prop="secretKey">
        <el-input
            v-model="form.secretKey"
            placeholder="请填写公众号密钥"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="消息推送token" prop="token">
        <el-input
            v-model="form.token"
            placeholder="请填写消息推送token"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="消息推送加密密钥" prop="aesKey">
        <el-input
            v-model="form.aesKey"
            placeholder="请填写消息推送加密密钥"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="回调地址" prop="notifyUrl">
        <el-input
            v-model="form.notifyUrl"
            placeholder="请填写回调地址（扫码登陆用）"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="回调成功地址" prop="notifySuccessUrl">
        <el-input
            v-model="form.notifySuccessUrl"
            placeholder="请填写回调成功地址（扫码登陆用）"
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
  wechatConfigMpDetailApi,
  wechatConfigMpEditApi,
  wechatConfigMpSaveApi,
} from "../../api/setup/wechatConfigMp";
import {createObjectBase, deepCopy} from "@/utils";

const obj = {
  id: "",
  accessKey: "",
  secretKey: "",
  status: "ENABLE",
  name: "",
  token: "",
  aesKey: "",
  notifyUrl: "",
  notifySuccessUrl: "",
  remark: "",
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
        accessKey: [
          {required: true, message: "请填写公众号ID", trigger: "change"},
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        secretKey: [
          {required: true, message: "请填写公众号密钥", trigger: "change"},
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        token: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        aesKey: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        notifyUrl: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        notifySuccessUrl: [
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
        wechatConfigMpDetailApi({id}).then((res) => {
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
          const fn = id ? wechatConfigMpEditApi : wechatConfigMpSaveApi;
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
        path: "/wechat/config/mp/page",
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
