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
      <el-form-item label="图标图片" prop="iconUrl">
        <upload-image
            v-model="form.iconUrl"
            :preview="iconUrlPreview"
            @update:value="form.iconUrl = $event"
            @update:preview="iconUrlPreview = $event"
            :data="{
            tplCode: ossTplCode,
            prefix: 'pic/system',
            renamed: true,
          }"
            :isCropper="true"
        />
      </el-form-item>
      <el-form-item label="图标样式" prop="iconStyle">
        <el-input
            size="small"
            v-model="form.iconStyle"
            placeholder="请输入图标样式"
            clearable
        />
      </el-form-item>
      <el-form-item label="排序" prop="seq">
        <el-input-number
            v-model="form.seq"
            placeholder="请填写数字"
            min="1"
            max="999"
        >
        </el-input-number>
      </el-form-item>
      <el-form-item label="是否隐藏" prop="hideFlag">
        <el-switch v-model="form.hideFlag" active-color="#13ce66"/>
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
import {systemDetailExtendApi, systemEditApi, systemSaveApi} from "../../../api/mgt/power/system";
import {createObjectBase, deepCopy} from "@/utils";

const obj = {
  //信息
  id: "",
  name: "",
  iconUrl: "",
  iconStyle: "",
  seq: "",
  hideFlag: false,
  buildInFlag: false,
  remark: "",
};
const mgtOssTplCode = process.env.VUE_APP_MGT_OSS_TPL_CODE;
export default {
  data() {
    return {
      ossTplCode: mgtOssTplCode,
      iconUrlPreview: "",
      form: deepCopy(obj),
      rules: {
        name: [
          {required: true, message: "请填写名称", trigger: "change"},
          {max: 20, message: "长度不能超过20个字符", trigger: "change"},
        ],
        iconStyle: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        remark: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ]
      },
    };
  },
  methods: {
    // 编辑操作
    getDetail(id) {
      if (!id) {
        if (this.$refs.form != undefined) {
          this.$refs['form'].resetFields();
          this.iconUrlPreview = "";
        }
      } else {
        systemDetailExtendApi({id}).then((res) => {
          const data = deepCopy(res?.bizData);
          this.iconUrlPreview = data.iconUrlStr;
          this.form = data;
        });
      }
    },
    saveEdit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          const data = createObjectBase(this.form, Object.keys(obj));
          const {id} = data;
          const fn = id ? systemEditApi : systemSaveApi;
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
        path: "/system/page",
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
