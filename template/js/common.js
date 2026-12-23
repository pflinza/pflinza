// Функция сабмитит форму и выводит результат в popup-окне, при удачной отправке форма чистится
// Для работы функции надо: jquery, fancybox
// Строка определения формы: <form action="/popup/zayavka.html?send" method="POST" enctype="multipart/form-data" onsubmit="doPopupSubmit($(this));return false;">
function doPopupSubmit(form){
	$.ajax({
		url			: 	form.attr('action'),
		type		: 	form.attr('method'),
		data		: 	form.serialize(),
		beforeSend	:	function(){$.fancybox.showLoading();},
		success		: 	function(r){
							$.fancybox({'content':r});
							form.find('input:text').val('');
							form.find('textarea').val('');
						},
		complete	: 	function(){$.fancybox.hideLoading();}
	});
}