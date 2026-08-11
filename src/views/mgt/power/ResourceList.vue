<template>
  <div>
    <div class="container">
      <el-row :gutter="50">
        <el-col :span="5">
          <div class="hd">
            <h4 class="title">菜单列表</h4>
          </div>

          <el-select
              v-model="systemId"
              placeholder="请选择所属系统"
              class="handle-select mr10"
              filterable
              @change="changeSystem"
          >
            <el-option
                v-for="item in systemList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            ></el-option>
          </el-select>

          <TreeData
              :data="menuList"
              :props="defaultProps"
              :defaultExpandAll="false"
              isSlot
              @node-click="handleNodeClick"
          >
            <template #default="{ node, data }">
              <div class="menu-item">
                <div class="label">{{ node.label }}</div>
              </div>
            </template>
          </TreeData>
        </el-col>
        <el-col :span="19">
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
            <el-form-item label="类型：" prop="resourceType">
              <el-select
                  v-model="query.resourceType"
                  placeholder="请填写类型"
                  clearable
                  filterable
              >
                <el-option
                    v-for="item in $enum.getMapItems('resourceType')"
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
                v-if="$perm.hasPerm('button_resource_add')"
            >添加
            </el-button>
            <el-button
                size="mini"
                type="primary"
                icon="el-icon-delete"
                class="handle-del mr10"
                @click="delAllSelection()"
                v-if="$perm.hasPerm('button_resource_batchDelete')"
            >批量删除
            </el-button
            >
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
            <el-table-column prop="code" label="编码"></el-table-column>
            <el-table-column label="类型" align="center">
              <template #default="scope">
                <el-tag
                    :type="
                scope.row.resourceType === 'BUTTON'
                  ? 'success'
                  : scope.row.resourceType === 'API'
                  ? 'danger'
                  : 'info'
              "
                >{{ $enum.getMapValue("resourceType", scope.row.resourceType).name }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="requestMethod" label="请求方式"></el-table-column>
            <el-table-column prop="apiUrl" label="API路径"></el-table-column>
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
                    v-if="$perm.hasPerm('button_resource_edit')"
                >编辑
                </el-button>

                <el-button
                    type="text"
                    icon="el-icon-edit"
                    @click="handleEditStatus(scope.row.id, scope.row.status)"
                    v-if="$perm.hasPerm('button_resource_editStatus')"
                >
                  {{ scope.row.status == "ENABLE" ? "禁用" : "启用" }}
                </el-button>
                <el-button
                    type="text"
                    icon="el-icon-delete"
                    class="red"
                    @click="handleDelete(scope.$index, scope.row)"
                    v-if="$perm.hasPerm('button_resource_batchDelete')"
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
        </el-col>
      </el-row>
    </div>

    <!-- 弹出框 -->
    <el-dialog
        :title="form.id ? '编辑' : '添加'"
        v-model="editVisible"
        width="60%"
        @closed="closed"
        @keyup.enter="saveEdit()"
    >
      <el-form ref="form" :model="form" :rules="rules" label-width="90px">
        <el-input v-if="visible" v-model="form.menuId"/>
        <el-form-item label="辅助API" prop="serverApiId">
          <el-select
              v-model="form.serverApiId"
              placeholder="请选择服务API"
              clearable
              filterable
              style="width: 100%"
              @change="handleServerApiChange"
          >
            <el-option-group
                v-for="item in serverApiList"
                :key="item.controllerName"
                :label="item.controllerName"
            >
              <el-option
                  v-for="option in item.apis"
                  :key="option.id"
                  :label="option.apiName"
                  :value="option.apiUrl"
              />
            </el-option-group>
          </el-select>
        </el-form-item>

        <el-form-item label="类型" prop="resourceType">
          <el-select
              v-model="form.resourceType"
              size="small"
              placeholder="请填写类型"
              clearable
              filterable
          >
            <el-option
                v-for="item in $enum.getMapItems('resourceType')"
                :key="item.value"
                :label="item.name"
                :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input
              size="small"
              v-model="form.name"
              placeholder="请输入名称"
              clearable
          />
        </el-form-item>
        <el-form-item
            label="编码"
            prop="code"
            v-if="form.resourceType === 'BUTTON'"
        >
          <el-input
              size="small"
              v-model="form.code"
              placeholder="请输入编码"
              clearable
          />
        </el-form-item>
        <el-form-item label="请求方式" prop="requestMethod">
          <el-input
              size="small"
              v-model="form.requestMethod"
              placeholder="请输入请求方式"
              clearable
          />
        </el-form-item>
        <el-form-item label="API路径" prop="apiUrl">
          <el-input
              size="small"
              v-model="form.apiUrl"
              placeholder="请输入API路径"
              clearable
          />
        </el-form-item>
        <el-form-item label="排序" prop="seq">
          <el-input-number
              v-model="form.seq"
              placeholder="请填写数字"
              min="1"
              max="999"
          >
          </el-input-number>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select
              v-model="form.status"
              placeholder="请填写状态"
              class="handle-select mr10"
              clearable
          >
            <el-option
                v-for="item in $enum.getMapItems('status')"
                :key="item.value"
                :label="item.name"
                :value="item.value"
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
          <el-button type="primary" size="small" @click="saveEdit">确定</el-button>
          <el-button size="small" @click="closed">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import TreeData from "@/components/common/TreeData";
import {
  menuListEnabledBySystemIdApi,
} from "../../../api/mgt/power/menu";
import {systemListEnabledApi} from "../../../api/mgt/power/system";
import {
  resourcePageApi,
  resourceRemoveApi,
  resourceDetailExtendApi,
  resourceEditApi,
  resourceEditStatusApi,
  resourceSaveApi
} from "../../../api/mgt/power/resource";
import {deepCopy, createObjectBase} from "@/utils";
import {serverApiListApiGroup} from "@/api/mgt/system/serverApi";

const obj = {
  id: "",
  resourceType: null,
  code: "",
  name: "",
  requestMethod: "",
  apiUrl: "",
  seq: "",
  status: "",
  remark: "",
  buildInFlag: null,
  menuId: null,
};
export default {
  components: {
    TreeData,
  },
  data() {
    return {
      visible: false,
      defaultProps: {
        children: "children",
        label: "name",
      },
      query: {
        current: 1,
        size: 10,
        menuId: null,
        status: null,
        resourceType: null,
        name: null,
        code: null,
      },
      form: deepCopy(obj),
      systemList: [],
      menuList: [],
      systemId: null,
      editVisible: false,
      records: [],
      multipleSelection: [],
      delList: [],
      total: 0,
      serverApiList: [],
      rules: {
        name: [
          {required: true, message: "请填写名称", trigger: "change"},
          {max: 20, message: "长度不能超过20个字符", trigger: "change"},
        ],
        code: [
          {required: true, message: "请填写编码", trigger: "change"},
          {max: 50, message: "长度不能超过50个字符", trigger: "change"},
        ],
        resourceType: [
          {required: true, message: "请填写类型", trigger: "change"},
          {max: 10, message: "长度不能超过10个字符", trigger: "change"},
        ],
        requestMethod: [
          {required: true, message: "请填写请求方式", trigger: "change"},
          {max: 10, message: "长度不能超过10个字符", trigger: "change"},
        ],
        apiUrl: [
          {required: true, message: "请填写API路径", trigger: "change"},
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
        remark: [
          {max: 99, message: "长度不能超过99个字符", trigger: "change"},
        ],
      },
    };
  },
  created() {
    this.listSystem();
    this.getServerApiList();
  },
  methods: {
    getServerApiList() {
      serverApiListApiGroup().then(res => {
        this.serverApiList = res?.bizData || [];
      });
    },
    handleServerApiChange(value) {
      if (!value) {
        this.form.name = '';
        this.form.requestMethod = '';
        this.form.apiUrl = '';
        return;
      }

      for (const group of this.serverApiList) {
        const found = group.apis.find(api => api.apiUrl === value);
        if (found) {
          this.form.name = found.apiName;
          this.form.requestMethod = found.requestMethod;
          this.form.apiUrl = found.apiUrl;
          break;
        }
      }
    },
    listSystem() {
      systemListEnabledApi().then((res) => {
        this.systemList = res?.bizData;
        let defaultVal = this.systemList[0].id;
        this.systemId = defaultVal;
        this.form.systemId = defaultVal;
        this.listMenu(defaultVal);
      });
    },
    changeSystem(systemId) {
      this.listMenu(systemId);
    },
    // 获取数据
    listMenu(systemId) {
      menuListEnabledBySystemIdApi({systemId: systemId}).then((res) => {
        this.menuList = res?.bizData;
        this.query.menuId = res?.bizData[0].id;
        this.getData();
      });
    },
    handleNodeClick(data) {
      this.query.menuId = data.id;
      this.getData();
    },
    // 获取数据
    getData() {
      resourcePageApi(this.query).then((res) => {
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
        resourceRemoveApi({ids: row.id}).then((res) => {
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
        resourceRemoveApi({ids: ids}).then((res) => {
          this.getData();
        });
      });
    },
    // 编辑操作
    handleEdit(id) {
      if (!id) {
        if (this.$refs.form != undefined) {
          this.$refs["form"].resetFields();
        }
        this.form.menuId = this.query.menuId;

      } else {
        resourceDetailExtendApi({id}).then((res) => {
          const data = deepCopy(res?.bizData);
          this.form = data;
        });
      }
      this.editVisible = true;
    },
    saveEdit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          const data = createObjectBase(this.form, Object.keys(obj));
          const {id} = data;
          const fn = id ? resourceEditApi : resourceSaveApi;
          fn(data).then((res) => {
            this.editVisible = false;
            this.getData();
          });
        } else {
          return false;
        }
      });
    },
    closed() {
      this.idx = -1;
      // 关闭弹窗（可选）
      this.editVisible = false;

      // 重置表单数据
      this.form = deepCopy(obj);

      // 清空表单校验（如果存在）
      if (this.$refs.form) {
        this.$refs.form.resetFields();
      }

      // 可选：清空服务 API 列表
      this.serverApiList = [];

      // 可选：清空名称和 API 路径字段
      this.form.name = '';
      this.form.apiUrl = '';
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
        resourceEditStatusApi({id: id, status: statusVal}).then((res) => {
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
  margin-top: 10px;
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

.hd {
  display: flex;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.title {
  flex: 1;
  color: #464646;
  font-size: 24px;
  font-weight: bold;
}

.menu-item {
  display: flex;
  flex: 1;
}

.menu-item .label {
  color: #666;
  font-size: 14px;
  flex: 1;
}

.menu-item .operate {
  color: #409eff;
  font-size: 14px;
}

.menu-item .operate span[type="danger"] {
  color: #f56c6c;
}

.menu-item:hover .operate {
  vertical-align: unset;
  opacity: 1;
}

.form-box {
  width: 400px;
}
</style>
