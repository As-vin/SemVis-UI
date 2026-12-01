# Qoder CN（原通义灵码）IDE插件安装、集成与自有应用接入完整文档
Qoder CN 是阿里云AI编程助手，分为**VS Code插件**、**JetBrains(IDEA全系)插件**两套IDE客户端；同时提供**MCP协议、SDK、自定义插件、连接器**四种方式把自研业务应用/系统集成进Qoder CN。

## 一、VS Code 插件安装与IDE内集成流程
### 1. 在线市场一键安装（推荐）

1. 打开VS Code，快捷键 `Ctrl+Shift+X`（Mac：`Cmd+Shift+X`）打开扩展商店
2. 搜索框输入 `Qoder CN`，认准发布方：Alibaba Cloud官方、绿色Q图标插件
3. 点击**安装**，安装完成重启VS Code生效
4. 左侧侧边栏点击Qoder图标，使用阿里云账号/企业统一账号登录
5. 打开项目文件夹，插件自动索引仓库代码，完成IDE深度集成：行间补全、代码对话、重构、单元测试、Agent多文件修改全部可用

### 2. 离线本地VSIX包安装（内网无网络环境）
1. 阿里云官网下载对应系统VSIX安装包：https://lingma.aliyun.com/download
2. VS Code扩展面板右上角「…」→「从VSIX安装」，选中下载文件
3. 重启VS Code，登录企业密钥/账号完成集成

### VS Code核心集成能力原理
插件基于VS Code Extension API开发：
- 注册侧边栏Webview对话窗口
- 注册行内快捷键 `Ctrl+I` 代码编辑对话
- 注册代码补全Provider、诊断、重构命令
- 本地文件扫描+WebSocket对接Qoder云端大模型服务

## 二、IntelliJ IDEA（JetBrains全系）插件安装与集成
支持IDEA Community/Ultimate、PyCharm、WebStorm、GoLand、Android Studio等2020.3+版本

### 1. 在线市场安装
1. Windows/Linux：`Ctrl+Alt+S` / Mac：`Cmd+,` 打开Settings
2. 左侧选择 `Plugins` → 切换Marketplace市场
3. 搜索 `Qoder CN`，官方插件点击Install
4. 弹窗重启IDE，右侧导航栏出现Qoder图标
5. 打开侧边栏登录阿里云账号，自动适配JDK、Maven、Gradle等工程环境

### 2. 离线ZIP插件包安装
1. 下载JetBrains离线插件zip包
2. Plugins页面右上角「Install Plugin from Disk」，选中zip包
3. 重启IDE加载插件

### IDEA集成底层逻辑
基于JetBrains Plugin SDK开发：
- 自定义ToolWindow右侧AI对话面板
- 代码注入、实时补全、选中代码解释/重构Action
- 对接项目SDK、构建工具、终端，支持Agent执行终端命令、修改多文件

## 三、IDE插件基础统一配置（VS Code/IDEA通用）
1. **模型密钥配置**
   侧边栏设置 → Model设置，填入阿里云灵码API Key，切换免费版/企业专属模型
2. **项目索引配置**
   可配置忽略目录（node_modules、target、dist），控制索引范围加速加载
3. **企业单点登录**
   企业版支持LDAP、飞书/钉钉SSO免密登录插件
4. **快捷键自定义**
   可修改代码对话、生成注释、代码审查快捷键

## 四、自研新应用/业务系统如何集成Qoder CN
分为4种集成方案，按**轻量对接→深度定制**排序：
### 方案1：MCP连接器（最简单，推荐业务系统对接）
MCP（Model Context Protocol）是Qoder官方标准化外部服务接入协议，适合自有后端应用、CRM、项目管理、数据库、内部API系统接入。
1. 你的自研应用实现标准MCP Streamable HTTP服务
   标准配置JSON模板：
   ```json
   {
     "mcpServers": {
       "your-custom-app": {
         "type": "streamable-http",
         "url": "https://你的应用域名/mcp/sse",
         "headers": {
           "Authorization": "Bearer 企业统一鉴权token"
         }
       }
     }
   }
   ```
2. 在VS Code/IDEA Qoder侧边栏 → 设置 → 连接器与MCP → 添加MCP服务器
3. 粘贴上述JSON配置导入，授权后AI可直接调用你的应用接口
4. 能力：自然语言调用内部接口、查询业务数据、提交工单、读写业务库

适用场景：自研后台、项目管理系统、工单平台、企业知识库

### 方案2：开发Qoder自定义技能插件（打包分发到团队IDE）
把自研业务能力封装成Qoder插件包，包含Skill、Agent、斜杠命令、上下文规则
1. 使用官方插件模板仓库 `lingma-extension-template` 开发
2. 目录结构：
   ```
   my-custom-plugin/
   ├── SKILL.md       # AI执行原子能力（调用你的应用API）
   ├── agent.yaml     # 专属业务智能体
   ├── rules.txt      # AI行为约束（强制读取你的业务规范）
   └── commands.json  # /xxx 快捷命令
   ```
3. 打包插件，团队成员可在IDE插件市场本地导入一键安装
4. 优势：开箱即用，AI自动携带业务上下文，无需手动配置MCP地址

### 方案3：SDK编程集成（自研IDE/桌面客户端嵌入Qoder能力）
官方提供Python/Node.js Qoder Agent SDK，适合你自研编辑器、桌面工作台、内部开发平台：
```python
# Python SDK示例加载自有插件并调用
from qoder_agent_sdk import QoderAgentOptions, QoderSDKClient

options = QoderAgentOptions(
    plugins=[
        {"type": "local", "path": "/插件目录/自研业务插件"}
    ]
)
async with QoderSDKClient(options) as client:
    # 调用AI并传入自研应用业务数据
    res = await client.query("基于业务工单生成接口代码")
    print(res)
```
适用场景：自研IDE、内部低代码平台、桌面开发工具

### 方案4：嵌入式Webview集成（前端自研系统嵌入Qoder对话面板）
1. Qoder提供内嵌Web对话组件，支持iframe嵌入企业后台、WebIDE
2. 通过postMessage双向通信：
   - 前端传递当前代码、业务工单ID给AI
   - AI返回代码、业务操作指令回调前端执行
3. 鉴权复用企业登录态，无需重复登录Qoder账号

## 五、企业私有化/专属版额外集成能力
1. **统一身份集成**：飞书、钉钉、企业微信SSO，IDE插件免登录
2. **私有模型对接**：插件支持接入阿里云百炼私有大模型
3. **私有插件市场**：企业内部插件仓库，批量推送插件到全员IDE
4. **数据回流集成**：自研应用日志、业务数据自动送入Qoder上下文，AI具备完整业务感知

## 六、常见问题
1. 安装后侧边栏无Qoder图标
   VS Code：右键侧边栏勾选Qoder CN；IDEA：View → Tool Windows → Qoder
2. 内网离线环境无法安装插件
   使用离线VSIX/ZIP包，或企业私有插件镜像
3. 自研MCP服务连接失败
   检查SSE流式接口、鉴权Token、跨域放行，核对MCP标准协议格式
4. AI无法调用自有应用接口
   在插件Skill中配置接口权限、请求参数，添加接口调试日志

需要我把**MCP接入你的自研应用**最简可运行后端示例（Node.js）发给你吗？