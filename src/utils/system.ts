export function isAndroidDevice() {
    const ua = (navigator.userAgent || navigator.vendor).toLowerCase();
    // const mobileRegex = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|windows phone|phone|webos|kindle|tablet/i;
    return ua.includes("android") || ua.includes("andro");
}

/**
 * 检测当前是否处于微信 WebView 环境中
 *
 * 使用 UA 判断当前 WebView 环境
 *
 * @returns 是否处于微信 WebView 环境
 */
export function isWeiXinEnvironment() {
    // 微信UA示例（华为Mate40Pro）
    // Mozilla/5.0 (Linux; Android 12; NOH-AN01 Build/HUAWEINOH-AN01; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/156.0.8078.81 Mobile Safari/537.36 XWEB/1560053 MMWEBSDK/20260902 MMWEBID/624 REV/a6cc72e6f2f29fea2f5148a9bd415604c6cc99c5 MicroMessenger/8.0.80.3220(0x28005051) WeChat/arm64 Weixin NetType/WIFI Language/zh_CN ABI/arm64

    const ua = (navigator.userAgent || navigator.vendor).toLowerCase();

    return ua.includes("micromessenger") || ua.includes("wechat") || ua.includes("weixin");
}
