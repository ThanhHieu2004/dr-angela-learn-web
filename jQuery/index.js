$('h1').css('color', 'red');

$('button').click(function(){
    $(this).text('Hello');
})

$('input').keypress(function(evt){
    console.log(evt.key);
})

$(document).keypress(function(evt){
    $('h1').text(evt.key);
})