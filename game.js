var userClickedPattern = []
const gamePattern = [];
const buttonColors = ['red', 'blue', 'green', 'yellow'];
var level = 0;
var started = false;

$(".btn").click(function(){
//    console.log("btn was clicked");
   var userChosenColor = $(this).attr("id");
   userClickedPattern.push(userChosenColor);
   playSound(userChosenColor)
   animatePress(userChosenColor)
   checkAnswer(userClickedPattern.length - 1);
//    console.log(userClickedPattern)
   started = true
});

function nextSequence(){
    userClickedPattern = []
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);
    $('#' + randomChosenColor).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor);
    level++
    $("h1").text("Level " + level)
};

function playSound(name){
    var sound = new Audio('sounds/'+ name + '.mp3');
    sound.play();
} 

function animatePress(currentcolor){
    $("#" + currentcolor).addClass("pressed")

    setTimeout(function(){
        $("#" + currentcolor).removeClass("pressed")
    },100 )
}

$(document).keydown(function(event){
    nextSequence()
});

function checkAnswer(currentIndex){
    if (userClickedPattern[currentIndex] === gamePattern[currentIndex]) {
        if (userClickedPattern.length === gamePattern.length){
            setTimeout(function(){
                console.log("success")
                nextSequence();
            },1000);
        }
    } else{
        console.log("wrong")
        playSound("wrong")
        $("h1").text("Game Over,Press Any Key To Restart")
        $("body").addClass("game-over")
        setTimeout(function(){
            $("body").removeClass("game-over")
        },200);
        startOver();
    }
}

function startOver(){
    level = 0
    gamePattern = []
    userClickedPattern = [];
    started = false;
}