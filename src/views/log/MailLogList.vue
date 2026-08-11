<template>
  <div>
    <div class="container">
      <el-form ref="query" :model="query" :inline="true" size="mini">
        <el-form-item label="主题：" prop="subject">
          <el-input
              v-model="query.subject"
              placeholder="请填写主题"
              clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="发送结果：" prop="result">
          <el-select
              v-model="query.result"
              placeholder="请填写发送结果"
              clearable
          >
            <el-option
                v-for="item in $enum.getMapItems('result')"
                :key="item.value"
                :label="item.name"
                :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <el-button size="mini" type="primary" icon="el-icon-search" @click="handleSearch"
        >搜索
        </el-button
        >
        <el-button size="mini" type="primary" icon="el-icon-delete" @click="handleClear"
        >清空
        </el-button
        >
      </el-form>

      <el-table
          :data="records"
          border
          class="table"
          ref="multipleTable"
          header-cell-class-name="table-header"
      >
        <el-table-column prop="nickName" label="发件人昵称"></el-table-column>
        <el-table-column prop="username" label="发件服务器账户"></el-table-column>
        <el-table-column prop="tos" label="收件人"></el-table-column>
        <el-table-column prop="subject" label="主题"></el-table-column>
        <el-table-column label="发送结果" align="center">
          <template #default="scope">
            <el-tag :type="scope.row.result === true ? 'success' : 'danger'">{{
                $enum.getMapValue("result", scope.row.result).name
              }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sendCount" label="发送次数"></el-table-column>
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
                v-if="$perm.hasPerm('button_mailLog_detail')"
            >详情
            </el-button
            >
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
import {mailLogPageApi} from "../../api/log/mailLog";

export default {
  data() {
    return {
      query: {
        current: 1,
        size: 10,
        subject: null,
        result: null,
      },
      records: [],
      multipleSelection: [],
      delList: [],
      editVisible: false,
      total: 0,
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
      mailLogPageApi(this.query).then((res) => {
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
        path: "/mail/log/detail",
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
