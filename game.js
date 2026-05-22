//Colour Changing Functions
//--------------------------------------------------------------------------------------

var score=0;
var CorrectSeq=[];
var UserSeq=[];
var level=0;
var lost = false;
var highscore=0;
var gameStarted = false;

levelClear=new Audio('./yellow.mp3');
wrong=new Audio('./wrong.mp3');
compGenerate=new Audio('./green.mp3');

function RedBtnPress()
{
    
    document.getElementById('red').style.backgroundColor = ' rgb(152, 7, 7)';
    setTimeout(function(){
    document.getElementById('red').style.backgroundColor = "red";
}, 100);
}
function GreenBtnPress()
{
    document.getElementById('green').style.backgroundColor = ' rgb(10, 87, 10)';
    setTimeout(function(){
    document.getElementById('green').style.backgroundColor = "green";
}, 100);
}
function BlueBtnPress()
{
    document.getElementById('blue').style.backgroundColor = ' rgb(6, 6, 137)';
    setTimeout(function(){
    document.getElementById('blue').style.backgroundColor = "blue";
}, 100);
}
function YellowBtnPress()
{
    document.getElementById('yellow').style.backgroundColor = ' rgb(135, 135, 13)';
    setTimeout(function(){
    document.getElementById('yellow').style.backgroundColor = "yellow";
}, 100);
}

var boxes = document.querySelectorAll('.box');
        for(i=0;i<boxes.length;i++)
        {
            boxes[i].addEventListener("click",function(){
                if(gameStarted==false)
                    return;
            let box=this.id;
            UserSeq.push(box);
            CheckSequence();
            if(box=='red')
                RedBtnPress();
            if(box=='green')
                GreenBtnPress();
            if(box=='blue')
                BlueBtnPress();
            if(box=='yellow')
                YellowBtnPress();
        });
        }

//---------------------------------------------------------------------------------------
//Game Logic

colours=['red','green','blue','yellow'];

function CheckSequence()
{
    var userIndex = UserSeq.length-1;
    var LevelIndex = CorrectSeq.length-1;
    if(CorrectSeq[userIndex]==UserSeq[userIndex])
    {
        if(userIndex==LevelIndex)
        {
            setTimeout(GameStart,1000);
            levelClear.play();
            score=score+1;
            document.querySelector("h1").innerText="Score : "+score+" Highest Score : "+highscore;
        }
    }
    else
    {
        document.querySelector("h1").innerText="WRONG!";
        wrong.play();
        gameStarted = false;
        lost=true;
        if(score>highscore)
        {
            highscore=score;
        }
        document.getElementById('btn').innerText='Restart';
        document.getElementById('btn').style.display='block';
        document.getElementById('btn').onclick = restart;
    }
}

function restart()
{
    score=0;
    CorrectSeq=[];
    UserSeq=[];
    level=0;
    lost = false;
    document.querySelector("h1").innerText="Score : "+score+" Highest Score : "+highscore;
    document.getElementById('btn').innerText='Start';
    document.getElementById('btn').addEventListener("click",start);
}


function RandomSequence()
{
    let num=Math.floor(Math.random()*4);
    return colours[num];
}

function IncreaseScore()
{
    score=score+1;
}

function GameStart()
{
    UserSeq=[];
    if(lost==false)
    {
        let generatedCol=RandomSequence();
        CorrectSeq.push(generatedCol);
        compGenerate.play();
    }
        if(CorrectSeq[level]=='red')
            RedBtnPress();
        if(CorrectSeq[level]=='green')
            GreenBtnPress();
        if(CorrectSeq[level]=='blue')
            BlueBtnPress();
        if(CorrectSeq[level]=='yellow')
            YellowBtnPress();
        level=level+1;

        
}

//----------------------------------------------------------------------------------------

function start()
{
    document.querySelector("h1").innerText="Score : "+score+" Highest Score : "+highscore;
    gameStarted = true;
    setTimeout(GameStart,800);
    document.getElementById('btn').style.display='none';
}

document.getElementById('btn').onclick = start;


document.getElementById("close-btn").addEventListener("click", function () {

    document.getElementById("popup").style.display = "none";

});
