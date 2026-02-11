//DOM SELECTION
const calculator = document.querySelector("#calculator")
const displayTextH = document.querySelector("#input > h1")
const displayTextP = document.querySelector("#input > p")
const clearBtn = document.querySelector("#clr-btn")



//Event Listeners
clearBtn.addEventListener("click", () => {
	displayTextH.textContent = "0"
	displayTextP.textContent = ""
})

//Const Arrays
signs = ["+", "-", "x", "/"]


function setUp() {
	createButtons()
	reset()
	displayTextH.textContent = "0"
}

function reset() {
	a = 0;
	b = 0;
	result = 0;
	console.log("hi")
}

setUp()



//FUNCTIONS
//DOM FUNCTIONS
function createButtons() {
	const buttonCont = document.createElement("div")
	buttonCont.classList.add("buttons")
	buttonCont.addEventListener("click", (e) => {
		processCalClick(e.target.textContent)
	})
	
	for (i = 1; i <= 15; i++) {
		let button = document.createElement("button")
		let buttonText = document.createElement("h1")
		buttonText.textContent = 
			i < 10 && i >= 0 ? i :
			i == 10 ? 0 :
			i == 11 ? "+" :
			i == 12 ? "-" :
			i == 13 ? "x" :
			i == 14 ? "/" :
			i == 15 ? "=" :	
			"ERROR BUTTON"	
		button.appendChild(buttonText)				
		button.classList.add("calc")
		buttonCont.appendChild(button)
	}
	
	calculator.appendChild(buttonCont)
}
////-------------------------------------------------------------------
function processCalClick(buttonInput) {
	let input = buttonInput
	let pT = displayTextP.textContent
	let hT = displayTextH.textContent
	let splitted = pT.split(" ")
	if (hT === "0") {hT = 0}
	//EQUAL TO SIGN CLICKED
	if (input === "=") {
		if (displayTextH.textContent === "0" && !signs.includes(splitted[splitted.length - 1])) {
			alert("OOPS, YOU DIDN'T ENTER A NUMBER 🧐")
		}
		else if (pT.length === 0) {
			displayTextP.textContent = hT;
			displayTextH.textContent = "0"
		}
		else if (!isNaN(+displayTextH.textContent)) {
			if (typeof(pT.split("")[pT.length - 1]) !== "number") {
				let result = calc(`${pT} ${hT}`)
				displayTextP.textContent = `${pT} ${hT} = ${result}`
				displayTextH.textContent = "0"
			}
			else {
				alert("You didn't do any operation man!")
			}
			
		}
	}
	//NUMBER CLICKED
	else if (!isNaN(input)) {
		if (displayTextH.textContent === "0") {
			displayTextH.textContent = input
		}
		else if (+displayTextH.textContent < 10 || +displayTextH.textContent > 0) {
			displayTextH.textContent += input
		}
	}
	//OPERATOR CLICKED
	else {
		if (hT === 0) {
			if (splitted.length > 2) {
				displayTextP.textContent = `${splitted[splitted.length - 1]} ${input}`
			}
			else {
				console.log("enter a number.")
				displayTextP.textContent = `${splitted[0]} ${input}`
			}
		}
		else if (splitted[0] === "") {
			displayTextP.textContent = `${hT} ${input}`
			displayTextH.textContent = "0"
		}
		else if (!isNaN(+hT)) {
			if (pT === "") {
				displayTextP.textContent = `${hT} ${input}`
			}
			else {
				let result = calc(`${pT} ${hT}`)
				displayTextP.textContent = `${result} ${input}`
				displayTextH.textContent = "0"
			}
		}
		else {
			if (!isNaN(+splitted[splitted.length - 1])) {
				displayTextP.textContent = `${splitted[splitted.length - 1]} ${input}`
				displayTextH.textContent = "0"
			}
			else {
				let result = calc(`${pT} ${hT}`)
				displayTextP.textContent = `${result} ${input}`
				displayTextH.textContent = `0`
			}
		}
	}
}

//CALCULATOR INPUT PROCESSOR ENGINE
function calc(string) {
	let result;
	workArray = string.split(' ')
	let a = +workArray[0]
	let operator = workArray[1]
	let b = +workArray[2]
	console.log(`${operator}`)
	resultCal =  operator === "+" ? add(a, b) :
				operator === "-" ? subtract(a, b) :
				operator === "x" ? multiply(a, b) :
				operator === "/" ? divide(a, b) :
				"ERROR" 
	return resultCal;
}

//FOUR BASIC CALC FUNCTIONS
function add(a, b) {
	return a + b
} 

function subtract(a, b) {
	return a - b
}

function multiply(a, b) {
	return a*b
}

function divide(a, b) {
	return a / b
}


