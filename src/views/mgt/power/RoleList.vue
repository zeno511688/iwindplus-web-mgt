<template>
  <div>
    <div class="container">
      <el-form ref="query" :model="query" :inline="true" size="mini">
        <el-form-item label="状态：" prop="status">
          <el-select
              v-model="query.status"
              placeholder="请填写状态"
              clearable
              filterable
          >
            <el-option
                v-for="item in $enum.getMapItems('status')"
                :key="item.value"
                :label="item.name"
                :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="名称：" prop="name">
          <el-input
              v-model="query.name"
              placeholder="请填写名称"
              clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="编码：" prop="code">
          <el-input
              v-model="query.code"
              placeholder="请填写编码"
              clearable
          ></el-input>
        </el-form-item>

        <el-button
            size="mini"
            type="primary"
            icon="el-icon-search"
            @click="handleSearch"
        >搜索
        </el-button>
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-delete"
            @click="handleClear"
        >清空
        </el-button>
      </el-form>

      <div class="handle-box">
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-plus"
            class="handle-del mr10"
            @click="handleEdit()"
            v-if="$perm.hasPerm('button_role_add')"
        >添加
        </el-button>
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-delete"
            class="handle-del mr10"
            @click="delAllSelection()"
            v-if="$perm.hasPerm('button_role_batchDelete')"
        >批量删除
        </el-button>
      </div>

      <el-table
          :data="records"
          border
          class="table"
          ref="multipleTable"
          header-cell-class-name="table-header"
          @selection-change="handleSelectionChange"
      >
        <el-table-column
            type="selection"
            width="55"
            align="center"
        ></el-table-column>
        <el-table-column prop="code" label="编码"></el-table-column>
        <el-table-column prop="name" label="名称"></el-table-column>
        <el-table-column label="状态" align="center">
          <template #default="scope">
            <el-tag
                :type="
                scope.row.status === 'ENABLE'
                  ? 'success'
                  : scope.row.status === 'DISABLE'
                  ? 'danger'
                  : 'info'
              "
            >{{ $enum.getMapValue("status", scope.row.status).name }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="是否默认" align="center">
          <template #default="scope">
            <el-tag
                :type="
                scope.row.defaultFlag === true
                  ? 'success'
                  : scope.row.defaultFlag === false
                  ? 'danger'
                  : 'info'
              "
            >{{ $enum.getMapValue("yesNo", scope.row.defaultFlag).name }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="创建时间">
          <template #default="scope">
            {{ $dateFormat.formatTime(scope.row.createdTimestamp) }}
          </template>
        </el-table-column>
        <el-table-column label="更新时间">
          <template #default="scope">
            {{ $dateFormat.formatTime(scope.row.modifiedTimestamp) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center">
          <template #default="scope">
            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handleEdit(scope.row.id)"
                v-if="$perm.hasPerm('button_role_edit')"
            >编辑
            </el-button>

            <el-button
                type="text"
                @click="handleEditGrantUserGroup(scope.row.id)"
                v-if="$perm.hasPerm('button_role_editBatchUserGroup')"
            >授权用户组
            </el-button>

            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handleEditStatus(scope.row.id, scope.row.status)"
                v-if="$perm.hasPerm('button_role_editStatus')"
            >
              {{ scope.row.status == "ENABLE" ? "禁用" : "启用" }}
            </el-button>
            <el-button
                v-if="$perm.hasPerm('button_role_editDefault') && !scope.row.defaultFlag"
                type="text"
                icon="el-icon-edit"
                @click="handleEditDefault(scope.row.id)"
            >
              {{ scope.row.defaultFlag ? "" : "设为默认" }}
            </el-button>
            <el-button
                type="text"
                icon="el-icon-delete"
                class="red"
                @click="handleDelete(scope.$index, scope.row)"
                v-if="$perm.hasPerm('button_role_batchDelete')"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <custom-page
            :current="query.current"
            :size="query.size"
            :total="total"
            @current-change="handlePageChange"
        />
      </div>
    </div>

    <!-- 授权用户组弹出框 -->
    <el-dialog
        title="授权用户组"
        v-model="editGrantUserGroupVisible"
        :rules="rules"
        ref="editGrantUserGroup"
        width="50%"
        @closed="closed"
        @keyup.enter="editGrantUserGroupSubmit()"
    >
      <el-form
          ref="userGroupForm"
          :model="userGroupForm"
          :rules="rules"
          label-width="150px"
      >
        <el-input v-if="visible" v-model="userGroupForm.roleId"/>
        <el-form-item label="所属用户组" prop="userGroupIds">
          <el-select
              v-model="userGroupForm.userGroupIds"
              placeholder="请填写所属组"
              class="handle-select mr10"
              clearable
              filterable
              multiple
          >
            <el-option
                v-for="item in userGroupList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="editGrantUserGroupVisible = false">取 消</el-button>
          <el-button type="primary" @click="editGrantUserGroupSubmit()"
          >确 定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  roleEditDefaultApi,
  rolePageApi,
  roleRemoveApi,
  roleEditStatusApi,
  roleEditBatchUserGroupApi,
} from "../../../api/mgt/power/role";
import {userGroupListByRoleIdApi} from "../../../api/mgt/power/userGroup";
import {deepCopy} from "@/utils";

const userGroupObj = {
  roleId: "",
  userGroupIds: [],
};

export default {
  data() {
    return {
      editGrantUserGroupVisible: false,
      userGroupForm: deepCopy(userGroupObj),
      query: {
        current: 1,
        size: 10,
        status: null,
        name: null,
        code: null,
      },
      records: [],
      multipleSelection: [],
      delList: [],
      total: 0,
      userGroupList: [],
    };
  },
  created() {
    this.getData();
  },
  methods: {
    // 获取数据
    getData() {
      rolePageApi(this.query).then((res) => {
        this.records = res?.bizData?.records;
        this.total = res?.bizData?.total;
      });
    },
    // 触发搜索按钮
    handleSearch() {
      this.query.current = 1;
      this.getData();
    },
    // 清空
    handleClear() {
      if (this.$refs.query != undefined) {
        this.$refs.query.resetFields();
        this.getData();
      }
    },
    // 删除操作
    handleDelete(index, row) {
      // 二次确认删除
      this.$confirm("确定要删除吗？", "提示", {
        type: "warning",
      }).then(() => {
        roleRemoveApi({ids: row.id}).then((res) => {
          this.getData();
        });
      });
    },
    // 多选操作
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    delAllSelection() {
      const length = this.multipleSelection.length;
      if (length < 1) {
        this.$message.error("请选择数据");
        return;
      }
      this.multipleSelection.filter((item) => {
        this.delList.push(item.id);
      });
      const ids = this.delList.join(",");
      this.$confirm("确定要删除吗？", "提示", {
        type: "warning",
      }).then(() => {
        roleRemoveApi({ids: ids}).then((res) => {
          this.getData();
        });
      });
    },
    // 编辑操作
    handleEdit(id) {
      this.$router.goPage({
        path: "/role/operate",
        query: {
          id,
        },
      });
    },
    // 启/禁用
    handleEditStatus(id, status) {
      let tip;
      let statusVal;
      if (status == "ENABLE") {
        tip = "确定要禁用吗？";
        statusVal = "DISABLE";
      } else if (status == "DISABLE") {
        tip = "确定要启用吗？";
        statusVal = "ENABLE";
      }
      this.$confirm(tip, "提示", {
        type: "warning",
      }).then(() => {
        roleEditStatusApi({id: id, status: statusVal}).then((res) => {
          this.getData();
        });
      });
    },
    // 编辑是否默认
    handleEditDefault(id) {
      this.$confirm("确定要设为默认吗？", "提示", {
        type: "warning",
      }).then(() => {
        roleEditDefaultApi({id: id}).then((res) => {
          this.getData();
        });
      });
    },
    getUserGroupList(roleId) {
      userGroupListByRoleIdApi({roleId}).then((res) => {
        this.userGroupList = res?.bizData;
        this.userGroupForm.userGroupIds = this.userGroupList
            .filter((item) => item.checked)
            .map((item) => item.id);
      });
    },
    // 授权用户组
    handleEditGrantUserGroup(id) {
      if (this.$refs.userGroupForm != undefined) {
        this.$refs["userGroupForm"].resetFields();
      }
      this.userGroupForm.roleId = id;
      this.getUserGroupList(id);
      this.editGrantUserGroupVisible = true;
    },
    // 授权用户组-确认
    editGrantUserGroupSubmit() {
      this.$refs.userGroupForm.validate((valid) => {
        if (valid) {
          roleEditBatchUserGroupApi(this.userGroupForm).then((res) => {
            this.editGrantUserGroupVisible = false;
          });
        } else {
          return false;
        }
      });
    },
    // 分页导航
    handlePageChange(val) {
      this.query.current = val;
      this.getData();
    },
  },
};
</script>

<style scoped>
.handle-box {
  margin-top: 10px;
  margin-bottom: 20px;
}

.handle-input {
  width: 300px;
  display: inline-block;
}

.table {
  width: 100%;
  font-size: 14px;
}

.red {
  color: #ff0000;
}

.mr10 {
  margin-right: 10px;
}

.table-td-thumb {
  display: block;
  margin: auto;
  width: 40px;
  height: 40px;
}
</style>
