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
        <el-form-item label="访问key：" prop="accessKey">
          <el-input
              v-model="query.accessKey"
              placeholder="请填写访问key"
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
            v-if="$perm.hasPerm('button_appCert_add')"
        >添加
        </el-button>
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-delete"
            class="handle-del mr10"
            @click="delAllSelection()"
            v-if="$perm.hasPerm('button_appCert_batchDelete')"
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
        <el-table-column prop="name" label="名称"></el-table-column>
        <el-table-column prop="accessKey" label="访问key"></el-table-column>
        <el-table-column prop="timeout" label="超时时间（单位：秒）"></el-table-column>
        <el-table-column label="凭证类型" align="center">
          <template #default="scope">
            <el-tag >{{ $enum.getMapValue("certType", scope.row.certType).name }}
            </el-tag>
          </template>
        </el-table-column>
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
        <el-table-column label="是否内置" align="center">
          <template #default="scope">
            <el-tag
                :type="
                scope.row.buildInFlag === true
                  ? 'success'
                  : scope.row.buildInFlag === false
                  ? 'danger'
                  : 'info'
              "
            >{{ $enum.getMapValue("yesNo", scope.row.buildInFlag).name }}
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
                v-if="$perm.hasPerm('button_appCert_edit')"
            >编辑
            </el-button>
            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handleEditStatus(scope.row.id, scope.row.status)"
                v-if="$perm.hasPerm('button_appCert_editStatus')"
            >
              {{ scope.row.status == "ENABLE" ? "禁用" : "启用" }}
            </el-button>
            <el-button
                type="text"
                icon="el-icon-info"
                @click="handleRestSecret(scope.row.id)"
                v-if="$perm.hasPerm('button_appCert_editSecret')"
            >重置密匙
            </el-button>
            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handleEditBuildIn(scope.row.id, scope.row.buildInFlag)"
                v-if="$perm.hasPerm('button_appCert_editBuildIn')"
            >
              {{ scope.row.buildInFlag ? "设为非内置" : "设为内置" }}
            </el-button>

            <el-button
                type="text"
                icon="el-icon-delete"
                class="red"
                @click="handleDelete(scope.$index, scope.row)"
                v-if="$perm.hasPerm('button_appCert_batchDelete')"
            >删除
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

    <el-dialog
        title="查看密匙"
        v-model="editVisible"
        width="50%"
        @closed="closed"
    >
      <el-form :model="formView" label-width="150px">
        <el-form-item label="名称：">
          <div v-text="formView.name"></div>
        </el-form-item>
        <el-form-item label="访问key：">
          <div v-text="formView.accessKey"></div>
        </el-form-item>
        <el-form-item label="密匙：">
          <div v-text="formView.secretKey"></div>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="editVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  appCertPageApi,
  appCertRemoveApi,
  appCertEditStatusApi,
  appCertEditBuildInApi, appCertEditSecretApi,
} from "../../../api/mgt/system/appCert";
import {deepCopy} from "@/utils";

const objView = {
  //信息
  id: "",
  name: "",
  accessKey: "",
  secretKey: ""
};

export default {
  data() {
    return {
      query: {
        current: 1,
        size: 10,
        status: null,
        name: null,
        accessKey: null,
      },
      records: [],
      multipleSelection: [],
      delList: [],
      editVisible: false,
      formView: deepCopy(objView),
      total: 0,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    // 获取数据
    getData() {
      appCertPageApi(this.query).then((res) => {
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
        appCertEditStatusApi({id: id, status: statusVal}).then((res) => {
          this.getData();
        });
      });
    },
    handleEditBuildIn(id, buildInFlag) {
      let tip;
      if (buildInFlag) {
        tip = "确定要设为非内置吗？";
      }
      {
        tip = "确定要设为内置吗？";
      }
      this.$confirm(tip, "提示", {
        type: "warning",
      }).then(() => {
        appCertEditBuildInApi({id: id, buildInFlag: !buildInFlag}).then((res) => {
          this.getData();
        });
      });
    },
    // 删除操作
    handleDelete(index, row) {
      // 二次确认删除
      this.$confirm("确定要删除吗？", "提示", {
        type: "warning",
      }).then(() => {
        appCertRemoveApi({ids: row.id}).then((res) => {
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
        appCertRemoveApi({ids: ids}).then((res) => {
          this.getData();
        });
      });
    },
    // 编辑操作
    handleEdit(id) {
      this.$router.goPage({
        path: "/appCert/operate",
        query: {
          id,
        },
      });
    },
    // 分页导航
    handlePageChange(val) {
      this.query.current = val;
      this.getData();
    },
    // 重置密匙操作
    handleRestSecret(val) {
      this.$confirm("确定要重置密匙吗？", "提示", {
        type: "warning",
      }).then(() => {
        appCertEditSecretApi({id: val}).then((res) => {
          this.editVisible = true;
          this.formView = deepCopy(res?.bizData);
        });
      });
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
