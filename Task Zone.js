let yearContainer = document.querySelector(".yearContainer")
let monthContainer = document.querySelector(".monthContainer")
let dayContainer = document.querySelector(".dayContainer")
let yearBox = document.querySelector(".yearBox")
let monthBox = document.querySelector(".monthBox")
let dayBox = document.querySelector(".dayBox")
let rahnamaBox = document.querySelector(".rahnama")
let changeBtnsContainer = document.querySelector(".changeBtnsContainer")
let mainChangeBtn = document.querySelector(".mainChangeBtn")
let lightTheme = document.querySelector(".lightTheme")
let darkTheme = document.querySelector(".darkTheme")
let STTheme = document.querySelector(".STTheme")
let taskForm = document.querySelector(".taskForm")
let input = document.querySelector(".input")
let timeAndTag = document.querySelector(".timeAndTag")
let btns = document.querySelector(".btns")
let titles = document.querySelector(".titles")
let tasks = document.querySelector(".tasks")
let timerContainer = document.querySelector(".timerContainer")
let timerTitle = document.querySelector(".timerTitle")
let timerClock = document.querySelector(".clock")
let stopBtn = document.querySelector(".stopBtn")

let selectedYear = null
let selectedMonth = null
let selectedDay = null
let editingTaskId =  null

// build year-month-day
let buildYears 
let buildMonths
let buildDays
let isKabise
let updateRahnama

// build to-do list
let createTaskForm

let startYear = 1400
let taskList = {}
let date
let id = 1
let editId
let editing = false
let selectedEditTask
let taskName = "Not Titled"
let time = "Not Choosed"
let currentTag = "Not Titled"
let timerTime = "00:00"
let timerInterval
let startTimer
let endTimer
let selectedTimerTask



let months = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"]
let colors = {
    default: ["#ffffff", "#797979"],
    purpleDream: ["#6366F1", "#A855F7"],
    ocean: ["#0D9488", "#2DD4BF"],
    sunset: ["#F97316", "#FBBF24"],
    crimson: ["#BE123C", "#F43F5E"],
}
let selectedColor = `linear-gradient(${colors["default"][0]}, ${colors["default"][1]})`
let colorType = "default"


buildYears = function(start){
    yearContainer.style.display = "block"
    monthContainer.style.display = "none"
    dayContainer.style.display = "none"

    yearBox.innerHTML = ""

    for (let i = start; i < (start + 10); i++){
        let yearBtn = document.createElement("button")
        yearBtn.setAttribute("class", "yearBoxChild")
        yearBtn.setAttribute("value", i)
        yearBtn.innerHTML = i
        yearBtn.addEventListener("click", () => {
            selectedYear = yearBtn.value
            buildMonths()
            updateRahnama()
        })

        yearBox.appendChild(yearBtn)
    }
}


buildMonths = function(){
    yearContainer.style.display = "none"
    monthContainer.style.display = "block"
    dayContainer.style.display = "none"

    monthBox.innerHTML = ""

    let i = 1

    months.forEach((month) => {
        let monthBtn = document.createElement("button")
        monthBtn.setAttribute("class", "monthBoxChild")
        monthBtn.setAttribute("value", i)
        monthBtn.innerHTML = month

        monthBtn.addEventListener("click", () => {
            selectedMonth = monthBtn.value
            buildDays()
            updateRahnama()
        })

        monthBox.appendChild(monthBtn)
        i++
    })
}


isKabise = function(year){
    let remainder = year % 33
    return [1, 5, 9, 13, 17, 22, 26, 30].includes(remainder)
}


