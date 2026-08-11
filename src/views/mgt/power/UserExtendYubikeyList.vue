<template>
  <div>
    <div class="container">
      <div class="handle-box">
        <el-button
            size="mini"
            type="primary"
            icon="el-icon-plus"
            class="handle-del mr10"
            @click="handleEdit()"
            v-if="$perm.hasPerm('button_userExtendYubikey_add')"
        >添加
        </el-button>

        <el-button
            size="mini"
            type="primary"
            icon="el-icon-delete"
            class="handle-del mr10"
            @click="delAllSelection()"
            v-if="$perm.hasPerm('button_userExtendYubikey_batchDelete')"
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
        <el-table-column label="业务类型" align="center">
          <template #default="scope">
            <el-tag
                :type="
                scope.row.bizType === true
                  ? 'success'
                  : scope.row.bizType === false
                  ? 'danger'
                  : 'info'
              "
            >{{ $enum.getMapValue("yubikeyBizType", scope.row.bizType).name }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="yubikeyPublicKey" label="公钥"></el-table-column>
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
                @click="handleEdit(scope.row.id)"
                v-if="$perm.hasPerm('button_userExtendYubikey_edit')"
            >编辑
            </el-button>

            <el-button
                type="text"
                class="red"
                @click="handleDelete(scope.$index, scope.row)"
                v-if="$perm.hasPerm('button_userExtendYubikey_batchDelete')"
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
  userExtendYubikeyRemoveApi,
  userExtendYubikeyPageByUserIdApi
} from "@/api/mgt/power/userExtendYubikey";

export default {
  data() {
    return {
      editGrantRoleVisible: false,
      editGrantUserGroupVisible: false,
      editOrgUserVisible: false,
      query: {
        current: 1,
        size: 10,
        userId: null,
      },
      records: [],
      multipleSelection: [],
      delList: [],
      total: 0,
      roleList: [],
      userGroupList: [],
      userList: [],
      rules: {
        userId: [{required: true, message: "请选择用户", trigger: "blur"}],
        positionIds: [
          {required: true, message: "请填写所属职位", trigger: "change"},
        ],
      },
    };
  },
  created() {
    const {userId} = this.$route.query;
    this.query.userId = userId;
    this.getData();
  },
  methods: {
    // 获取数据
    getData() {
      userExtendYubikeyPageByUserIdApi(this.query).then((res) => {
        this.records = res?.bizData?.records;
        this.total = res?.bizData?.total;
      });
    },
    // 删除操作
    handleDelete(index, row) {
      // 二次确认删除
      this.$confirm("确定要删除吗？", "提示", {
        type: "warning",
      }).then(() => {
        userExtendYubikeyRemoveApi({ids: row.id}).then((res) => {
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
        userExtendYubikeyRemoveApi({ids: ids}).then((res) => {
          this.getData();
        });
      });
    },
    // 编辑操作
    handleEdit(id) {
      this.$router.goPage({
        path: "/user/extendYubikey/operate",
        query: {
          id: id, userId: this.query.userId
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
