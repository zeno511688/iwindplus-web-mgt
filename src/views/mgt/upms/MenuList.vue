<template>
  <div class="container">
    <el-row :gutter="50">
      <!-- 左侧树 -->
      <el-col :span="7">
        <div class="hd">
          <h4 class="title">菜单列表</h4>
          <el-button
              size="mini"
              type="primary"
              icon="el-icon-plus"
              @click="handleAdd"
              v-if="$perm.hasPerm('button_menu_add')"
          >添加
          </el-button>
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
          />
        </el-select>

        <!-- 树 -->
        <TreeData
            ref="treeRef"
            :data="menuList"
            :props="defaultProps"
            :defaultExpandAll="false"
            isSlot
        >
          <template #default="{ node, data }">
            <div class="menu-item">
              <div class="label">{{ node.label }}</div>
              <div class="operate">
                <i
                    class="el-icon-plus"
                    @click.stop="handleAddChild(data)"
                    v-if="$perm.hasPerm('button_menu_add')"
                />
                <i
                    class="el-icon-edit"
                    @click.stop="handleEditItem(data)"
                    v-if="$perm.hasPerm('button_menu_edit')"
                />
                <i
                    class="el-icon-delete"
                    style="color: red"
                    @click.stop="handleRemove(data)"
                    v-if="$perm.hasPerm('button_menu_batchDelete')"
                />
              </div>
            </div>
          </template>
        </TreeData>
      </el-col>

      <!-- 右侧表单 -->
      <el-col :span="17">
        <div class="hd">
          <h4 class="title">{{ operateTitle }}</h4>
        </div>
        <div v-if="operateTitle" class="form-box">
          <el-form ref="form" :model="form" :rules="rules" label-width="80px">
            <el-input v-if="visible" v-model="form.parentId"/>
            <el-input v-if="visible" v-model="form.systemId"/>
            <el-form-item label="名称" prop="name">
              <el-input
                  v-model="form.name"
                  placeholder="请输入名称"
                  clearable
                  size="small"
              />
            </el-form-item>
            <el-form-item label="编码" prop="code">
              <el-input
                  v-model="form.code"
                  placeholder="请输入编码"
                  clearable
                  size="small"
              />
            </el-form-item>
            <el-form-item label="路由路径" prop="routeUrl">
              <el-input
                  v-model="form.routeUrl"
                  placeholder="请输入路由路径"
                  clearable
                  size="small"
              />
            </el-form-item>
            <el-form-item label="API路径" prop="apiUrls">
              <el-input
                  v-model="apiUrlInput"
                  placeholder="请输入API路径，按回车添加"
                  size="small"
                  clearable
                  @keyup.enter="addApiUrl"
              />
              <div v-if="form.apiUrls && form.apiUrls.length" style="margin-top: 4px;">
                <el-tag
                    v-for="(url, index) in form.apiUrls"
                    :key="index"
                    closable
                    :disable-transitions="false"
                    @close="removeApiUrl(index)"
                    style="margin-right: 4px; margin-bottom: 4px;"
                >{{ url }}
                </el-tag>
              </div>
            </el-form-item>
            <el-form-item label="图标图片" prop="iconUrl">
              <upload-image
                  v-model="form.iconUrl"
                  :preview="iconUrlPreview"
                  @update:value="form.iconUrl = $event"
                  @update:preview="iconUrlPreview = $event"
                  :isCropper="true"
              />
            </el-form-item>
            <el-form-item label="图标样式" prop="iconStyle">
              <el-input
                  v-model="form.iconStyle"
                  placeholder="请输入图标样式"
                  clearable
                  size="small"
              />
            </el-form-item>
            <el-form-item label="排序" prop="seq">
              <el-input-number
                  v-model="form.seq"
                  :min="1"
                  :max="999"
              />
            </el-form-item>
            <el-form-item label="状态" prop="status">
              <el-select
                  v-model="form.status"
                  placeholder="请填写状态"
                  clearable
              >
                <el-option
                    v-for="item in $enum.getMapItems('status')"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="新功能过期时间" prop="newFeatureExpireTime">
              <el-date-picker
                  v-model="form.newFeatureExpireTime"
                  type="datetime"
                  placeholder="选择日期时间"
                  clearable
                  size="small"
                  format="YYYY-MM-DD HH:mm:ss"
              />
            </el-form-item>
            <el-form-item label="是否隐藏" prop="hideFlag">
              <el-switch v-model="form.hideFlag" active-color="#13ce66"/>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input
                  v-model="form.remark"
                  placeholder="请填写备注"
                  type="textarea"
                  :autosize="{ minRows: 2, maxRows: 4 }"
                  maxlength="99"
                  show-word-limit
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" size="small" @click="saveEdit">确定</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import TreeData from '@/components/common/TreeData'
import {
  menuListBySystemIdApi,
  menuSaveApi,
  menuEditApi,
  menuDetailExtendApi,
  menuRemoveApi
} from '@/api/mgt/upms/menu'
import {systemListEnabledApi} from '@/api/mgt/upms/system'
import {deepCopy, createObjectBase} from '@/utils'

