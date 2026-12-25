# nginx-clock

用于 nginx 的网页时钟，专注于 NTP 服务器场景。

本项目灵感来源于 [USNO 主时钟](https://www.usno.navy.mil/USNO/time/display-clocks/simpletime) 以及多个其他网页时钟：

* [time.gov（NIST 网页时钟）](https://www.time.gov/)
* [PTB 网页时钟](https://uhr.ptb.de/)
* [NICT/JST 时钟](https://www1.nict.go.jp/JST/JST_E.html)
* [巴黎天文台/SYRTE 网页时钟](https://syrte.obspm.fr/cgi-bin/heure_op_js)
* [NRC 网页时钟](https://www.nrc-cnrc.gc.ca/eng/services/time/web_clock.html)

该时钟以本地时间、协调世界时（UTC）以及从 -12 到 +14 的所有半小时时区偏移量显示时间。
~~计划支持其他时区和夏令时。~~
更新：现已支持夏令时。

该网页时钟的在线演示版本见 https://webclock.peterjin.org。
更多详细信息请参阅[此文档](online-demo.md)。

# 如何自托管

您需要一台运行 nginx 网页服务器的计算机（VPS、物理服务器或其他）。

1. 将 ```index.html```、```clock.js```、```tzselector.js``` 和 ```iers.js``` 文件复制到网页服务器的文件服务目录中的任意位置。
2. 在本仓库的 ```nginx.conf``` 文件中找到 ```location /_insvc/time``` 代码块，将其整个复制到您 ```nginx.conf``` 的 ```server``` 代码块中。
3. 如果您想使用不同的路径（如 ```/_insvc/time``` 以外的其他路径），可以更新 ```clock.js``` 顶部的配置来实现。

要启用闰秒警告功能，请使用 Java 8 或更高版本编译并运行 ```IERSBulletinReader.java```，然后将其输出写入与 ```index.html``` 同目录下的 ```iers-bulcd.json``` 文件。

为了让时钟显示夏令时信息，您需要创建名为 ```dst.js``` 的文件。
编译并运行 ```DST.java```，将程序输出写入与 ```index.html``` 同目录下的 ```dst.js``` 文件。

上述两个文件的预编译版本可在以下地址获取：

* https://webclock.peterjin.org/iers-bulcd.json
* https://webclock.peterjin.org/dst.js

# 待办事项

- [x] 时区选择器
- [x] 闰秒警告（通过解析 IERS 公报）
- [x] 使用多个端点请求并取平均值
- [x] 时区选择器中的夏令时/日光节约时间

# 许可证（双条款 BSD）

版权所有 2018-2019 Peter H. Jin
保留所有权利。

在满足以下条件的前提下，允许以源代码和二进制形式重新分发和使用本软件，无论是否进行修改：

* 重新分发源代码必须保留上述版权声明、本条件列表和以下免责声明。
* 以二进制形式重新分发时，必须在所提供的文档和/或其他材料中复制上述版权声明、本条件列表和以下免责声明。

本软件由版权持有人和贡献者"按原样"提供，不提供任何明示或暗示的保证，包括但不限于对适销性和特定用途适用性的保证。在任何情况下，版权持有人或贡献者均不对因使用本软件而产生的任何直接、间接、附带、特殊、惩罚性或后果性的损害承担责任，无论其产生原因如何，亦无论其责任理论如何。