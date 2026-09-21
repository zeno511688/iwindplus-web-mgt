<template>
  <div>
    <div class="container">
      <el-form ref="query" :model="query" :inline="true" size="mini">
        <el-form-item label="访问实例：" prop="targetServer">
          <el-input
              v-model="query.targetServer"
              placeholder="请填写访问实例"
              clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="跟踪号：" prop="bizTraceId">
          <el-input
              v-model="query.bizTraceId"
              placeholder="请填写跟踪号"
              clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="IP：" prop="ip">
          <el-input
              v-model="query.ip"
              placeholder="请填写ip"
              clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="请求路径：" prop="requestPath">
          <el-input
              v-model="query.requestPath"
              placeholder="请填写请求路径"
              clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="手机：" prop="mobile">
          <el-input
              v-model="query.mobile"
              placeholder="请填写手机"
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
        <el-table-column prop="bizTraceId" label="跟踪号"></el-table-column>
        <el-table-column prop="targetServer" label="访问实例"></el-table-column>
        <el-table-column prop="requestMethod" label="请求方式"></el-table-column>
        <el-table-column prop="responseStatus" label="响应状态码"></el-table-column>
        <el-table-column prop="responseErrorCode" label="响应错误码"></el-table-column>
        <el-table-column prop="requestPath" label="请求路径"></el-table-column>
        <el-table-column prop="executeTime" label="执行时间（ms）"></el-table-column>
        <el-table-column prop="platformName" label="平台名称"></el-table-column>
        <el-table-column prop="osName" label="系统名称"></el-table-column>
        <el-table-column prop="browserName" label="浏览器名称"></el-table-column>
        <el-table-column prop="ip" label="ip"></el-table-column>
        <el-table-column prop="province" label="所在省份"></el-table-column>
        <el-table-column prop="city" label="所在城市"></el-table-column>
        <el-table-column prop="mobile" label="手机"></el-table-column>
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
                v-if="$perm.hasPerm('button_gatewayLog_detail')"
            >详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-button
            size="mini"
            type="primary"
            :disabled="currentPage === 1"
            @click="handlePrevPage"
        >上一页
        </el-button>
        <span class="page-info">第 {{ currentPage }} 页 / 共 {{ totalPages }} 页</span>
        <el-button
            size="mini"
            type="primary"
            :disabled="!hasNextPage"
            @click="handleNextPage"
        >下一页
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>

import {gatewayLogPageByAfterApi} from "../../api/log/gatewayLog";
import {deepCopy} from "@/utils";

export default {
  data() {
    return {
      query: {
        size: 10,
        bizTraceId: null,
        ip: null,
        targetServer: null,
        requestPath: null,
        mobile: null,
        searchAfter: null,
      },
      records: [],
      multipleSelection: [],
      delList: [],
      editVisible: false,
      total: 0,
      totalPages: 0,
      currentPage: 1,
      hasNextPage: false,
      searchAfterHistory: [null],
      form: {},
      idx: -1,
      id: -1,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    // 获取数据
    getData() {
      gatewayLogPageByAfterApi(this.query).then((res) => {
        this.records = res?.bizData?.records || [];
        this.total = res?.bizData?.total || 0;
        this.totalPages = res?.bizData?.pages || 0;

        const searchAfter = res?.bizData?.searchAfter;
        if (searchAfter && searchAfter.length > 0) {
          this.hasNextPage = true;
          if (this.query.searchAfter === null ||
              JSON.stringify(this.searchAfterHistory[this.searchAfterHistory.length - 1]) !== JSON.stringify(searchAfter)) {
            this.searchAfterHistory.push(searchAfter);
          }
        } else {
          this.hasNextPage = false;
        }
      });
    },
    // 触发搜索按钮
    handleSearch() {
      this.currentPage = 1;
      this.query.searchAfter = null;
      this.searchAfterHistory = [null];
      this.getData();
    },
    // 清空
    handleClear() {
      if (this.$refs.query != undefined) {
        this.$refs.query.resetFields();
        this.currentPage = 1;
        this.query.searchAfter = null;
        this.searchAfterHistory = [null];
        this.getData();
      }
    },
    // 详情操作
    handleInfo(id) {
      this.$router.goPage({
        path: "/gateway/log/detail",
        query: {
          id,
        },
      });
    },
    // 添加 编辑弹出层关闭动画结束操作
    closed() {
      this.idx = -1;
      this.form = deepCopy(obj);
    },
    // 分页导航 - 上一页
    handlePrevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.query.searchAfter = this.searchAfterHistory[this.currentPage - 1];
        this.hasNextPage = true;
        this.getData();
      }
    },
    // 分页导航 - 下一页
    handleNextPage() {
      if (this.hasNextPage) {
        this.currentPage++;
        this.query.searchAfter = this.searchAfterHistory[this.currentPage - 1];
        this.getData();
      }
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

.pagination {
  margin-top: 20px;
  text-align: center;
}

.page-info {
  margin: 0 20px;
  font-size: 14px;
  color: #606266;
}
</style>