buildDays = function(){
    yearContainer.style.display = "none"
    monthContainer.style.display = "none"
    dayContainer.style.display = "block"

    dayBox.innerHTML = ""

    let maxDay

    if (selectedMonth < 7){
        maxDay = 31
    }

    else if(selectedMonth < 12 || isKabise(selectedYear)){
        maxDay = 30
    }

    else{
        maxDay = 29
    }

    for (let i = 1; i <= maxDay; i++){
        let dayBtn = document.createElement("button")
        dayBtn.setAttribute("class", "dayBoxChild")
        dayBtn.setAttribute("value", i)
        dayBtn.innerHTML = i

        dayBtn.addEventListener("click", () => {
            selectedDay = dayBtn.value
            
            date = `${selectedYear}-${selectedMonth}-${selectedDay}`
            updateRahnama()
            createTaskForm()
            if (taskList[date] && taskList[date]["haveTask"]){
                // addBtnEvent()
                buildTasks()
            }
            else{
                taskList[date] = {"haveTask": false, "data": []}
            }

        })

        dayBox.appendChild(dayBtn)
    }
}


updateRahnama = function(){
    rahnamaBox.innerHTML = ""
    let rahnamaYearBtn = document.createElement("button")
    let rahnamaMonthBtn = document.createElement("button")
    let rahnamaDayBtn = document.createElement("button")

    if(selectedYear){
        rahnamaYearBtn.setAttribute("class", "rahnamaChild")
        rahnamaYearBtn.innerHTML = selectedYear
        rahnamaYearBtn.addEventListener("click", () => {
            buildYears(startYear)
        })
        rahnamaBox.appendChild(rahnamaYearBtn)
    }

    if(selectedMonth){
        rahnamaMonthBtn.setAttribute("class", "rahnamaChild")
        rahnamaMonthBtn.innerHTML = months[selectedMonth - 1]
        rahnamaMonthBtn.addEventListener("click", () => {
            buildMonths()
        })
        rahnamaBox.appendChild(rahnamaMonthBtn)
    }

    if(selectedDay){

        if(((selectedMonth <= 6) || (((selectedMonth > 6) && (selectedMonth < 12)) && (selectedDay != 31)) || (selectedMonth == 12 && isKabise(selectedYear) && selectedDay != 31) || (selectedMonth == 12 && !isKabise(selectedYear) && selectedDay <= 29))){
            rahnamaDayBtn.setAttribute("class", "rahnamaChild")
            rahnamaDayBtn.innerHTML = selectedDay
            rahnamaDayBtn.addEventListener("click", () => {
                buildDays()
            })
        
            rahnamaBox.appendChild(rahnamaDayBtn)}

        else {
            alert("select new day")
            buildDays()
        }
    }


}


mainChangeBtn.addEventListener("click", () => {
    changeBtnsContainer.classList.toggle("open")
})

lightTheme.addEventListener("click", () =>{
    document.body.classList.remove("dark", "ST")
})

darkTheme.addEventListener("click", () =>{
    document.body.classList.remove("ST")
    document.body.classList.add("dark")
})

STTheme.addEventListener("click", () =>{
    document.body.classList.remove("dark")
    document.body.classList.add("ST")
})


