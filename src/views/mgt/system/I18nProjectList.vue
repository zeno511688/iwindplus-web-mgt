<template>
  <div>
    <div class="container">
      <el-form ref="query" :model="query" :inline="true" size="mini">
        <el-form-item label="平台类型：" prop="platformType">
          <el-select
              v-model="query.platformType"
              placeholder="请填写平台类型"
              clearable
              filterable
          >
            <el-option
                v-for="item in $enum.getMapItems('platformType')"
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
        <el-form-item label="文件名：" prop="fileName">
          <el-input
              v-model="query.fileName"
              placeholder="请填写文件名"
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
            v-if="$perm.hasPerm('button_i18nProject_add')"
        >添加
        </el-button>
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-delete"
            class="handle-del mr10"
            @click="delAllSelection()"
            v-if="$perm.hasPerm('button_i18nProject_batchDelete')"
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
        <el-table-column label="平台类型" align="center">
          <template #default="scope">
            <el-tag
                :type="
                scope.row.platformType === 'MGT'
                  ? 'success'
                  : scope.row.platformType === 'WEB'
                  ? 'danger'
                  : 'info'
              "
            >{{ $enum.getMapValue("platformType", scope.row.platformType).name }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="名称"></el-table-column>
        <el-table-column prop="fileName" label="文件名"></el-table-column>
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
                v-if="$perm.hasPerm('button_i18nProject_edit')"
            >编辑
            </el-button>
            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handleEditStatus(scope.row.id, scope.row.status)"
                v-if="$perm.hasPerm('button_i18nProject_editStatus') && !scope.row.buildInFlag"
            >
              {{ scope.row.status == "ENABLE" ? "禁用" : "启用" }}
            </el-button>
            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handlePushData(scope.row.id)"
                v-if="$perm.hasPerm('button_i18nProject_pushData')"
            >推送数据
            </el-button>
            <el-button
                type="text"
                icon="el-icon-delete"
                class="red"
                @click="handleDelete(scope.$index, scope.row)"
                v-if="$perm.hasPerm('button_i18nProject_batchDelete')"
            >删除
            </el-button>
            <el-button
                type="text"
                icon="el-icon-download"
                v-if="$perm.hasPerm('button_i18nProject_download')"
                @click="handleDownload(scope.$index, scope.row)"
            >下载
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
  </div>
</template>

<script>
import {
  i18nProjectPageApi,
  i18nProjectRemoveApi,
  i18nProjectEditStatusApi, i18nProjectPushDataApi, i18nProjectDownloadApi
} from "../../../api/mgt/system/i18nProject";

export default {
  data() {
    return {
      query: {
        current: 1,
        size: 10,
        serverId: null,
        controllerName: null,
        apiName: null,
        apiUrl: null,
      },
      records: [],
      multipleSelection: [],
      delList: [],
      total: 0,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    // 获取数据
    getData() {
      i18nProjectPageApi(this.query).then((res) => {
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
        i18nProjectEditStatusApi({id: id, status: statusVal}).then((res) => {
          this.getData();
        });
      });
    },
    // 推送数据
    handlePushData(id) {
      i18nProjectPushDataApi({id: id}).then((res) => {
        if (res) {
          this.$message.success("推送成功");
          this.getData();
        } else {
          this.$message.error("推送失败");
        }
      });
    },
    // 删除操作
    handleDelete(index, row) {
      // 二次确认删除
      this.$confirm("确定要删除吗？", "提示", {
        type: "warning",
      }).then(() => {
        i18nProjectRemoveApi({ids: row.id}).then((res) => {
          this.getData();
        });
      });
    },
    handleDownload(index, row) {
      console.log(row.id);
      i18nProjectDownloadApi({id: row.id}).then((res) => {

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
        i18nProjectRemoveApi({ids: ids}).then((res) => {
          if (res.bizData) {
            this.$message.success("删除成功");
            this.getData();
          } else {
            this.$message.error("删除失败");
          }
        });
      });
    },
    // 编辑操作
    handleEdit(id) {
      this.$router.goPage({
        path: "/i18nProject/operate",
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
