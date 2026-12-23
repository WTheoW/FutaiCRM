# Futai CRM 外贸客户管理系统

本机已安装依赖。服务停止后双击 start.cmd，等待启动并访问 http://127.0.0.1:8000 。接口文档见 http://127.0.0.1:8000/docs 。默认仅监听回环地址。本机用户可访问默认示例库，不要暴露到公网。

## 试用流程

1. 工作台查看客户和商机。指标显示当前总量，百分比按当前阶段统计近 7 天与前 7 天新建的记录，金额统一为美元。
2. 快速新建客户。通过 Ctrl K 搜索公司，在客户详情添加跟进、待办或询盘。离开表单前先保存修改。
3. 打开询盘中心，试用示例或粘贴 “Please quote 500 pcs FT-100 FOB Shanghai.”。保存后再打开，检查意向分和型号。可手动提取，或生成回复并采纳到草稿，点保存持久化。系统不会发信。
4. 确认转商机，填写金额和预计成交日。商机详情可推进阶段、诊断、保存草稿、创建报价单。报价单记录总金额，明细填在备注中。删除已转化商机会把原询盘恢复为待处理，存在报价时需先解除关联。
5. 系统设置可更改本机显示名、导出 JSON 供查阅。关闭服务后复制 crm.db 进行完整备份。JSON 不包含审计日志，也不支持直接导入。

## 空白工作区

停止旧服务，在项目目录用 PowerShell 设置以下环境变量，再启动。将占位密钥替换为自行保管的随机值。键是访问密钥，值是稳定的工作区标识。既有 demo 数据保留，空对象恢复默认示例模式。使用独立工作区时不要取名 demo。

```powershell
$env:CRM_ACCOUNTS='{"替换为私有密钥":"sales-team"}'
npm.cmd start
```

密钥通过 Authorization Bearer 传递。未实现成员角色、部门权限或企业登录。显示名称保存在本机浏览器，仅用于显示。SQLite 文件未加密。

## 开发与测试

在 Windows、Node 26 和 Python 3.12 上验证。新电脑需安装 Node.js、Python 后在项目目录执行以下命令。

```powershell
python -m pip install uv
python -m uv venv --python 3.12
python -m uv pip install --python .venv/Scripts/python.exe -r requirements.txt
npm.cmd ci
npm.cmd run build
npm.cmd start
```

前端使用 React 和 Vite。修改前端后重新构建，修改后端后重启。另开终端执行 npm.cmd test 运行 Edge 桌面和移动视口测试，执行 .venv\Scripts\python.exe -m pytest -q 运行租户隔离及事务测试。两者均使用独立数据库。

## AI 接入与限制

- 未配置模型时，FastAPI 后台任务对新录入的询盘使用关键词和正则规则，意向分达到 75 后提示确认。诊断依赖阶段和停留天数。草稿按型号或产品名匹配本工作区资料，缺失内容提示待补。人工核实后再对外使用。
- 通过进程环境变量 CRM_MODEL_KEY、CRM_MODEL_URL（可选，含 /v1）、CRM_SMALL、CRM_LARGE 接入支持 OpenAI 结构化输出的网关，默认模型为 gpt-4o-mini 与 gpt-4o。启用后，点击 AI 功能会把相关业务内容发送至模型服务。只有另设 CRM_AUTO_EXTRACT=1 才会在录入时自动调用外部模型。使用前应确认服务商、数据权限和脱敏要求。当前仅有基础数字掩码，不能确保清除所有个人信息。
- prompts.json 首次启动时写入 ai_prompt_templates。修改模板需录入新版本并激活。按场景路由模型，失败尝试备用模型。CRM_TOKENS 默认每月 100000，按 UTC 月份统计，单次预留 12000，完成后按返回用量修正。仅用于试用，不能保证精确计费。每分钟限制 20 次。调用记录与采纳反馈存入 ai_usage_logs。
- 回复接口使用 SSE 传输已校验的完整结果，未实现模型生成过程的首字流式返回。翻译和润色需要模型。未使用真实密钥或客户样本开展线上评测。
- 当前不包含邮箱或 WhatsApp 同步、Kafka 持久消息队列、pgvector 混合检索、文档解析、夜间多轮接待、离线质检和自然语言 BI。工作区数据在本地一次加载，适合小规模试用。
- legacy 目录保留 Git 初始版本，包含原有订单和回款等功能。两版独立运行，未迁移旧版 futai.sqlite 数据。