// build to-do list
createTaskForm = function(){
    dayContainer.style.display = "none"
    taskForm.style.display = "flex"

    input.innerHTML = "";
    timeAndTag.innerHTML = "";
    btns.innerHTML = "";
    titles.innerHTML = "";
    tasks.innerHTML = "";


    // input div
    let welcomeP = document.createElement("p")
    welcomeP.innerHTML = "Welcome To Task Zone"
    input.appendChild(welcomeP)

    let taskNameInput = document.createElement("input")
    taskNameInput.placeholder = "Enter Task..."
    taskNameInput.setAttribute("class", "taskNameInput")
    taskNameInput.setAttribute("type", "text")

    let colorBtnDiv = document.createElement("div")
    colorBtnDiv.setAttribute("class", "colorBtnDiv")

    taskNameInput.addEventListener("keyup", taskNameInputEvent)
    input.appendChild(taskNameInput)

    for (let key in colors){
        let colorBtn = document.createElement("button")
        colorBtn.setAttribute("value", String(key))
        colorBtn.setAttribute("class", "colorBtn")
        colorBtn.style.background = `linear-gradient(${colors[key][0]}, ${colors[key][1]})`
        colorBtn.style.border = `1px solid ${colors[key][0]}`
        colorBtn.addEventListener("click", colorBtnEvent)
        colorBtnDiv.appendChild(colorBtn)
    }
    input.appendChild(colorBtnDiv)
    taskForm.appendChild(input)

    // timeAndTag
    let chcooseTimeP = document.createElement("p")
    let tagP = document.createElement("p")
    let timeSelect = document.createElement("select")
    let tagInput = document.createElement("input")
    tagInput.setAttribute("type", "text")
    tagInput.placeholder = "Enter Tag..."

    timeSelect.setAttribute("class", "timeSelect")
    tagInput.setAttribute("class", "tagInput")


    chcooseTimeP.innerHTML = "Choose Time"
    tagP.innerHTML = "Write Tag"


    for (let i = 0; i < 24; i++){
        let timeOption = document.createElement("option")
        let time
        let ex
        if (i <= 12){
            time = i
            ex = "AM"
        }
        else{
            time = i - 12
            ex = "PM"
        }

        timeOption.innerHTML = `${time} ${ex}`
        timeOption.setAttribute("value", `${i} ${ex}`)
        timeSelect.appendChild(timeOption)
    }

    timeAndTag.appendChild(chcooseTimeP)
    timeAndTag.appendChild(tagP)
    timeSelect.addEventListener("change", timeSelectEvent)
    timeAndTag.appendChild(timeSelect)
    tagInput.addEventListener("keyup", tagInputEvent)
    timeAndTag.appendChild(tagInput)
    taskForm.appendChild(timeAndTag)

    // btns
    let addBtn = document.createElement("button")
    let clearBtn = document.createElement("button")

    addBtn.setAttribute("class", "addBtn")
    clearBtn.setAttribute("class", "clearBtn")

    addBtn.innerHTML = "+"
    clearBtn.innerHTML = "clear"

    addBtn.addEventListener("click", () => {
        addBtnEvent()
        buildTasks()
    })
    btns.appendChild(addBtn)
    clearBtn.addEventListener("click", resetTaskForm)
    btns.appendChild(clearBtn)
    taskForm.appendChild(btns)

    // titles
    let fileds = ["Task Name", "Time", "Tag", "Status", "Edit", "Remove", "Timer"]

    for (let i = 0; i <= 6; i++){
        let title = document.createElement("p")
        title.innerHTML = fileds[i]
        titles.appendChild(title)
    }

    taskForm.appendChild(titles)
}

// taskNameInput event
let taskNameInputEvent = (event) => {
    if(event.code != "Enter"){
    taskName = event.currentTarget.value
    }
    else{
        addBtnEvent()
        buildTasks()
    }
}

// colorBtn event
let colorBtnEvent = (event) => {
    let input2 = document.querySelector(".taskNameInput")

    document.body.style.setProperty("--inputborder", `${colors[event.currentTarget.value][0]}`)
    input2.style.background = `linear-gradient(${colors[event.currentTarget.value][0]}, ${colors[event.currentTarget.value][1]})`
    selectedColor = `linear-gradient(${colors[event.currentTarget.value][0]}, ${colors[event.currentTarget.value][1]})`
    colorType = event.currentTarget.value
}

// timeSelect event
let timeSelectEvent = (event) => {
    time = event.currentTarget.value
}

// tagInput event
let tagInputEvent = (event) => {
    currentTag = event.currentTarget.value
}

