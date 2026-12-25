function setTimeFormat(useAMPM) {
	set_ampm(useAMPM);
	document.body.setAttribute('data-clock-format', useAMPM ? '12' : '24');
	document.getElementById('pjtl-webclock-btn-12hr').setAttribute('aria-pressed', String(useAMPM));
	document.getElementById('pjtl-webclock-btn-24hr').setAttribute('aria-pressed', String(!useAMPM));
}
document.getElementById('pjtl-webclock-btn-12hr').addEventListener('click', function() {setTimeFormat(true);});
document.getElementById('pjtl-webclock-btn-24hr').addEventListener('click', function() {setTimeFormat(false);});
document.getElementById('pjtl-webclock-btn-techinfo').addEventListener('click', show_resync);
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
try_performance_now();
get_time_from_server(true);
tzselector_init();
read_iers_bulletin();