const rawObj = {
  id: '',
  name: '',
  routeUrl: '',
  apiUrls: [],
  iconUrl: '',
  iconStyle: '',
  code: '',
  seq: '',
  status: '',
  remark: '',
  parentId: null,
  systemId: null,
  hideFlag: false,
  newFeatureExpireTime: null
}

export default {
  name: 'MenuMgt',
  components: {TreeData},
  data() {
    return {
      visible: false,
      iconUrlPreview: '',
      defaultProps: {
        children: 'children',
        label: 'name'
      },
      form: deepCopy(rawObj),
      apiUrlInput: "",
      systemList: [],
      menuList: [],
      systemId: null,
      operateTitle: '添加一级菜单',
      rules: {
        name: [
          {required: true, message: '请填写名称', trigger: 'blur'},
          {max: 10, message: '长度不超过10', trigger: 'blur'}
        ],
        code: [
          {max: 50, message: '长度不超过50', trigger: 'blur'}
        ],
        routeUrl: [
          {max: 99, message: '长度不超过99', trigger: 'blur'}
        ],
        iconStyle: [
          {max: 99, message: '长度不超过99', trigger: 'blur'}
        ],
        remark: [
          {max: 99, message: '长度不超过99', trigger: 'blur'}
        ]
      }
    }
  },
  created() {
    this.listSystem()
  },
  methods: {
    addApiUrl() {
      const val = this.apiUrlInput.trim();
      if (val && !this.form.apiUrls.includes(val)) {
        this.form.apiUrls.push(val);
      }
      this.apiUrlInput = "";
    },
    removeApiUrl(index) {
      this.form.apiUrls.splice(index, 1);
    },
    /* 查询系统列表 */
    async listSystem() {
      const res = await systemListEnabledApi()
      this.systemList = res?.bizData || []
      if (this.systemList.length) {
        const defaultId = this.systemList[0].id
        this.systemId = defaultId
        this.form.systemId = defaultId
        await this.listMenu(defaultId)
      }
    },
    /* 切换系统 */
    changeSystem(systemId) {
      this.systemId = systemId
      this.resetForm()
      this.operateTitle = '添加一级菜单'
      this.listMenu(systemId)
    },
    /* 查询菜单树 */
    async listMenu(systemId) {
      const res = await menuListBySystemIdApi({systemId})
      this.menuList = res?.bizData || []
    },
    /* 新增一级 */
    handleAdd() {
      this.resetForm()
      this.operateTitle = '添加一级菜单'
      this.form.parentId = null
      this.form.systemId = this.systemId
    },
    /* 新增子级 */
    handleAddChild(item) {
      this.resetForm()
      this.operateTitle = `添加【${item.name}】的子菜单`
      this.form.parentId = item.id
      this.form.systemId = this.systemId
    },
    /* 编辑 */
    async handleEditItem(item) {
      this.resetForm()
      this.operateTitle = `编辑【${item.name}】`
      const res = await menuDetailExtendApi({id: item.id})
      const data = deepCopy(res?.bizData)
      this.iconUrlPreview = data.iconUrlStr
      this.form = data
    },
    /* 删除 */
    handleRemove(item) {
      this.$confirm(`确定删除【${item.name}】吗？`, '提示', {
        type: 'warning'
      }).then(async () => {
        await menuRemoveApi({ids: item.id})
        this.$message.success('删除成功')
        await this.listMenu(this.systemId)
      }).catch(() => {
      })
    },
    /* 保存 */
    saveEdit() {
      this.$refs.form.validate(async valid => {
        if (!valid) {
          return;
        }
        const raw = createObjectBase(this.form, Object.keys(rawObj))
        if (raw.parentId === '') raw.parentId = null
        const fn = raw.id ? menuEditApi : menuSaveApi
        await fn(raw)
        this.$message.success('保存成功')
        this.resetForm()
        await this.listMenu(this.systemId)
      });
    },
    /* 重置表单 */
    resetForm() {
      this.form = deepCopy(rawObj)
      this.iconUrlPreview = ''
      this.$nextTick(() => {
        if (this.$refs.form) this.$refs.form.clearValidate()
      })
    }
  }
}
</script>

<style scoped>
.ml10 {
  margin-left: 10px;
  margin-right: 10px;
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
  align-items: center;
}

.menu-item .label {
  flex: 1;
  color: #666;
  font-size: 14px;
}

.menu-item .operate {
  color: #409eff;
  font-size: 14px;
}

.menu-item .operate i {
  margin-left: 20px;
  cursor: pointer;
}

.menu-item .operate .el-icon-delete {
  color: #f56c6c;
}

.form-box {
  width: 100%;
  max-width: 600px;
}
</style>
