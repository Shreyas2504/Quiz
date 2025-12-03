class Quiz{
    constructor() {}

    getState() {
        database.ref("gamestate").on("value",function(data) {
        gamestate = data.val()
        })
    }

    update(state) {
        database.ref("/").update({
            gamestate: state
        }) 
    }

    async start() {
      if(gamestate===0) {
        question = new Question()
        question.display()
        contestant = new Contestant() 
       var contestantCountRef = await database.ref("contestantCount").once("value")
        if(contestantCountRef.exists()) {
            contestantCount = contestantCountRef.val()
            contestant.getCount()
        }
      }  
    }

    play() {
       question.hide()
       background("blue")
       fill(255)
       textSize(30)
       text("Result Of The Quiz", 340, 50)
       text("------------------------", 320, 65)
       Contestant.getPlayerInfo()
       if(allContestants !== undefined) {
        var display_ans_pos = 230
        fill("yellow")
        textSize(20)
        text("**NOTE: Contestant who answered correct are highlighted in green color", 130, 230)
        for(var plr in allContestants) {
            var correctAns = "2"
            if(allContestants[plr].answer === correctAns) {
                fill("green")

            }
            else{
                fill("red")
            }

            display_ans_pos += 30
            textSize(20)
            text(allContestants[plr].name + ":" + allContestants[plr].answer, 250, display_ans_pos)
        }
    } 
    }
}