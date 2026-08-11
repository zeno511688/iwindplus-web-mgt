<template>
  <div>
    <div class="container">
      <el-form ref="query" :model="query" :inline="true" size="mini">
        <el-form-item label="业务流水号：" prop="bizNumber">
          <el-input
              v-model="query.bizNumber"
              placeholder="请填写业务流水号"
              clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="实例名称：" prop="name">
          <el-input
              v-model="query.name"
              placeholder="请填写实例名称"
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

      <el-table
          :data="records"
          border
          class="table"
          ref="multipleTable"
          header-cell-class-name="table-header"
      >
        <el-table-column
            type="selection"
            width="55"
            align="center"
        ></el-table-column>
        <el-table-column prop="bizNumber" label="业务流水号"></el-table-column>
        <el-table-column prop="name" label="实例名称"></el-table-column>
        <el-table-column prop="status" label="状态"></el-table-column>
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
                icon="el-icon-info"
                @click="handleInfo(scope.row.id)"
                v-if="$perm.hasPerm('flow_task_my_pending')"
            >详情
            </el-button>
            <el-button
                type="text"
                icon="el-icon-edit"
                @click="handleRevoke(scope.$index, scope.row)"
            >撤销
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
  flowHisInstanceByMyInitiatedApi,
} from "../../api/flow/flowHisInstance";
import {flowEngineRevokeApi} from "@/api/flow/flowEngine";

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
      flowHisInstanceByMyInitiatedApi(this.query).then((res) => {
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
    // 详情操作
    handleInfo(id) {
      this.$router.goPage({
        path: "/i18nMsg/operate",
        query: {
          id,
        },
      });
    },
    // 撤销操作
    handleRevoke(index, row) {
      this.$confirm("确定要撤销吗？", "提示", {
        type: "warning",
      }).then(() => {
        flowEngineRevokeApi({instanceId: row.id}).then((res) => {
          this.getData();
        });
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
