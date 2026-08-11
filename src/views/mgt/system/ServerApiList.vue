<template>
  <div>
    <div class="container">
      <el-form ref="query" :model="query" :inline="true" size="mini">
        <el-form-item label="服务名称：" prop="appName">
          <el-input
              v-model="query.appName"
              placeholder="请填写服务名称"
              clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="控制器名称：" prop="controllerName">
          <el-input
              v-model="query.controllerName"
              placeholder="请填写控制器名称"
              clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="API名称：" prop="apiName">
          <el-input
              v-model="query.apiName"
              placeholder="请填写API名称"
              clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="API路径：" prop="apiUrl">
          <el-input
              v-model="query.apiUrl"
              placeholder="请填写API路径"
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
            v-if="$perm.hasPerm('button_serverApi_add')"
        >添加
        </el-button>
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-delete"
            class="handle-del mr10"
            @click="delAllSelection()"
            v-if="$perm.hasPerm('button_serverApi_batchDelete')"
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
        <el-table-column prop="appName" label="服务名称"></el-table-column>
        <el-table-column prop="requestMethod" label="请求方式"></el-table-column>
        <el-table-column prop="controllerName" label="控制器名称"></el-table-column>
        <el-table-column prop="apiName" label="API名称"></el-table-column>
        <el-table-column prop="apiUrl" label="API路径"></el-table-column>
        <el-table-column prop="rate" label="限流次数"></el-table-column>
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
                v-if="$perm.hasPerm('button_serverApi_edit')"
            >编辑
            </el-button>

            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handleEditHideFlag(scope.row.id, scope.row.hideFlag)"
                v-if="$perm.hasPerm('button_serverApi_editHideFlag')"
            >
              {{ scope.row.hideFlag ? "设为显示" : "设为隐藏" }}
            </el-button>
            <el-button
                type="text"
                icon="el-icon-delete"
                class="red"
                @click="handleDelete(scope.$index, scope.row)"
                v-if="$perm.hasPerm('button_serverApi_batchDelete')"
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
  </div>
</template>

<script>
import {
  serverApiPageApi,
  serverApiRemoveApi,
  serverApiEditHideFlagApi,
} from "../../../api/mgt/system/serverApi";

export default {
  data() {
    return {
      query: {
        current: 1,
        size: 10,
        appName: null,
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
      serverApiPageApi(this.query).then((res) => {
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
    handleEditHideFlag(id, hideFlag) {
      let tip;
      if (hideFlag) {
        tip = "确定要设为显示吗？";
      } else {
        tip = "确定要设为隐藏吗？";
      }
      this.$confirm(tip, "提示", {
        type: "warning",
      }).then(() => {
        serverApiEditHideFlagApi({id: id, hideFlag: !hideFlag}).then((res) => {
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
        serverApiRemoveApi({ids: row.id}).then((res) => {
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
        serverApiRemoveApi({ids: ids}).then((res) => {
          if (res) {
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
        path: "/serverApi/operate",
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
