function setTimeFormat(useAMPM) {
	set_ampm(useAMPM);
	document.body.setAttribute('data-clock-format', useAMPM ? '12' : '24');
	document.getElementById('pjtl-webclock-btn-12hr').setAttribute('aria-pressed', String(useAMPM));
	document.getElementById('pjtl-webclock-btn-24hr').setAttribute('aria-pressed', String(!useAMPM));
}
document.getElementById('pjtl-webclock-btn-12hr').addEventListener('click', function() {setTimeFormat(true);});
document.getElementById('pjtl-webclock-btn-24hr').addEventListener('click', function() {setTimeFormat(false);});
document.getElementById('theme-toggle').addEventListener('click', function() {
	var useDarkTheme = document.body.getAttribute('data-theme') !== 'dark';
	document.body.setAttribute('data-theme', useDarkTheme ? 'dark' : 'light');
	this.setAttribute('aria-pressed', String(useDarkTheme));
	this.innerText = useDarkTheme ? '浅色模式' : '深色模式';
});
document.getElementById('pjtl-webclock-btn-resync').addEventListener('click', function() {
	get_time_from_server(true);
});
document.getElementById('ipAddr-show-btn').addEventListener('click', function(e) {
	document.getElementById('ipAddr-hide').style.display = 'inline-block';
	document.getElementById('ipAddr-show').style.display = 'none';
	e.preventDefault();
});
var worldClocks = [
	{id: "time-0", offset: 9},
	{id: "time-1", offset: 8},
	{id: "time-2", offset: 1},
	{id: "time-3", offset: 0},
	{id: "time-4", offset: -5},
	{id: "time-5", offset: -8}
];
function updateWorldClocks() {
	if (server_time !== null) {
		var incr = get_current_time() - server_time.lbase;
		var now = new Date(server_time.rbase + incr);
		for (var i = 0; i < worldClocks.length; i++) {
			var item = worldClocks[i];
			var el = document.getElementById(item.id);
			if (el === null) continue;
			var t = new Date(now.getTime() + item.offset * 3600000);
			var timeEl = el.querySelector(".time");
			if (timeEl !== null) timeEl.textContent = displayTimeToString(t, useAMPM);
		}
	}
	setTimeout(updateWorldClocks, 1000 - new Date().getMilliseconds());
}
document.getElementById("favs").addEventListener("click", function(e) {
	var a = e.target.closest("a");
	if (a === null || !a.id.match(/^time-/)) return;
	e.preventDefault();
	var idx = Number(a.id.substring(5));
	var key = ["A12", "A9", "A8", "A7", "A4", "A1"][idx];
	var tz = "X" + key;
	timeZone = tz;
	var d = document.getElementById("tzselector");
	d.value = tz;
	d.dispatchEvent(new Event("change"));
});
try_performance_now();
get_time_from_server(true);
tzselector_init();
updateWorldClocks();