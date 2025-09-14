const turn = document.querySelector(".turn")

let gameActive = true
let playOptions = ["", "", "", "", "", "", "", "", "",]
let currentPlayer = "X"

const winningMessage = () => `Player ${currentPlayer} has won!`
const drawMessage = () => `Draw!`
const currentPlayerTurn = () => `${currentPlayer}'s turn.`

turn.innerHTML = currentPlayerTurn()

document.querySelectorAll(".cell").forEach(cell => cell.addEventListener("click", handleCellClick))
document.querySelector(".restartBtn").addEventListener("click", handleRestartClick)

function handleCellClick(clickCellEvent){
    const clickedCell = clickCellEvent.target 
    const clickedCellIndex = parseInt(clickedCell.getAttribute("data-cell-index"))

    if(playOptions[clickedCellIndex] !== "" || !gameActive){
        return
    }
    
    handleCellPlayed(clickedCell, clickedCellIndex)
    handleResultValidation()
}

function handleCellPlayed(clickedCell, clickedCellIndex){
    playOptions[clickedCellIndex] = currentPlayer
    clickedCell.innerHTML = currentPlayer
}

const winningCondition = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
]

function handleResultValidation(){
    let roundWon = false
    for(let i = 0; i <= 7; i++){
        const winCondition = winningCondition[i]

        let a = playOptions[winCondition[0]]
        let b = playOptions[winCondition[1]]
        let c = playOptions[winCondition[2]]

        if(a == '' || b == '' || c == ''){
            continue
        }
        if(a == b && b == c){
            roundWon = true
            break
        }
    }
    if(roundWon){
        turn.innerHTML = winningMessage()
        gameActive = false
        return
    }

    let roundDraw = !playOptions.includes("")
    if(roundDraw){
        turn.innerHTML = drawMessage()
        gameActive = false
        return
    }
    handlePlayerChange()
}

function handlePlayerChange(){
    currentPlayer = currentPlayer === "X" ? "O" : "X"
    turn.innerHTML = currentPlayerTurn()
}

function handleRestartClick(){
    gameActive = true
    currentPlayer = "X"
    playOptions = ["", "", "", "", "", "", "", "", "",]
    turn.innerHTML = currentPlayerTurn()
    document.querySelectorAll(".cell").forEach(cell => cell.innerHTML = "")
}