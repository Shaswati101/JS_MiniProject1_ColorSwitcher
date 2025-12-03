const buttons = document.querySelectorAll('.button')
const body = document.querySelectorAll("body")

buttons.forEach(function (button) {
    button.addEventListener('click', function(event){
        //Here what could be the syntax to write if event.target.id is clicked, do something
        const bg_color = event.target.id
        document.body.style.backgroundColor = bg_color
        if(bg_color === 'black') {
            document.body.style.color = '#ffffff'
        }
        else {
            document.body.style.color = 'black'
        }
    })
})
