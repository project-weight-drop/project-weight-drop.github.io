(function () {
    var mobile = /Android|iPhone|iPod|Mobile/i.test(navigator.userAgent) ||
        Boolean(navigator.userAgentData && navigator.userAgentData.mobile);
    var deviceWidth = window.screen && window.screen.width ? window.screen.width : 390;
    var scale = Math.max(0.32, Math.min(1, deviceWidth / 980));
    var viewport = document.createElement("meta");
    viewport.name = "viewport";
    viewport.content = mobile
        ? "width=980, initial-scale=" + scale.toFixed(3)
        : "width=device-width, initial-scale=1";
    document.head.appendChild(viewport);
})();
