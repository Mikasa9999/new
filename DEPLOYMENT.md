# EdgeOne 部署指南

## 问题解决

如果遇到 npm 安装依赖失败，请尝试以下解决方案：

### 方案1：使用兼容性更好的依赖版本

```bash
# 在本地测试安装
npm install
npm run build
```

### 方案2：检查EdgeOne平台设置

1. **Node.js版本**：确保平台支持 Node.js 18+
2. **构建命令**：使用 `npm run build`
3. **输出目录**：设置为 `dist`

### 方案3：使用Vercel替代部署（推荐）

如果EdgeOne持续有问题，建议使用Vercel：

1. 访问 https://vercel.com
2. 连接GitHub仓库
3. 自动部署

## 本地测试

确保在本地可以正常构建：

```bash
npm install
npm run build
```

构建成功后会在 `dist` 目录生成静态文件。