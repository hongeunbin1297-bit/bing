$(function(){
    $('.header').mouseenter(function(){
        $('header').addClass('on')
    })
    $('.header').mouseleave(function(){
        $('header').removeClass('on')
    })
    $(window).scroll(function(){
        console.log($(this).scrollTop())
        if($(window).scrollTop() == 0){
            $('header').css({
                'background' : 'transparent'
            })
        }else {
            $('header').css({
                'background' : '#fff'
            })
        }
    })

    $(".top").click(function(){
        $("body,html").animate({
            scrollTop: 0
        },500)
    })
})