<template>
  <div class="container">
    <el-form ref="form" :model="form" :rules="rules" label-width="150px">
      <el-form-item label="名称" prop="name">
        <el-input
            v-model="form.name"
            placeholder="请填写名称"
            clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="所属角色" prop="roleIds">
        <el-select
            v-model="form.roleIds"
            placeholder="请填写所属角色"
            class="handle-select mr10"
            clearable
            filterable
            multiple
        >
          <el-option
              v-for="item in form.roles"
              :key="item.id"
              :label="item.name"
              :value="item.id"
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
        <el-button type="primary" size="small" @click="saveEdit">保存</el-button>
        <el-button size="small" @click="goBack">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
import {
  userGroupDetailExtendApi,
  userGroupSaveApi,
  userGroupEditApi
} from "../../../api/mgt/power/userGroup";

import {deepCopy, createObjectBase} from "@/utils";
import {roleListByUserGroupIdApi} from "@/api/mgt/power/role";

const obj = {
  //信息
  id: "",
  name: "",
  roleIds: [],
  remark: "",
};

export default {
  data() {
    return {
      form: deepCopy(obj),
      roleIds: [],
      rules: {
        name: [
          {required: true, message: "请填写名称", trigger: "change"},
          {max: 20, message: "长度不能超过20个字符", trigger: "change"},
        ],
        roleIds: [
          {required: false, message: "请填写所属角色", trigger: "change"},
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
        roleListByUserGroupIdApi().then((res) => {
          this.form.roles = res?.bizData;
        });
      } else {
        Promise.all([
          userGroupDetailExtendApi({id}),
          roleListByUserGroupIdApi({userGroupId: id}),
        ]).then(([userGroupDetail, roles]) => {
          let userGroupData = userGroupDetail?.bizData;
          const formData = Object.assign(deepCopy(userGroupData), {
            roles: roles?.bizData,
            roleIds: [],
          });
          if (formData.roles !== null) {
            formData.roleIds = formData.roles.filter(item => item.checked).map(item => item.id);
          }
          this.form = formData;
        });
      }
    },
    saveEdit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          const data = createObjectBase(this.form, Object.keys(obj));
          const {id} = data;
          const fn = id ? userGroupEditApi : userGroupSaveApi;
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
        path: "/userGroup/page",
      });
    },
  },
  created() {
    const {id} = this.$route.query;
    this.getDetail(id);
  },
};
</script>
