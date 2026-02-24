## API 代码自动生成（OpenAPI）

本项目使用 **Orval** 根据后端 OpenAPI 规范自动生成前端 API 调用代码。

- 生成输出目录：`src/api/generated/`
- 自定义请求实现（自动带 token、支持 JSON/PDF/Text）：`src/api/custom-fetch.ts`

### 使用方式

1. 确保后端可访问 OpenAPI：通常是 `http://localhost:8000/openapi.json`
2. 下载并生成：

- `npm run api:update`

Windows PowerShell 如果遇到 `npm.ps1` 被 ExecutionPolicy 禁止运行：

- `cmd /c "npm run api:update"`
- 或直接用 `npm.cmd run api:update`

如需指定 OpenAPI 地址：

- `npm run api:update -- --url http://localhost:8000/openapi.json`

> 小提示：如果下载失败但仓库根目录已有 `openapi.json`，`api:update` 会自动继续执行生成。

### 在代码里引用

- 从 `src/api/index.ts` 统一导出（即 `export * from './generated/endpoints'`）

> 说明：生成文件会覆盖更新，请不要手改 `src/api/generated`。