// addBtn event
let addBtnEvent = (event) => {
    if (editing == false){
        let task = {}

        task["id"] = id
        task["title"] = taskName
        task["time"] = time
        task["tag"] = currentTag
        task["status"] = "notStarted"
        task["edit"] = "Edit"
        task["remove"] = "Remove"
        task["timer"] = timerTime
        task["color"] = selectedColor
        task["colorType"] = colorType
        task["timerSeconds"] = 0

        taskList[date]["haveTask"] = true
        taskList[date]["data"].push(task)


        id++
    }
    else{
        // اینجا
        selectedEditTask["title"] = taskName
        selectedEditTask["time"] = time
        selectedEditTask["tag"] = currentTag
        selectedEditTask["color"] = selectedColor
        selectedEditTask["colorType"] = colorType

        editing = false
    }
}


// build tasks div
let buildTasks = () => {
    let input4 = document.querySelector(".taskNameInput")

    tasks.innerHTML = ""
    for (let i = 0; i < taskList[date]["data"].length; i++){
        let counter = 0
        let taskDiv = document.createElement("div")
        taskDiv.setAttribute("class", "taskDiv")

        for (key in taskList[date]["data"][i]){

            if (key == "id" || key == "color" || key == "colorType" || key == "timerSeconds"){
                counter++
                continue;
            }
            else if (counter < 4){
                let keyP = document.createElement("p")
                keyP.setAttribute("class", key)
                if (counter == 1){
                    keyP.style.background = taskList[date]["data"][i]["color"]
                }
                keyP.innerHTML = taskList[date]["data"][i][key]
                taskDiv.appendChild(keyP)
                counter++
            }
            else{
                let keyButton = document.createElement("button")
                keyButton.dataset.id = taskList[date]["data"][i]["id"]

                if (key == "status"){
                    let statusValue = taskList[date]["data"][i][key]
                    keyButton.setAttribute("class", statusValue)
                    if (statusValue == "notStarted")
                        keyButton.innerHTML = "NOT STARTED"
                    else if (statusValue == "started")
                        keyButton.innerHTML = "STARTED"
                    else if (statusValue == "done")
                        keyButton.innerHTML = "DONE"
                    keyButton.addEventListener("click", statusBtnEvent)
                }
                else{
                    keyButton.setAttribute("class", key)
                    keyButton.innerHTML = taskList[date]["data"][i][key]
                    if (key == "edit"){
                        keyButton.addEventListener("click", editBtnEvent)
                    }
                    else if (key == "remove"){
                        keyButton.addEventListener("click", removeBtnEvent)
                    }
                    else if (key == "timer"){
                        keyButton.addEventListener("click", timerBtnEvent)
                    }
                }
                taskDiv.appendChild(keyButton)
                counter++
            }

            tasks.appendChild(taskDiv)
        }

        taskForm.appendChild(tasks)
    }

    resetTaskForm()
}


let statusBtnEvent = (event) => {
    // if (event.currentTarget.className == "notStarted"){

    //     event.currentTarget.className = "started"
    //     event.currentTarget.innerHTML = "STARTED"
    // }
    // else if (event.currentTarget.className == "started"){
    //     event.currentTarget.className = "done"
    //     event.currentTarget.innerHTML = "DONE"
    // }
    // else if (event.currentTarget.className == "done"){
    //     event.currentTarget.className = "notStarted"
    //     event.currentTarget.innerHTML = "NOT STARTED"
    // }
    let taskId = Number(event.currentTarget.dataset.id)
    let selectedStatusTask = taskList[date]["data"].find(task => task.id === taskId)
    if (event.currentTarget.className == "notStarted"){
        selectedStatusTask["status"] = "started"
    }
    else if (event.currentTarget.className == "started"){
        selectedStatusTask["status"] = "done"        
    }
    else if (event.currentTarget.className == "done"){
        selectedStatusTask["status"] = "notStarted"        
    }
    buildTasks()
}


