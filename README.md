# nginx-clock · 快点时间

一个自托管的精准在线时钟，直接从 nginx 获取服务器时间并完成校时，无需依赖任何第三方授时接口即可部署。


## 功能特性

**时间显示**
- 大字号当前时间，附带系统时间偏差与同步精度提示
- 12 / 24 小时制切换
- 日期以圆角胶囊卡片呈现，含星期与 ISO 周数
- 深色 / 浅色主题切换

**时区支持**
- 本地时间与 UTC−12 至 UTC+14 的全部整点、半点偏移
- 主要时区（如东西欧、北美、澳洲各时区）的夏令时信息，含下一次切换时间
- 地区快捷切换：东京、北京、巴黎、伦敦、纽约、洛杉矶，点击即可把主时钟切到该时区

**世界时钟**
- 同一屏内并排展示上述 6 个地区的实时时间，与主时钟共用同一校时基准，不产生额外请求

**校时与校验**
- 一次请求多个时间端点并做加权平均，降低网络抖动影响
- 展示请求延迟、校正量、下一次自动重新同步的倒计时
- 支持手动「立即重新同步」
- 可选展示访问者 IP 地址

**参考资料**
- 常用公共 NTP 服务器列表
- 中国科学院国家授时中心 BPM 短波授时台频率与 UTC/CST 播出时段，以及 100 kHz BPL 长波授时台说明

**响应式与无障碍**
- 大屏四卡并排，中等屏两列，手机单列
- 语义化标签、`aria-live` 状态播报、键盘焦点可见样式、`prefers-reduced-motion` 适配



## Docker Compose 部署（推荐）

仓库自带 `docker-compose.yml` 与 `nginx-docker.conf`，容器内即为官方 `nginx:alpine` 镜像，无需自行安装 nginx。

**前置要求**：已安装 Docker 与 Docker Compose（v2 插件版，命令为 `docker compose`）。

```bash
git clone https://github.com/muzihuaner/nginx-clock.git
cd nginx-clock
docker compose up -d
```

浏览器访问 <http://localhost:8080> 即可。

### 配置说明

`docker-compose.yml` 的关键配置：

| 配置项 | 作用 |
| --- | --- |
| `ports: "8080:80"` | 把容器内 80 端口映射到宿主机 8080，可按需改成 `80:80` 或 `127.0.0.1:8080:80` |
| `./nginx-docker.conf:/etc/nginx/nginx.conf:ro` | 使用仓库提供的容器专用配置，只读挂载 |
| `./:/usr/share/nginx/html:ro` | 把整个项目目录作为站点根目录只读挂载，更新代码后无需重建镜像 |
| `restart: unless-stopped` | 宿主机重启或容器异常退出后自动拉起 |
| `healthcheck` | 每 30 秒请求一次 `/_insvc/time`，用于确认授时接口与 nginx 均正常 |

`nginx-docker.conf` 与仓库根目录的 `nginx.conf` 用途不同，后者是本地开发用的配置（监听 `localhost:8080`、日志写入相对路径 `priv/`），不要直接塞进容器。

### 修改监听端口

只改 `docker-compose.yml` 里的端口映射，例如改用 80 端口：

```yaml
ports:
  - "80:80"
```

容器内 nginx 始终监听 80，`nginx-docker.conf` 不需要同步修改。

### 反向代理与 HTTPS

如果前面已有 Caddy、Traefik 或另一层 nginx，建议关闭端口对外暴露，改为绑定回环地址：

```yaml
ports:
  - "127.0.0.1:8080:80"
```

外层代理转发到 `http://127.0.0.1:8080` 即可。**注意必须传递真实的时间响应**：`/_insvc/time` 依赖 nginx 自身生成 `$msec`，反代不要改写或缓存该响应，并确保响应头 `Cache-Control: no-cache` 未被覆盖。另外，客户端与服务端之间的网络延迟会直接反映为校时误差，跨境或高延迟链路下精度会下降。


### 常用运维命令

```bash
docker compose logs -f clock     # 查看访问日志
docker compose exec clock nginx -t   # 校验配置语法
docker compose down              # 停止并移除容器
```

## 自托管部署（不使用 Docker）

需要一台运行 nginx 的服务器（VPS、物理机或其他）。

1. 将 `index.html`、`clock.css`、`clock.js`、`tzselector.js`、`dst.js`、`csp.js`、`iers.js`、`iers-bulcd.json` 与 `favicon.ico` 复制到 nginx 的站点根目录。
2. 从本仓库的 `nginx.conf` 中取出 `location /_insvc/time` 代码块，整体复制进你的 `server` 块：

   ```nginx
   location /_insvc/time {
       add_header Cache-Control "max-age=0, no-cache, must-revalidate";
       add_header Content-Type "application/json";
       return 200 "{\"time\": $msec, \"remoteIP\": \"$remote_addr\", \"remotePort\": $remote_port}";
   }
   ```

   该接口直接返回 nginx 自身的 `$msec`（当前秒级时间戳，带毫秒），浏览器据此校准本地时钟。
3. 如果希望授时接口使用其他路径，修改 `clock.js` 顶部的 `insvc_time` 常量即可。

建议把授时接口的响应头固定为 `no-cache`，避免代理或浏览器缓存导致校时数据失真。

## 许可证

https://github.com/peterjin-org/nginx-clock

双条款 BSD 许可证。

版权所有 2018-2019 Peter H. Jin
保留所有权利。

在满足以下条件的前提下，允许以源代码和二进制形式重新分发和使用本软件，无论是否进行修改：

* 重新分发源代码必须保留上述版权声明、本条件列表和以下免责声明。
* 以二进制形式重新分发时，必须在所提供的文档和/或其他材料中复制上述版权声明、本条件列表和以下免责声明。

本软件由版权持有人和贡献者「按原样」提供，不提供任何明示或暗示的保证，包括但不限于对适销性和特定用途适用性的保证。在任何情况下，版权持有人或贡献者均不对因使用本软件而产生的任何直接、间接、附带、特殊、惩罚性或后果性的损害承担责任，无论其产生原因如何，亦无论其责任理论如何。