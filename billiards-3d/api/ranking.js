
let leaderboard = [];

export default function handler(req,res){
  if(req.method==="POST"){
    const {player,score} = req.body;
    leaderboard.push({player,score});
    leaderboard.sort((a,b)=>b.score-a.score);
    if(leaderboard.length>10) leaderboard.pop();
    res.status(200).json({leaderboard});
  } else if(req.method==="GET"){
    res.status(200).json({leaderboard});
  } else {
    res.status(405).json({message:"Method Not Allowed"});
  }
}