let editBtnEvent = (event) => {
    let input5 = document.querySelector(".taskNameInput")
    let tagInput2 = document.querySelector(".tagInput")
    let timeSelect2 = document.querySelector(".timeSelect")
    let taskId = Number(event.currentTarget.dataset.id)
    selectedEditTask = taskList[date]["data"].find(task => task.id === taskId)

    colorType = selectedEditTask["colorType"]
    document.body.style.setProperty("--inputborder", `${colors[colorType][0]}`)

    editId = taskId
    editing = true
    selectedColor = selectedEditTask["color"]
    currentTag = selectedEditTask["tag"]
    time = selectedEditTask["time"]
    taskName = selectedEditTask["title"]

    input5.value = taskName
    input5.style.background = selectedColor
    tagInput2.value = currentTag


    timeSelect2.innerHTML = ""

    for (let i = 0; i < 24; i++){
        let ex
        let clock
        if (i <= 12){
            ex = "AM"
            clock=  i
        }
        else{
            ex = "PM"
            clock = (i - 12)
        }
        timeValue = `${i} ${ex}`

        let newOption = document.createElement("option")
        newOption.setAttribute("value", timeValue)
        newOption.innerHTML = timeValue
        
        if (timeValue == time){
            newOption.selected = true
        }
        timeSelect2.appendChild(newOption)
    }
}


let removeBtnEvent = (event) => {
    let taskId = Number(event.currentTarget.dataset.id)
    let selectedRemoveTask = taskList[date]["data"].find(task => task.id === taskId)
    let filteredTasks = taskList[date]["data"].filter((task) => task != selectedRemoveTask)

    taskList[date]["data"] = filteredTasks

    if (taskList[date]["data"].length == 0)
        taskList[date]["haveTask"] = false

    buildTasks()
}


let formatDuration = (totalSeconds) => {
let hours = Math.floor(totalSeconds / 3600)
let minutes = Math.floor((totalSeconds % 3600) / 60)
let seconds = totalSeconds % 60

return [hours, minutes, seconds]
    .map(value => String(value).padStart(2, "0"))
    .join(":")
}


let timerBtnEvent = (event) => {
    timerContainer.style.display = "flex"
    taskForm.style.display = "none"
    startTimer = Date.now()

    let taskId = Number(event.currentTarget.dataset.id)
    selectedTimerTask = taskList[date]["data"].find(task => task.id === taskId)

    timerTitle.innerHTML = selectedTimerTask["title"]

    timerInterval = setInterval(() => {
        let totalTimer = selectedTimerTask["timerSeconds"] +
            Math.floor((Date.now() - startTimer) / 1000)

        timerClock.innerHTML = formatDuration(totalTimer)
    }, 1000)

}


stopBtn.addEventListener("click", () => {
    endTimer = Date.now()
    let secends = 0

    let deltaTime = Math.floor((endTimer - startTimer) / 1000) + selectedTimerTask["timerSeconds"]

    clearInterval(timerInterval)

    let elapsed = Math.floor((Date.now() - startTimer) / 1000)

    selectedTimerTask["timerSeconds"] += elapsed
    selectedTimerTask["timer"] = formatDuration(
        selectedTimerTask["timerSeconds"]
    )
    selectedTimerTask["timerSeconds"] = deltaTime
    buildTasks()
    
    taskForm.style.display = "flex"
    timerContainer.style.display = "none"
    timerClock.innerHTML = "0"
})


// clearBtn event
let resetTaskForm = () => {
    let taskNameInput = document.querySelector(".taskNameInput")
    let timeSelect = document.querySelector(".timeSelect")
    let tagInput = document.querySelector(".tagInput")

    taskNameInput.value = ""
    tagInput.value = ""

    timeSelect.selectedIndex = 0

    taskNameInput.style.background = `linear-gradient(${colors.default[0]}, ${colors.default[1]})`

    document.body.style.setProperty("--inputborder", colors.default[0])

    taskName = "Not Titled"
    time = "Not Choosed"
    currentTag = "Not Titled"
    timerTime = "00:00"

    selectedColor =`linear-gradient(${colors["default"][0]}, ${colors["default"][1]})`
    colorType = "default"
}



buildYears(startYear)
