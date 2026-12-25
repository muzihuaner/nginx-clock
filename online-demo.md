# 关于 https://webclock.peterjin.org/ 网页时钟演示的常见问题

## 这个网页时钟演示运行在什么平台上？

静态内容使用 GitLab Pages，后端使用 ~~Google Cloud Functions~~ 一个真正的 nginx 网页服务器。

最初，我考虑在 DigitalOcean 等 VPS 上使用 nginx，但对于这样一个简单的应用（一个仅返回时间的 HTTP 请求），费用有点太贵了。我们使用 Always Free 额度；我甚至还没有使用一分钱免费试用额度。

之前，本项目使用 Google Cloud Functions，但看起来它使用的 Node.js 运行时存在一定的加载时间，而且现在我已经有了一台用于其他用途的 VPS，我也可以用它来运行网页时钟。

更早之前，本项目使用 Google App Engine。然而，每次调用服务端 API 端点时都有大约 5 秒的显著延迟，这对于一个延迟必须保持在最低水平的项目来说是不可接受的。此外，Hello World 示例项目中包含大量不必要的补充文件。

## 后端时钟的精度如何？

网页时钟后端依赖 Google 的时间服务器（与所有 Google Cloud Platform 应用一样），这应该与 NIST 和 USNO 等官方授时机构的时间非常接近。

使用 Google 时间服务器的一个缺点是闰秒润涂问题。运行 Google 服务的服务器使用[闰秒润涂时间](https://developers.google.com/time/smear)，因此在闰秒事件发生前后 12 小时内，这个时钟可能不准确。甚至 NIST 也[不鼓励](https://www.nist.gov/pml/time-and-frequency-division/services/internet-time-service-its)这种行为。

## 后端的源代码可以获取吗？

~~目前还没有。由于我目前对 Google App Engine 还很陌生，我利用了 Hello World 示例项目，用网页时钟所需的 JSON 响应替换了 /demo 端点。~~

[可以](cloud-function.js)。

## 我可以将这个 API 端点用于自己的演示吗？

这个网页时钟是为托管在您自己的 NTP 服务器上而设计的，而不是托管在别人的服务器上。但是，如果我认为我还没有接近配额限制，可能会允许其他域名访问。

# 关于网页时钟的常见问题

## 为什么不使用 jQuery 等 JS 库？

因为这个项目很简单，使用 jQuery 有点过于庞大。而且还会对互联网产生依赖。

## generate\_204 这一行的作用是什么？

这是所有 Google 服务器的一个隐藏功能。它返回一个空响应，在网页时钟中专门用于与后端服务器保持 keepalive 连接，从而减少实际时间请求的整体延迟。