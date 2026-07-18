<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="业务类型：" prop="bizType">
        <el-select
            v-model="form.bizType"
            placeholder="请填写业务类型"
            clearable
            filterable
        >
          <el-option
              v-for="item in $enum.getMapItems('yubikeyBizType')"
              :key="item.value"
              :label="item.name"
              :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="yubikey公钥" prop="yubikeyPublicKey">
        <codemirror
            v-model="form.yubikeyPublicKey"
            placeholder="请填写yubikey公钥"
            :autofocus="true"
            :indent-with-tab="true"
            :tab-size="2"
            :extensions="extensions"
            :style="{ width: '100%', height: '200px' }"
        />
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
  userExtendYubikeyDetailApi,
  userExtendYubikeyEditApi,
  userExtendYubikeySaveApi,
} from "@/api/mgt/power/userExtendYubikey";
import {createObjectBase, deepCopy} from "@/utils";

import {json} from '@codemirror/lang-json';
import {oneDark} from '@codemirror/theme-one-dark';

const obj = {
  //信息
  id: "",
  bizType: "",
  yubikeyPublicKey: "",
  userId: "",
  remark: "",
};

export default {
  data() {
    return {
      extensions: [
        json(),
        oneDark
      ],
      form: deepCopy(obj),
      userId: "",
      rules: {
        yubikeyPublicKey: [
          {required: true, message: "请填写yubikey公钥D", trigger: "change"},
          {max: 50, message: "长度不能超过50个字符", trigger: "change"},
        ],
        remark: [
          {required: false, message: "请填写备注", trigger: "change"},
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
        userExtendYubikeyDetailApi({id}).then((res) => {
          const data = deepCopy(res?.bizData);
          this.form = data;
        });
      }
    },
    saveEdit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          const data = createObjectBase(this.form, Object.keys(obj));
          data.userId = this.userId;
          const {id} = data;
          const fn = id ? userExtendYubikeyEditApi : userExtendYubikeySaveApi;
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
        path: "/user/extendYubikey",
        query: {
          userId: this.userId,
        },
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    const {userId} = this.$route.query;
    this.userId = userId;
    this.getDetail(id);
  },
};
</script>
