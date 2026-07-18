<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="210px">
      <el-form-item label="所属对象存储配置" prop="configId">
        <el-select
            v-model="form.configId"
            placeholder="请选择所属对象存储配置"
            class="handle-select mr10"
            filterable
        >
          <el-option
              v-for="item in ossConfigList"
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
      <el-form-item label="空间名" prop="bucketName">
        <el-input
            v-model="form.bucketName"
            placeholder="请填写空间名"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="访问域名" prop="accessDomain">
        <el-input
            v-model="form.accessDomain"
            placeholder="请填写访问域名"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="分片大小（单位:兆）" prop="partSize">
        <el-input
            v-model.number="form.partSize"
            placeholder="请填写数字"
            oninput="value=value.replace(/^\.+|[^\d.]/g,'')"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="是否断点" prop="broke">
        <el-switch v-model="form.broke" active-color="#13ce66"/>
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
  ossTplDetailApi,
  ossTplEditApi,
  ossTplSaveApi,
} from "../../api/setup/ossTpl";
import {createObjectBase, deepCopy} from "@/utils";
import {ossConfigListEnabledApi} from "@/api/setup/ossConfig";

const obj = {
  //信息
  id: "",
  configId: "",
  status: "ENABLE",
  name: "",
  bucketName: "",
  accessDomain: "",
  partSize: "",
  broke: "",
  remark: ""
};

export default {
  data() {
    return {
      form: deepCopy(obj),
      ossConfigList: [],
      rules: {
        configId: [
          {required: true, message: "请选择邮箱所属配置", trigger: "change"},
        ],
        name: [
          {required: true, message: "请填写名称", trigger: "change"},
          {max: 20, message: "长度不能超过20个字符", trigger: "change"},
        ],
        bucketName: [
          {required: true, message: "请填写空间名", trigger: "change"},
          {max: 50, message: "长度不能超过50个字符", trigger: "change"},
        ],
        remark: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
      },
    };
  },
  methods: {
    getOssConfigList() {
      ossConfigListEnabledApi().then((res) => {
        this.ossConfigList = res?.bizData;
      });
    },
    // 编辑操作
    getDetail(id) {
      if (!id) {
        if (this.$refs.form != undefined) {
          this.$refs['form'].resetFields();
        }
      } else {
        ossTplDetailApi({id}).then((res) => {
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
          const fn = id ? ossTplEditApi : ossTplSaveApi;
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
        path: "/oss/tpl/page",
      });
    },
  },
  created() {
    this.getOssConfigList();

    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
