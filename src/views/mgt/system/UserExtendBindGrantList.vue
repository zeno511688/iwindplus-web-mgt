<template>
  <div>
    <div class="container">
      <el-form ref="query" :model="query" :inline="true" size="mini">
        <el-form-item label="工号：" prop="jobNumber">
          <el-input
              v-model="query.jobNumber"
              placeholder="请填写工号"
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

      <div class="handle-box">
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-delete"
            class="handle-del mr10"
            @click="delAllSelection()"
            v-if="$perm.hasPerm('button_userExtendBindGrant_batchDelete')"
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
        <el-table-column prop="openid" label="用户标识"></el-table-column>
        <el-table-column prop="unionId" label="平台标识符"></el-table-column>
        <el-table-column prop="类型" label="类型">
          <template #default="scope">
            <el-tag>{{
                $enum.getMapValue("bindType", scope.row.type).name
              }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="jobNumber" label="工号"></el-table-column>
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
                v-if="$perm.hasPerm('button_userExtendBindGrant_view')"
            >详情
            </el-button>

            <el-button
                type="text"
                icon="el-icon-delete"
                class="red"
                @click="handleDelete(scope.$index, scope.row)"
                v-if="$perm.hasPerm('button_userExtendBindGrant_batchDelete')"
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
  userExtendBindGrantPageApi,
  userExtendBindGrantRemoveApi,
} from "../../../api/mgt/upms/userExtendBindGrant";
import {deepCopy} from "@/utils";

const obj = {
  //信息
  openid: "",
  unionid: "",
  bindKey: "",
  type: "",
  mobile: "",
};

export default {
  data() {
    return {
      query: {
        current: 1,
        size: 10,
        mobile: null,
      },
      records: [],
      multipleSelection: [],
      delList: [],
      editVisible: false,
      total: 0,
      form: deepCopy(obj),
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
      userExtendBindGrantPageApi(this.query).then((res) => {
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
        path: "/userExtendBindGrant/detail",
        query: {
          id,
        },
      });
    },
    // 删除操作
    handleDelete(index, row) {
      // 二次确认删除
      this.$confirm("确定要删除吗？", "提示", {
        type: "warning",
      }).then(() => {
        userExtendBindGrantRemoveApi({ids: row.id}).then((res) => {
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
        userExtendBindGrantRemoveApi({ids: ids}).then((res) => {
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
